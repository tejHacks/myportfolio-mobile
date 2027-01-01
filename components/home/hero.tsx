"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import { buttonVariants } from "@/components/shared/ui";
import { Phone } from "./phone";

const swap = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

/** The phone, and beside it either an introduction or the story of the open app. */
export function Hero() {
  const [app, setApp] = useState<Project | null>(null);
  const fact = app?.competitions?.[0]?.name ?? app?.metrics?.join(", ");

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-10 pt-8 sm:px-8 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1fr_340px] lg:gap-20 lg:py-10">
      <div className="lg:min-h-[24rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {app ? (
            <motion.div key={app.slug} {...swap}>
              <h2 className="text-5xl font-bold leading-none tracking-[-0.035em] md:text-7xl">{app.name}</h2>
              <p className="mt-6 max-w-lg text-xl leading-snug md:text-2xl">{app.tagline}</p>
              {fact && <p className="mt-5 text-lg text-muted">{fact}</p>}
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={`/projects/${app.slug}`} className={buttonVariants.primary}>
                  Read about {app.name.replace(" redesign", "")} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <button type="button" onClick={() => setApp(null)} className={buttonVariants.secondary}>Close app</button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="intro" {...swap}>
              <h1 className="text-[clamp(3rem,8.5vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.045em]">
                <span className="block">I’m Olateju.</span> <span className="block">I build</span> <span className="block">mobile apps.</span>
              </h1>
              <p className="mt-7 max-w-lg text-xl leading-relaxed text-muted">
                React Native engineer in Ibadan, Nigeria. This phone has my eleven best apps on it. Tap one.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/projects" className={buttonVariants.primary}>See all projects</Link>
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className={buttonVariants.secondary}>Résumé</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Phone app={app} onOpen={setApp} />
    </section>
  );
}
