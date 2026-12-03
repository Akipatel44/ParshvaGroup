import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export const COMPANY_PAGES = [
  { href: "/about", label: "About Us" },
  { href: "/board-of-directors", label: "Board of Directors" },
  { href: "/organisational-structure", label: "Organisational Structure" },
] as const;

/** Hero shared by the company pages, with tabs to move between them. */
export function CompanyHero({
  current,
  eyebrow,
  title,
  lead,
}: {
  current: (typeof COMPANY_PAGES)[number]["href"];
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]" />
      <div className="container-x relative pt-10 pb-12 md:pt-20 md:pb-16">
        <nav aria-label="Company">
          <ul className="flex flex-wrap gap-2">
            {COMPANY_PAGES.map((p) => {
              const on = p.href === current;
              return (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "inline-flex h-9 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors",
                      on ? "bg-ink text-white" : "border border-line bg-white/70 text-ink-soft hover:text-ink",
                    )}
                  >
                    {p.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Reveal className="mt-8 max-w-3xl md:mt-12">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[2.4rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-ink sm:text-5xl md:mt-5 md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Monogram avatar used until portraits are available. */
export function Monogram({ initials, size = "md", className }: { initials: string; size?: "md" | "lg"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-900 font-extrabold tracking-tight text-white shadow-[0_14px_30px_-16px_rgb(5_103_174/0.9)] ring-4 ring-white",
        size === "lg" ? "h-20 w-20 text-2xl sm:h-24 sm:w-24 sm:text-3xl" : "h-14 w-14 text-lg",
        className,
      )}
    >
      {initials}
      <span className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full bg-lime ring-2 ring-white" />
    </span>
  );
}
