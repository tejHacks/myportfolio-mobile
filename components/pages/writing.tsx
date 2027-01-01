"use client";

import { ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { ArticleRow } from "@/components/writing/article-row";
import { articles as elsewhere } from "@/data/writing";
import type { ArticleMeta } from "@/lib/articles";

export function WritingPage({ local }: { local: ArticleMeta[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const hit = (...text: string[]) => text.join(" ").toLowerCase().includes(q);
  const here = local.filter((a) => hit(a.title, a.description, ...a.tags));
  const away = [...elsewhere].sort((a, b) => b.date.localeCompare(a.date)).filter((a) => hit(a.title, a.excerpt, a.category));

  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 sm:px-8 md:pt-20">
      <PageHeader page="writing" title="Writing" intro={<p>What I learn while building apps: React Native, security, networking, Rust, and how the machine underneath works.</p>} />

      <label className="flex h-14 items-center gap-3 rounded-2xl bg-card px-5 focus-within:outline-2 focus-within:outline-fg">
        <Search className="h-5 w-5 shrink-0 text-subtle" aria-hidden />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the articles" aria-label="Search the articles" className="h-full w-full bg-transparent text-base outline-none placeholder:text-subtle" />
      </label>

      <div aria-live="polite">
        {here.length + away.length === 0 && <p className="mt-10 text-muted">Nothing matches “{query}”. Try one word, like “security”.</p>}

        {here.length > 0 && <ul className="mt-6 divide-y divide-line">{here.map((a) => <ArticleRow key={a.slug} article={a} long />)}</ul>}

        {away.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl font-bold tracking-[-0.03em]">On Medium</h2>
            <ul className="mt-4 divide-y divide-line">
              {away.map((a) => (
                <li key={a.id}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-6 py-4">
                    <span>
                      <span className="block text-lg font-semibold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">{a.title}</span>
                      <span className="mt-1.5 block text-sm text-subtle">{a.dateLabel}, {a.readTime}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-subtle" aria-label="Opens in a new tab" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
