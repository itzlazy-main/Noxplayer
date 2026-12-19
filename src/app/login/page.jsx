"use client";
import React,{useState} from "react";
import Link from "next/link";
import {signIn,useSession,getSession} from "next-auth/react";
import {redirect} from "next/navigation";
import {toast} from "react-hot-toast";
import {useDispatch} from "react-redux";
import {setProgress} from "@/redux/features/loadingBarSlice";
import {FiArrowLeft,FiArrowUpRight,FiEye,FiEyeOff,FiHeadphones,FiLock,FiMail} from "react-icons/fi";

export default function LoginPage(){
 const {status}=useSession(),dispatch=useDispatch();
 const [form,setForm]=useState({email:"",password:""});
 const [showPassword,setShowPassword]=useState(false),[busy,setBusy]=useState(false);
 const submit=async e=>{
  e.preventDefault();if(busy)return;setBusy(true);dispatch(setProgress(70));
  try{
   const result=await signIn("credentials",{redirect:false,email:form.email.trim(),password:form.password});
   if (!result?.ok || result?.error) throw new Error("Email or password is incorrect.");
   const session = await getSession();
   if (!session?.user?.email) throw new Error("Your session was not created. Check the authentication environment settings and try again.");
   toast.success("Signed in successfully.");
   window.location.assign("/");
  }catch(error){toast.error(error?.message||"Unable to sign in. Please try again.");}
  finally{setBusy(false);dispatch(setProgress(100));}
 };
 if(status==="loading")return <main className="nox-auth-v2-loading"><span/></main>;
 if(status==="authenticated")redirect("/");
 return <main className="nox-auth-v2 nox-auth-v2-login">
  <section className="nox-auth-v2-story">
   <Link href="/" className="nox-auth-v2-brand"><span className="nox-auth-v2-symbol">N.</span><span>NOXPLAYER<small>LISTEN BEYOND</small></span></Link>
   <div className="nox-auth-v2-art" aria-hidden="true"><div className="nox-auth-v2-disc"><span> N </span><i/><b/></div><div className="nox-auth-v2-orbit nox-auth-v2-orbit-one"/><div className="nox-auth-v2-orbit nox-auth-v2-orbit-two"/><span className="nox-auth-v2-art-label">SOUND • SPACE • YOU</span></div>
   <div className="nox-auth-v2-story-copy"><span className="nox-auth-v2-kicker"><i/> YOUR MUSIC, YOUR WORLD</span><h1>Come back<br/>to the <em>feeling.</em></h1><p>Your playlists are right where you left them. Pick up where the music feels right.</p></div>
   <div className="nox-auth-v2-story-foot"><span>01 / 02</span><span>ANOTHER WAY TO FEEL MUSIC <FiHeadphones/></span></div>
  </section>
  <section className="nox-auth-v2-panel">
   <div className="nox-auth-v2-panel-top"><Link href="/" className="nox-auth-v2-back"><FiArrowLeft/> Back to home</Link><span>NEW HERE? <Link href="/signup">CREATE ACCOUNT <FiArrowUpRight/></Link></span></div>
   <div className="nox-auth-v2-form-wrap">
    <div className="nox-auth-v2-heading"><span className="nox-auth-v2-step">WELCOME BACK / 01</span><h2>Sign in<span>.</span></h2><p>Enter your details to get back to your music.</p></div>
    <form className="nox-auth-v2-form" onSubmit={submit}>
     <label htmlFor="login-email">EMAIL ADDRESS</label><div className="nox-auth-v2-input"><FiMail/><input id="login-email" type="email" autoComplete="email" placeholder="name@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></div>
     <div className="nox-auth-v2-label-row"><label htmlFor="login-password">PASSWORD</label><Link href="/forgot-password">Forgot password?</Link></div>
     <div className="nox-auth-v2-input"><FiLock/><input id="login-password" type={showPassword?"text":"password"} autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<FiEyeOff/>:<FiEye/>}</button></div>
     <button className="nox-auth-v2-submit" type="submit" disabled={busy}><span>{busy?"Signing you in…":"Sign in to NOXPLAYER"}</span><FiArrowUpRight/></button>
    </form>
    <div className="nox-auth-v2-secure"><FiLock/> Your account details are securely handled.</div>
   </div>
   <footer className="nox-auth-v2-footer"><span>© NOXPLAYER</span><span>MADE FOR THE LOVE OF MUSIC</span></footer>
  </section>
 </main>;
}
