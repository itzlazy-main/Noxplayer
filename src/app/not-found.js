import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiDisc } from "react-icons/fi";
import { SITE_NAME } from "@/utils/siteConfig";

export const metadata = {
  title: "Page Not Found",
  description: `The page you are looking for does not exist on ${SITE_NAME}. Head back and keep listening.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="nox-status-page">
      <span className="nox-status-icon"><FiDisc /></span>
      <span className="nox-dmca-kicker">NOXPLAYER / LOST IN THE MIX</span>
      <h1>404<span>.</span></h1>
      <h2>We can’t find that page.</h2>
      <p>The link may be old, or the page may have moved. Let’s get you back to the music.</p>
      <div className="nox-status-actions"><Link href="/">Back to listening <FiArrowUpRight /></Link></div>
    </main>
  );
}
