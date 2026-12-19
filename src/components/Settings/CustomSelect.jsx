"use client";
import React, { useState, useRef, useEffect } from "react";
import { HiChevronDown, HiCheck } from "react-icons/hi2";

const CustomSelect = ({ value, onChange, options = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption =
    options.find((option) => String(option.value) === String(value)) || options[0];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen]);

  return (
    <div className="relative inline-block text-left w-full sm:w-auto" ref={dropdownRef}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex items-center justify-between gap-3 w-full sm:min-w-[170px] px-4 py-2.5 border rounded-xl text-sm font-medium shadow-sm transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--nr-accent)]/30"
        style={{
          background: "var(--nr-panel2)",
          color: "var(--nr-ink)",
          borderColor: "var(--nr-line)",
        }}
      >
        <span>{selectedOption?.label || "Choose an option"}</span>
        <HiChevronDown
          size={16}
          style={{ color: "var(--nr-muted)" }}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute right-0 mt-2 w-full sm:w-52 border rounded-xl shadow-2xl py-1.5 z-50"
          style={{
            background: "var(--nr-panel)",
            color: "var(--nr-ink)",
            borderColor: "var(--nr-line)",
          }}
        >
          {options.map((option) => {
            const isSelected = String(option.value) === String(value);
            return (
              <button
                key={String(option.value)}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors text-left cursor-pointer"
                style={{
                  color: isSelected ? "var(--nr-accent)" : "var(--nr-ink)",
                  background: isSelected
                    ? "color-mix(in srgb, var(--nr-accent) 12%, transparent)"
                    : "transparent",
                  fontWeight: isSelected ? 700 : 500,
                }}
              >
                <span>{option.label}</span>
                {isSelected && <HiCheck size={16} className="flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
