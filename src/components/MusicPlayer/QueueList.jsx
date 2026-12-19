"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { moveQueueSong, nextSong, playPause, removeQueueSong } from "@/redux/features/playerSlice";
import { FiArrowDown, FiArrowUp, FiGripVertical, FiPlay, FiX } from "react-icons/fi";

const artistLabel = (song) => {
  if (typeof song?.artists === "string") return song.artists;
  const artists = Array.isArray(song?.artists?.primary)
    ? song.artists.primary
    : Array.isArray(song?.artists) ? song.artists : [];
  return artists.map((artist) => typeof artist === "string" ? artist : artist?.name).filter(Boolean).join(", ") || song?.primaryArtists || "Unknown artist";
};

export default function QueueList() {
  const dispatch = useDispatch();
  const { currentSongs = [], currentIndex = 0 } = useSelector((state) => state.player || {});
  const [dragIndex, setDragIndex] = useState(null);

  const playAt = (index) => {
    dispatch(nextSong(index));
    dispatch(playPause(true));
  };

  const move = (from, to) => {
    if (to < 0 || to >= currentSongs.length) return;
    dispatch(moveQueueSong({ from, to }));
  };

  if (!currentSongs.length) {
    return <div className="flex flex-1 items-center justify-center py-12 text-center text-sm text-white/50">Your queue is empty. Play an album, playlist or search result to get started.</div>;
  }

  return (
    <div className="flex flex-col gap-1 pb-3" aria-label="Playback queue">
      <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[.16em] text-white/45">
        Playing · {currentSongs.length} {currentSongs.length === 1 ? "track" : "tracks"}
      </div>
      {currentSongs.map((song, index) => {
        const active = index === currentIndex;
        const image = song?.image?.[1]?.url || song?.image?.[0]?.url || "";
        return (
          <div
            key={`${song?.id || song?.name || "track"}-${index}`}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              if (dragIndex !== null) move(dragIndex, index);
              setDragIndex(null);
            }}
            onDragEnd={() => setDragIndex(null)}
            className={`group flex items-center gap-2 rounded-xl border px-2 py-2 transition-colors ${active ? "border-[#00e6e6]/30 bg-[#00e6e6]/10" : "border-transparent hover:border-white/10 hover:bg-white/[.06]"} ${dragIndex === index ? "opacity-40" : ""}`}
          >
            <span className="w-5 shrink-0 text-center text-[11px] text-white/35">{active ? "♪" : index + 1}</span>
            <img src={image} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-white/10 object-cover" />
            <button type="button" onClick={() => playAt(index)} className="min-w-0 flex-1 text-left" aria-label={`Play ${song?.name || "track"}`}>
              <span className={`block truncate text-sm font-medium ${active ? "text-[#00e6e6]" : "text-white"}`}>{song?.name || song?.title || "Unknown track"}</span>
              <span className="block truncate text-xs text-white/45">{artistLabel(song)}</span>
            </button>
            <div className="flex shrink-0 items-center gap-0.5 opacity-70 transition-opacity group-hover:opacity-100">
              <button type="button" onClick={() => move(index, index - 1)} disabled={index === 0 || active} aria-label="Move track up" title="Move up" className="rounded-md p-2 text-white/65 hover:bg-white/10 hover:text-white disabled:opacity-20"><FiArrowUp size={14}/></button>
              <button type="button" onClick={() => move(index, index + 1)} disabled={index === currentSongs.length - 1 || active} aria-label="Move track down" title="Move down" className="rounded-md p-2 text-white/65 hover:bg-white/10 hover:text-white disabled:opacity-20"><FiArrowDown size={14}/></button>
              <button type="button" onClick={() => dispatch(removeQueueSong(index))} disabled={active} aria-label="Remove track from queue" title="Remove from queue" className="rounded-md p-2 text-white/55 hover:bg-red-400/10 hover:text-red-300 disabled:opacity-20"><FiX size={15}/></button>
              <FiGripVertical className="hidden text-white/25 sm:block" size={15}/>
            </div>
          </div>
        );
      })}
      <p className="px-3 pt-2 text-[11px] text-white/35">Drag tracks to reorder. The currently playing track stays in place.</p>
    </div>
  );
}
