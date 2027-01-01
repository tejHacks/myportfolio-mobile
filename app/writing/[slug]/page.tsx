import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleRow } from "@/components/writing/article-row";
import { allArticles, articleList, getArticle } from "@/lib/articles";

export const dynamicParams = false;
export const generateStaticParams = () => allArticles().map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.description, openGraph: { type: "article", title: a.title, description: a.description, publishedTime: a.date } };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const shared = (o: { tags: string[] }) => o.tags.filter((t) => a.tags.includes(t)).length;
  const next = articleList().filter((o) => o.slug !== a.slug).sort((x, y) => shared(y) - shared(x)).slice(0, 3);

  return (
    <article className="mx-auto max-w-[44rem] px-5 pt-8 sm:px-8 md:pt-14">
      <Link href="/writing" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg"><ArrowLeft className="h-4 w-4" aria-hidden /> All articles</Link>
      <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.06] tracking-[-0.03em] md:text-5xl">{a.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{a.description}</p>
      <p className="mt-5 text-sm text-subtle">{a.dateLabel}, {a.minutes} min read</p>
      {/* My own markdown, rendered at build time. */}
      <div className="prose mt-12" dangerouslySetInnerHTML={{ __html: a.html }} />
      <section className="mt-20 border-t border-line pt-10">
        <h2 className="text-2xl font-bold tracking-tight">Read next</h2>
        <ul className="mt-3 divide-y divide-line">{next.map((n) => <ArticleRow key={n.slug} article={n} />)}</ul>
      </section>
    </article>
  );
}
