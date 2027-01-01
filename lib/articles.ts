import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/** Articles readable on this site: markdown files in content/articles, rendered at build time. */
const DIR = path.join(process.cwd(), "content/articles");

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  dateLabel: string;
  tags: string[];
  minutes: number;
}
export type Article = ArticleMeta & { html: string };

const label = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function read(file: string): Article {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  // Each file repeats its title, subtitle and a rule at the top. The page shows those itself.
  const body = content.replace(/^\s*# .*\n+/, "").replace(/^\*[^\n]+\*\n+/, "").replace(/^---\n+/, "");
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date).slice(0, 10);
  return {
    slug: file.replace(/\.md$/, "").replace(/^\d+-/, ""),
    title: String(data.title),
    description: String(data.description ?? ""),
    date,
    dateLabel: label(date),
    tags: (data.tags ?? []).map(String),
    minutes: Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220)),
    // Links between articles are written for the blog ("../slug/").
    html: marked.parse(body, { async: false }).replace(/href="\.\.\/([a-z0-9-]+)\/"/g, 'href="/writing/$1"'),
  };
}

let cache: Article[] | undefined;
export function allArticles(): Article[] {
  return (cache ??= fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(read)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)));
}

export const getArticle = (slug: string) => allArticles().find((a) => a.slug === slug);
export const articleList = (): ArticleMeta[] => allArticles().map(({ html: _html, ...meta }) => meta);
