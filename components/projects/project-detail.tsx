import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Project } from "@/data/projects";
import { buttonVariants } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import { AppIcon, PhoneFrame, WindowFrame, tint } from "./project-mockup";
import { Gallery } from "./gallery";
import { AppRow } from "./project-list";

const linkLabels = {
  live: "Open the site",
  playStore: "Get it on Google Play",
  appStore: "Get it on the App Store",
  apkPure: "Get it on APKPure",
  apk: "Download for Android",
  dmg: "Download for Mac",
  github: "See the code",
  caseStudy: "Case study",
} as const;

export function ProjectDetail({ project: p, related }: { project: Project; related: Project[] }) {
  const links = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).filter((k) => p.links[k]);
  const facts = [...(p.competitions ?? []).map((c) => c.name), ...(p.metrics ?? [])];
  const desktop = p.platform === "desktop";

  return (
    <article className="mx-auto max-w-6xl px-5 pt-6 sm:px-8 md:pt-10">
      <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg"><ArrowLeft className="h-4 w-4" aria-hidden /> All projects</Link>

      <header className="mt-6 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
        <div>
          <AppIcon project={p} size={72} />
          <h1 className="mt-6 text-5xl font-bold leading-none tracking-[-0.04em] md:text-7xl">{p.name}</h1>
          <p className="mt-5 max-w-xl text-xl leading-snug text-muted md:text-2xl">{p.tagline}</p>
          {facts.length > 0 && <ul className="mt-6 space-y-1 font-semibold">{facts.map((f) => <li key={f}>{f}</li>)}</ul>}
          {links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((k, i) => (
                <a key={k} href={p.links[k]} target="_blank" rel="noopener noreferrer" className={buttonVariants[i === 0 ? "primary" : "secondary"]}>{linkLabels[k]}</a>
              ))}
            </div>
          )}
        </div>
        {p.screenshots.length > 0 && (
          <div className="flex h-[26rem] justify-center gap-5 overflow-hidden rounded-[2rem] px-7 pt-10 md:h-[34rem]" style={tint(p)}>
            {desktop ? (
              <WindowFrame className="self-start"><Image src={p.screenshots[0]} alt={`${p.name} in a window`} fill priority sizes="560px" className="object-cover object-top" /></WindowFrame>
            ) : (
              p.screenshots.slice(0, 2).map((s, i) => <PhoneFrame key={s} src={s} priority alt={`${p.name}, screen ${i + 1}`} className={cn("w-[46%] max-w-[15rem] self-start", i === 1 && "mt-12")} />)
            )}
          </div>
        )}
      </header>

      <div className="mt-20 grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="space-y-12 text-lg leading-relaxed text-muted">
          <p className="text-xl leading-relaxed text-fg">{p.overview}</p>
          <section>
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-fg">The problem</h2>
            <p>{p.problem}</p>
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-fg">What I built</h2>
            <p>{p.solution}</p>
          </section>
          {p.origins && <p className="text-base">{p.origins}</p>}
        </div>
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold tracking-tight">What it does</h2>
            <ul className="mt-4 divide-y divide-line">{p.features.map((f) => <li key={f} className="py-3 leading-snug">{f}</li>)}</ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-tight">Built with</h2>
            <p className="mt-3 leading-relaxed text-muted">{p.tech.join(", ")}</p>
          </section>
        </div>
      </div>

      {p.screenshots.length > 1 && (
        <section className="mt-20">
          <h2 className="mb-6 text-3xl font-bold tracking-[-0.03em]">Screens</h2>
          <Gallery project={p} />
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-20 border-t border-line pt-12">
          <h2 className="text-3xl font-bold tracking-[-0.03em]">See next</h2>
          <ul className="mt-4 grid gap-x-12 sm:grid-cols-2">{related.map((r) => <AppRow key={r.slug} project={r} />)}</ul>
        </section>
      )}
    </article>
  );
}
