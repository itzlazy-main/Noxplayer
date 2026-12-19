import { NextResponse } from "next/server";
import Playlist from "@/models/Playlist";
import auth from "@/utils/auth";

function songIdentity(value) {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (!value || typeof value !== "object") return "";
  return String(
    value.id ||
    value.songId ||
    value.encodeId ||
    value.url ||
    value.downloadUrl?.[0]?.url ||
    ""
  );
}

function sameSong(left, right) {
  const leftId = songIdentity(left);
  const rightId = songIdentity(right);
  if (leftId && rightId) return leftId === rightId;
  try {
    return JSON.stringify(left) === JSON.stringify(right);
  } catch {
    return false;
  }
}

function response(success, message, data = null, status = 200) {
  return NextResponse.json({ success, message, data }, { status });
}

// Add a song to a playlist owned by the signed-in user.
export async function POST(request) {
  try {
    const user = await auth(request);
    if (!user) return response(false, "User not logged in", null, 401);

    const { playlistID, song } = await request.json();
    if (!playlistID || !song) {
      return response(false, "Playlist and song are required", null, 400);
    }

    const playlist = await Playlist.findById(playlistID);
    if (!playlist) return response(false, "Playlist not found", null, 404);
    if (playlist.user.toString() !== user._id.toString()) {
      return response(false, "Unauthorized", null, 403);
    }

    const songs = Array.isArray(playlist.songs) ? playlist.songs : [];
    if (songs.some((item) => sameSong(item, song))) {
      return response(false, "Song already exists in playlist", null, 409);
    }

    playlist.songs.push(song);
    await playlist.save();
    return response(true, "Song added to playlist", playlist.songs);
  } catch (error) {
    console.error("Add playlist song failed:", error);
    return response(false, "Something went wrong", null, 500);
  }
}

// Remove a song from a playlist owned by the signed-in user.
export async function DELETE(request) {
  try {
    const user = await auth(request);
    if (!user) return response(false, "User not logged in", null, 401);

    const { playlistID, song } = await request.json();
    if (!playlistID || !song) {
      return response(false, "Playlist and song are required", null, 400);
    }

    const playlist = await Playlist.findById(playlistID);
    if (!playlist) return response(false, "Playlist not found", null, 404);
    if (playlist.user.toString() !== user._id.toString()) {
      return response(false, "Unauthorized", null, 403);
    }

    const songs = Array.isArray(playlist.songs) ? playlist.songs : [];
    const songIndex = songs.findIndex((item) => sameSong(item, song));
    if (songIndex === -1) {
      return response(false, "Song does not exist in playlist", null, 404);
    }

    playlist.songs.splice(songIndex, 1);
    await playlist.save();
    return response(true, "Song removed from playlist", playlist.songs);
  } catch (error) {
    console.error("Delete playlist song failed:", error);
    return response(false, "Something went wrong", null, 500);
  }
}

// Get songs from a playlist owned by the signed-in user.
export async function GET(request) {
  try {
    const user = await auth(request);
    if (!user) return response(false, "User not logged in", null, 401);

    const playlistID = new URL(request.url).searchParams.get("playlist");
    if (!playlistID) return response(false, "Playlist id is required", null, 400);

    const playlist = await Playlist.findById(playlistID);
    if (!playlist) return response(false, "Playlist not found", null, 404);
    if (playlist.user.toString() !== user._id.toString()) {
      return response(false, "Unauthorized", null, 403);
    }

    return response(true, "Songs of playlist", playlist);
  } catch (error) {
    console.error("Get playlist songs failed:", error);
    return response(false, "Something went wrong", null, 500);
  }
}
