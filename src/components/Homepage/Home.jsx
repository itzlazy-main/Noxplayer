"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { homePageData } from "@/services/dataAPI";
import { SwiperSlide } from "swiper/react";
import SongCard from "./SongCard";
import { useDispatch, useSelector } from "react-redux";
import SwiperLayout from "./Swiper";
import { setProgress } from "@/redux/features/loadingBarSlice";
import SongCardSkeleton from "./SongCardSkeleton";
import { FiArrowUpRight, FiRefreshCw, FiHeadphones } from "react-icons/fi";
import SongBar from "./SongBar";
import OnlineStatus from "./OnlineStatus";
import ListenAgain from "./ListenAgain";

const Home = ({ initialData = null }) => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(false);
  const [salutation, setSalutation] = useState("Welcome back");
  const dispatch = useDispatch();
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { languages } = useSelector((state) => state.languages);
  const lastFetchedLangKeyRef = useRef(initialData ? "english" : null);

  useEffect(() => {
    const hour = new Date().getHours();
    setSalutation(hour >= 5 && hour < 12 ? "Good morning" : hour < 18 && hour >= 12 ? "Good afternoon" : "Good evening");
  }, []);

  const loadMusic = async (force = false) => {
    const langKey = (Array.isArray(languages) ? languages : []).join(",");
    if (!force && lastFetchedLangKeyRef.current === langKey && data) return;
    lastFetchedLangKeyRef.current = langKey;
    setLoading(true);
    setError(false);
    dispatch(setProgress(70));
    try {
      const result = await homePageData(languages);
      setData(result || null);
      setError(!result);
    } catch {
      setData(null);
      setError(true);
    } finally {
      setLoading(false);
      dispatch(setProgress(100));
    }
  };

  useEffect(() => { loadMusic(); }, [languages]);

  const trendingSongs = Array.isArray(data?.trending?.songs) ? data.trending.songs : [];
  const trendingAlbums = Array.isArray(data?.trending?.albums) ? data.trending.albums : [];
  const charts = Array.isArray(data?.charts) ? data.charts : [];
  const albums = Array.isArray(data?.albums) ? data.albums : [];
  const playlists = Array.isArray(data?.playlists) ? data.playlists : [];
  const hasMusic = trendingSongs.length || trendingAlbums.length || charts.length || albums.length || playlists.length;

  return (
    <main className="nox-home">
      <OnlineStatus />
      <section className="nox-hero">
        <div className="nox-hero-content">
          <div className="nox-kicker"><span className="nox-kicker-dot" /> A QUIETER WAY TO DISCOVER MUSIC</div>
          <p className="nox-greeting">{salutation}.</p>
          <h1>Find your<br /><span>own frequency.</span></h1>
          <p className="nox-hero-description">A space for the tracks you love and the ones you haven’t found yet.</p>
          <div className="nox-hero-actions">
            <Link href="/search/trending%20songs" className="nox-primary-action"><FiHeadphones /> Explore music <FiArrowUpRight /></Link>
            <Link href="/favourite" className="nox-secondary-action">Your collection</Link>
          </div>
        </div>
        <div className="nox-hero-art" aria-hidden="true">
          <div className="nox-art-ring nox-art-ring-one" /><div className="nox-art-ring nox-art-ring-two" />
          <div className="nox-art-disc"><span>n.</span></div><div className="nox-art-caption">PLAY YOUR WAY / 001</div>
        </div>
        <div className="nox-hero-index">01 <span>/</span> DISCOVER</div>
      </section>
      <div className="nox-content">
        <div className="nox-section-intro"><div><span className="nox-section-label">MADE FOR YOUR MOMENT</span><h2>Your listening space</h2></div><span className="nox-section-aside">CURATED FOR YOU</span></div>
        <ListenAgain />
        {error && !loading && <div className="nox-api-state"><div><strong>Music catalogue is taking a break.</strong><p>We couldn’t reach the music service. Your library is still here — try loading discovery again.</p></div><button onClick={() => loadMusic(true)} className="nox-retry"><FiRefreshCw /> Retry</button></div>}
        {loading && !hasMusic && <div className="nox-loading-row"><SongCardSkeleton /></div>}
        {!loading && !error && !hasMusic && <div className="nox-api-state"><div><strong>No discovery tracks yet.</strong><p>Try again in a moment, or search for an artist or song directly.</p></div><button onClick={() => loadMusic(true)} className="nox-retry"><FiRefreshCw /> Reload</button></div>}
        {(loading || trendingSongs.length || trendingAlbums.length) ? <SwiperLayout title={"In rotation"}>{loading ? <SongCardSkeleton /> : [...trendingSongs, ...trendingAlbums].map((song, index) => <SwiperSlide key={song?.id || index}><SongCard song={song} activeSong={activeSong} isPlaying={isPlaying} /></SwiperSlide>)}</SwiperLayout> : null}
        {charts.length > 0 && <section className="nox-chart-section"><div className="nox-section-heading"><div><span className="nox-section-label">WHAT EVERYONE'S PLAYING</span><h2>Top charts</h2></div><span className="nox-count">{String(charts.length).padStart(2, "0")} LISTS</span></div><div className="grid lg:grid-cols-2 gap-x-10 nox-chart-grid">{charts.slice(0, 10).map((playlist, index) => <SongBar key={playlist?.id || index} playlist={playlist} i={index} />)}</div></section>}
        {albums.length > 0 && <SwiperLayout title={"Freshly released"}>{albums.map((song, index) => <SwiperSlide key={song?.id || index}><SongCard song={song} activeSong={activeSong} isPlaying={isPlaying} /></SwiperSlide>)}</SwiperLayout>}
        {playlists.length > 0 && <SwiperLayout title={"Made to press play"}>{playlists.map((song, index) => <SwiperSlide key={song?.id || index}><SongCard song={song} activeSong={activeSong} isPlaying={isPlaying} /></SwiperSlide>)}</SwiperLayout>}
      </div>
    </main>
  );
};
export default Home;
