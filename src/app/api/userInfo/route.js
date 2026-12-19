import { NextResponse } from "next/server";
import auth from "@/utils/auth";

export async function GET(request) {
  try {
    const user = await auth(request);
    if (!user) return NextResponse.json({ success: false, message: "Please sign in", data: null }, { status: 401 });
    return NextResponse.json({
      success: true,
      message: "User found",
      data: {
        id: String(user._id),
        userName: user.userName,
        email: user.email,
        imageUrl: user.imageUrl,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Get user info failed:", error);
    return NextResponse.json({ success: false, message: "Unable to load account", data: null }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const user = await auth(request);
    if (!user) return NextResponse.json({ success: false, message: "Please sign in", data: null }, { status: 401 });
    const body = await request.json();
    const userName = String(body?.userName || "").trim();
    if (userName.length < 2 || userName.length > 32) {
      return NextResponse.json({ success: false, message: "Username must be 2–32 characters", data: null }, { status: 400 });
    }
    user.userName = userName;
    await user.save();
    return NextResponse.json({
      success: true,
      message: "Profile updated",
      data: { id: String(user._id), userName: user.userName, email: user.email, imageUrl: user.imageUrl },
    });
  } catch (error) {
    console.error("Update user profile failed:", error);
    return NextResponse.json({ success: false, message: "Unable to update profile", data: null }, { status: 500 });
  }
}
