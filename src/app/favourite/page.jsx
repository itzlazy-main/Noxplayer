"use client";

import SongsList from "@/components/SongsList";
import BulkDownloadButton from "@/components/BulkDownloadButton";
import { getFavourite, getSongData } from "@/services/dataAPI";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function FavouritePage() {
  const [favouriteSongs, setFavouriteSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const { status } = useSession();

  useEffect(() => {
    if (status !== "authenticated") {
      if (status === "unauthenticated") setLoading(false);
      return;
    }

    let active = true;

    const fetchFavorites = async () => {
      setLoading(true);
      setLoadError(false);

      try {
        const ids = await getFavourite();
        if (!active) return;

        if (!Array.isArray(ids) || ids.length === 0) {
          setFavouriteSongs([]);
          return;
        }

        const resolved = await getSongData(ids);
        if (!active) return;

        setFavouriteSongs(Array.isArray(resolved) ? resolved.reverse() : []);
      } catch (error) {
        console.error("Unable to load favourite tracks:", error);
        if (active) {
          setFavouriteSongs([]);
          setLoadError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchFavorites();

    return () => {
      active = false;
    };
  }, [status]);

  if (status === "loading") {
    return (
      <div className="w-screen h-screen flex justify-center items-center">
        <span className="loader" />
      </div>
    );
  }

  if (status === "unauthenticated") redirect("/login");

  return (
    <main className="nox-library-page mx-auto relative flex flex-col w-11/12 max-w-6xl text-white min-h-screen pt-8 pb-32">
      <header className="border-b border-white/10 pb-7 mt-5">
        <span className="text-[10px] tracking-[.3em] font-bold text-[#9acba7]">
          YOUR PERSONAL COLLECTION
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mt-3">
          Saved tracks<span className="text-[#9acba7]">.</span>
        </h1>
        <p className="text-sm text-gray-400 mt-2">
          The music you want to come back to.
        </p>
      </header>

      <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-wide">
          FAVOURITES <span className="text-sm font-normal text-gray-500">/ Songs</span>
        </h2>
        {favouriteSongs.length > 0 && (
          <div className="self-start sm:self-auto">
            <BulkDownloadButton songList={favouriteSongs} />
          </div>
        )}
      </div>

      {loadError && !loading && (
        <div className="nox-empty-state mt-8 rounded-2xl border border-white/10 bg-[#101713] p-6" role="alert">
          <p className="font-semibold">Your favourites could not be loaded.</p>
          <p className="text-sm text-gray-400 mt-2">
            Check your connection and reload the page to try again.
          </p>
        </div>
      )}

      {!loadError && favouriteSongs.length === 0 && !loading ? (
        <div className="nox-empty-state mt-10 rounded-2xl border border-white/10 bg-[#101713] p-8">
          <p className="text-lg font-semibold">Your collection is waiting.</p>
          <p className="text-sm text-gray-400 mt-2">
            Save a track while listening and it will appear here.
          </p>
        </div>
      ) : (
        <SongsList SongData={favouriteSongs} loading={loading} />
      )}
    </main>
  );
}
