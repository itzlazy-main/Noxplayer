import { NextResponse } from "next/server";
import UserData from "@/models/UserData";
import auth from "@/utils/auth";

// Get the signed-in user's collection.
export async function GET(request) {
  try {
    const user = await auth(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not logged in", data: null },
        { status: 401 }
      );
    }

    const userData = await UserData.findById(user.userData);
    if (!userData) {
      return NextResponse.json(
        { success: false, message: "User data not found", data: null },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User data found",
      data: userData,
    });
  } catch (error) {
    console.error("Get favourites failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}

// Toggle a song in the signed-in user's favourites.
export async function POST(request) {
  try {
    const user = await auth(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not logged in", data: null },
        { status: 401 }
      );
    }

    const body = await request.json();
    const id = body && typeof body === "object" ? body.id : body;
    if (id === undefined || id === null || String(id).trim() === "") {
      return NextResponse.json(
        { success: false, message: "A song id is required", data: null },
        { status: 400 }
      );
    }

    const userData = await UserData.findById(user.userData);
    if (!userData) {
      return NextResponse.json(
        { success: false, message: "User data not found", data: null },
        { status: 404 }
      );
    }

    const songId = String(id);
    const favourites = Array.isArray(userData.favourites)
      ? userData.favourites
      : [];
    const alreadySaved = favourites.some((item) => String(item) === songId);

    userData.favourites = alreadySaved
      ? favourites.filter((item) => String(item) !== songId)
      : [...favourites, songId];

    await userData.save();
    return NextResponse.json({
      success: true,
      message: alreadySaved ? "Removed from favourites" : "Added to favourites",
      data: userData,
    });
  } catch (error) {
    console.error("Update favourites failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}
