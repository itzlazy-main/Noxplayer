"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (token && password !== confirmPassword) return toast.error("Passwords do not match.");
    setBusy(true);
    try {
      const response = await fetch(token ? "/api/password/reset" : "/api/password/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(token ? { token, password } : { email }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Something went wrong.");
      if (token) setDone(true);
      else setSent(true);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message || "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass = "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none";
  const buttonClass = "w-full rounded-xl bg-[#8dc5a0] px-5 py-3 text-sm font-semibold text-[#071009] transition hover:bg-[#a7d8b6] disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <main className="flex min-h-[78vh] items-center justify-center px-5 py-20">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101712] p-7 shadow-2xl sm:p-9">
        <Link href="/" className="text-xs font-bold tracking-[0.28em] text-[#8dc5a0]">NOXPLAYER</Link>
        <div className="mb-8 mt-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8dc5a0]">{token ? "Account recovery" : "Need a hand?"}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">{done ? "Password updated" : token ? "Create a new password" : "Forgot password?"}</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">{done ? "Your password has been changed. Sign in with your new password." : token ? "Choose a strong password with at least 8 characters." : "Enter the email address linked to your account. We’ll send you a secure reset link."}</p>
        </div>
        {done ? (
          <Link href="/login" className={buttonClass + " block text-center"}>Back to login</Link>
        ) : sent ? (
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-sm leading-6 text-zinc-300">
            Check your inbox for a reset link. If an account exists for that email, the message should arrive shortly. The link expires in one hour.
            <button type="button" onClick={() => setSent(false)} className="mt-4 block text-sm font-semibold text-[#8dc5a0]">Use another email</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            {token ? (
              <>
                <label className="block text-xs font-medium text-zinc-300">New password<input className={inputClass} type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" /></label>
                <label className="block text-xs font-medium text-zinc-300">Confirm password<input className={inputClass} type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Enter it again" /></label>
              </>
            ) : (
              <label className="block text-xs font-medium text-zinc-300">Email address<input className={inputClass} type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
            )}
            <button type="submit" disabled={busy} className={buttonClass}>{busy ? "Please wait…" : token ? "Update password" : "Send reset link"}</button>
          </form>
        )}
        <div className="mt-7 border-t border-white/10 pt-5 text-center text-sm text-zinc-500">
          Remembered it? <Link href="/login" className="font-semibold text-[#8dc5a0] hover:text-white">Back to login</Link>
        </div>
      </section>
    </main>
  );
}
