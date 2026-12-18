"use client";
import SongsList from "@/components/SongsList";
import BulkDownloadButton from "@/components/BulkDownloadButton";
import { getFavourite, getSongData } from "@/services/dataAPI";
import React, { useEffect } from "react";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

const page = () => {
  const [favouriteSongs, setFavouriteSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { status } = useSession();

  useEffect(() => {
    const fetchFavorites = async () => {
      setLoading(true);
      const res = await getFavourite();
      if (res?.length > 0) {
        const favorites = await getSongData(res);
        setFavouriteSongs(favorites?.reverse());
      }
      setLoading(false);
    };
    fetchFavorites();
  }, []);

  // redirect if user is authenticated
  if (status === "loading") {
    return (
      <div className=" w-screen h-screen flex justify-center items-center">
        <span className="loader"></span>
      </div>
    );
  }
  if (status === "unauthenticated") {
    redirect("/login");
  }
  return (
    <div className="nox-library-page mx-auto relative flex flex-col w-11/12 max-w-6xl text-white min-h-screen pt-8 pb-32">
      <div className="border-b border-white/10 pb-7 mt-5"><span className="text-[10px] tracking-[.3em] font-bold text-[#9acba7]">YOUR PERSONAL COLLECTION</span><h1 className="text-4xl sm:text-6xl font-bold tracking-tight mt-3">Saved tracks<span className="text-[#9acba7]">.</span></h1><p className="text-sm text-gray-400 mt-2">The music you want to come back to.</p></div>
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-wide">FAVOURITES <span className="text-sm font-normal text-gray-500">/ Songs</span></h2>
        {favouriteSongs?.length > 0 && (
          <div className="self-start sm:self-auto">
            <BulkDownloadButton songList={favouriteSongs} />
          </div>
        )}
      </div>
      {favouriteSongs?.length <= 0 && loading === false ? (
        <div className="nox-empty-state mt-10 rounded-2xl border border-white/10 bg-[#101713] p-8"><p className="text-lg font-semibold">Your collection is waiting.</p><p className="text-sm text-gray-400 mt-2">Save a track while listening and it will appear here.</p></div>
      ) : (
        <SongsList SongData={favouriteSongs} loading={loading} />
      )}
    </div>
  );
};

export default page;
