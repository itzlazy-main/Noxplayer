"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { redirect, useParams } from "next/navigation";
import { FiArrowLeft, FiDisc, FiMusic, FiHeadphones, FiClock } from "react-icons/fi";
import SongsList from "@/components/SongsList";
import BulkDownloadButton from "@/components/BulkDownloadButton";
import { getSongData } from "@/services/dataAPI";
import { getSinglePlaylist } from "@/services/playlistApi";

const getCover = (song) => {
  const image = song?.image;
  if (Array.isArray(image)) return image[2]?.url || image[1]?.url || image[0]?.url || "";
  return typeof image === "string" ? image : "";
};

const PlaylistPage = ({ params }) => {
  const routeParams = useParams();
  const playlistId = routeParams?.playlistId || params?.playlistId;
  const [loading, setLoading] = useState(true);
  const [songs, setSongs] = useState([]);
  const [playlist, setPlaylist] = useState({});
  const { status } = useSession();

  useEffect(() => {
    let active = true;
    const fetchPlaylist = async () => {
      if (!playlistId) return;
      setLoading(true);
      try {
        const res = await getSinglePlaylist(playlistId);
        if (!active) return;
        if (res?.success === true) {
          setPlaylist(res.data || {});
          if (res.data?.songs?.length) {
            const resolvedSongs = await getSongData(res.data.songs);
            if (active) setSongs(resolvedSongs?.reverse() || []);
          } else {
            setSongs([]);
          }
        }
      } catch (error) {
        console.error("Unable to load playlist", error);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchPlaylist();
    return () => { active = false; };
  }, [playlistId]);

  if (status === "loading") {
    return <div className="min-h-[65vh] flex items-center justify-center"><span className="loader" /></div>;
  }
  if (status === "unauthenticated") redirect("/login");

  const coverImages = songs.map(getCover).filter(Boolean).slice(0, 4);
  return (
    <main className="nox-user-playlist">
      <Link href="/" className="nox-playlist-back"><FiArrowLeft size={15} /> Back to listening</Link>

      <section className="nox-user-playlist-hero">
        <div className="nox-user-playlist-art" aria-label="Playlist artwork">
          {coverImages.length ? (
            <div className="nox-playlist-collage">
              {coverImages.map((src, index) => <img key={src + index} src={src} alt="" />)}
            </div>
          ) : (
            <div className="nox-playlist-placeholder"><FiDisc size={68} strokeWidth={1.15} /><span>NOX MIX</span></div>
          )}
          <span className="nox-playlist-art-glint" />
        </div>
        <div className="nox-user-playlist-copy">
          <span className="nox-playlist-eyebrow"><FiMusic size={12} /> YOUR PERSONAL COLLECTION</span>
          <h1>{playlist?.name || "Your playlist"}</h1>
          <p>A collection of tracks picked by you. Keep the music close.</p>
          <div className="nox-playlist-meta"><span><FiHeadphones size={13} /> {songs.length} {songs.length === 1 ? "track" : "tracks"}</span><span><FiClock size={13} /> Personal playlist</span></div>
          {songs.length > 0 && <div className="mt-6"><BulkDownloadButton songList={{ name: playlist?.name || "Playlist", songs }} /></div>}
        </div>
        <div className="nox-playlist-orbit nox-playlist-orbit-one" /><div className="nox-playlist-orbit nox-playlist-orbit-two" />
      </section>

      <section className="nox-user-playlist-tracks">
        <div className="nox-playlist-section-heading"><div><span>THE LINEUP</span><h2>Tracks</h2></div><span>{loading ? "LOADING…" : `${songs.length} TRACKS`}</span></div>
        {songs.length === 0 && !loading ? (
          <div className="nox-playlist-empty-state"><FiMusic size={28} /><h3>This playlist is waiting for its first track.</h3><p>Add songs while exploring NOXPLAYER and they’ll show up here.</p></div>
        ) : (
          <SongsList SongData={songs} loading={loading} playlistID={playlist?._id} isUserPlaylist={true} setSongs={setSongs} />
        )}
      </section>
    </main>
  );
};

export default PlaylistPage;
