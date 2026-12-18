"use client";
import React from "react";
import Link from "next/link";
import { FiX, FiHome, FiCompass, FiHeart, FiSettings, FiInfo, FiShield } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { setProgress } from "@/redux/features/loadingBarSlice";
import Languages from "./Languages";
import Favourites from "./Favourites";
import Playlists from "./Playlists";
import Profile from "./Profile";
import SettingsLink from "./SettingsLink";

export default function Sidebar({ showNav, setShowNav }) {
  const dispatch = useDispatch();
  const close = () => setShowNav(false);
  const navigate = () => { close(); dispatch(setProgress(100)); };
  return (
    <aside className={`nox-drawer ${showNav ? "is-open" : ""}`} aria-hidden={!showNav}>
      <div className="nox-drawer-head">
        <Link href="/" onClick={navigate} className="nox-drawer-brand">
          <span className="nox-brand-symbol">N<span>.</span></span>
          <span><strong>NOXPLAYER</strong><small>YOUR LISTENING SPACE</small></span>
        </Link>
        <button type="button" onClick={close} aria-label="Close menu" className="nox-drawer-close"><FiX /></button>
      </div>
      <div className="nox-drawer-scroll">
        <div className="nox-drawer-section-label">EXPLORE</div>
        <nav className="nox-drawer-links">
          <Link href="/" onClick={navigate}><FiHome /> Home <span>01</span></Link>
          <Link href="/search/new%20music" onClick={navigate}><FiCompass /> Discover <span>02</span></Link>
          <Link href="/favourite" onClick={navigate}><FiHeart /> Your collection <span>03</span></Link>
        </nav>
        <div className="nox-drawer-divider" />
        <Profile setShowNav={setShowNav} />
        <div className="nox-drawer-module"><Favourites setShowNav={setShowNav} /></div>
        <Playlists setShowNav={setShowNav} />
        <Languages />
      </div>
      <div className="nox-drawer-bottom">
        <SettingsLink setShowNav={setShowNav} />
        <div className="nox-drawer-legal">
          <Link href="/about" onClick={navigate}><FiInfo /> About</Link>
          <Link href="/dmca" onClick={navigate}><FiShield /> Content policy</Link>
        </div>
      </div>
      <style jsx>{`
        .nox-drawer { position:fixed;z-index:51;inset:0 auto 0 0;width:min(350px,88vw);display:flex;flex-direction:column;background:#0c120e;border-right:1px solid rgba(222,239,222,.1);box-shadow:24px 0 80px rgba(0,0,0,.35);transform:translateX(-105%);transition:transform .32s cubic-bezier(.2,.8,.2,1);color:#e8eee7; }
        .nox-drawer.is-open { transform:translateX(0); }
        .nox-drawer-head { height:78px;flex-shrink:0;padding:0 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(222,239,222,.09); }
        .nox-drawer-brand { display:flex;align-items:center;gap:12px;color:#eef4ed;text-decoration:none; }
        .nox-drawer-brand>span:last-child { display:flex;flex-direction:column;gap:4px; }
        .nox-drawer-brand strong { font:700 13px var(--font-display);letter-spacing:.13em; }
        .nox-drawer-brand small { color:#829087;font-size:8px;letter-spacing:.19em; }
        .nox-drawer-close { width:36px;height:36px;display:grid;place-items:center;border:1px solid rgba(222,239,222,.12);border-radius:11px;background:transparent;color:#c9d4ca;font-size:19px; }
        .nox-drawer-scroll { flex:1;min-height:0;overflow-y:auto;padding:23px 19px 16px; }
        .nox-drawer-section-label { margin:0 0 12px 8px;color:#77867b;font-size:9px;font-weight:800;letter-spacing:.22em; }
        .nox-drawer-links { display:grid;gap:5px; }
        .nox-drawer-links a { display:flex;align-items:center;gap:13px;padding:12px 13px;border:1px solid transparent;border-radius:12px;color:#bac6bb;text-decoration:none;font-size:13px;font-weight:650;transition:all .2s; }
        .nox-drawer-links a:hover { color:#e1f1c9;background:rgba(187,224,143,.07);border-color:rgba(187,224,143,.13); }
        .nox-drawer-links a :global(svg) { font-size:17px;color:#a9ca80; }
        .nox-drawer-links a span { margin-left:auto;color:#657268;font-size:9px;letter-spacing:.1em; }
        .nox-drawer-divider { height:1px;margin:19px 3px;background:rgba(222,239,222,.09); }
        .nox-drawer-module { padding:8px 0; }
        .nox-drawer-bottom { flex-shrink:0;padding:10px 19px 22px;border-top:1px solid rgba(222,239,222,.09);background:#0a100c; }
        .nox-drawer-legal { display:flex;gap:18px;padding:14px 5px 0; }
        .nox-drawer-legal a { display:flex;align-items:center;gap:7px;color:#849187;text-decoration:none;font-size:11px; }
        .nox-drawer-legal a:hover { color:#d9edb5; }
        .nox-drawer-legal :global(svg) { font-size:13px; }
      `}</style>
    </aside>
  );
}
