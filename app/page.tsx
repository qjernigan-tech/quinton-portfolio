"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import ThemeToggle from "../components/ThemeToggle";

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(true);

  const themeClasses = darkMode
    ? "bg-slate-950 text-slate-100"
    : "bg-slate-100 text-slate-900";

  return (
    <main className={`min-h-screen transition-colors duration-300 ${themeClasses}`}>
      <div className="mx-auto flex max-w-7xl justify-end px-6 pt-4">
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}