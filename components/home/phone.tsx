"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BatteryFull, BriefcaseBusiness, FileText, Mail, PenLine, Trophy, Wifi } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { bestApps, getProject, otherWork, type Project } from "@/data/projects";
import { scriptureOfTheDay, type Scripture } from "@/data/greetings";
import { site } from "@/data/site";
import { StackGame } from "./stack-game";
import { AppIcon } from "@/components/projects/project-mockup";
import { cn } from "@/lib/utils";

const icons = [...bestApps, getProject("cleanup")!];
const folder = otherWork.slice(0, 4);

const dock = [
  { label: "Experience", href: "/experience", icon: BriefcaseBusiness },
  { label: "Writing", href: "/writing", icon: PenLine },
  { label: "Résumé", href: site.resume, icon: FileText },
  { label: "Contact", href: "/contact", icon: Mail },
];

const label = "mt-1.5 block w-full truncate text-center text-[11px] font-medium leading-tight text-[#16151a]";

/** A phone you can use: tap an icon and the app opens with its real screens. */
export function Phone({ app, onOpen }: { app: Project | null; onOpen: (p: Project | null) => void }) {
  const [clock, setClock] = useState("9:41");
  const [verse, setVerse] = useState<Scripture | null>(null);
  const [shot, setShot] = useState(0);
  const [playing, setPlaying] = useState(false);
  const gameIcon = useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = useState("50% 50%");
  const screen = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);

  // Set after mount so the server and the visitor's clock can't disagree.
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" }));
    tick();
    setVerse(scriptureOfTheDay());
    const t = setInterval(tick, 10_000);
    return () => clearInterval(t);
  }, []);

  const zoomFrom = (el: HTMLButtonElement) => {
    const s = screen.current!.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setOrigin(`${r.left + r.width / 2 - s.left}px ${r.top + 28 - s.top}px`);
  };

  const open = (p: Project, el: HTMLButtonElement) => {
    zoomFrom(el);
    setShot(0);
    onOpen(p);
  };

  const startGame = () => {
    setPlaying(true);
    // The score is at the top and the blocks are at the bottom, so bring the whole phone into view.
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    body.current?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  };

  const closeGame = () => {
    setPlaying(false);
    requestAnimationFrame(() => gameIcon.current?.focus({ preventScroll: true }));
  };

  const shots = app?.screenshots ?? [];
  const wide = app?.platform === "desktop";

  return (
    <div
      ref={body}
      className="relative mx-auto w-full max-w-[340px] rounded-[3.25rem] bg-[#16151a] p-[10px] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)] ring-1 ring-white/10"
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (playing) closeGame();
        else if (app) onOpen(null);
      }}
    >
      <div ref={screen} className="wallpaper relative aspect-[9/19.2] overflow-hidden rounded-[2.65rem]">
        {/* Home screen */}
        <div className="flex h-full flex-col" inert={app || playing ? true : undefined}>
          <div className="flex h-12 shrink-0 items-center justify-between px-7 pt-1.5 text-[13px] font-semibold text-[#16151a]">
            <span className="tabular-nums">{clock}</span>
            <span className="flex items-center gap-1.5" aria-hidden><Wifi className="h-4 w-4" /><BatteryFull className="h-5 w-5" /></span>
          </div>

          <div className="grid grid-cols-2 gap-3 px-5 pt-2">
            <Link href="/projects/lumicare" className="flex aspect-square flex-col justify-between rounded-[1.5rem] bg-[#16151a] p-3.5 text-white">
              <Trophy className="h-6 w-6 text-accent" aria-hidden />
              <span>
                <span className="display block text-2xl font-bold leading-none">1st place</span>
                <span className="mt-1.5 block text-[12px] leading-snug text-white/75">MTN PachiPanda Challenge 3.0, with LumiCare</span>
              </span>
            </Link>
            <div className="flex aspect-square flex-col justify-between overflow-hidden rounded-[1.5rem] bg-white p-3.5 text-[#16151a]">
              <p className="line-clamp-5 text-[12.5px] leading-snug">{verse?.text}</p>
              <p className="text-[11px] text-[#6b6975]">{verse?.reference}</p>
            </div>
          </div>

          <ul className="grid grid-cols-4 gap-x-2 gap-y-3.5 px-4 pt-5">
            {icons.map((p) => (
              <li key={p.slug}>
                <button type="button" onClick={(e) => open(p, e.currentTarget)} aria-label={`Open ${p.name}`} className="block w-full transition-transform active:scale-90">
                  <span className="mx-auto block w-14"><AppIcon project={p} size={56} /></span>
                  <span className={label}>{p.name.replace(" redesign", "")}</span>
                </button>
              </li>
            ))}
            <li>
              <Link href="/projects" className="block transition-transform active:scale-90" aria-label="More projects">
                <span className="mx-auto grid h-14 w-14 grid-cols-2 place-content-center place-items-center gap-1 rounded-[28%] bg-white/55">
                  {folder.map((p) => <AppIcon key={p.slug} project={p} size={19} />)}
                </span>
                <span className={label}>More</span>
              </Link>
            </li>
            <li>
              <button ref={gameIcon} type="button" onClick={(e) => { zoomFrom(e.currentTarget); startGame(); }} aria-label="Play Stack, a small game" className="block w-full transition-transform active:scale-90">
                <span className="mx-auto flex h-14 w-14 flex-col items-center justify-center gap-[3px] rounded-[26%] bg-[#16151a]" aria-hidden>
                  <span className="ml-2 h-2 w-5 rounded-[3px] bg-accent" />
                  <span className="h-2 w-6 rounded-[3px] bg-white/85" />
                  <span className="h-2 w-8 rounded-[3px] bg-white/55" />
                </span>
                <span className={label}>Stack</span>
              </button>
            </li>
          </ul>

          <ul className="mx-3 mb-3 mt-auto grid grid-cols-4 rounded-[1.9rem] bg-white/50 px-1 py-3">
            {dock.map(({ label: l, href, icon: Icon }) => (
              <li key={l}>
                <Link href={href} {...(href === site.resume ? { target: "_blank" } : {})} aria-label={l} className="mx-auto grid h-14 w-14 place-items-center rounded-[28%] bg-[#16151a] text-white transition-transform active:scale-90">
                  <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Open app */}
        <AnimatePresence>
          {app && (
            <motion.div
              key={app.slug}
              role="group"
              aria-label={`${app.name} on the phone`}
              className="absolute inset-0 z-10 overflow-hidden bg-[#16151a]"
              style={{ transformOrigin: origin }}
              initial={{ scale: 0.12, opacity: 0, borderRadius: 120 }}
              animate={{ scale: 1, opacity: 1, borderRadius: 42 }}
              exit={{ scale: 0.12, opacity: 0, borderRadius: 120 }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
            >
              <button
                type="button"
                onClick={() => setShot((i) => (i + 1) % shots.length)}
                aria-label={`Next screen. Screen ${shot + 1} of ${shots.length}`}
                className="absolute inset-0 focus-visible:-outline-offset-4"
              >
                {shots.map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt={i === shot ? `${app.name}, screen ${i + 1}` : ""}
                    fill
                    sizes="340px"
                    className={cn("transition-opacity duration-200", wide ? "object-contain" : "object-cover object-top", i === shot ? "opacity-100" : "opacity-0")}
                  />
                ))}
              </button>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-black/75 to-transparent pb-1 pt-12">
                <span className="flex gap-1.5" aria-hidden>
                  {shots.map((s, i) => <span key={s} className={cn("h-1.5 w-1.5 rounded-full", i === shot ? "bg-white" : "bg-white/40")} />)}
                </span>
                <button type="button" onClick={() => onOpen(null)} aria-label="Go back to the home screen" className="pointer-events-auto grid h-9 w-44 place-items-center">
                  <span className="h-[5px] w-32 rounded-full bg-white" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {playing && (
            <motion.div
              role="group"
              aria-label="Stack, a small game"
              className="absolute inset-0 z-10 overflow-hidden bg-[#16151a]"
              style={{ transformOrigin: origin }}
              initial={{ scale: 0.12, opacity: 0, borderRadius: 120 }}
              animate={{ scale: 1, opacity: 1, borderRadius: 42 }}
              exit={{ scale: 0.12, opacity: 0, borderRadius: 120 }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
            >
              <StackGame onClose={closeGame} />
            </motion.div>
          )}
        </AnimatePresence>

        <div aria-hidden className="pointer-events-none absolute left-1/2 top-2.5 z-20 h-[26px] w-[86px] -translate-x-1/2 rounded-full bg-[#16151a]" />
      </div>
    </div>
  );
}
