"use client";
import React,{useState} from "react";
import Link from "next/link";
import {toast} from "react-hot-toast";
import {useDispatch} from "react-redux";
import {useRouter,redirect} from "next/navigation";
import {useSession,signIn,getSession} from "next-auth/react";
import {setProgress} from "@/redux/features/loadingBarSlice";
import {FiArrowLeft,FiArrowUpRight,FiEye,FiEyeOff,FiHeadphones,FiLock,FiMail,FiUser,FiCheckCircle} from "react-icons/fi";

export default function SignupPage(){
 const {status}=useSession(),router=useRouter(),dispatch=useDispatch();
 const [form,setForm]=useState({userName:"",email:"",password:""});
 const [showPassword,setShowPassword]=useState(false),[busy,setBusy]=useState(false);
 const submit=async e=>{
  e.preventDefault();if(busy)return;setBusy(true);dispatch(setProgress(70));
  try{
   const response=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,imageUrl:`https://api.dicebear.com/6.x/thumbs/svg?seed=${encodeURIComponent(form.userName)}`})});
   const data=await response.json();if(!response.ok||data.success!==true)throw new Error(data?.message||"Could not create your account.");
   const loginResult = await signIn("credentials", { redirect: false, email: form.email.trim(), password: form.password });
   if (loginResult?.ok && !loginResult?.error) {
     const session = await getSession();
     if (session?.user?.email) {
       toast.success("Account created and signed in.");
       window.location.assign("/");
       return;
     }
   }
   toast.success("Account created. Please sign in.");
   router.push("/login");
  }catch(error){toast.error(error?.message||"Something went wrong. Please try again.");}
  finally{setBusy(false);dispatch(setProgress(100));}
 };
 if(status==="loading")return <main className="nox-auth-v2-loading"><span/></main>;
 if(status==="authenticated")redirect("/");
 return <main className="nox-auth-v2 nox-auth-v2-signup">
  <section className="nox-auth-v2-story">
   <Link href="/" className="nox-auth-v2-brand"><span className="nox-auth-v2-symbol">N.</span><span>NOXPLAYER<small>LISTEN BEYOND</small></span></Link>
   <div className="nox-auth-v2-art" aria-hidden="true"><div className="nox-auth-v2-disc"><span> N </span><i/><b/></div><div className="nox-auth-v2-orbit nox-auth-v2-orbit-one"/><div className="nox-auth-v2-orbit nox-auth-v2-orbit-two"/><span className="nox-auth-v2-art-label">SOUND • SPACE • YOU</span></div>
   <div className="nox-auth-v2-story-copy"><span className="nox-auth-v2-kicker"><i/> YOUR NEXT CHAPTER STARTS HERE</span><h1>Make room<br/>for <em>more.</em></h1><p>Build your own corner of music. Save the tracks, artists and moments that stay with you.</p></div>
   <div className="nox-auth-v2-story-foot"><span>02 / 02</span><span>ANOTHER WAY TO FEEL MUSIC <FiHeadphones/></span></div>
  </section>
  <section className="nox-auth-v2-panel">
   <div className="nox-auth-v2-panel-top"><Link href="/" className="nox-auth-v2-back"><FiArrowLeft/> Back to home</Link><span>ALREADY A MEMBER? <Link href="/login">SIGN IN <FiArrowUpRight/></Link></span></div>
   <div className="nox-auth-v2-form-wrap">
    <div className="nox-auth-v2-heading"><span className="nox-auth-v2-step">JOIN THE LISTENING ROOM / 02</span><h2>Create<br/>account<span>.</span></h2><p>Three details. Then you&apos;re in.</p></div>
    <form className="nox-auth-v2-form" onSubmit={submit}>
     <label htmlFor="signup-name">USERNAME</label><div className="nox-auth-v2-input"><FiUser/><input id="signup-name" name="userName" type="text" autoComplete="username" placeholder="Choose a username" value={form.userName} onChange={e=>setForm({...form,userName:e.target.value})} required/></div>
     <label htmlFor="signup-email">EMAIL ADDRESS</label><div className="nox-auth-v2-input"><FiMail/><input id="signup-email" name="email" type="email" autoComplete="email" placeholder="name@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></div>
     <label htmlFor="signup-password">PASSWORD</label><div className="nox-auth-v2-input"><FiLock/><input id="signup-password" name="password" type={showPassword?"text":"password"} autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required minLength={8}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<FiEyeOff/>:<FiEye/>}</button></div>
     <button className="nox-auth-v2-submit" type="submit" disabled={busy}><span>{busy?"Creating your account…":"Create my account"}</span><FiArrowUpRight/></button>
    </form>
    <div className="nox-auth-v2-secure"><FiCheckCircle/> Free to join. Your music space starts here.</div>
   </div>
   <footer className="nox-auth-v2-footer"><span>© NOXPLAYER</span><span>MADE FOR THE LOVE OF MUSIC</span></footer>
  </section>
 </main>;
}
