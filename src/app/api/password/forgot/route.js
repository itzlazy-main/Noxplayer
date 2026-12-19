import { NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";
import nodemailer from "nodemailer";
import dbConnect from "@/utils/dbconnect";
import User from "@/models/User";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, message: "Enter a valid email address." }, { status: 400 });
    }
    const host = process.env.MAIL_HOST;
    const user = process.env.MAIL_USER;
    const pass = process.env.MAIL_PASS;
    if (!host || !user || !pass) {
      console.error("Password reset email unavailable: SMTP environment is incomplete.");
      return NextResponse.json({ success: false, message: "Password recovery is temporarily unavailable. Please try again later." }, { status: 503 });
    }
    await dbConnect();
    const account = await User.findOne({ email });
    if (account?.password) {
      const token = randomBytes(32).toString("hex");
      const tokenHash = createHash("sha256").update(token).digest("hex");
      account.resetPasswordToken = tokenHash;
      account.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
      await account.save();
      const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || "https://noxplayer.dyn.la").replace(/\/$/, "");
      const resetUrl = `${baseUrl}/reset-password?token=${token}`;
      const port = Number(process.env.MAIL_PORT || 465);
      const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
      await transporter.sendMail({
        from: process.env.MAIL_FROM || user,
        to: account.email,
        subject: "Reset your NOXPLAYER password",
        text: `We received a request to reset your NOXPLAYER password. This link expires in one hour: ${resetUrl}\n\nIf you did not request this, ignore this email.`,
        html: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:28px;background:#101712;color:#edf2ee;border-radius:14px"><p style="color:#8dc5a0;letter-spacing:3px;font-size:12px">NOXPLAYER</p><h1>Reset your password</h1><p style="color:#b4c0b7;line-height:1.6">Choose a new password using the button below. This link expires in one hour.</p><a href="${resetUrl}" style="display:inline-block;padding:13px 20px;background:#8dc5a0;color:#071009;text-decoration:none;border-radius:8px;font-weight:bold">Reset password</a><p style="color:#849188;font-size:12px;margin-top:24px">If you did not request this, ignore this email.</p></div>`,
      });
    }
    return NextResponse.json({ success: true, message: "If an account exists for that email, a password reset link has been sent." });
  } catch (error) {
    console.error("Password reset request failed:", error);
    return NextResponse.json({ success: false, message: "Unable to send the reset email right now. Please try again later." }, { status: 500 });
  }
}
