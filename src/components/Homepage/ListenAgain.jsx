"use client";

import ListenAgainCard from "../ListenAgainCard";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setAutoAdd } from "@/redux/features/playerSlice";

const readHistory = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("songHistory") || "[]");
    return Array.isArray(parsed) ? parsed.filter((song) => song?.id) : [];
  } catch {
    return [];
  }
};

const ListenAgain = () => {
  const [songHistory, setSongHistory] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const refreshHistory = (event) => {
      setSongHistory(Array.isArray(event?.detail) ? event.detail : readHistory());
    };

    refreshHistory();
    window.addEventListener("nox:history-updated", refreshHistory);
    window.addEventListener("storage", refreshHistory);

    try {
      dispatch(setAutoAdd(localStorage.getItem("autoAdd") === "true"));
    } catch {
      dispatch(setAutoAdd(false));
    }

    return () => {
      window.removeEventListener("nox:history-updated", refreshHistory);
      window.removeEventListener("storage", refreshHistory);
    };
  }, [dispatch]);

  return (
    <div>
      {songHistory.length > 0 && (
        <section aria-label="Listen again">
          <h2 className="text-white mt-4 text-2xl lg:text-3xl font-semibold mb-4">
            Listen Again
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-10">
            {songHistory.slice(0, 12).map((song, index) => (
              <ListenAgainCard
                key={song.id}
                song={song}
                SongData={songHistory}
                index={index}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ListenAgain;
