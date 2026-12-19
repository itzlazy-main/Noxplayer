"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch, FiX, FiArrowRight } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { setIsTyping } from "@/redux/features/loadingBarSlice";

/*
 * Search-field interaction adapted from the MIT-licensed Spring Music Player
 * header search pattern. Copyright (c) 2024 Satyam Rathor.
 * See THIRD_PARTY_NOTICES.md for the required MIT notice.
 */
export default function Searchbar() {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  const closeSearch = () => {
    setOpen(false);
    dispatch(setIsTyping(false));
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const submit = (event) => {
    event.preventDefault();
    const query = value.trim();
    if (!query) {
      inputRef.current?.focus();
      return;
    }
    closeSearch();
    router.push(`/search/${encodeURIComponent(query)}`);
  };

  return (
    <div className={`nox-search-wrap ${open ? "is-open" : ""}`}>
      <button ref={triggerRef} type="button" className="nox-search-mobile-trigger" aria-label="Open music search" aria-expanded={open} onClick={() => setOpen(true)}>
        <FiSearch aria-hidden="true" />
      </button>
      <form className="nox-search-form" role="search" onSubmit={submit}>
        <FiSearch className="nox-search-icon" aria-hidden="true" />
        <input
          ref={inputRef}
          aria-label="Search songs, artists, albums and playlists"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onFocus={() => dispatch(setIsTyping(true))}
          onBlur={() => dispatch(setIsTyping(false))}
          onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); closeSearch(); } }}
          placeholder="Search songs, artists, albums…"
          autoComplete="off"
          enterKeyHint="search"
        />
        {value && (
          <button type="button" className="nox-search-clear" aria-label="Clear search" onClick={() => { setValue(""); inputRef.current?.focus(); }}>
            <FiX aria-hidden="true" />
          </button>
        )}
        <button type="submit" className="nox-search-submit" aria-label="Submit search"><FiArrowRight aria-hidden="true" /></button>
        <button type="button" className="nox-search-close" aria-label="Close search" onClick={closeSearch}><FiX aria-hidden="true" /></button>
      </form>
      {open && <button type="button" className="nox-search-backdrop" aria-label="Close search" onClick={closeSearch} />}
    </div>
  );
}
