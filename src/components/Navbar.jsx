"use client";
import React from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setProgress } from "@/redux/features/loadingBarSlice";
import { FiMenu, FiSearch, FiX, FiCompass, FiHeart, FiInfo } from "react-icons/fi";
import Searchbar from "./Searchbar";
import UpdatesBell from "./UpdatesBell";
import Sidebar from "./Sidebar/Sidebar";

export default function Navbar() {
  const dispatch = useDispatch();
  const [showNav, setShowNav] = React.useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);
  const go = () => dispatch(setProgress(100));

  return (
    <>
      <header className="nox-header">
        <div className="nox-header-inner">
          <div className="nox-header-left">
            <button className="nox-icon-button nox-menu-trigger" aria-label="Open menu" onClick={() => setShowNav(true)}><FiMenu /></button>
            <Link href="/" onClick={go} className="nox-brand" aria-label="NOXPLAYER home">
              <span className="nox-brand-symbol">N<span>.</span></span>
              <span className="nox-brand-type"><strong>NOXPLAYER</strong><small>LISTEN BEYOND</small></span>
            </Link>
          </div>
          <nav className="nox-primary-nav" aria-label="Main navigation">
            <Link href="/" onClick={go}>Home</Link>
            <Link href="/search/new%20music" onClick={go}><FiCompass /> Explore</Link>
            <Link href="/favourite" onClick={go}><FiHeart /> Collection</Link>
            <Link href="/about" onClick={go}><FiInfo /> About</Link>
          </nav>
          <div className="nox-header-actions">
            <div className="nox-search-slot"><Searchbar mobileSearchOpen={mobileSearchOpen} setMobileSearchOpen={setMobileSearchOpen} /></div>
            <UpdatesBell mobileSearchOpen={mobileSearchOpen} />
            <button className="nox-icon-button nox-mobile-search" aria-label="Search" onClick={() => setMobileSearchOpen(v => !v)}>{mobileSearchOpen ? <FiX /> : <FiSearch />}</button>
          </div>
        </div>
      </header>
      <Sidebar showNav={showNav} setShowNav={setShowNav} />
      <button type="button" aria-label="Close navigation" onClick={() => setShowNav(false)} className={`nox-drawer-scrim ${showNav ? "is-open" : ""}`} />
      <style jsx global>{`
        .nox-app-body { background:#090d0b; color:#edf2ed; font-family:var(--font-body),sans-serif; }
        .nox-app-body h1,.nox-app-body h2,.nox-app-body h3,.nox-brand-type strong { font-family:var(--font-display),sans-serif; }
        .nox-header { position:sticky;top:0;z-index:40;height:76px;background:rgba(9,13,11,.9);border-bottom:1px solid rgba(226,239,227,.09);backdrop-filter:blur(24px); }
        .nox-header-inner { width:min(1480px,calc(100% - 64px));height:100%;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:28px; }
        .nox-header-left,.nox-brand,.nox-header-actions,.nox-primary-nav { display:flex;align-items:center; }
        .nox-header-left { gap:17px;min-width:220px; }
        .nox-brand { gap:11px;text-decoration:none;color:#f2f5ef; }
        .nox-brand-symbol { width:39px;height:39px;display:grid;place-items:center;border:1px solid rgba(189,224,139,.55);border-radius:13px;color:#d9efad;font:700 20px var(--font-display);letter-spacing:-.12em; }
        .nox-brand-symbol span { color:#a6d46e; }
        .nox-brand-type { display:flex;flex-direction:column;line-height:1.05;gap:5px; }
        .nox-brand-type strong { font-size:15px;letter-spacing:.12em;font-weight:700; }
        .nox-brand-type small { font:600 8px var(--font-body);letter-spacing:.25em;color:#87958a; }
        .nox-primary-nav { gap:30px;justify-content:center;flex:1; }
        .nox-primary-nav a { display:flex;align-items:center;gap:8px;color:#aab5ac;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:.035em;transition:color .2s; }
        .nox-primary-nav a:hover { color:#d4edaa; }
        .nox-header-actions { justify-content:flex-end;gap:13px;min-width:220px; }
        .nox-icon-button { width:39px;height:39px;border-radius:12px;border:1px solid rgba(220,237,220,.13);background:rgba(255,255,255,.025);color:#c4d0c5;display:grid;place-items:center;font-size:18px;transition:all .2s; }
        .nox-icon-button:hover { border-color:rgba(193,229,143,.4);color:#d7efa9;background:rgba(193,229,143,.07); }
        .nox-menu-trigger,.nox-mobile-search { display:none; }
        .nox-drawer-scrim { position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.68);backdrop-filter:blur(5px);opacity:0;pointer-events:none;transition:opacity .25s;border:0; }
        .nox-drawer-scrim.is-open { opacity:1;pointer-events:auto; }
        @media(max-width:900px) { .nox-header-inner { width:calc(100% - 36px);gap:12px; }.nox-header-left { min-width:auto; }.nox-primary-nav { gap:17px; }.nox-primary-nav a { font-size:11px; }.nox-header-actions { min-width:auto; } }
        @media(max-width:650px) { .nox-header { height:66px; }.nox-header-inner { width:calc(100% - 24px); }.nox-menu-trigger,.nox-mobile-search { display:grid; }.nox-header-left { gap:10px; }.nox-brand-symbol { width:35px;height:35px;border-radius:11px; }.nox-brand-type strong { font-size:13px; }.nox-brand-type small { font-size:7px; }.nox-primary-nav { display:none; }.nox-header-actions { gap:8px; }.nox-search-slot { display:none; } }
      `}</style>
    </>
  );
}
