"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Screenshot = {
  src: string;
  title: string;
  description: string;
};

type ScreenshotGalleryProps = {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  screenshots: Screenshot[];
};

export default function ScreenshotGallery({
  id,
  eyebrow,
  heading,
  intro,
  screenshots,
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeShot = useMemo(() => screenshots[activeIndex], [screenshots, activeIndex]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    setActiveIndex(0);
  }, [screenshots]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, screenshots.length]);

  if (!screenshots.length) return null;

  return (
    <section
      id={id}
      className="bg-white px-6 py-20 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-500 dark:text-cyan-400">
            {eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {heading}
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            {intro}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* Main preview */}
          <div className="rounded-3xl border border-slate-200 bg-slate-100/80 p-4 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-white/5">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              {/* Device frame */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group mx-auto w-full max-w-[320px] rounded-[2rem] border border-slate-300 bg-slate-900 p-2 shadow-lg transition-transform duration-300 hover:scale-[1.01] dark:border-white/10"
                aria-label={`Open ${activeShot.title} preview`}
              >
                <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.5rem] bg-black">
                  <Image
                    src={activeShot.src}
                    alt={activeShot.title}
                    fill
                    priority={activeIndex === 0}
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 80vw, 320px"
                  />
                </div>
              </button>

              {/* Description */}
              <div className="flex flex-col justify-center">
                <div className="inline-flex w-fit rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300">
                  Screen {activeIndex + 1}
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                  {activeShot.title}
                </h3>

                <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
                  {activeShot.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-500/15 dark:text-cyan-300"
                  >
                    Expand Preview
                  </button>
                </div>

                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                  {activeIndex + 1} / {screenshots.length}
                </p>
              </div>
            </div>
          </div>

          {/* Thumbnail rail */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {screenshots.map((shot, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`w-full rounded-2xl border p-3 text-left transition-all duration-300 ${
                    isActive
                      ? "border-cyan-400 bg-cyan-500/10 shadow-md ring-1 ring-cyan-400/30"
                      : "border-slate-200 bg-white hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5">
                      <Image
                        src={shot.src}
                        alt={shot.title}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold sm:text-base">
                        {shot.title}
                      </h3>
                      <p className="mt-1 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {shot.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 px-4 py-6">
          <div className="mx-auto flex h-full max-w-7xl flex-col">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Fullscreen Preview
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">
                  {activeShot.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-white/70">
                  {activeShot.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="rounded-xl border border-white/10 bg-white/10 p-2 text-white transition hover:bg-white/20"
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black/40">
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-4 z-10 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-white/20"
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="relative h-full w-full">
                <Image
                  src={activeShot.src}
                  alt={activeShot.title}
                  fill
                  className="object-contain p-4"
                  sizes="100vw"
                />
              </div>

              <button
                type="button"
                onClick={goNext}
                className="absolute right-4 z-10 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-white/20"
                aria-label="Next screenshot"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-white/70">
                Use arrow keys to navigate and Esc to close.
              </p>
              <p className="text-sm text-white/70">
                {activeIndex + 1} / {screenshots.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}