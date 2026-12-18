"use client";
import React from "react";
import logoWhite from "../../assets/logoWhite.png";
import Languages from "./Languages";
import Favourites from "./Favourites";
import Playlists from "./Playlists";
import Profile from "./Profile";
import SettingsLink from "./SettingsLink";
import { FaGithub } from "react-icons/fa";
import { MdOutlineMenu } from "react-icons/md";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setProgress } from "@/redux/features/loadingBarSlice";

const Sidebar = ({ showNav, setShowNav }) => {
  const dispatch = useDispatch();

  return (
    <aside
      className={`fixed top-0 left-0 h-screen w-[290px] sm:w-[320px] max-w-[85vw] z-50 transition-transform duration-200 ease-out flex flex-col bg-[#020813] border-r border-white/10 shadow-2xl ${
        showNav ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Header — matched exactly with Navbar logo size & placement */}
      <div className="h-[70px] flex items-center border-b border-white/10 flex-shrink-0">
        <MdOutlineMenu
          onClick={() => setShowNav(false)}
          className="mx-4 text-2xl lg:text-3xl my-auto text-white cursor-pointer"
        />
        <div className="flex justify-center items-center">
          <Link href="/">
            <span onClick={() => { setShowNav(false); dispatch(setProgress(100)); }} className="lazynox-wordmark cursor-pointer">
              <img src="/nox-mark.svg" alt="" className="nox-brand-mark" /><span><strong>NOXPLAYER</strong><small>M U S I C</small></span>
            </span>
          </Link>
        </div>
      </div>

      {/* Navigation Body */}
      <div className="flex-1 min-h-0 overflow-y-auto hideScrollBar py-2">
        <Profile setShowNav={setShowNav} />
        <div className="py-2">
          <Favourites setShowNav={setShowNav} />
        </div>
        <Playlists setShowNav={setShowNav} />
        <Languages />
      </div>

      {/* Settings pinned at end */}
      <div className="border-t border-white/10 py-1 flex-shrink-0">
        <SettingsLink setShowNav={setShowNav} />
      </div>

      {/* Minimal utility footer */}
      <div className="nox-sidebar-footer px-5 py-4 pb-24 border-t border-white/10 flex items-center justify-between flex-shrink-0">
        <Link href="/about" onClick={() => setShowNav(false)} className="hover:text-white transition-colors">About NOXPLAYER</Link>
        <Link href="/dmca" onClick={() => setShowNav(false)} className="hover:text-white transition-colors">Content policy</Link>
      </div>
    </aside>
  );
};

export default Sidebar;
