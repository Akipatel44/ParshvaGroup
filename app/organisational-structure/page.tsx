import type { Metadata } from "next";
import { Building2, Users } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import Image from "next/image";
import { CompanyHero } from "@/components/site/CompanyPages";
import { BOARD, COMPANY, type Director } from "@/lib/company";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Organisational Structure",
  description: `How ${COMPANY.legalName} is organised: the Board of Directors, the Chief Executive Officer, and the finance, operations and manufacturing functions.`,
};

export default function OrgStructurePage() {
  const [ceo, ...heads] = BOARD;
  return (
    <>
      <CompanyHero
        current="/organisational-structure"
        eyebrow="How we are organised"
        title={
          <>
            Organisational <span className="text-brand">Structure</span>
          </>
        }
        lead="A lean structure with clear ownership: finance, operations and manufacturing each report to the Chief Executive Officer, who is accountable to the Board."
      />

      <section className="section-pad !pt-10 md:!pt-16">
        <div className="container-x">
          <div className="rounded-[2rem] border border-line bg-white/70 p-4 shadow-[0_40px_80px_-50px_rgb(11_26_42/0.35)] backdrop-blur-sm sm:p-8 md:p-12">
            {/* Level 0: Board */}
            <Reveal className="flex justify-center">
              <div className="inline-flex items-center gap-3 rounded-2xl bg-navy px-5 py-3.5 text-white shadow-[0_20px_40px_-24px_rgb(6_22_38/0.9)]">
                <Building2 className="h-5 w-5 text-lime" />
                <div>
                  <p className="text-sm font-bold sm:text-base">Board of Directors</p>
                  <p className="font-mono text-[0.65rem] text-white/50">{COMPANY.legalName}</p>
                </div>
              </div>
            </Reveal>
            <Stem />

            {/* Level 1: CEO */}
            <Reveal className="flex justify-center">
              <Node d={ceo} lead />
            </Reveal>
            <Stem />

            {/* Level 2: functional heads, with their departments */}
            <div className="relative">
              {/* horizontal bus linking the three branches on wide screens */}
              <span aria-hidden className="absolute top-0 right-[16.66%] left-[16.66%] hidden h-0.5 rounded-full bg-gradient-to-r from-brand via-sky to-lime md:block" />
              <ol className="grid gap-6 md:grid-cols-3 md:gap-5 lg:gap-8">
                {heads.map((d, i) => (
                  <Reveal as="li" key={d.name} delay={0.06 * i} className="relative md:pt-8">
                    <span aria-hidden className="absolute top-0 left-1/2 hidden h-8 w-0.5 -translate-x-1/2 bg-line md:block" />
                    <Node d={d} />
                    <Departments items={d.departments} />
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" /> Each department is staffed by Parshva&apos;s engineers, technicians and plant team.
          </p>
        </div>
      </section>
    </>
  );
}

/** Vertical connector between levels. */
function Stem() {
  return <span aria-hidden className="mx-auto block h-8 w-0.5 bg-line md:h-10" />;
}

function Node({ d, lead = false }: { d: Director; lead?: boolean }) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-4 rounded-2xl border bg-white p-4 text-left sm:p-5",
        lead
          ? "w-full max-w-md border-brand/25 shadow-[0_24px_50px_-30px_rgb(5_103_174/0.6)] ring-1 ring-brand/10"
          : "border-line shadow-[0_16px_40px_-30px_rgb(11_26_42/0.45)]",
      )}
    >
      <span className={cn("relative shrink-0", lead ? "h-16 w-16" : "h-14 w-14")}>
        <Image
          src={d.photo}
          alt={d.name}
          fill
          sizes="64px"
          className="rounded-2xl object-cover object-top ring-2 ring-white shadow-[0_10px_24px_-14px_rgb(11_26_42/0.7)]"
        />
        <span className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full bg-lime ring-2 ring-white" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[0.65rem] font-semibold tracking-wider text-brand uppercase">{d.short}</p>
        <p className={cn("leading-tight font-bold text-ink", lead ? "text-xl" : "text-lg")}>{d.name}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{d.title}</p>
      </div>
    </div>
  );
}

function Departments({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 ml-6 space-y-2 border-l-2 border-dashed border-line pl-4 sm:ml-8">
      {items.map((t) => (
        <li key={t} className="relative">
          <span aria-hidden className="absolute top-1/2 -left-4 h-0.5 w-3 bg-line" />
          <span className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink-soft">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
            {t}
          </span>
        </li>
      ))}
    </ul>
  );
}
