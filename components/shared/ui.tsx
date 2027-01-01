import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small grey label for a tool or topic. */
export function TechPill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full bg-line/60 px-2.5 py-1 text-xs text-muted", className)}>{children}</span>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm text-subtle", className)}>{children}</p>;
}

const buttonBase = "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-[background-color,transform] duration-200 active:scale-[0.97]";
export const buttonVariants = {
  primary: cn(buttonBase, "bg-fg text-bg hover:bg-fg/85"),
  secondary: cn(buttonBase, "bg-line/70 text-fg hover:bg-line"),
};

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & { variant?: keyof typeof buttonVariants }) {
  return <Link className={cn(buttonVariants[variant], className)} {...props} />;
}

/** Underlined text link in the site's accent. */
export const textLink = "font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:decoration-fg";
