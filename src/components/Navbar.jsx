"use client";
import React from "react";
import Link from "next/link";
import {useDispatch} from "react-redux";
import {setProgress} from "@/redux/features/loadingBarSlice";
import {FiMenu,FiSearch,FiX,FiCompass,FiHeart,FiInfo} from "react-icons/fi";
import Searchbar from "./Searchbar";
import UpdatesBell from "./UpdatesBell";
import Sidebar from "./Sidebar/Sidebar";
export default function Navbar(){
 const dispatch=useDispatch(),[showNav,setShowNav]=React.useState(false),[mobileSearchOpen,setMobileSearchOpen]=React.useState(false),[holiday,setHoliday]=React.useState(false);
 React.useEffect(()=>{
  const now=new Date(),start=new Date("2026-12-19T00:00:00"),end=new Date("2027-01-03T00:00:00");
  const active=now>=start&&now<end;setHoliday(active);
  if(active)document.documentElement.setAttribute("data-holiday","christmas");
  else document.documentElement.removeAttribute("data-holiday");
  return()=>document.documentElement.removeAttribute("data-holiday");
 },[]);
 const go=()=>dispatch(setProgress(100));
 return <><header className="nr-header"><div className="nr-header-inner">
  <div className="nr-header-brand"><button className="nr-menu" aria-label="Open menu" onClick={()=>setShowNav(true)}><FiMenu/></button><Link href="/" onClick={go} className="nr-logo"><span className="nr-logo-mark">N<span>.</span></span><span><b>NOXPLAYER</b><small>LISTEN BEYOND</small></span></Link>{holiday&&<span className="nr-holiday-tag" aria-label="Christmas edition">✦ HOLIDAY EDITION</span>}</div>
  <nav className="nr-nav"><Link href="/" onClick={go}>Home</Link><Link href="/search/new%20music" onClick={go}><FiCompass/> Discover</Link><Link href="/favourite" onClick={go}><FiHeart/> Library</Link><Link href="/about" onClick={go}><FiInfo/> About</Link></nav>
  <div className="nr-header-tools"><div className="nr-search"><Searchbar mobileSearchOpen={mobileSearchOpen} setMobileSearchOpen={setMobileSearchOpen}/></div><UpdatesBell mobileSearchOpen={mobileSearchOpen}/><button className="nr-search-toggle" aria-label="Toggle search" onClick={()=>setMobileSearchOpen(v=>!v)}>{mobileSearchOpen?<FiX/>:<FiSearch/>}</button></div>
 </div></header>{holiday&&<div className="nr-snow-layer" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i} style={{"--snow-x":(i*37)%100+"%","--snow-delay":-(i%9)*1.7+"s","--snow-duration":10+(i%7)*2+"s","--snow-size":3+(i%3)*2+"px"}}/>)}</div>}<Sidebar showNav={showNav} setShowNav={setShowNav}/><button type="button" aria-label="Close navigation" onClick={()=>setShowNav(false)} className={`nox-drawer-scrim ${showNav?"is-open":""}`}/></>;
}