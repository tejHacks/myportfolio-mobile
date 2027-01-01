import Image from "next/image";
import Link from "next/link";
import { experiences } from "@/data/experience";
import { getProject } from "@/data/projects";
import type { ArticleMeta } from "@/lib/articles";
import { WindowFrame } from "@/components/projects/project-mockup";
import { buttonVariants, textLink } from "@/components/shared/ui";
import { ArticleRow } from "@/components/writing/article-row";
import { Hero } from "./hero";

export function Home({ latest }: { latest: ArticleMeta[] }) {
  const cleanup = getProject("cleanup")!;
  return (
    <>
      <Hero />

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8 md:mt-24">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-card p-7 md:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">My Mac was full, so I built Cleanup.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">It found over 140 GB of old build files on my own laptop. It clears them on a schedule, and everything goes to the Trash first.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={cleanup.links.dmg} className={buttonVariants.primary}>Download for Mac</a>
              <Link href="/projects/cleanup" className={buttonVariants.secondary}>How it works</Link>
            </div>
          </div>
          <WindowFrame>
            <Image src={cleanup.screenshots[0]} alt="Cleanup showing the free space on a Mac and what is filling it" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover object-top" />
          </WindowFrame>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-6xl gap-20 px-5 sm:px-8 md:mt-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-[-0.03em]">Where I’ve worked</h2>
          <ul className="mt-6 divide-y divide-line">
            {experiences.slice(0, 5).map((e) => (
              <li key={e.company} className="py-4">
                <p className="flex flex-wrap justify-between gap-x-4">
                  <span className="text-lg font-semibold">{e.company}</span>
                  <span className="pt-1 text-sm tabular-nums text-subtle">{e.period}</span>
                </p>
                <p className="text-muted">{e.role}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6"><Link href="/experience" className={textLink}>All experience</Link></p>
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-[-0.03em]">What I’ve written lately</h2>
          <ul className="mt-6 divide-y divide-line">
            {latest.map((a) => <ArticleRow key={a.slug} article={a} />)}
          </ul>
          <p className="mt-6"><Link href="/writing" className={textLink}>All articles</Link></p>
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8 md:mt-40">
        <h2 className="max-w-3xl text-balance text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">Have an app in mind? Let’s talk about it.</h2>
        <Link href="/contact" className={`${buttonVariants.primary} mt-8`}>Get in touch</Link>
      </section>
    </>
  );
}
