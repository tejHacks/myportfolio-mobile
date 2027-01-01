import Image from "next/image";
import Link from "next/link";
import { bestApps, desktopWork, otherWork, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { AppIcon, PhoneFrame, WindowFrame, tint } from "./project-mockup";

const fact = (p: Project) => p.competitions?.[0]?.name ?? p.metrics?.join(", ");

function Caption({ p }: { p: Project }) {
  return (
    <div className="mt-5">
      <h3 className="display text-2xl font-bold tracking-[-0.02em] decoration-accent decoration-2 underline-offset-[6px] group-hover:underline">{p.name}</h3>
      <p className="mt-1.5 max-w-lg text-[17px] leading-relaxed text-muted">{p.tagline}</p>
      {fact(p) && <p className="mt-1.5 font-semibold">{fact(p)}</p>}
    </div>
  );
}

/** An app shown by its own screens. `wide` fills the row with three of them. */
export function AppTile({ project: p, wide = false }: { project: Project; wide?: boolean }) {
  const shots = p.screenshots.slice(0, wide ? 3 : 2);
  return (
    <Link href={`/projects/${p.slug}`} className={cn("group block", wide && "sm:col-span-2")}>
      <div className={cn("flex h-[22rem] justify-center gap-4 overflow-hidden rounded-[2rem] px-6 pt-10 md:h-[27rem] md:gap-6", wide && "md:h-[31rem]")} style={tint(p)}>
        {shots.map((s, i) => (
          <PhoneFrame
            key={s}
            src={s}
            alt={i === 0 ? `${p.name} on a phone` : ""}
            className={cn("w-[44%] max-w-[13rem] self-start transition-transform duration-500 ease-out group-hover:-translate-y-2", wide && "max-w-[15rem]", i === 1 && "mt-10", i === 2 && "hidden md:block")}
          />
        ))}
      </div>
      <Caption p={p} />
    </Link>
  );
}

/** One line for an app: icon, name and what it does. */
export function AppRow({ project: p }: { project: Project }) {
  return (
    <li>
      <Link href={`/projects/${p.slug}`} className="group flex items-start gap-4 py-4">
        <AppIcon project={p} size={48} />
        <span className="min-w-0">
          <span className="block text-lg font-semibold leading-tight decoration-accent decoration-2 underline-offset-4 group-hover:underline">{p.name}</span>
          <span className="mt-1 block leading-snug text-muted">{p.tagline}</span>
        </span>
      </Link>
    </li>
  );
}

const heading = "text-3xl font-bold tracking-[-0.03em] md:text-4xl";

/** The first tile is wide; the last is too when it would otherwise sit alone in its row. */
const isWide = (i: number, count: number) => i === 0 || (i === count - 1 && count % 2 === 0);

export function ProjectList() {
  return (
    <>
      <section aria-label="Mobile apps" className="grid gap-x-7 gap-y-14 sm:grid-cols-2">
        {bestApps.map((p, i) => <AppTile key={p.slug} project={p} wide={isWide(i, bestApps.length)} />)}
      </section>

      <section className="mt-28">
        <h2 className={heading}>For the Mac and the web</h2>
        <div className="mt-8 grid gap-x-7 gap-y-14 sm:grid-cols-2">
          {desktopWork.map((p, i) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className={cn("group block", isWide(i, desktopWork.length) && "sm:col-span-2")}>
              <div className={cn("flex h-[19rem] justify-center overflow-hidden rounded-[2rem] px-8 pt-10 md:h-[24rem]", isWide(i, desktopWork.length) && "md:h-[34rem]")} style={tint(p)}>
                {p.platform === "desktop" ? (
                  <WindowFrame className={cn("max-w-[30rem] self-start", isWide(i, desktopWork.length) && "max-w-[44rem]")}>
                    <Image src={p.screenshots[0]} alt={`${p.name} in a window`} fill sizes="700px" className="object-cover object-top" />
                  </WindowFrame>
                ) : (
                  p.screenshots.slice(0, 2).map((s, n) => <PhoneFrame key={s} src={s} alt={n ? "" : `${p.name} on a phone`} className={cn("mx-2.5 w-[44%] max-w-[13rem] self-start", n && "mt-10")} />)
                )}
              </div>
              <Caption p={p} />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-28">
        <h2 className={heading}>More apps</h2>
        <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">{otherWork.map((p) => <AppRow key={p.slug} project={p} />)}</ul>
      </section>
    </>
  );
}
