"use client";
import React from "react";
import Searchbar from "./Searchbar";
import UpdatesBell from "./UpdatesBell";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setProgress } from "@/redux/features/loadingBarSlice";
import { MdOutlineMenu } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import Sidebar from "./Sidebar/Sidebar";

const Navbar = () => {
  const dispatch = useDispatch();
  const [showNav, setShowNav] = React.useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);
  return (
    <>
      <div className="bg-[#020813] h-[70px] text-white flex justify-between relative items-center overflow-visible">
        <div className=" flex">
          <MdOutlineMenu
            onClick={() => setShowNav(true)}
            className=" mx-4 text-2xl lg:text-3xl my-auto cursor-pointer"
          />
          <div
            className={`flex justify-center items-center transition-all duration-300 ${mobileSearchOpen ? "opacity-0 pointer-events-none w-0 overflow-hidden md:opacity-100 md:pointer-events-auto md:w-auto md:overflow-visible" : "opacity-100"}`}
          >
            <Link href="/" onClick={() => dispatch(setProgress(100))} className="lazynox-wordmark" aria-label="LAZYNOX MUSIC home">
              <img src="/nox-mark.svg" alt="" className="nox-brand-mark" />
              <span><strong>NOXPLAYER</strong><small>M U S I C</small></span>
            </Link>
          </div>
        </div>
        <div className="relative flex items-center justify-end">
          <Searchbar
            mobileSearchOpen={mobileSearchOpen}
            setMobileSearchOpen={setMobileSearchOpen}
          />
          <UpdatesBell mobileSearchOpen={mobileSearchOpen} />
        </div>
      </div>

      <Sidebar showNav={showNav} setShowNav={setShowNav} />
      {/* Overlay backdrop */}
      <div
        onClick={() => setShowNav(false)}
        className={`${
          showNav ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        } transition-opacity duration-300 fixed inset-0 z-40 bg-black/60 backdrop-blur-sm`}
      />
    </>
  );
};

export default Navbar;
