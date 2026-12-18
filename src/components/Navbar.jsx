"use client";
import React from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setProgress } from "@/redux/features/loadingBarSlice";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import Searchbar from "./Searchbar";
import UpdatesBell from "./UpdatesBell";
import Sidebar from "./Sidebar/Sidebar";

const Navbar = () => {
  const dispatch = useDispatch();
  const [showNav, setShowNav] = React.useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);

  return (
    <>
      <header className="nox-topbar sticky top-0 z-40 flex h-[72px] items-center justify-between px-4 sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            aria-label={showNav ? "Close navigation" : "Open navigation"}
            onClick={() => setShowNav((value) => !value)}
            className="nox-menu-button grid h-10 w-10 shrink-0 place-items-center rounded-lg"
          >
            {showNav ? <IoClose size={21} /> : <FiMenu size={21} />}
          </button>
          <Link
            href="/"
            onClick={() => dispatch(setProgress(100))}
            className={`nox-topbar-brand lazynox-wordmark ${mobileSearchOpen ? "hidden sm:flex" : "flex"}`}
            aria-label="NOXPLAYER home"
          >
            <img src="/nox-mark.svg" alt="" className="nox-brand-mark" />
            <span><strong>NOXPLAYER</strong><small>YOUR MUSIC, YOUR SPACE</small></span>
          </Link>
        </div>
        <div className="nox-topbar-tools flex min-w-0 items-center justify-end gap-2 sm:gap-4">
          <Searchbar mobileSearchOpen={mobileSearchOpen} setMobileSearchOpen={setMobileSearchOpen} />
          <UpdatesBell mobileSearchOpen={mobileSearchOpen} />
        </div>
      </header>
      <Sidebar showNav={showNav} setShowNav={setShowNav} />
      <button
        type="button"
        aria-label="Close navigation"
        onClick={() => setShowNav(false)}
        className={`nox-sidebar-backdrop fixed inset-0 z-40 bg-black/65 backdrop-blur-sm transition-opacity duration-300 ${showNav ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <style jsx>{`
        .nox-topbar {
          background:rgba(9,14,11,.88);
          border-bottom:1px solid rgba(205,224,209,.1);
          backdrop-filter:blur(22px) saturate(125%);
          -webkit-backdrop-filter:blur(22px) saturate(125%);
        }
        .nox-menu-button { color:#b7c5ba;border:1px solid rgba(205,224,209,.12);background:rgba(255,255,255,.025); }
        .nox-menu-button:hover { color:#e5f2e8;background:rgba(165,200,173,.1);border-color:rgba(165,200,173,.35); }
        .nox-topbar-brand { gap:11px; }
        .nox-topbar-brand small { font-size:8px;letter-spacing:.22em;color:#87978b; }
        @media(max-width:480px) { .nox-topbar { height:64px;padding-inline:10px; } .nox-topbar-brand { gap:7px; } .nox-topbar-brand strong { font-size:15px; } .nox-topbar-brand small { font-size:7px;letter-spacing:.13em; } }
      `}</style>
    </>
  );
};

export default Navbar;
