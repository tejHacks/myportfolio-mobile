"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Project } from "@/data/projects";

/** Horizontal screenshot strip; click any shot to open the lightbox. */
export function Gallery({ project }: { project: Project }) {
  const shots = project.screenshots;
  const desktop = project.platform === "desktop";
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  if (shots.length === 0) return null;

  return (
    <>
      <div className="hide-scrollbar relative -mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8">
        {shots.map((src, i) => (
          <button
            key={src}
            onClick={() => setOpen(i)}
            className={desktop
              ? "group relative aspect-[6/5] w-72 shrink-0 snap-start overflow-hidden rounded-2xl bg-card md:w-[30rem]"
              : "group relative aspect-[9/19] w-44 shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-card md:w-60"}
            aria-label={`Open screenshot ${i + 1} of ${shots.length}`}
          >
            <Image src={src} alt={`${project.name} screenshot ${i + 1}`} fill sizes={desktop ? "420px" : "210px"} className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} screenshot viewer`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                className={desktop ? "relative aspect-[6/5] w-full max-w-[1000px] max-h-[82vh]" : "relative h-[82vh] w-full max-w-[420px]"}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={shots[open]} alt={`${project.name} screenshot ${open + 1}`} fill sizes={desktop ? "1000px" : "420px"} className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <button onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="h-5 w-5" />
            </button>
            {shots.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous screenshot" className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-8">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next screenshot" className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-8">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            <p className="absolute bottom-5 text-sm text-white/70">{open + 1} / {shots.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
