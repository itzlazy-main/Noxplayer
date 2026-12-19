import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbconnect";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import Jwt from "jsonwebtoken";

const AUTH_SECRET = process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET;

export async function POST(request) {
  try {
    const { email: rawEmail, password } = await request.json();
    const email = String(rawEmail || "").trim().toLowerCase();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Please fill all the fields", data: null },
        { status: 400 }
      );
    }
    if (!AUTH_SECRET) {
      console.error("Authentication secret is not configured");
      return NextResponse.json(
        { success: false, message: "Authentication is not configured", data: null },
        { status: 500 }
      );
    }

    await dbConnect();
    const user = await User.findOne({ email });
    if (!user?.password || !(await bcrypt.compare(password, user.password))) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials", data: null },
        { status: 401 }
      );
    }

    const token = Jwt.sign(
      { email: user.email, id: user._id.toString() },
      AUTH_SECRET,
      { expiresIn: "30d" }
    );
    const response = NextResponse.json({
      success: true,
      message: "User logged in successfully",
      data: {
        userName: user.userName,
        email: user.email,
        imageUrl: user.imageUrl,
      },
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
    });
    return response;
  } catch (error) {
    console.error("Login failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}
