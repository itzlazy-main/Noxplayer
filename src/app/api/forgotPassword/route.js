import { NextResponse } from "next/server";
import User from "@/models/User";
import mailSender from "@/utils/mailSender";
import dbConnect from "@/utils/dbconnect";
import crypto from "crypto";
import bcrypt from "bcryptjs";

const GENERIC_RESET_RESPONSE = {
  success: true,
  message: "If an account exists for that address, a reset email has been sent.",
  data: null,
};

// Send a reset link without revealing whether an email address is registered.
export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();

    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address.", data: null },
        { status: 400 }
      );
    }

    await dbConnect();
    const user = await User.findOne({ email }).select("_id email");

    if (!user) {
      return NextResponse.json(GENERIC_RESET_RESPONSE);
    }

    const resetPasswordToken = crypto.randomBytes(20).toString("hex");
    const resetPasswordExpires = new Date(Date.now() + 5 * 60 * 1000);

    await User.updateOne(
      { _id: user._id },
      { $set: { resetPasswordToken, resetPasswordExpires } }
    );

    const baseUrl = (
      process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.NEXTAUTH_URL ||
      "http://localhost:3000"
    ).replace(/\/+$/, "");
    const resetUrl = `${baseUrl}/reset-password/${resetPasswordToken}`;
    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#17221a">
        <h2>Reset your NOXPLAYER password</h2>
        <p>Use the button below to choose a new password. This link expires in five minutes.</p>
        <p><a href="${resetUrl}" style="display:inline-block;padding:12px 18px;background:#173b2b;color:#fff;text-decoration:none;border-radius:8px">Reset password</a></p>
        <p>If you did not request this, you can ignore this email.</p>
      </div>
    `;

    const mail = await mailSender(user.email, "Reset your NOXPLAYER password", html);
    if (!mail) {
      await User.updateOne(
        { _id: user._id, resetPasswordToken },
        { $set: { resetPasswordToken: null, resetPasswordExpires: null } }
      );
    }

    // Keep the response identical for existing and unknown email addresses.
    return NextResponse.json(GENERIC_RESET_RESPONSE);
  } catch (error) {
    console.error("Forgot password request failed:", error);
    return NextResponse.json(
      { success: false, message: "Unable to process the request. Please try again.", data: null },
      { status: 500 }
    );
  }
}

// Reset password. A conditional update makes each token single-use.
export async function PUT(request) {
  try {
    const body = await request.json();
    const token = typeof body?.token === "string" ? body.token.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const confirmPassword = typeof body?.confirmPassword === "string" ? body.confirmPassword : "";

    if (!token || !password || !confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Please fill all the fields.", data: null },
        { status: 400 }
      );
    }
    if (!/^[a-f0-9]{40}$/i.test(token)) {
      return NextResponse.json(
        { success: false, message: "This reset link is invalid or has expired.", data: null },
        { status: 400 }
      );
    }
    if (password.length < 8 || password.length > 128) {
      return NextResponse.json(
        { success: false, message: "Password must be between 8 and 128 characters.", data: null },
        { status: 400 }
      );
    }
    if (password !== confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Passwords do not match.", data: null },
        { status: 400 }
      );
    }

    await dbConnect();
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    }).select("_id");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "This reset link is invalid or has expired.", data: null },
        { status: 401 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const result = await User.updateOne(
      {
        _id: user._id,
        resetPasswordToken: token,
        resetPasswordExpires: { $gt: new Date() },
      },
      {
        $set: {
          password: hashedPassword,
          resetPasswordToken: null,
          resetPasswordExpires: null,
        },
      }
    );

    if (!result.modifiedCount) {
      return NextResponse.json(
        { success: false, message: "This reset link is invalid or has expired.", data: null },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Password updated successfully.",
      data: null,
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again.", data: null },
      { status: 500 }
    );
  }
}
