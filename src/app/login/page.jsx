"use client";
import React,{useState} from "react";
import Link from "next/link";
import {signIn,useSession} from "next-auth/react";
import {redirect} from "next/navigation";
import {toast} from "react-hot-toast";
import {useDispatch} from "react-redux";
import {setProgress} from "@/redux/features/loadingBarSlice";
import {FaGoogle} from "react-icons/fa";
import {FiArrowUpRight,FiEye,FiEyeOff,FiHeadphones} from "react-icons/fi";

export default function LoginPage(){
 const {status}=useSession(),dispatch=useDispatch();
 const [form,setForm]=useState({email:"",password:""});
 const [showPassword,setShowPassword]=useState(false),[busy,setBusy]=useState(false);
 const submit=async e=>{
  e.preventDefault();if(busy)return;setBusy(true);dispatch(setProgress(70));
  try{const result=await signIn("credentials",{redirect:false,email:form.email.trim(),password:form.password});
   if(result?.error)toast.error("Email or password is incorrect.");
   else{toast.success("Welcome back.");window.location.assign("/");}
  }catch(error){toast.error(error?.message||"Unable to sign in. Please try again.");}
  finally{setBusy(false);dispatch(setProgress(100));}
 };
 if(status==="loading")return <main className="nox-auth-loading"><span className="loader"/></main>;
 if(status==="authenticated")redirect("/");
 return <main className="nox-auth-page"><div className="nox-auth-aside"><Link href="/" className="nox-auth-brand"><span>N.</span> NOXPLAYER</Link><div className="nox-auth-manifesto"><span className="nox-eyebrow">YOUR SOUND. YOUR SPACE.</span><h1>Find your<br/><em>frequency.</em></h1><p>A quieter place for the music that moves you.</p></div><span className="nox-auth-aside-foot"><FiHeadphones/> LISTEN BEYOND</span></div>
 <section className="nox-auth-main"><div className="nox-auth-card"><Link href="/" className="nox-auth-mobile-brand">N. <b>NOXPLAYER</b></Link><span className="nox-eyebrow">GOOD TO HAVE YOU BACK</span><h2>Welcome<br/>back<span>.</span></h2><p className="nox-auth-subtitle">Sign in to continue to your music.</p>
 <form onSubmit={submit}><label htmlFor="login-email">Email address</label><input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
 <div className="flex justify-end -mt-2 mb-1"><Link href="/forgot-password" className="text-xs font-semibold text-[#9acba7] hover:underline underline-offset-4">Forgot password?</Link></div>
 <label htmlFor="login-password">Password</label><div className="nox-password-field"><input id="login-password" type={showPassword?"text":"password"} autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<FiEyeOff/>:<FiEye/>}</button></div>
 <button className="nox-auth-submit" type="submit" disabled={busy}>{busy?"Signing in…":"Sign in"} <FiArrowUpRight/></button></form>
 <div className="nox-auth-divider"><span/>OR CONTINUE WITH<span/></div><button type="button" className="nox-google-button" onClick={()=>signIn("google")}><FaGoogle/> Continue with Google</button>
 <p className="nox-auth-switch">New to NOXPLAYER? <Link href="/signup">Create an account <FiArrowUpRight/></Link></p></div></section></main>;
}
