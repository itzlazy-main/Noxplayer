"use client";
import SwiperLayout from "@/components/Homepage/Swiper";
import SongCard from "@/components/Homepage/SongCard";
import { getSearchedData, getSongData } from "@/services/dataAPI";
import React, { useEffect } from "react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { SwiperSlide } from "swiper/react";
import { BsPlayFill } from "react-icons/bs";
import { useDispatch } from "react-redux";
import {
  playPause,
  setActiveSong,
  setFullScreen,
} from "@/redux/features/playerSlice";
import Image from "next/image";
import Link from "next/link";
import SongListSkeleton from "@/components/SongListSkeleton";
import { setProgress } from "@/redux/features/loadingBarSlice";
import { useParams } from "next/navigation";

const page = ({ params }) => {
  const routeParams = useParams();
  const rawQuery = routeParams?.query || params?.query || "";
  const dispatch = useDispatch();
  const [query, setQuery] = useState(rawQuery);
  const [searchedData, setSearchedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchError, setSearchError] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Songs", "Albums", "Artists", "Playlists"];
  const { currentSongs } = useSelector((state) => state.player);

  useEffect(() => {
    if (rawQuery && rawQuery !== query) {
      setQuery(rawQuery);
    }
  }, [rawQuery]);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      setLoading(true);
      setSearchError(false);
      dispatch(setProgress(70));
      try {
        const response = await getSearchedData(query);
        if (cancelled) return;
        setSearchedData(response);
        setSearchError(!response);
      } catch (error) {
        if (!cancelled) {
          setSearchedData(null);
          setSearchError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          dispatch(setProgress(100));
        }
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [query]);

  const handlePlayClick = async (song) => {
    if (song?.type !== "song" || !song?.id) return;

    try {
      const data = await getSongData(song.id);
      const songData = Array.isArray(data) ? data[0] : data;
      if (!songData?.id) throw new Error("Track details are unavailable.");

      const existingIndex = currentSongs?.findIndex((item) => item?.id === songData.id) ?? -1;
      dispatch(setActiveSong({
        song: songData,
        data: existingIndex >= 0 ? currentSongs : [...(currentSongs || []), songData],
        i: existingIndex >= 0 ? existingIndex : (currentSongs?.length || 0),
      }));
      dispatch(playPause(true));
    } catch (error) {
      console.error("Unable to play search result:", error);
    }
  };

  const songResults = Array.isArray(searchedData?.songs?.results)
    ? searchedData.songs.results
    : Array.isArray(searchedData?.songs)
    ? searchedData.songs
    : [];

  const albumResults = Array.isArray(searchedData?.albums?.results)
    ? searchedData.albums.results
    : Array.isArray(searchedData?.albums)
    ? searchedData.albums
    : [];

  const artistResults = Array.isArray(searchedData?.artists?.results)
    ? searchedData.artists.results
    : Array.isArray(searchedData?.artists)
    ? searchedData.artists
    : [];

  const playlistResults = Array.isArray(searchedData?.playlists?.results)
    ? searchedData.playlists.results
    : Array.isArray(searchedData?.playlists)
    ? searchedData.playlists
    : [];
  let displayQuery = query || "";
  try {
    displayQuery = decodeURIComponent(displayQuery).replaceAll("%20", " ");
  } catch {
    // Keep the raw route value if it contains malformed percent encoding.
  }

  return (
    <main className="nox-search-page">
      <div className="nox-search-shell w-11/12 m-auto mt-16">
        <div className="nox-search-content mt-10 text-gray-200" data-active-filter={activeFilter.toLowerCase()}>
          <header className="nox-search-heading">
            <span className="nox-section-label">DISCOVER SOMETHING NEW</span>
            <h1>Results for <em>“{displayQuery}”</em></h1>
            <p>Tracks, artists, albums and playlists picked from your search.</p>
          </header>
          <nav className="nox-search-filters" aria-label="Filter search results">
            {filters.map((filter) => (
              <button key={filter} type="button" className={`nox-search-filter ${activeFilter === filter ? "is-active" : ""}`} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>
            ))}
          </nav>
          {(activeFilter === "All" || activeFilter === "Songs") && <section data-search-category="songs" className="nox-search-section mt-10 text-gray-200">
            <h2 className="text-lg lg:text-4xl font-semibold">Songs <span> / TRACKS</span></h2>
            {loading ? (
              <SongListSkeleton />
            ) : songResults.length > 0 ? (
              <div className="mt-5">
                {songResults.map((song, index) => (
                  <div
                    key={song?.id || index}
                    onClick={() => {
                      handlePlayClick(song);
                    }}
                    className="flex items-center  mt-5 cursor-pointer group border-b-[1px] border-gray-400 justify-between"
                  >
                    <div className="flex items-center gap-5">
                      <div className=" relative">
                        <img
                          src={song?.image?.[2]?.url || song?.image?.[1]?.url || song?.image?.[0]?.url || ""}
                          alt={song?.title || song?.name}
                          width={50}
                          height={50}
                          className="mb-3 rounded object-cover"
                        />
                        <BsPlayFill
                          size={25}
                          className=" group-hover:block hidden absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-200"
                        />
                      </div>
                      <div className="w-32 lg:w-80">
                        <p className="text-sm lg:text-lg font-semibold truncate">
                          {(song?.title || song?.name)
                            ?.replace("&#039;", "'")
                            ?.replace("&amp;", "&")}
                        </p>
                      </div>
                    </div>
                    <div className="hidden lg:block max-w-56">
                      {song?.primaryArtists && (
                        <p className="text-gray-400 truncate">
                          By: {song?.primaryArtists}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 mt-2">{searchError ? "Search service is temporarily unavailable. Please try again." : "No songs found"}</p>
            )}
          </section>}

          {(activeFilter === "All" || activeFilter === "Albums") && <section data-search-category="albums" className="nox-search-section mt-10 text-gray-200">
            <SwiperLayout title={"Albums"}>
              {albumResults.map((album, index) => (
                <SwiperSlide key={album?.id || index}>
                  <SongCard song={album} />
                </SwiperSlide>
              ))}
            </SwiperLayout>
          </section>}
          {(activeFilter === "All" || activeFilter === "Artists") && <section data-search-category="artists" className="nox-search-section mt-10 text-gray-200">
            <SwiperLayout title={"Artists"}>
              {artistResults.map((artist, index) => (
                <SwiperSlide key={artist?.id || index}>
                  <Link href={`/artist/${artist?.id}`}>
                    <div className=" flex flex-col justify-center items-center">
                      <img
                        src={artist?.image?.[2]?.url || artist?.image?.[1]?.url || artist?.image?.[0]?.url || ""}
                        alt={artist?.name || artist?.title}
                        width={200}
                        height={200}
                        className="rounded-full w-32 h-32 lg:w-48 lg:h-48 object-cover"
                      />
                      <p className="lg:text-base lg:w-44 w-24 text-center text-xs font-semibold mt-3 truncate">
                        {(artist?.title || artist?.name)?.replace("&amp;", "&")}
                      </p>
                      <div>
                        {artist?.description && (
                          <p className="text-gray-400 truncate text-[8px] lg:text-xs">
                            {artist?.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </SwiperLayout>
          </section>}
          {(activeFilter === "All" || activeFilter === "Playlists") && <section data-search-category="playlists" className="nox-search-section mt-10 text-gray-200">
            <SwiperLayout title={"Playlists"}>
              {playlistResults.map((playlist, index) => (
                <SwiperSlide key={playlist?.id || index}>
                  <SongCard song={playlist} />
                </SwiperSlide>
              ))}
            </SwiperLayout>
          </section>}
        </div>
      </div>
    </main>
  );
};

export default page;
