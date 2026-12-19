import { NextResponse } from "next/server";
import User from "@/models/User";
import mailSender from "@/utils/mailSender";
import dbConnect from "@/utils/dbconnect";
import crypto from "crypto";
import bcrypt from "bcryptjs";



// Forgot password mail
export async function POST(request) {
    try {
        const { email: rawEmail } = await request.json();
        const email = String(rawEmail || "").trim().toLowerCase();

        if (!email) {
            return NextResponse.json(
                { success: false, message: "Please provide an email address", data: null },
                { status: 400 }
            );
        }

        await dbConnect();
        const user = await User.findOne({ email });

        // Do not disclose whether an email address has an account.
        if (!user) {
            return NextResponse.json({
                success: true,
                message: "If an account exists for that address, a reset email has been sent.",
                data: null
            });
        }
     

        const resetPasswordToken = crypto.randomBytes(20).toString('hex'); 
        // 5 minutes password reset token
        const resetPasswordExpires = Date.now() + 300000; 

        const updatedUser = await User.findByIdAndUpdate(user._id, {
            resetPasswordToken,
            resetPasswordExpires
        }, { new: true });

        if (!updatedUser) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found",
                    data: null
                },
                { status: 404 }
            );
        }

            const url = `${process.env.NEXTAUTH_URL}/reset-password/${resetPasswordToken}`;
            const title = "Reset Password";
            const body = `<p>Click <a href="${url}">here</a> to reset your password valid for 5 min</p>`;
            const mail = await mailSender(user.email, title, body);
            if (mail) {
                return NextResponse.json(
                    {
                        success: true,
                        message: "Reset password mail sent",
                        data: null
                    }
                );
            }
            return NextResponse.json(
                {
                    success: false,
                    message: "Something went wrong",
                    data: null
                },
                { status: 500 }
            );

    } catch (e) {
        console.error('Forgot password error', e);
        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
                data: null
            },
            { status: 500 }
        );
    }
}




// Reset password. The conditional update makes each reset token single-use.
export async function PUT(request) {
    try {
        const body = await request.json();
        const token = typeof body?.token === "string" ? body.token.trim() : "";
        const password = typeof body?.password === "string" ? body.password : "";
        const confirmPassword = typeof body?.confirmPassword === "string" ? body.confirmPassword : "";

        if (!token || !password || !confirmPassword) {
            return NextResponse.json(
                { success: false, message: "Please fill all the fields", data: null },
                { status: 400 }
            );
        }
        if (!/^[a-f0-9]{40}$/i.test(token)) {
            return NextResponse.json(
                { success: false, message: "This reset link is invalid or has expired.", data: null },
                { status: 400 }
            );
        }
        if (password.length < 8) {
            return NextResponse.json(
                { success: false, message: "Password must be at least 8 characters.", data: null },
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
            message: "Password updated successfully",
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
