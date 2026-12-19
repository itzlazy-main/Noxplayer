"use client";
import React from "react";
import Link from "next/link";
import { FiAlertCircle, FiRefreshCw, FiArrowUpRight } from "react-icons/fi";

export default function ErrorPage({ reset }) {
  return (
    <main className="nox-status-page">
      <span className="nox-status-icon"><FiAlertCircle /></span>
      <span className="nox-dmca-kicker">NOXPLAYER / SOMETHING WENT WRONG</span>
      <h1>That didn’t<br />go to plan<span>.</span></h1>
      <p>We couldn’t load this part of NOXPLAYER. Your music space is still here.</p>
      <div className="nox-status-actions">
        <button type="button" onClick={() => reset()}><FiRefreshCw /> Try again</button>
        <Link href="/">Back to listening <FiArrowUpRight /></Link>
      </div>
    </main>
  );
}
