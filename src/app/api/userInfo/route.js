import { NextResponse } from "next/server";
import auth from "@/utils/auth";

export async function GET(request) {
  try {
    const user = await auth(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not logged in", data: null },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User found",
      data: {
        userName: user.userName,
        email: user.email,
        imageUrl: user.imageUrl,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Get user info failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}
