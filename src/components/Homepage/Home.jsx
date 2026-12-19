"use client";
import React,{useEffect,useRef,useState} from "react";
import Link from "next/link";
import {homePageData} from "@/services/dataAPI";
import {SwiperSlide} from "swiper/react";
import SongCard from "./SongCard";
import {useDispatch,useSelector} from "react-redux";
import SwiperLayout from "./Swiper";
import {setProgress} from "@/redux/features/loadingBarSlice";
import SongCardSkeleton from "./SongCardSkeleton";
import {FiArrowUpRight,FiRefreshCw,FiHeadphones,FiTrendingUp,FiDisc,FiRadio} from "react-icons/fi";
import SongBar from "./SongBar";
import OnlineStatus from "./OnlineStatus";
import ListenAgain from "./ListenAgain";
import ArtworkImage from "../ArtworkImage";

export default function Home({initialData=null}){
 const [data,setData]=useState(initialData),[loading,setLoading]=useState(!initialData),[error,setError]=useState(false),[greeting,setGreeting]=useState("Good music, good day.");
 const dispatch=useDispatch(),{activeSong,isPlaying}=useSelector(s=>s.player),{languages}=useSelector(s=>s.languages);
 const fetched=useRef(initialData?"english":null);
 useEffect(()=>{const h=new Date().getHours();setGreeting(h<12?"A fresh start, a fresh sound.":h<18?"Find your afternoon rhythm.":"Let the evening play.");},[]);
 const load=async(force=false)=>{const key=(Array.isArray(languages)?languages:[]).join(",");if(!force&&fetched.current===key&&data)return;fetched.current=key;setLoading(true);setError(false);dispatch(setProgress(70));try{const result=await homePageData(languages);setData(result||null);setError(!result)}catch{setData(null);setError(true)}finally{setLoading(false);dispatch(setProgress(100))}};
 useEffect(()=>{load()},[languages]);
 const songs=Array.isArray(data?.trending?.songs)?data.trending.songs:[],albums=Array.isArray(data?.trending?.albums)?data.trending.albums:[],charts=Array.isArray(data?.charts)?data.charts:[],fresh=Array.isArray(data?.albums)?data.albums:[],playlists=Array.isArray(data?.playlists)?data.playlists:[];
 const covers=[...songs,...albums].slice(0,4);
 return <main className="nox-rebuild">
  <OnlineStatus/>
  <section className="nr-hero">
   <div className="nr-hero-copy"><div className="nr-overline"><span/> NOXPLAYER — YOUR DAILY LISTENING ROOM</div><p className="nr-greeting">{greeting}</p><h1>Soundtrack<br/><em>your moment.</em></h1><p className="nr-lede">Discover new favourites, revisit old ones, and make every listen yours.</p><div className="nr-hero-actions"><Link href="/search/trending%20songs" className="nr-button nr-button-primary"><FiHeadphones/> Explore music <FiArrowUpRight/></Link><Link href="/favourite" className="nr-button nr-button-quiet">Your collection <FiArrowUpRight/></Link></div><div className="nr-hero-meta"><span>CURATED FOR YOUR EARS</span><span>01 / DISCOVER</span></div></div>
   <div className="nr-artwork" aria-label="Featured music artwork">{covers.map((s,i)=><div className={"nr-cover nr-cover-"+i} key={s?.id||i}><ArtworkImage item={s} kind={s?.type === "album" ? "album" : "song"} alt={s?.name || s?.title || "Featured music"} /></div>)}<div className="nr-art-stamp"><span>PRESS</span><b>PLAY</b><i>✳</i></div></div>
   <span className="nr-hero-side">A QUIETER WAY TO DISCOVER MUSIC</span>
  </section>
  <div className="nr-main">
   <div className="nr-welcome-row"><div><span className="nr-label">THE LISTENING EDIT</span><h2>Find your frequency.</h2></div><Link href="/search/new%20music">Explore all <FiArrowUpRight/></Link></div>
   <ListenAgain/>
   {error&&!loading&&<div className="nr-state"><div><b>Music catalogue unavailable</b><p>Your library is still here. Try discovery again shortly.</p></div><button onClick={()=>load(true)}><FiRefreshCw/> Retry</button></div>}
   {loading&&!songs.length&&<SongCardSkeleton/>}
   {!loading&&!error&&!songs.length&&!albums.length&&!charts.length&&!fresh.length&&!playlists.length&&<div className="nr-state"><div><b>Nothing to show just yet</b><p>Search for an artist or reload discovery.</p></div><button onClick={()=>load(true)}>Reload</button></div>}
   {(loading||songs.length||albums.length)>0&&<section className="nr-section"><div className="nr-section-head"><div><span className="nr-label"><FiRadio/> IN ROTATION</span><h2>Trending right now</h2></div><span className="nr-index">01</span></div><SwiperLayout title="">{loading?<SongCardSkeleton/>:[...songs,...albums].map((song,i)=><SwiperSlide key={song?.id||i}><SongCard song={song} activeSong={activeSong} isPlaying={isPlaying}/></SwiperSlide>)}</SwiperLayout></section>}
   {charts.length>0&&<section className="nr-section"><div className="nr-section-head"><div><span className="nr-label"><FiTrendingUp/> COMMUNITY FAVOURITES</span><h2>Charts worth a listen</h2></div><span className="nr-index">02</span></div><div className="nr-chart-grid">{charts.slice(0,8).map((p,i)=><SongBar key={p?.id||i} playlist={p} i={i}/>)}</div></section>}
   {fresh.length>0&&<section className="nr-section"><div className="nr-section-head"><div><span className="nr-label"><FiDisc/> JUST RELEASED</span><h2>Fresh from the studio</h2></div><span className="nr-index">03</span></div><SwiperLayout title="">{fresh.map((song,i)=><SwiperSlide key={song?.id||i}><SongCard song={song} activeSong={activeSong} isPlaying={isPlaying}/></SwiperSlide>)}</SwiperLayout></section>}
   {playlists.length>0&&<section className="nr-section"><div className="nr-section-head"><div><span className="nr-label">HAND-PICKED LISTENING</span><h2>Made for your mood</h2></div><span className="nr-index">04</span></div><SwiperLayout title="">{playlists.map((song,i)=><SwiperSlide key={song?.id||i}><SongCard song={song} activeSong={activeSong} isPlaying={isPlaying}/></SwiperSlide>)}</SwiperLayout></section>}
  </div>
 </main>;
}