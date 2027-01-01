import type { ReactNode } from "react";
import { pageScriptures, type PageKey } from "@/data/greetings";

/** Page title, introduction and the page's own scripture. */
export function PageHeader({ page, title, intro }: { page: PageKey; eyebrow?: string; title: ReactNode; intro?: ReactNode }) {
  const s = pageScriptures[page];
  return (
    <header className="mb-14 max-w-3xl md:mb-20">
      <h1 className="text-balance text-5xl font-bold leading-[1] tracking-[-0.035em] md:text-7xl">{title}</h1>
      {intro && <div className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">{intro}</div>}
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-subtle">
        “{s.text}” {s.reference}
      </p>
    </header>
  );
}
