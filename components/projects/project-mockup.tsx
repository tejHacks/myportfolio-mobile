import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** A screenshot in a phone. */
export function PhoneFrame({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative aspect-[9/19] shrink-0 overflow-hidden rounded-[1.9rem] bg-[#16151a] p-[6px] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.5)]", className)}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.55rem]">
        <Image src={src} alt={alt} fill sizes="260px" priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** A screenshot in a desktop window. */
export function WindowFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-full overflow-hidden rounded-xl bg-[#e9e8ed] shadow-[0_24px_60px_-28px_rgb(0_0_0/0.5)] ring-1 ring-black/10", className)}>
      <div className="flex h-7 items-center gap-1.5 px-3" aria-hidden>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
      </div>
      <div className="relative aspect-[6/5] w-full">{children}</div>
    </div>
  );
}

/** App icon, or the first letter when there isn't one. */
export function AppIcon({ project, size = 44 }: { project: Project; size?: number }) {
  return (
    <span
      className="relative grid shrink-0 place-items-center overflow-hidden rounded-[26%] text-white"
      style={{ width: size, height: size, background: project.icon ? "#fff" : project.color }}
    >
      {project.icon ? (
        <Image src={project.icon} alt="" fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <span className="font-bold" style={{ fontSize: size * 0.45 }}>{project.name.charAt(0)}</span>
      )}
    </span>
  );
}

/** The app's own colour, softened to sit behind its screens in either theme. */
export const tint = (p: Project) => ({ background: `color-mix(in oklab, ${p.color} 20%, var(--card))` });
