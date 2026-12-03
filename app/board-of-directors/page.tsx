import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ButtonLink } from "@/components/site/ui";
import { CompanyHero, Monogram } from "@/components/site/CompanyPages";
import { BOARD, COMPANY, type Director } from "@/lib/company";

export const metadata: Metadata = {
  title: "Board of Directors",
  description: `The Board of Directors of ${COMPANY.legalName}: ${BOARD.map((d) => `${d.name}, ${d.title}`).join("; ")}.`,
};

export default function BoardPage() {
  const [chair, ...others] = BOARD;
  return (
    <>
      <CompanyHero
        current="/board-of-directors"
        eyebrow="Leadership"
        title={
          <>
            Board of <span className="text-brand">Directors</span>
          </>
        }
        lead={`The people who lead ${COMPANY.legalName}, setting its direction and taking responsibility for every product that leaves the plant.`}
      />

      <section className="section-pad !pt-10 md:!pt-16">
        <div className="container-x space-y-4 sm:space-y-5">
          <Reveal>
            <FeaturedCard d={chair} />
          </Reveal>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {others.map((d, i) => (
              <Reveal key={d.name} delay={0.06 * (i + 1)} className="h-full">
                <DirectorCard d={d} index={i + 2} />
              </Reveal>
            ))}
          </div>

          <Reveal className="!mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center md:!mt-14 md:p-8">
            <div>
              <p className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">How we are organised</p>
              <p className="mt-1.5 text-lg font-semibold text-ink sm:text-xl">See the teams that report to each director.</p>
            </div>
            <ButtonLink href="/organisational-structure" variant="outline" size="lg">
              Organisational structure <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Designation({ d, light = false }: { d: Director; light?: boolean }) {
  return (
    <div>
      <span
        className={
          light
            ? "inline-flex rounded-full bg-lime px-3 py-1 font-mono text-[0.7rem] font-semibold tracking-wide text-ink uppercase"
            : "inline-flex rounded-full bg-sky-soft px-3 py-1 font-mono text-[0.7rem] font-semibold tracking-wide text-brand uppercase"
        }
      >
        {d.short}
      </span>
    </div>
  );
}

function FeaturedCard({ d }: { d: Director }) {
  return (
    <article className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8 md:p-10">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_at_right,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
        <Monogram initials={d.initials} size="lg" className="ring-white/10" />
        <div className="min-w-0 flex-1">
          <Designation d={d} light />
          <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">{d.name}</h2>
          <p className="mt-1.5 text-lg font-medium text-sky sm:text-xl">{d.title}</p>
          <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-white/65">{d.remit}</p>
        </div>
        <span className="absolute top-0 right-0 font-mono text-xs text-white/30 md:static md:self-start">01</span>
      </div>
    </article>
  );
}

function DirectorCard({ d, index }: { d: Director; index: number }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_30px_60px_-34px_rgb(11_26_42/0.4)] sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <Monogram initials={d.initials} />
        <span className="font-mono text-xs text-ink/30">{String(index).padStart(2, "0")}</span>
      </div>
      <div className="mt-6">
        <Designation d={d} />
      </div>
      <h2 className="mt-3 text-2xl leading-tight font-bold text-ink">{d.name}</h2>
      <p className="mt-1 font-semibold text-brand">{d.title}</p>
      <span className="brand-rule mt-5" />
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{d.remit}</p>
    </article>
  );
}
