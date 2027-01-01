import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { textLink } from "@/components/shared/ui";
import { projectsUsing } from "@/data/projects";
import { pillars, toolbox, toolboxCategories } from "@/data/skills";

export function SkillsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-8 md:pt-20">
      <PageHeader page="skills" title="Skills" intro={<p>Mobile is my strongest ground. I also build the APIs behind my apps, and I run machine learning on the phone when a product needs it.</p>} />

      <div className="divide-y divide-line border-t border-line">
        {pillars.map((p) => (
          <section key={p.id} className="grid gap-x-12 gap-y-6 py-12 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em]">{p.title}</h2>
              <p className="mt-3 max-w-sm leading-relaxed text-muted">{p.blurb}</p>
            </div>
            <dl className="divide-y divide-line">
              {p.skills.map((s) => {
                const used = projectsUsing(s.match ?? s.name).slice(0, 3);
                return (
                  <div key={s.name} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 first:pt-0 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-semibold">{s.name}</dt>
                    <dd className="text-muted">
                      {s.hint ?? used.map((u, i) => (
                        <span key={u.slug}>{i > 0 && ", "}<Link href={`/projects/${u.slug}`} className="underline decoration-line-strong underline-offset-4 hover:text-fg hover:decoration-accent">{u.name}</Link></span>
                      ))}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-[2rem] bg-card p-7 md:p-12">
        <h2 className="text-3xl font-bold tracking-[-0.03em]">Everything I use</h2>
        <p className="mt-2 text-muted">Bold is what I use most.</p>
        <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {toolboxCategories.map((c) => (
            <div key={c.id}>
              <h3 className="text-sm text-subtle">{c.label}</h3>
              <ul className="mt-3 space-y-1.5">{toolbox[c.id].map((t) => <li key={t.name} className={t.level === "core" ? "font-semibold" : "text-muted"}>{t.name}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <p className="mt-12 text-lg"><Link href="/projects" className={textLink}>See what I’ve built with them</Link></p>
    </div>
  );
}
