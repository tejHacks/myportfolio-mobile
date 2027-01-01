import Link from "next/link";
import { nav, site, socials } from "@/data/site";
import { workReminder } from "@/data/greetings";

export function Footer() {
  return (
    <footer className="mt-28 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <p className="max-w-sm leading-relaxed text-muted">
            “{workReminder.text}” {workReminder.reference}
          </p>
          <div className="grid grid-cols-2 gap-x-14 text-[15px] sm:grid-cols-3">
            {[nav.slice(0, 4), nav.slice(4)].map((group, i) => (
              <ul key={i}>
                {group.map((n) => (
                  <li key={n.href}><Link href={n.href} className="block py-1.5 text-muted hover:text-fg">{n.label}</Link></li>
                ))}
                {i === 1 && <li><a href={site.resume} target="_blank" rel="noopener noreferrer" className="block py-1.5 text-muted hover:text-fg">Résumé</a></li>}
              </ul>
            ))}
            <ul>
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="block py-1.5 text-muted hover:text-fg">{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 text-sm text-subtle">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
