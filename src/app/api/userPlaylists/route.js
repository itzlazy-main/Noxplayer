import { NextResponse } from "next/server";
import Playlist from "@/models/Playlist";
import UserData from "@/models/UserData";
import auth from "@/utils/auth";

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
    const name = String(body?.name || "").trim();
    if (!name) {
      return NextResponse.json(
        { success: false, message: "Playlist name is required", data: null },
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

    const playlist = await Playlist.create({ name, user: user._id });
    userData.playlists.push(playlist._id);
    await userData.save();

    return NextResponse.json(
      { success: true, message: "Playlist created", data: { playlist } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create playlist failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const user = await auth(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not logged in", data: null },
        { status: 401 }
      );
    }

    const body = await request.json();
    const playlistId = body?.playlistId;
    if (!playlistId) {
      return NextResponse.json(
        { success: false, message: "Playlist id is required", data: null },
        { status: 400 }
      );
    }

    const playlist = await Playlist.findById(playlistId);
    if (!playlist) {
      return NextResponse.json(
        { success: false, message: "Playlist not found", data: null },
        { status: 404 }
      );
    }
    if (playlist.user.toString() !== user._id.toString()) {
      return NextResponse.json(
        { success: false, message: "You are not authorized to delete this playlist", data: null },
        { status: 403 }
      );
    }

    const userData = await UserData.findById(user.userData);
    if (!userData) {
      return NextResponse.json(
        { success: false, message: "User data not found", data: null },
        { status: 404 }
      );
    }

    await Playlist.deleteOne({ _id: playlistId });
    userData.playlists = userData.playlists.filter(
      (id) => id.toString() !== playlistId.toString()
    );
    await userData.save();

    return NextResponse.json({
      success: true,
      message: "Playlist deleted",
      data: null,
    });
  } catch (error) {
    console.error("Delete playlist failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const user = await auth(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not logged in", data: null },
        { status: 401 }
      );
    }

    const userData = await UserData.findById(user.userData).populate("playlists");
    if (!userData) {
      return NextResponse.json(
        { success: false, message: "User data not found", data: null },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Playlists fetched",
      data: { playlists: userData.playlists },
    });
  } catch (error) {
    console.error("Fetch playlists failed:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong", data: null },
      { status: 500 }
    );
  }
}
