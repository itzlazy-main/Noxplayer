"use client";
import React,{useEffect,useRef,useState} from "react";
import {HiOutlineBell} from "react-icons/hi2";
import {FiX,FiArrowUpRight} from "react-icons/fi";

const STORAGE_KEY="noxplayer_updates_seen_v1";
const CHANGES=[
 {label:"PLAYER",title:"A smoother listening experience",description:"Player controls and playback interactions have been refined."},
 {label:"LIBRARY",title:"Your music, organised",description:"Favourites and playlists are easier to reach from your library."},
 {label:"DESIGN",title:"A refreshed NOXPLAYER",description:"Explore the updated interface, with improved layouts across screens."}
];
export default function UpdatesBell(){
 const [open,setOpen]=useState(false),[unread,setUnread]=useState(false);
 const panel=useRef(null),trigger=useRef(null);
 useEffect(()=>{try{setUnread(localStorage.getItem(STORAGE_KEY)!=="seen");}catch{}},[]);
 useEffect(()=>{
  if(!open)return;
  const outside=e=>{if(!panel.current?.contains(e.target)&&!trigger.current?.contains(e.target))setOpen(false);};
  const key=e=>{if(e.key==="Escape"){setOpen(false);trigger.current?.focus();}};
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",key);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",key);};
 },[open]);
 const toggle=()=>{setOpen(v=>!v);if(unread){setUnread(false);try{localStorage.setItem(STORAGE_KEY,"seen");}catch{}}};
 return <div className="nox-notice">
  <button ref={trigger} type="button" className={`nox-notice-trigger ${open?"active":""}`} onClick={toggle} aria-label="What's new" aria-expanded={open}><HiOutlineBell/>{unread&&<i/>}</button>
  {open&&<>
   <button className="nox-notice-scrim" aria-label="Close notifications" onClick={()=>setOpen(false)}/>
   <section ref={panel} className="nox-notice-panel" aria-label="What's new">
    <header><div><span className="nox-eyebrow">NOXPLAYER JOURNAL</span><h2>What’s new<span>.</span></h2><p>The latest from your listening space.</p></div><button type="button" onClick={()=>setOpen(false)} aria-label="Close"><FiX/></button></header>
    <div className="nox-notice-list">{CHANGES.map(item=><article key={item.label}><span>{item.label}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><FiArrowUpRight aria-hidden="true"/></article>)}</div>
    <footer>MORE MUSIC. LESS NOISE.</footer>
   </section>
  </>}
 </div>;
}
