"use client";

import { Moon, Sun } from "lucide-react";
import React from "react";

type ThemeToggleProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function ThemeToggle({
  darkMode,
  setDarkMode,
}: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={() => setDarkMode((prev) => !prev)}
      aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
      aria-pressed={darkMode}
      className="group relative inline-flex h-12 w-24 items-center rounded-full border border-white/10 bg-white/5 px-1 backdrop-blur-md transition-all duration-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
    >
      {/* Background glow */}
      <span
        className={`absolute inset-0 rounded-full transition-all duration-500 ${
          darkMode
            ? "bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900"
            : "bg-gradient-to-r from-amber-200 via-yellow-100 to-orange-200"
        }`}
      />

      {/* Icons */}
      <span className="relative z-10 flex w-full items-center justify-between px-2">
        <Moon
          size={16}
          className={`transition-all duration-300 ${
            darkMode ? "text-white opacity-100" : "text-slate-500 opacity-60"
          }`}
        />
        <Sun
          size={16}
          className={`transition-all duration-300 ${
            darkMode ? "text-slate-400 opacity-60" : "text-amber-500 opacity-100"
          }`}
        />
      </span>

      {/* Sliding thumb */}
      <span
        className={`absolute z-20 flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-all duration-300 ease-in-out ${
          darkMode
            ? "translate-x-0 bg-slate-950 text-white"
            : "translate-x-12 bg-white text-amber-500"
        }`}
      >
        {darkMode ? <Moon size={18} /> : <Sun size={18} />}
      </span>
    </button>
  );
}