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
      <section className="nox-hero nox-hero-v2">
        <div className="nox-hero-content nox-hero-content-v2">
          <span className="nox-kicker"><span className="nox-kicker-dot" /> NOXPLAYER / LISTENING ROOM</span>
          <p className="nox-greeting">{salutation}.</p>
          <h1>Let the music<br/><span>find you.</span></h1>
          <p className="nox-hero-description">A little less noise. A little more of what moves you.</p>
          <div className="nox-hero-actions">
            <Link href="/search/trending%20songs" className="nox-primary-action"><FiHeadphones/> Explore the sound <FiArrowUpRight/></Link>
            <Link href="/favourite" className="nox-secondary-action">Open your library <span>↗</span></Link>
          </div>
          <div className="nox-hero-footnote"><span>01 — YOUR PERSONAL SOUNDTRACK</span><span>PLAY / PAUSE / REPEAT</span></div>
        </div>
        <div className="nox-hero-art nox-hero-art-v2" aria-label="A selection of album artwork">
          <div className="nox-cover-stage">
            {trendingSongs.slice(0,4).map((song,index)=><div className={`nox-cover-tile nox-cover-tile-${index+1}`} key={song?.id || index}>
              <img src={song?.image?.[2]?.url || song?.image?.[1]?.url || song?.image?.[0]?.url || "/icon-512x512.png"} alt="" />
            </div>)}
            {!trendingSongs.length && <div className="nox-cover-fallback">n.</div>}
            <div className="nox-cover-center"><span>NOW</span><strong>PLAYING</strong><i>✳</i></div>
          </div>
          <span className="nox-art-caption">A SOUND OF YOUR OWN</span>
        </div>
        <div className="nox-hero-index">NO. 001 <span>/</span> DISCOVER</div>
      </section>
      <div className="nox-content">
        <div className="nox-section-intro nox-section-intro-v2"><div><span className="nox-section-label">YOUR SPACE, YOUR PACE</span><h2>Find your next favourite.</h2></div><span className="nox-section-aside">SCROLL TO EXPLORE ↓</span></div>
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
