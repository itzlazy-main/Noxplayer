import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbconnect";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import UserData from "@/models/UserData";

export async function POST(request) {
  try {
    const body = await request.json();
    const userName = String(body?.userName || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const password = typeof body?.password === "string" ? body.password : "";
    const imageUrl = String(body?.imageUrl || "").trim();

    if (!userName || !email || !password || !imageUrl) {
      return NextResponse.json(
        { success: false, message: "Please fill all the fields", data: null },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 8 characters", data: null },
        { status: 400 }
      );
    }

    await dbConnect();
    const existingUser = await User.findOne({ email }).select("_id");
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User already exists", data: null },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const userData = await UserData.create({});
    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
      imageUrl,
      userData: userData._id,
    });

    // Never return the database document: it contains the password hash and
    // internal references that should remain server-side.
    return NextResponse.json(
      {
        success: true,
        message: "User created successfully",
        data: {
          id: user._id.toString(),
          userName: user.userName,
          email: user.email,
          imageUrl: user.imageUrl,
          isVerified: user.isVerified,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}
