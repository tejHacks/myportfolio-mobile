"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, Mail, PenLine, Search, UserRound } from "lucide-react";
import { nav, site } from "@/data/site";
import { BatteryIndicator } from "./battery-indicator";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

const tabs = [
  { href: "/", label: "Home", icon: House },
  { href: "/projects", label: "Projects", icon: LayoutGrid },
  { href: "/writing", label: "Writing", icon: PenLine },
  { href: "/about", label: "About", icon: UserRound },
  { href: "/contact", label: "Contact", icon: Mail },
];

const openSearch = () => window.dispatchEvent(new Event("open-command-palette"));

/** Links across the top on wide screens; a tab bar at the bottom on phones, as in an app. */
export function Navbar() {
  const pathname = usePathname();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 bg-[var(--nav-bg)] pt-[env(safe-area-inset-top)] backdrop-blur-lg">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="display text-xl font-bold tracking-tight" aria-label={`${site.name}, home`}>
            Olateju
          </Link>
          <div className="flex items-center gap-1">
            <ul className="mr-3 hidden items-center md:flex">
              {nav.slice(1).map((n) => {
                const on = isActive(pathname, n.href);
                return (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={on ? "page" : undefined} className={cn("block rounded-full px-3 py-2 text-[15px] transition-colors lg:px-3.5", on ? "font-semibold text-fg" : "text-muted hover:text-fg")}>
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <BatteryIndicator />
            <button type="button" onClick={openSearch} aria-label="Search the site" className="grid h-11 w-11 place-items-center rounded-full text-muted hover:bg-line/60 hover:text-fg">
              <Search className="h-[18px] w-[18px]" />
            </button>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <nav aria-label="Tabs" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-[var(--nav-bg)] pb-[env(safe-area-inset-bottom)] backdrop-blur-lg md:hidden">
        <ul className="mx-auto grid h-16 max-w-md grid-cols-5">
          {tabs.map(({ href, label, icon: Icon }) => {
            const on = isActive(pathname, href);
            return (
              <li key={href}>
                <Link href={href} aria-current={on ? "page" : undefined} className={cn("flex h-full flex-col items-center justify-center gap-1 text-[11px]", on ? "font-semibold text-fg" : "text-subtle")}>
                  <Icon className="h-[22px] w-[22px]" strokeWidth={on ? 2.4 : 1.8} aria-hidden />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
