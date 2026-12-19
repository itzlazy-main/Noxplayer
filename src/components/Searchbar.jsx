"use client";
import React,{useState} from "react";
import {useRouter} from "next/navigation";
import {FiSearch,FiX,FiArrowRight} from "react-icons/fi";
import {useDispatch} from "react-redux";
import {setIsTyping} from "@/redux/features/loadingBarSlice";

export default function Searchbar(){
 const [value,setValue]=useState("");
 const [open,setOpen]=useState(false);
 const router=useRouter();
 const dispatch=useDispatch();
 const submit=(event)=>{
  event.preventDefault();
  const query=value.trim();
  if(!query)return;
  dispatch(setIsTyping(false));
  setOpen(false);
  router.push(`/search/${encodeURIComponent(query)}`);
 };
 return <div className={`nox-search-wrap ${open?"is-open":""}`}>
  <button type="button" className="nox-search-mobile-trigger" aria-label="Open search" onClick={()=>setOpen(true)}><FiSearch/></button>
  <form className="nox-search-form" role="search" onSubmit={submit}>
   <FiSearch className="nox-search-icon" aria-hidden="true"/>
   <input aria-label="Search music" type="search" value={value} onChange={e=>setValue(e.target.value)} onFocus={()=>dispatch(setIsTyping(true))} onBlur={()=>dispatch(setIsTyping(false))} placeholder="Search songs, artists, albums…" autoComplete="off"/>
   {value&&<button type="button" className="nox-search-clear" aria-label="Clear search" onClick={()=>setValue("")}><FiX/></button>}
   <button type="submit" className="nox-search-submit" aria-label="Submit search"><FiArrowRight/></button>
   <button type="button" className="nox-search-close" aria-label="Close search" onClick={()=>{setOpen(false);setValue("");dispatch(setIsTyping(false));}}><FiX/></button>
  </form>
  {open&&<button className="nox-search-backdrop" aria-label="Close search" onClick={()=>setOpen(false)}/>}
 </div>;
}
