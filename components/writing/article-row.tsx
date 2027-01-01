import Link from "next/link";
import type { ArticleMeta } from "@/lib/articles";

export function ArticleRow({ article: a, long = false }: { article: ArticleMeta; long?: boolean }) {
  return (
    <li>
      <Link href={`/writing/${a.slug}`} className="group block py-4">
        <span className="block text-lg font-semibold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">{a.title}</span>
        {long && <span className="mt-1.5 block max-w-2xl leading-relaxed text-muted">{a.description}</span>}
        <span className="mt-1.5 block text-sm text-subtle">{a.dateLabel}, {a.minutes} min read</span>
      </Link>
    </li>
  );
}
