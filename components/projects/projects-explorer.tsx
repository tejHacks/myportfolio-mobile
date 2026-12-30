"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { filterProjects, filters, projects, sections, spotlightSlugs, type Project } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { CompactCard } from "./compact-card";
import { cn } from "@/lib/utils";

const GITHUB = "https://github.com/tejHacks";

type FilterId = (typeof filters)[number]["id"];

/** Grid that shuffles in on load and re-flows with layout animations. */
function Grid({ list, allowLarge = false, cols = 3 }: { list: Project[]; allowLarge?: boolean; cols?: 2 | 3 }) {
  // In a 3-column grid, a list that would leave one or two cards stranded on the
  // last row starts with a double-width card instead, so every row is full.
  const widenFirst = allowLarge && cols === 3 && list.length % 3 === 2;
  return (
    <motion.div layout className={cn("grid grid-flow-dense gap-5 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")}>
      <AnimatePresence mode="popLayout">
        {list.map((p, i) => {
          const large = (allowLarge && p.size === "large") || (widenFirst && i === 0);
          return (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.94, rotate: i % 2 ? 1.5 : -1.5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0, transition: { duration: 0.6, delay: Math.min(i, 8) * 0.05, ease: [0.16, 1, 0.3, 1] } }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
              className={cn(large && "sm:col-span-2")}
            >
              <ProjectCard project={p} large={large} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
}

/** Four-up grid of small tiles for secondary work. */
function CompactGrid({ list }: { list: Project[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((p) => (
        <CompactCard key={p.slug} project={p} />
      ))}
    </div>
  );
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-16 first:mt-0">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">{eyebrow}</p>
      <h2 className="mb-6 mt-1 text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

/**
 * Animated category tabs. "All" is curated for skimmers: SeizeUp and
 * LumiCare full width plus two featured projects, five selected projects, then everything
 * else folded behind one "More projects" line.
 */
export function ProjectsExplorer() {
  const [active, setActive] = useState<FilterId>("all");

  // Deep-link support: /projects#games
  useEffect(() => {
    const hash = window.location.hash.slice(1) as FilterId;
    if (filters.some((f) => f.id === hash)) setActive(hash);
  }, []);

  const select = (id: FilterId) => {
    setActive(id);
    history.replaceState(null, "", id === "all" ? window.location.pathname : `#${id}`);
  };

  const spotlight = spotlightSlugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => Boolean(p));
  const bySlug = (slugs: string[]) => slugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => Boolean(p) && !p!.archived);
  const placed = new Set([...spotlightSlugs, ...sections.flatMap((s) => s.slugs)]);
  // Everything not hand-picked above, newest-ranked first and earlier work last.
  const more = [...projects.filter((p) => !placed.has(p.slug) && !p.archived), ...projects.filter((p) => !placed.has(p.slug) && p.archived)];
  const [showMore, setShowMore] = useState(false);

  return (
    <LayoutGroup>
      <div role="tablist" aria-label="Filter projects" className="hide-scrollbar -mx-4 mb-10 flex gap-1 overflow-x-auto px-4 pb-1">
        {filters.map((f) => {
          const on = f.id === active;
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={on}
              onClick={() => select(f.id)}
              className={cn("relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors", on ? "text-bg" : "text-muted hover:text-fg")}
            >
              {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative z-10">
                {f.label} <span className="font-mono text-[10px] opacity-60">{filterProjects(f.id).length}</span>
              </span>
            </button>
          );
        })}
      </div>

      {active !== "all" ? (
        <Grid list={filterProjects(active)} />
      ) : (
        <>
          <Section eyebrow="Featured" title="Start here">
            <Grid list={spotlight} cols={2} allowLarge />
          </Section>

          {sections.map((s) => (
            <Section key={s.eyebrow} eyebrow={s.eyebrow} title={s.title}>
              {s.compact ? <CompactGrid list={bySlug(s.slugs)} /> : <Grid list={bySlug(s.slugs)} allowLarge />}
            </Section>
          ))}

          <section className="mt-16">
            <div className="card flex flex-col gap-4 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">More projects</p>
                <p className="mt-1 font-semibold">{more.length}+ other apps across mobile, games and dev tools.</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setShowMore((v) => !v)}
                  aria-expanded={showMore}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-4 py-2 text-sm text-muted hover:text-fg"
                >
                  {showMore ? "Hide" : "Show here"}
                  <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", showMore && "rotate-180")} />
                </button>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg">
                  See them on GitHub <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <AnimatePresence initial={false}>
              {showMore && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="pt-6">
                    <CompactGrid list={more} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </>
      )}
    </LayoutGroup>
  );
}
