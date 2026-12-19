"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";

const HISTORY_LIMIT = 30;

export default function SongsHistory() {
  const { activeSong } = useSelector((state) => state.player);

  useEffect(() => {
    if (!activeSong?.id || !activeSong?.name) return;

    try {
      const stored = JSON.parse(localStorage.getItem("songHistory") || "[]");
      const previous = Array.isArray(stored) ? stored : [];
      const withoutCurrent = previous.filter((song) => song?.id !== activeSong.id);
      const nextHistory = [activeSong, ...withoutCurrent].slice(0, HISTORY_LIMIT);
      localStorage.setItem("songHistory", JSON.stringify(nextHistory));
      window.dispatchEvent(new CustomEvent("nox:history-updated", { detail: nextHistory }));
    } catch (error) {
      console.warn("Could not update listening history:", error);
    }
  }, [activeSong]);

  return null;
}
