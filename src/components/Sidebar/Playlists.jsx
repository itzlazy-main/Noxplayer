"use client";
import React, { useState, useEffect } from "react";
import { FaPlus } from "react-icons/fa";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FiMusic } from "react-icons/fi";
import Link from "next/link";
import PlaylistModal from "./PlaylistModal";
import { deletePlaylist, getUserPlaylists } from "@/services/playlistApi";
import { toast } from "react-hot-toast";

function playlistArtwork(playlist) {
  const seed = String(playlist?._id || playlist?.name || "nox");
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) hash = (hash * 31 + seed.charCodeAt(index)) | 0;
  const hue = Math.abs(hash) % 360;
  const hue2 = (hue + 42 + (Math.abs(hash) % 55)) % 360;
  return {
    background: `linear-gradient(145deg, hsl(${hue} 38% 32%), hsl(${hue2} 42% 11%))`,
    boxShadow: `inset 0 0 18px hsl(${hue2} 65% 65% / .14)`,
  };
}

const Playlists = ({ setShowNav }) => {
  const [show, setShow] = useState(false);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const getPlaylists = async () => {
      const res = await getUserPlaylists();
      if (res?.success === true) setPlaylists(res?.data?.playlists || []);
    };
    getPlaylists();
  }, [show]);

  const handleDelete = async (id, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    const res = await deletePlaylist(id);
    if (res?.success === true) {
      toast.success("Playlist deleted");
      setPlaylists((prev) => prev.filter((p) => p._id !== id));
    } else {
      toast.error(res?.message || "Failed to delete");
    }
  };

  return (
    <div className="py-4">
      <div className="flex items-center justify-between px-5 py-2">
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-[.24em] text-[#91a096]">Your collection</span>
          <span className="block mt-1 text-sm font-semibold text-[#e8eee9]">Playlists <span className="ml-1 text-[10px] font-medium text-[#748278]">{playlists.length}</span></span>
        </div>
        <button type="button" onClick={() => setShow(true)} className="nox-create-playlist" title="Create playlist">
          <FaPlus size={10} /><span>New</span>
        </button>
      </div>

      <div className="flex flex-col gap-1.5 max-h-64 overflow-y-auto hideScrollBar px-3 mt-3">
        {playlists.length > 0 ? playlists.map((playlist) => {
          const artworkStyle = playlistArtwork(playlist);
          const initials = String(playlist?.name || "N").trim().slice(0, 1).toUpperCase();
          return (
            <div key={playlist._id} className="nox-playlist-row group">
              <Link href={`/myPlaylists/${playlist._id}`} onClick={() => setShowNav(false)} className="flex items-center gap-3 min-w-0 flex-1">
                <span className="playlist-art" style={artworkStyle} aria-hidden="true"><span className="font-display text-sm font-extrabold text-white">{initials}</span></span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-[#e2e9e3] truncate">{playlist.name}</span>
                  <span className="block mt-0.5 text-[10px] text-[#829087]">Personal mix</span>
                </span>
              </Link>
              <button type="button" onClick={(e) => handleDelete(playlist._id, e)} className="nox-playlist-delete" title="Delete playlist" aria-label={`Delete ${playlist.name}`}>
                <MdOutlineDeleteOutline size={17} />
              </button>
            </div>
          );
        }) : (
          <div className="nox-empty-playlists">
            <span className="playlist-art playlist-art--empty"><FiMusic size={18} /></span>
            <div><p className="text-xs font-semibold text-[#dce5de]">Nothing saved yet</p><p className="mt-1 text-[10px] text-[#849188]">Make a playlist for every mood.</p></div>
            <button type="button" onClick={() => setShow(true)} aria-label="Create your first playlist" className="ml-auto text-[#b7dfc1] hover:text-white"><FaPlus size={13} /></button>
          </div>
        )}
      </div>
      <PlaylistModal show={show} setShow={setShow} />
    </div>
  );
};

export default Playlists;
