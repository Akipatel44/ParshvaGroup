import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { CATEGORIES, PRODUCT_RANGE, PRODUCTS, productsIn } from "@/lib/catalog";
import { CERTIFICATIONS, MATERIALS, OTHER_STANDARDS, STANDARDS } from "@/lib/company";
import { Reveal } from "./Reveal";
import { Chip, ProductImage, SectionHeading } from "./ui";
import rheometer from "@/assets/lab/rheometer.webp";
import gravity from "@/assets/lab/gravity-balance.webp";
import dumbbell from "@/assets/lab/dumbbell-cutter.webp";
import labOverview from "@/assets/lab/lab-overview.webp";

/* ------------------------------------------------------------------ */
/* Certifications                                                      */
/* ------------------------------------------------------------------ */

export function CertStrip({ className }: { className?: string }) {
  return (
    <section className={cn("border-b border-line bg-white", className)} aria-label="Certifications">
      <div className="container-x flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-10">
        <p className="max-w-[15rem] text-sm leading-snug text-muted-foreground">
          <span className="font-semibold text-ink">Certified &amp; compliant.</span> Compounds and products carry
          global quality marks.
        </p>
        <ul className="grid grid-cols-3 items-center gap-x-8 gap-y-6 sm:grid-cols-5 md:gap-x-12">
          {CERTIFICATIONS.map((c) => (
            <li key={c.name} title={c.detail} className="flex justify-center">
              <Image
                src={c.logo}
                alt={c.detail}
                sizes="120px"
                className="h-10 w-auto opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:h-12"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CertGrid() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
      {CERTIFICATIONS.map((c, i) => (
        <Reveal as="li" key={c.name} delay={i * 0.05} className="flex flex-col items-center justify-between gap-6 bg-white p-8 text-center">
          <div className="flex h-20 items-center">
            <Image src={c.logo} alt={c.detail} sizes="160px" className="max-h-20 w-auto" />
          </div>
          <div>
            <p className="font-semibold text-ink">{c.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">{c.detail}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Core product lines (home)                                           */
/* ------------------------------------------------------------------ */

const BENTO_LAYOUT: Record<string, string> = {
  "ductile-iron": "lg:col-span-4",
  "pvc-pipe": "lg:col-span-2",
  "fire-protection": "lg:col-span-2",
  "vibration-motion": "lg:col-span-4",
};

export function CategoryBento() {
  const core = CATEGORIES.filter((c) => c.core);
  const widerCount = PRODUCTS.filter((p) => !CATEGORIES.find((c) => c.id === p.category)?.core).length;
  return (
    <div className="grid gap-4 lg:grid-cols-6">
      {core.map((c, i) => {
        const items = productsIn(c.id);
        const wide = BENTO_LAYOUT[c.id] === "lg:col-span-4";
        const shown = items.slice(0, wide ? 3 : 1);
        return (
          <Reveal key={c.id} delay={i * 0.06} className={cn("min-h-[22rem]", BENTO_LAYOUT[c.id])}>
            <Link
              href={`/products#${c.id}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-all duration-500 ease-out-expo hover:border-brand/25 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgb(11_26_42/0.3)] md:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-ink/40">
                    {String(i + 1).padStart(2, "0")} · {items.length} {items.length === 1 ? "product" : "products"}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-ink md:text-[1.7rem]">{c.name}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className={cn("mt-auto flex items-end gap-4 pt-8", wide ? "justify-between" : "justify-center")}>
                {shown.map((p, idx) => (
                  <div
                    key={p.slug}
                    className={cn(
                      "flex flex-1 items-center justify-center transition-transform duration-700 ease-out-expo",
                      idx === 1 && "group-hover:-translate-y-2",
                      idx !== 1 && "group-hover:translate-y-0.5",
                    )}
                  >
                    <ProductImage product={p} className="h-32 w-auto max-w-full md:h-36" sizes="240px" />
                  </div>
                ))}
              </div>
              {wide && (
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <Chip>{p.name.replace(/ Gasket$/, "")}</Chip>
                    </li>
                  ))}
                </ul>
              )}
            </Link>
          </Reveal>
        );
      })}
      <Reveal className="lg:col-span-6">
        <Link
          href="/products#rubber-gaskets"
          className="group flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-ink/15 px-7 py-6 transition-colors hover:border-brand/40 hover:bg-sky-soft/50 md:flex-row md:items-center md:px-9"
        >
          <p className="text-base text-ink-soft">
            <span className="font-semibold text-ink">Plus {widerCount} more rubber products</span>: extruded profiles,
            moulded parts, O-rings, anti-vibration pads, EPDM strips and more.
          </p>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
            Browse the wider range
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "We produce" marquee                                                */
/* ------------------------------------------------------------------ */

export function RangeMarquee() {
  const track = [...PRODUCT_RANGE, ...PRODUCT_RANGE];
  return (
    <div className="group relative mask-fade-x overflow-hidden">
      <ul className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {track.map((item, i) => {
          const body = (
            <>
              <span className="flex h-28 items-center justify-center">
                <Image src={item.image} alt="" sizes="160px" className="max-h-24 w-auto object-contain mix-blend-multiply" />
              </span>
              <span className="mt-4 block text-center text-sm font-medium text-ink">{item.name}</span>
            </>
          );
          return (
            <li key={item.name + i} aria-hidden={i >= PRODUCT_RANGE.length} className="w-48 shrink-0">
              {item.href ? (
                <Link
                  href={item.href}
                  tabIndex={i >= PRODUCT_RANGE.length ? -1 : undefined}
                  className="block rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand/30"
                >
                  {body}
                </Link>
              ) : (
                <div className="rounded-2xl border border-line bg-white p-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Standards & materials band (dark)                                   */
/* ------------------------------------------------------------------ */

export function StandardsBand({ index = "04" }: { index?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white section-pad">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
      <div className="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-brand/30 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          index={index}
          eyebrow="Compliance"
          title={
            <>
              Engineered to the standards
              <br className="hidden md:block" /> your specification calls for.
            </>
          }
          lead="Every compound is selected and tested for its application, from potable water and sewer to fire protection and structural bearings."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <ul className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {STANDARDS.map((s, i) => (
              <Reveal as="li" key={s.code} delay={i * 0.04} className="grid grid-cols-12 items-baseline gap-4 py-4">
                <span className="col-span-5 font-mono text-sm text-sky md:col-span-4">{s.code}</span>
                <span className="col-span-7 text-sm text-white/70 md:col-span-8">{s.scope}</span>
              </Reveal>
            ))}
            <li className="flex flex-wrap items-center gap-2 py-4">
              <span className="mr-2 text-xs text-white/45">Also tested to</span>
              {OTHER_STANDARDS.map((s) => (
                <Chip key={s} tone="dark">
                  {s}
                </Chip>
              ))}
            </li>
          </ul>

          <div className="space-y-4 lg:col-span-5">
            <Reveal className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
              <p className="font-mono text-xs tracking-wider text-white/45 uppercase">Elastomer families</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {MATERIALS.map((m) => (
                  <span
                    key={m}
                    className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-900 p-7">
              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-lime/30 blur-3xl" />
              <p className="font-mono text-xs tracking-wider text-lime uppercase">IN-LUBE technology</p>
              <p className="mt-3 text-xl leading-snug font-semibold">
                Self-lubricating compounds for PVC Rieber gaskets.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {[
                  "Lubricant integrated in the compound: no additional lubricant needed",
                  "Even distribution promotes a proper belling process",
                  "No lubricant released to water during cooling",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lab equipment                                                       */
/* ------------------------------------------------------------------ */

const LAB = [
  { name: "Moving Die Rheometer", note: "Cure characteristics of every compound batch", image: rheometer },
  { name: "Specific Gravity Balance", note: "Density checks against compound spec", image: gravity },
  { name: "Dumbbell Cutter", note: "Tensile & elongation test specimens", image: dumbbell },
];

export function LabEquipment() {
  return (
    <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-12">
      <Reveal className="relative overflow-hidden rounded-3xl md:col-span-3 lg:col-span-6">
        <Image
          src={labOverview}
          alt="Parshva Group in-house rubber testing laboratory"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          placeholder="blur"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
        <div className="relative flex h-full min-h-[20rem] flex-col justify-end p-7">
          <p className="font-mono text-xs tracking-wider text-lime uppercase">In-house lab</p>
          <p className="mt-2 max-w-sm text-2xl font-semibold text-white">Testing before, during and after production</p>
        </div>
      </Reveal>
      {LAB.map((m, i) => (
        <Reveal key={m.name} delay={0.06 * (i + 1)} className="group overflow-hidden rounded-3xl border border-line bg-white lg:col-span-2">
          <div className="relative aspect-[3/4] overflow-hidden bg-surface">
            <Image
              src={m.image}
              alt={m.name}
              fill
              sizes="(min-width: 1024px) 17vw, (min-width: 768px) 33vw, 100vw"
              placeholder="blur"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
            />
          </div>
          <div className="p-5">
            <p className="font-semibold leading-snug text-ink">{m.name}</p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground">{m.note}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
