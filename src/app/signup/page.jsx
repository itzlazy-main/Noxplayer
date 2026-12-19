"use client";
import React,{useState} from "react";
import Link from "next/link";
import {toast} from "react-hot-toast";
import {useDispatch} from "react-redux";
import {useRouter,redirect} from "next/navigation";
import {useSession,signIn} from "next-auth/react";
import {setProgress} from "@/redux/features/loadingBarSlice";
import {FaGoogle} from "react-icons/fa";
import {FiArrowUpRight,FiEye,FiEyeOff,FiHeadphones} from "react-icons/fi";

export default function SignupPage(){
 const {status}=useSession(),router=useRouter(),dispatch=useDispatch();
 const [form,setForm]=useState({userName:"",email:"",password:""});
 const [showPassword,setShowPassword]=useState(false),[busy,setBusy]=useState(false);
 const submit=async e=>{
  e.preventDefault();if(busy)return;setBusy(true);dispatch(setProgress(70));
  try{const response=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,imageUrl:`https://api.dicebear.com/6.x/thumbs/svg?seed=${encodeURIComponent(form.userName)}`})});
   const data=await response.json();if(!response.ok||data.success!==true)throw new Error(data?.message||"Could not create your account.");
   toast.success("Your account is ready.");router.push("/login");
  }catch(error){toast.error(error?.message||"Something went wrong. Please try again.");}
  finally{setBusy(false);dispatch(setProgress(100));}
 };
 if(status==="loading")return <main className="nox-auth-loading"><span className="loader"/></main>;
 if(status==="authenticated")redirect("/");
 return <main className="nox-auth-page"><div className="nox-auth-aside"><Link href="/" className="nox-auth-brand"><span>N.</span> NOXPLAYER</Link><div className="nox-auth-manifesto"><span className="nox-eyebrow">MAKE ROOM FOR MUSIC</span><h1>Your next<br/><em>chapter.</em></h1><p>Create your space. Keep the music close.</p></div><span className="nox-auth-aside-foot"><FiHeadphones/> LISTEN BEYOND</span></div>
 <section className="nox-auth-main"><div className="nox-auth-card"><Link href="/" className="nox-auth-mobile-brand">N. <b>NOXPLAYER</b></Link><span className="nox-eyebrow">START LISTENING</span><h2>Create<br/>account<span>.</span></h2><p className="nox-auth-subtitle">A personal space for the music you love.</p>
 <form onSubmit={submit}><label htmlFor="signup-name">Username</label><input id="signup-name" name="userName" type="text" autoComplete="username" placeholder="Choose a username" value={form.userName} onChange={e=>setForm({...form,userName:e.target.value})} required/>
 <label htmlFor="signup-email">Email address</label><input id="signup-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
 <label htmlFor="signup-password">Password</label><div className="nox-password-field"><input id="signup-password" name="password" type={showPassword?"text":"password"} autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required minLength={8}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<FiEyeOff/>:<FiEye/>}</button></div>
 <button className="nox-auth-submit" type="submit" disabled={busy}>{busy?"Creating account…":"Create account"} <FiArrowUpRight/></button></form>
 <div className="nox-auth-divider"><span/>OR CONTINUE WITH<span/></div><button type="button" className="nox-google-button" onClick={()=>signIn("google")}><FaGoogle/> Continue with Google</button>
 <p className="nox-auth-switch">Already have an account? <Link href="/login">Sign in <FiArrowUpRight/></Link></p></div></section></main>;
}
