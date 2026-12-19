"use client";
import React from "react";
import Link from "next/link";
import {FiX,FiHome,FiCompass,FiHeart,FiSettings,FiInfo,FiShield,FiHeadphones} from "react-icons/fi";
import {useDispatch} from "react-redux";
import {setProgress} from "@/redux/features/loadingBarSlice";
import Languages from "./Languages";
import Favourites from "./Favourites";
import Playlists from "./Playlists";
import Profile from "./Profile";
import SettingsLink from "./SettingsLink";
export default function Sidebar({showNav,setShowNav}){
 const dispatch=useDispatch(),close=()=>setShowNav(false),navigate=()=>{close();dispatch(setProgress(100));};
 return <aside className={`nr-drawer ${showNav?"is-open":""}`} aria-hidden={!showNav}>
  <div className="nr-drawer-head"><Link href="/" onClick={navigate} className="nr-logo"><span className="nr-logo-mark">N<span>.</span></span><span><b>NOX<span className="nr-logo-word-accent">PLAYER</span></b><small>YOUR LISTENING SPACE</small></span></Link><button onClick={close} aria-label="Close menu"><FiX/></button></div>
  <div className="nr-drawer-scroll"><span className="nr-drawer-label">DISCOVER</span><nav className="nr-drawer-nav"><Link href="/" onClick={navigate}><FiHome/> Home <span>01</span></Link><Link href="/search/new%20music" onClick={navigate}><FiCompass/> Explore <span>02</span></Link><Link href="/favourite" onClick={navigate}><FiHeart/> Favourites <span>03</span></Link><Link href="/settings" onClick={navigate}><FiSettings/> Settings <span>04</span></Link></nav>
   <div className="nr-drawer-rule"/><div className="nr-drawer-module"><Profile setShowNav={setShowNav}/></div><div className="nr-drawer-module"><Favourites setShowNav={setShowNav}/></div><div className="nr-drawer-module"><Playlists setShowNav={setShowNav}/></div><div className="nr-drawer-module"><Languages/></div>
  </div><div className="nr-drawer-foot"><SettingsLink setShowNav={setShowNav}/><div><Link href="/about" onClick={navigate}><FiInfo/> About</Link><Link href="/dmca" onClick={navigate}><FiShield/> Policy</Link></div></div>
 </aside>;
}