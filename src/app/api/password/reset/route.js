import { NextResponse } from "next/server";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";
import dbConnect from "@/utils/dbconnect";
import User from "@/models/User";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    const token = String(body?.token || "");
    const password = typeof body?.password === "string" ? body.password : "";
    if (!/^[a-f0-9]{64}$/i.test(token) || password.length < 8 || password.length > 128) {
      return NextResponse.json({ success: false, message: "The reset link or password is invalid." }, { status: 400 });
    }
    await dbConnect();
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const account = await User.findOne({ resetPasswordToken: tokenHash, resetPasswordExpires: { $gt: new Date() } });
    if (!account) {
      return NextResponse.json({ success: false, message: "This reset link is invalid or has expired. Request a new one." }, { status: 400 });
    }
    account.password = await bcrypt.hash(password, 12);
    account.resetPasswordToken = null;
    account.resetPasswordExpires = null;
    await account.save();
    return NextResponse.json({ success: true, message: "Password updated. You can now sign in." });
  } catch (error) {
    console.error("Password reset failed:", error);
    return NextResponse.json({ success: false, message: "Unable to reset your password right now." }, { status: 500 });
  }
}
