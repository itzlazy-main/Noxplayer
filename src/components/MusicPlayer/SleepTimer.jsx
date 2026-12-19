"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { FiClock, FiX } from "react-icons/fi";
import { playPause } from "@/redux/features/playerSlice";

const PRESETS = [5, 10, 15, 30, 45, 60];
const currentTimeMs = () => Date.now();

export default function SleepTimer({ appTime = 0, duration = 0, activeSongId }) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [endsAt, setEndsAt] = useState(null);
  const [endOfTrack, setEndOfTrack] = useState(false);
  const [endTrackSongId, setEndTrackSongId] = useState(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    setNow(currentTimeMs());
    if (!endsAt) return undefined;
    const interval = window.setInterval(() => setNow(currentTimeMs()), 1000);
    return () => window.clearInterval(interval);
  }, [endsAt]);

  useEffect(() => {
    if (!endsAt || now < endsAt) return;
    dispatch(playPause(false));
    setEndsAt(null);
  }, [dispatch, endsAt, now]);

  useEffect(() => {
    if (!endOfTrack) return;
    if (endTrackSongId && activeSongId !== endTrackSongId) {
      setEndOfTrack(false);
      setEndTrackSongId(null);
      return;
    }
    if (!duration || appTime < duration - 0.35) return;
    dispatch(playPause(false));
    setEndOfTrack(false);
    setEndTrackSongId(null);
  }, [activeSongId, appTime, dispatch, duration, endOfTrack, endTrackSongId]);

  const remaining = useMemo(() => endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : 0, [endsAt, now]);
  const label = endsAt
    ? Math.floor(remaining / 60) + ":" + String(remaining % 60).padStart(2, "0")
    : endOfTrack ? "End of track" : "Sleep timer";

  const startTimer = (minutes) => {
    setEndOfTrack(false);
    setEndTrackSongId(null);
    const timestamp = currentTimeMs();
    setEndsAt(timestamp + minutes * 60 * 1000);
    setNow(timestamp);
    setOpen(false);
  };

  const stopTimer = () => {
    setEndsAt(null);
    setEndOfTrack(false);
    setEndTrackSongId(null);
    setOpen(false);
  };

  return (
    <div className="relative" onClick={(event) => event.stopPropagation()}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={"inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors " + (endsAt || endOfTrack ? "border-[#9fceaa]/50 bg-[#9fceaa]/15 text-[#c4e4cb]" : "border-white/10 text-white/70 hover:bg-white/10 hover:text-white")}
      >
        <FiClock size={14} />
        <span>{label}</span>
      </button>

      {open && (
        <div role="dialog" aria-label="Sleep timer" className="absolute bottom-full right-0 z-50 mb-3 w-56 rounded-2xl border border-white/10 bg-[#111813] p-3 text-white shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold">Sleep timer</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close sleep timer" className="rounded-lg p-1.5 text-white/55 hover:bg-white/10 hover:text-white"><FiX size={15}/></button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {PRESETS.map((minutes) => (
              <button key={minutes} type="button" onClick={() => startTimer(minutes)} className="rounded-lg border border-white/10 bg-white/[.04] px-2 py-2 text-xs hover:border-[#9fceaa]/50 hover:bg-[#9fceaa]/10">
                {minutes} min
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => { setEndsAt(null); setEndOfTrack(true); setEndTrackSongId(activeSongId || null); setOpen(false); }}
            className="mt-2 w-full rounded-lg border border-white/10 px-3 py-2 text-xs text-white/80 hover:bg-white/10"
          >
            At the end of this track
          </button>
          {(endsAt || endOfTrack) && (
            <button type="button" onClick={stopTimer} className="mt-2 w-full rounded-lg px-3 py-2 text-xs text-red-300 hover:bg-red-400/10">
              Cancel timer
            </button>
          )}
        </div>
      )}
    </div>
  );
}
