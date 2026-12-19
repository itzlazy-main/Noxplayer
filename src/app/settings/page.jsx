"use client";
import React from "react";
import {useSelector,useDispatch} from "react-redux";
import {useSession} from "next-auth/react";
import {toast} from "react-hot-toast";
import {setAutoOpenFullscreen,setDefaultDownloadQuality,setLyricsMode,setSeparateLrcFile} from "@/redux/features/settingsSlice";
import ToggleSwitch from "@/components/Settings/ToggleSwitch";
import CustomSelect from "@/components/Settings/CustomSelect";
import {FiSun,FiMoon,FiMonitor,FiSliders,FiDownload,FiMusic,FiCheck,FiUser,FiSave} from "react-icons/fi";

const QUALITY=[{value:"ask",label:"Always ask"},{value:4,label:"320 kbps (HQ)"},{value:3,label:"160 kbps"},{value:2,label:"96 kbps"},{value:1,label:"48 kbps"},{value:0,label:"12 kbps"}];
const LYRICS=[{value:"synced",label:"Synced (LRC)"},{value:"plain",label:"Plain text (Unsynced)"},{value:"none",label:"Do not embed"}];

function Appearance(){
 const [mode,setMode]=React.useState("dark");
 React.useEffect(()=>{const saved=localStorage.getItem("nox-theme")==="light"?"light":"dark";setMode(saved);document.documentElement.dataset.theme=saved;document.documentElement.style.colorScheme=saved;},[]);
 const choose=(value)=>{setMode(value);document.documentElement.dataset.theme=value;document.documentElement.style.colorScheme=value;localStorage.setItem("nox-theme",value);window.dispatchEvent(new CustomEvent("nox-theme-change",{detail:value}));};
 return <div className="nr-theme-picker" role="group" aria-label="Choose appearance"><button type="button" onClick={()=>choose("light")} aria-pressed={mode==="light"}><FiSun/> Light {mode==="light"&&<FiCheck/>}</button><button type="button" onClick={()=>choose("dark")} aria-pressed={mode==="dark"}><FiMoon/> Dark {mode==="dark"&&<FiCheck/>}</button></div>;
}

function ProfileSettings(){
 const {data:session,status,update}=useSession();
 const [userName,setUserName]=React.useState("");
 const [email,setEmail]=React.useState("");
 const [busy,setBusy]=React.useState(false);
 React.useEffect(()=>{
   let active=true;
   fetch("/api/userInfo",{cache:"no-store"}).then(async response=>{
     const payload=await response.json();
     if(!response.ok) throw new Error(payload?.message||"Could not load profile");
     if(active){setUserName(payload.data?.userName||session?.userName||"");setEmail(payload.data?.email||session?.user?.email||"");}
   }).catch(error=>{if(active)toast.error(error.message);});
   return ()=>{active=false;};
 },[session?.user?.email,session?.userName]);
 const save=async event=>{
   event.preventDefault();
   if(busy)return;
   setBusy(true);
   try{
     const response=await fetch("/api/userInfo",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({userName})});
     const payload=await response.json();
     if(!response.ok||!payload.success)throw new Error(payload.message||"Profile update failed");
     await update();
     setUserName(payload.data.userName);
     toast.success("Profile updated.");
   }catch(error){toast.error(error.message||"Could not update profile.");}
   finally{setBusy(false);}
 };
 if(status==="loading")return <div className="nr-settings-panel p-6 text-sm text-gray-400">Loading account…</div>;
 if(status!=="authenticated")return <div className="nr-settings-panel p-6"><h2 className="text-xl font-semibold">Your profile</h2><p className="mt-2 text-sm text-gray-400">Sign in to manage your NOXPLAYER account.</p><a className="mt-4 inline-flex rounded-xl px-4 py-2 bg-emerald-400 text-black font-semibold" href="/login">Sign in</a></div>;
 return <section className="nr-settings-panel">
  <div className="nr-panel-title"><div><span className="nr-label">01 — ACCOUNT</span><h2>Profile settings</h2></div><FiUser/></div>
  <form onSubmit={save} className="p-5 sm:p-6 grid gap-4 max-w-2xl">
   <label className="grid gap-2 text-sm"><span className="text-xs font-bold tracking-widest text-gray-400">DISPLAY NAME</span><input value={userName} onChange={e=>setUserName(e.target.value)} minLength={2} maxLength={32} required className="w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-white outline-none focus:border-emerald-400"/></label>
   <label className="grid gap-2 text-sm"><span className="text-xs font-bold tracking-widest text-gray-400">EMAIL ADDRESS</span><input value={email} readOnly className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-gray-400"/></label>
   <p className="text-xs text-gray-500">Your email is used to sign in and cannot be changed here.</p>
   <button disabled={busy||userName.trim().length<2} className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-bold text-black disabled:opacity-50"><FiSave/>{busy?"Saving…":"Save profile"}</button>
  </form>
 </section>;
}

export default function SettingsPage(){
 const dispatch=useDispatch();const s=useSelector(state=>state.settings||{});
 const row=(icon,title,desc,control)=><div className="nr-setting-row"><span className="nr-setting-icon">{icon}</span><div className="nr-setting-copy"><b>{title}</b><p>{desc}</p></div><div className="nr-setting-control">{control}</div></div>;
 return <main className="nr-settings"><header className="nr-settings-heading"><span className="nr-label">MAKE IT YOURS / PREFERENCES</span><h1>Settings<span>.</span></h1><p>Shape the way NOXPLAYER looks, sounds and behaves.</p></header>
  <ProfileSettings/>
  <section className="nr-settings-panel"><div className="nr-panel-title"><div><span className="nr-label">02 — EXPERIENCE</span><h2>Appearance</h2></div><FiMonitor/></div>{row(<FiSun/>,"Colour theme","Choose the look used throughout the app.",<Appearance/>)}</section>
  <section className="nr-settings-panel"><div className="nr-panel-title"><div><span className="nr-label">03 — PLAYBACK</span><h2>Listening preferences</h2></div><FiSliders/></div>
   {row(<FiMusic/>,"Auto-open fullscreen player","Expand the player when a track starts.",<ToggleSwitch checked={Boolean(s.autoOpenFullscreen)} onChange={v=>dispatch(setAutoOpenFullscreen(v))} label="Auto-open fullscreen player"/>)}
   {row(<FiDownload/>,"Download quality","Choose your preferred audio bitrate.",<CustomSelect value={s.defaultDownloadQuality??"ask"} onChange={v=>dispatch(setDefaultDownloadQuality(v==="ask"?"ask":Number(v)))} options={QUALITY}/>)}
   {row(<FiMusic/>,"Embedded lyrics","Choose the lyric format saved with downloads.",<CustomSelect value={s.lyricsMode??"synced"} onChange={v=>dispatch(setLyricsMode(v))} options={LYRICS}/>)}
   {row(<FiDownload/>,"Separate LRC file","Save a matching lyric file beside each download.",<ToggleSwitch checked={Boolean(s.separateLrcFile)} onChange={v=>dispatch(setSeparateLrcFile(v))} label="Save separate lyric file"/> )}
  </section><p className="nr-settings-note">Your appearance preference is saved on this device.</p>
 </main>;
}
