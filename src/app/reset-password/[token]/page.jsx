"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setProgress } from "@/redux/features/loadingBarSlice";
import { resetPassword } from "@/services/dataAPI";
import { FiArrowUpRight, FiEye, FiEyeOff, FiHeadphones } from "react-icons/fi";

export default function ResetPasswordPage() {
  const { token } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const [form, setForm] = React.useState({ password: "", confirmPassword: "" });
  const [visible, setVisible] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (form.password.length < 8) {
      toast.error("Use at least 8 characters for your password.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setBusy(true);
    dispatch(setProgress(70));
    try {
      const result = await resetPassword(form.password, form.confirmPassword, token);
      if (!result?.success) throw new Error(result?.message || "This reset link is invalid or expired.");
      toast.success("Password updated. Sign in with your new password.");
      router.replace("/login");
    } catch (error) {
      toast.error(error?.message || "Unable to reset your password.");
    } finally {
      setBusy(false);
      dispatch(setProgress(100));
    }
  };

  return (
    <main className="nox-auth-page">
      <aside className="nox-auth-aside">
        <Link href="/" className="nox-auth-brand"><span>N.</span> NOXPLAYER</Link>
        <div className="nox-auth-manifesto">
          <span className="nox-eyebrow">A FRESH START</span>
          <h1>Back to<br /><em>your music.</em></h1>
          <p>Choose a new password to return to your listening space.</p>
        </div>
        <span className="nox-auth-aside-foot"><FiHeadphones /> LISTEN BEYOND</span>
      </aside>
      <section className="nox-auth-main">
        <div className="nox-auth-card">
          <Link href="/" className="nox-auth-mobile-brand">N. <b>NOXPLAYER</b></Link>
          <span className="nox-eyebrow">ACCOUNT RECOVERY</span>
          <h2>New<br />password<span>.</span></h2>
          <p className="nox-auth-subtitle">Create a new password with at least eight characters.</p>
          <form onSubmit={submit}>
            <label htmlFor="new-password">New password</label>
            <div className="nox-password-field">
              <input id="new-password" name="password" type={visible ? "text" : "password"} autoComplete="new-password" minLength={8} value={form.password} onChange={update} required />
              <button type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <FiEyeOff /> : <FiEye />}</button>
            </div>
            <label htmlFor="confirm-new-password">Confirm new password</label>
            <div className="nox-password-field">
              <input id="confirm-new-password" name="confirmPassword" type={visible ? "text" : "password"} autoComplete="new-password" minLength={8} value={form.confirmPassword} onChange={update} required />
            </div>
            <button className="nox-auth-submit" type="submit" disabled={busy}>{busy ? "Updating password…" : "Save new password"} <FiArrowUpRight /></button>
          </form>
          <p className="nox-auth-switch">Need another reset link? <Link href="/forgot-password">Request one <FiArrowUpRight /></Link></p>
        </div>
      </section>
    </main>
  );
}
