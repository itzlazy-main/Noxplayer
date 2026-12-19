"use client";
import React, { memo, useState } from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import PlayPause from "../PlayPause";
import {
  playPause,
  setActiveSong,
  setFullScreen,
} from "../../redux/features/playerSlice";
import { getRecommendedSongs, getSongData } from "@/services/dataAPI";
import { useSelector } from "react-redux";
import { FiDisc, FiLayers } from "react-icons/fi";
import ArtworkImage from "../ArtworkImage";

const SongCard = ({ song, isPlaying, activeSong }) => {
  const [loading, setLoading] = useState(false);
  const { currentSongs, autoAdd } = useSelector((state) => state.player);

  const dispatch = useDispatch();

  const handlePauseClick = () => {
    if (song?.type === "song") {
      dispatch(playPause(false));
    }
  };

  const handlePlayClick = async () => {
    if (song?.type !== "song" || !song?.id || loading) return;

    setLoading(true);
    try {
      const data = await getSongData(song.id);
      const songData = Array.isArray(data) ? data[0] : data;
      if (!songData?.id) {
        throw new Error("Track details are unavailable.");
      }

      const existingIndex = currentSongs?.findIndex(
        (item) => item?.id === songData.id
      ) ?? -1;

      let recommendedSongs = [];
      if (autoAdd) {
        const recommendations = await getRecommendedSongs(
          songData?.primaryArtistsId ||
            songData?.artists?.primary?.[0]?.id ||
            songData.id,
          songData.id
        );
        recommendedSongs = Array.isArray(recommendations)
          ? recommendations.filter(
              (recommended) =>
                recommended?.id &&
                recommended.id !== songData.id &&
                !currentSongs?.some((item) => item?.id === recommended.id)
            )
          : [];
      }

      const nextQueue =
        existingIndex >= 0
          ? currentSongs
          : [...(currentSongs || []), songData, ...recommendedSongs];

      dispatch(
        setActiveSong({
          song: songData,
          data: nextQueue,
          i: existingIndex >= 0 ? existingIndex : nextQueue.length - recommendedSongs.length - 1,
        })
      );
      dispatch(playPause(true));
    } catch (error) {
      console.error("Unable to start track playback:", error);
    } finally {
      setLoading(false);
    }
  };

  const artistDisplay =
    (Array.isArray(song?.artists?.primary) &&
      song.artists.primary.length > 0 &&
      song.artists.primary.map((artist) => artist?.name).join(", ")) ||
    (Array.isArray(song?.artists) &&
      song.artists.length > 0 &&
      song.artists.map((artist) => artist?.name).join(", ")) ||
    (Array.isArray(song?.artists?.all) &&
      song.artists.all.length > 0 &&
      song.artists.all.map((artist) => artist?.name).join(", ")) ||
    (song?.subtitle != "JioSaavn" && song?.subtitle) ||
    "";

  const cardHref =
    song?.type === "album"
      ? `/album/${song?.id}`
      : song?.type === "playlist"
      ? `/playlist/${song?.id}`
      : null;

  const cardBody = (
    <>
      <div className="relative w-full lg:h-[178px] group">
        {song?.type === "album" && <span className="nox-card-type nox-card-type--album" aria-label="Album" title="Album"><FiDisc size={15} /><span>ALBUM</span></span>}
        {song?.type === "playlist" && <span className="nox-card-type nox-card-type--playlist" aria-label="Playlist" title="Playlist"><FiLayers size={15} /><span>PLAYLIST</span></span>}
        <div
          className={`absolute inset-0 p-2 justify-center items-center bg-black bg-opacity-0 group-hover:flex ${
            activeSong?.id === song?.id
              ? "hover:flex hover:bg-black hover:bg-opacity-70"
              : "hidden"
          }`}
        >
          <PlayPause
            isPlaying={isPlaying}
            activeSong={activeSong}
            song={song}
            loading={loading}
            handlePause={handlePauseClick}
            handlePlay={handlePlayClick}
          />
        </div>
        <ArtworkImage
          item={song}
          kind={song?.type === "album" ? "album" : song?.type === "playlist" ? "playlist" : "song"}
          width={200}
          height={200}
          className="w-full h-full rounded-xl object-cover"
        />
      </div>

      <div className=" mt-2 lg:mt-4 flex flex-col">
        <p
          className={`font-semibold text-xs lg:text-sm text-white truncate w-full ${
            song?.subtitle === "JioSaavn" ? "text-center" : ""
          }`}
        >
          {song?.name?.replaceAll("&#039;", "'")?.replaceAll("&amp;", "&") ||
            song?.title}
        </p>
        <p className="text-[9px] lg:text-xs truncate text-gray-300 mt-1">
          {artistDisplay}
        </p>
      </div>
    </>
  );

  return (
    <div
      key={song?.id}
      className="flex flex-col xl:w-[205px] p-2 bg-white/5 bg-opacity-80 backdrop-blur-sm rounded-lg cursor-pointer"
    >
      {cardHref ? <Link href={cardHref}>{cardBody}</Link> : <div>{cardBody}</div>}
    </div>
  );
};

export default memo(
  SongCard,
  (prev, next) =>
    prev.song === next.song &&
    prev.activeSong === next.activeSong &&
    prev.isPlaying === next.isPlaying
);
