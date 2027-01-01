"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants, textLink } from "@/components/shared/ui";
import { site, socials } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Form delivery: if NEXT_PUBLIC_FORMSPREE_ID is set, messages are POSTed to
 * Formspree. Otherwise the visitor's mail app opens with everything prefilled.
 */
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold">{label}</span>
      {children}
    </label>
  );
}

const inputCls = "w-full rounded-xl border border-line-strong bg-bg px-4 py-3.5 text-base outline-none placeholder:text-subtle focus:border-fg";

export function ContactPage() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    setState("sending");

    if (FORMSPREE_ID) {
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, { method: "POST", headers: { Accept: "application/json" }, body: data });
        setState(res.ok ? "sent" : "error");
      } catch {
        setState("error");
      }
      return;
    }

    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project inquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    setTimeout(() => setState("sent"), 400);
  };

  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-8 md:pt-20">
      <PageHeader page="contact" title="Get in touch" intro={<p>Tell me about the app you have in mind, the role you’re filling, or the problem you’re stuck on. I usually reply within a day.</p>} />

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Form */}
        <div className="card relative overflow-hidden rounded-[2rem] p-7 md:p-9">
          <AnimatePresence mode="wait">
            {state === "sent" ? (
              <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                <motion.svg width="88" height="88" viewBox="0 0 88 88" aria-hidden>
                  <motion.circle cx="44" cy="44" r="40" fill="none" stroke="var(--accent)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} />
                  <motion.path d="M28 45 L40 57 L61 34" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.5, ease: "easeOut" }} />
                </motion.svg>
                <h2 className="mt-6 text-2xl font-bold tracking-tight">{FORMSPREE_ID ? "Message sent." : "Your mail app is ready."}</h2>
                <p className="mt-2 max-w-sm text-sm text-muted">{FORMSPREE_ID ? "Thank you. I usually reply within 24 hours." : "Just hit send there and it lands straight in my inbox. I usually reply within 24 hours."}</p>
                <button onClick={() => setState("idle")} className="mt-6 text-sm text-muted underline-offset-4 hover:text-fg hover:underline">Send another</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                <h2 className="text-2xl font-bold tracking-tight">Send me a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name"><input name="name" required autoComplete="name" placeholder="Your name" className={inputCls} /></Field>
                  <Field label="Email"><input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputCls} /></Field>
                </div>
                <Field label="Message">
                  <textarea name="message" required rows={6} placeholder="What are you building?" className={cn(inputCls, "resize-y")} />
                </Field>
                <div className="flex flex-wrap items-center gap-4">
                                      <button type="submit" disabled={state === "sending"} className={cn(buttonVariants.primary, "disabled:opacity-60")}>
                      <Send className="h-4 w-4" /> {state === "sending" ? "Sending…" : "Send message"}
                    </button>
                  {state === "error" && <p className="text-sm text-red-500" role="alert">Something went wrong. Email me directly at {site.email}.</p>}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Details */}
        <dl className="space-y-6 rounded-[2rem] bg-card p-7 md:p-9">
          {[
            { label: "Email", value: site.email, href: `mailto:${site.email}` },
            { label: "Phone", value: site.phone, href: site.phoneHref },
            { label: "Based in", value: `${site.location}, open to remote work` },
          ].map((d) => (
            <div key={d.label}>
              <dt className="text-sm text-subtle">{d.label}</dt>
              <dd className="mt-1 break-words text-lg">{d.href ? <a href={d.href} className={textLink}>{d.value}</a> : d.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Socials */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold tracking-[-0.03em]">Elsewhere</h2>
        <ul className="mt-4 divide-y divide-line">
          {socials.filter((x) => x.external).map((x) => (
            <li key={x.name}>
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                <span className="text-lg font-semibold decoration-accent decoration-2 underline-offset-4 group-hover:underline">{x.name}</span>
                <span className="truncate text-muted">{x.username}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
