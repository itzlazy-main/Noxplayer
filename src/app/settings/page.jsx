"use client";
import React from "react";
import {useSelector,useDispatch} from "react-redux";
import {setAutoOpenFullscreen,setDefaultDownloadQuality,setLyricsMode,setSeparateLrcFile} from "@/redux/features/settingsSlice";
import ToggleSwitch from "@/components/Settings/ToggleSwitch";
import CustomSelect from "@/components/Settings/CustomSelect";
import {FiSun,FiMoon,FiMonitor,FiSliders,FiDownload,FiMusic,FiCheck} from "react-icons/fi";
const QUALITY=[{value:"ask",label:"Always ask"},{value:4,label:"320 kbps (HQ)"},{value:3,label:"160 kbps"},{value:2,label:"96 kbps"},{value:1,label:"48 kbps"},{value:0,label:"12 kbps"}];
const LYRICS=[{value:"synced",label:"Synced (LRC)"},{value:"plain",label:"Plain text (Unsynced)"},{value:"none",label:"Do not embed"}];
function Appearance(){
 const [mode,setMode]=React.useState("dark");
 React.useEffect(()=>{const saved=localStorage.getItem("nox-theme")==="light"?"light":"dark";setMode(saved);document.documentElement.dataset.theme=saved;document.documentElement.style.colorScheme=saved;},[]);
 const choose=(value)=>{setMode(value);document.documentElement.dataset.theme=value;document.documentElement.style.colorScheme=value;localStorage.setItem("nox-theme",value);window.dispatchEvent(new CustomEvent("nox-theme-change",{detail:value}));};
 return <div className="nr-theme-picker" role="group" aria-label="Choose appearance"><button type="button" onClick={()=>choose("light")} aria-pressed={mode==="light"}><FiSun/> Light {mode==="light"&&<FiCheck/>}</button><button type="button" onClick={()=>choose("dark")} aria-pressed={mode==="dark"}><FiMoon/> Dark {mode==="dark"&&<FiCheck/>}</button></div>;
}
export default function SettingsPage(){
 const dispatch=useDispatch();const s=useSelector(state=>state.settings||{});
 const row=(icon,title,desc,control)=><div className="nr-setting-row"><span className="nr-setting-icon">{icon}</span><div className="nr-setting-copy"><b>{title}</b><p>{desc}</p></div><div className="nr-setting-control">{control}</div></div>;
 return <main className="nr-settings"><header className="nr-settings-heading"><span className="nr-label">MAKE IT YOURS / PREFERENCES</span><h1>Settings<span>.</span></h1><p>Shape the way NOXPLAYER looks, sounds and behaves.</p></header>
  <section className="nr-settings-panel"><div className="nr-panel-title"><div><span className="nr-label">01 — EXPERIENCE</span><h2>Appearance</h2></div><FiMonitor/></div>{row(<FiSun/>,"Colour theme","Choose the look used throughout the app.",<Appearance/>)}</section>
  <section className="nr-settings-panel"><div className="nr-panel-title"><div><span className="nr-label">02 — PLAYBACK</span><h2>Listening preferences</h2></div><FiSliders/></div>
   {row(<FiMusic/>,"Auto-open fullscreen player","Expand the player when a track starts.",<ToggleSwitch checked={Boolean(s.autoOpenFullscreen)} onChange={v=>dispatch(setAutoOpenFullscreen(v))} label="Auto-open fullscreen player"/>)}
   {row(<FiDownload/>,"Download quality","Choose your preferred audio bitrate.",<CustomSelect value={s.defaultDownloadQuality??"ask"} onChange={v=>dispatch(setDefaultDownloadQuality(v==="ask"?"ask":Number(v)))} options={QUALITY}/>)}
   {row(<FiMusic/>,"Embedded lyrics","Choose the lyric format saved with downloads.",<CustomSelect value={s.lyricsMode??"synced"} onChange={v=>dispatch(setLyricsMode(v))} options={LYRICS}/>)}
   {row(<FiDownload/>,"Separate LRC file","Save a matching lyric file beside each download.",<ToggleSwitch checked={Boolean(s.separateLrcFile)} onChange={v=>dispatch(setSeparateLrcFile(v))} label="Save separate lyric file"/> )}
  </section><p className="nr-settings-note">Your appearance preference is saved on this device.</p>
 </main>;
}