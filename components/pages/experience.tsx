import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/shared/ui";
import { education, experiences } from "@/data/experience";
import { site } from "@/data/site";

export function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-8 md:pt-20">
      <PageHeader
        page="experience"
        title="Experience"
        intro={
          <>
            <p>I’ve led engineering on an award-winning health app, run a marketplace project with designers and backend developers, and taught web development to classes of beginners.</p>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className={`${buttonVariants.primary} mt-7`}>Open my résumé</a>
          </>
        }
      />

      <ol className="divide-y divide-line border-t border-line">
        {experiences.map((e) => (
          <li key={e.company} className="grid gap-x-10 gap-y-3 py-10 md:grid-cols-[11rem_1fr]">
            <p className="tabular-nums text-subtle md:pt-1.5">{e.period}</p>
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em] md:text-3xl">{e.company}</h2>
              <p className="mt-1 text-lg font-semibold">{e.role}{e.type && <span className="font-normal text-muted">, {e.type}</span>}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{e.description}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed marker:text-accent">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              <p className="mt-4 text-sm text-subtle">{e.tags.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-16 rounded-[2rem] bg-card p-7 md:p-12">
        <h2 className="text-3xl font-bold tracking-[-0.03em]">Education</h2>
        <p className="mt-4 text-xl font-semibold">{education.degree}, {education.school}</p>
        <p className="mt-1 tabular-nums text-muted">{education.period}</p>
        <div className="mt-7 grid gap-8 md:grid-cols-2">
          {[["Leadership", education.achievements], ["Coursework", education.coursework]].map(([t, items]) => (
            <div key={t as string}>
              <h3 className="font-semibold">{t as string}</h3>
              <ul className="mt-2 space-y-1 leading-relaxed text-muted">{(items as string[]).map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
