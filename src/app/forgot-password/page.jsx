"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setProgress } from "@/redux/features/loadingBarSlice";
import { FiArrowUpRight, FiHeadphones, FiMail } from "react-icons/fi";

export default function ForgotPasswordPage() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;

    setBusy(true);
    dispatch(setProgress(70));

    try {
      const response = await fetch("/api/forgotPassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await response.json();

      if (!response.ok || data?.success !== true) {
        throw new Error(data?.message || "Unable to send a reset email.");
      }

      setSent(true);
      toast.success("If the address is registered, check your inbox.");
    } catch (error) {
      toast.error(error?.message || "Unable to send a reset email. Try again.");
    } finally {
      setBusy(false);
      dispatch(setProgress(100));
    }
  };

  return (
    <main className="nox-auth-page">
      <div className="nox-auth-aside">
        <Link href="/" className="nox-auth-brand"><span>N.</span> NOXPLAYER</Link>
        <div className="nox-auth-manifesto">
          <span className="nox-eyebrow">YOUR SOUND. YOUR SPACE.</span>
          <h1>Back to<br /><em>your music.</em></h1>
          <p>We’ll help you get back into your listening space.</p>
        </div>
        <span className="nox-auth-aside-foot"><FiHeadphones /> LISTEN BEYOND</span>
      </div>

      <section className="nox-auth-main">
        <div className="nox-auth-card">
          <Link href="/" className="nox-auth-mobile-brand">N. <b>NOXPLAYER</b></Link>
          <span className="nox-eyebrow">ACCOUNT RECOVERY</span>
          <h2>Reset<br />password<span>.</span></h2>
          <p className="nox-auth-subtitle">
            {sent
              ? "If the address is registered, a reset link has been sent. Check your inbox."
              : "Enter the email address associated with your account and we’ll send you a reset link."}
          </p>

          {!sent ? (
            <form onSubmit={submit}>
              <label htmlFor="recovery-email">Email address</label>
              <input
                id="recovery-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button className="nox-auth-submit" type="submit" disabled={busy}>
                {busy ? "Sending link…" : "Send reset link"} <FiArrowUpRight />
              </button>
            </form>
          ) : (
            <div className="nox-auth-subtitle" role="status">
              <FiMail aria-hidden="true" /> Reset links expire after five minutes.
              <button
                type="button"
                className="mt-5 text-sm font-semibold text-[#9acba7] underline underline-offset-4"
                onClick={() => setSent(false)}
              >
                Try another email
              </button>
            </div>
          )}

          <p className="nox-auth-switch">
            Remembered your password? <Link href="/login">Back to sign in <FiArrowUpRight /></Link>
          </p>
        </div>
      </section>
    </main>
  );
}
