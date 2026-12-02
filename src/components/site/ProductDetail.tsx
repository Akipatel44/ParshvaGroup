import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Gauge, Layers, Mail, Phone, Ruler, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CATEGORY_BY_ID,
  relatedProducts,
  sizeRange,
  type Product,
  type SizeGroup,
  type SpecProduct,
} from "@/lib/catalog";
import { COMPANY } from "@/lib/company";
import { Reveal } from "./Reveal";
import { ButtonLink, CatalogueCard, Chip, ProductCard, ProductImage } from "./ui";
import { ProductSections } from "./ProductSections";
import { JointDiagram } from "./JointDiagram";
import { jointFor, type Joint } from "@/lib/joints";

export function ProductDetail({ product }: { product: Product }) {
  const category = CATEGORY_BY_ID[product.category];
  const related = relatedProducts(product, 4);
  const joint = jointFor(product.slug);

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-line bg-white/50 backdrop-blur-sm">
        <nav aria-label="Breadcrumb" className="container-x flex h-11 items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground sm:h-12">
          <Link href="/" className="shrink-0 hover:text-ink">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
          <Link href="/products" className="shrink-0 hover:text-ink">Products</Link>
          <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 opacity-50 sm:block" />
          <Link href={`/products#${category.id}`} className="hidden shrink-0 hover:text-ink sm:inline">{category.name}</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
          <span className="min-w-0 truncate text-ink">{product.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-surface">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" />
        <div className="container-x relative grid gap-8 py-8 md:gap-10 md:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <Reveal className="lg:col-span-6">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-line bg-white p-8 sm:aspect-square sm:rounded-[2rem] md:p-16">
              <ProductImage
                product={product}
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="h-full max-h-52 w-auto max-w-full sm:max-h-[26rem]"
              />
              <span className="absolute top-5 left-5 font-mono text-[0.7rem] text-ink/40">
                {product.kind === "spec" ? product.family : category.name}
              </span>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <Link
                href={`/products#${category.id}`}
                className="eyebrow inline-flex items-center gap-2 hover:underline"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                {category.name}
              </Link>
              <h1 className="mt-3 text-[2.1rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink sm:mt-4 sm:text-4xl md:text-5xl lg:text-[3.5rem]">
                {product.name}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">{product.summary}</p>
            </Reveal>

            {product.kind === "spec" && <KeyFacts product={product} />}

            <Reveal delay={0.15} className="mt-7 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap">
              <ButtonLink href={`/contact?product=${product.slug}`} size="lg" arrow>
                Request a quote
              </ButtonLink>
              <ButtonLink href={COMPANY.phones[0].href} variant="outline" size="lg">
                <Phone className="h-4 w-4" /> {COMPANY.phones[0].label}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {joint && <WhereItFits joint={joint} />}

      {/* Body */}
      <section className="section-pad !pt-12 md:!pt-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            {product.kind === "spec" ? <SpecBody product={product} /> : <ProductSections sections={product.sections} />}
          </div>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <QuoteCard product={product} />
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface section-pad !py-12 md:!py-20">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">More in {category.name}</p>
                <h2 className="mt-2 text-xl font-bold text-ink sm:mt-3 sm:text-2xl md:text-3xl">Related products</h2>
              </div>
              <Link
                href={`/products#${category.id}`}
                className="hidden items-center gap-1.5 text-sm font-semibold text-brand hover:underline sm:inline-flex"
              >
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */

const VIEW_LABEL = { exploded: "Exploded view", installed: "Installed view", section: "Cross-section" } as const;

const LEGEND_COLS: Record<number, string> = {
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** Exploded drawing of the joint the gasket seals, so buyers see where it is used. */
function WhereItFits({ joint }: { joint: Joint }) {
  return (
    <section className="border-b border-line section-pad !py-12 md:!py-20" aria-labelledby="where-it-fits">
      <div className="container-x">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">Where it fits</p>
            <h2 id="where-it-fits" className="mt-3 text-2xl leading-tight font-bold text-ink sm:text-3xl md:text-4xl">
              {joint.title}
            </h2>
          </div>
          <p className="text-[0.95rem] leading-relaxed text-muted-foreground lg:col-span-5">{joint.caption}</p>
        </Reveal>

        <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_70px_-45px_rgb(11_26_42/0.45)] md:mt-10 md:rounded-[2rem]">
          <div className="relative bg-[radial-gradient(90%_120%_at_50%_45%,#ffffff_0%,var(--canvas)_100%)]">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <JointDiagram joint={joint} />
          </div>
          <p className="border-t border-line bg-white px-4 py-2 font-mono text-[0.62rem] tracking-wider text-ink/45 uppercase sm:px-6">
            {VIEW_LABEL[joint.view ?? "exploded"]} · not to scale · Parshva part highlighted in green
          </p>
          <ol className={cn("grid gap-px border-t border-line bg-line", LEGEND_COLS[joint.parts.length] ?? "sm:grid-cols-3")}>
            {joint.parts.map((part, i) => (
              <li key={part.label + i} className={cn("flex gap-3.5 p-4 sm:p-5", part.gasket ? "bg-lime-soft" : "bg-white")}>
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    part.gasket ? "bg-lime text-ink" : "bg-ink text-white",
                  )}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">
                    {part.label}
                    {part.gasket && (
                      <span className="ml-2 inline-block rounded-full bg-white px-2 py-0.5 align-middle font-mono text-[0.6rem] font-medium tracking-wide text-lime-strong uppercase ring-1 ring-lime/40">
                        Parshva product
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{part.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function KeyFacts({ product }: { product: SpecProduct }) {
  const facts: { icon: typeof Ruler; label: string; value: string }[] = [];
  const range = sizeRange(product);
  if (range) facts.push({ icon: Ruler, label: "Size range", value: range });
  if (product.pressure) facts.push({ icon: Gauge, label: "Rated to", value: product.pressure[0].rating });
  if (product.materials.length) facts.push({ icon: Layers, label: "Compounds", value: product.materials.join(" · ") });
  if (product.standards.length) facts.push({ icon: ShieldCheck, label: "Complies with", value: product.standards.join(", ") });
  if (facts.length === 0) return null;
  return (
    <Reveal delay={0.08}>
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-8 [&>*:last-child:nth-child(odd)]:col-span-2">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex gap-2.5 bg-white p-3.5 sm:gap-3.5 sm:p-4">
            <Icon className="mt-0.5 hidden h-4.5 w-4.5 shrink-0 text-brand sm:block" strokeWidth={1.8} />
            <div className="min-w-0">
              <dt className="font-mono text-[0.62rem] tracking-wider text-muted-foreground uppercase sm:text-[0.68rem]">{label}</dt>
              <dd className="mt-1 text-[0.82rem] leading-snug font-semibold text-ink sm:text-sm">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

function BodyBlock({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="border-t border-line pt-10 first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-ink/35">{index}</span>
        <h2 className="text-xl font-bold text-ink sm:text-2xl">{title}</h2>
      </div>
      <div className="mt-5 sm:mt-7">{children}</div>
    </Reveal>
  );
}

function SizeTable({ groups }: { groups: SizeGroup[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      {groups.map((g, i) => (
        <div key={g.label + i} className={cn("grid gap-3 p-4 sm:p-5 md:grid-cols-12 md:items-start md:gap-6", i > 0 && "border-t border-line")}>
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-ink">{g.label}</p>
            <p className="mt-0.5 font-mono text-[0.7rem] text-muted-foreground uppercase">
              {g.unit === "in" ? "Inches" : g.unit === "L" ? "Litres" : "Millimetres"} · {g.values.length} sizes
            </p>
          </div>
          <div className="md:col-span-8">
            <ul className="flex flex-wrap gap-1.5">
              {g.values.map((v) => (
                <li
                  key={v}
                  className="min-w-[3rem] rounded-lg border border-line bg-surface px-2 py-1.5 text-center font-mono text-[0.78rem] font-medium text-ink sm:min-w-[3.25rem] sm:px-2.5 sm:text-[0.8rem]"
                >
                  {v}
                  <span className="text-ink/40">{g.unit === "in" ? "″" : g.unit === "L" ? " L" : ""}</span>
                </li>
              ))}
            </ul>
            {g.note && <p className="mt-3 text-xs text-muted-foreground">{g.note}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

function SpecList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
      {items.map((s, i) => (
        <li key={s} className="flex gap-4 bg-white p-4 sm:gap-5 sm:p-5">
          <span className="font-mono text-xs leading-6 text-brand">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[0.92rem] leading-relaxed text-ink-soft sm:text-[0.95rem]">{s}</span>
        </li>
      ))}
    </ol>
  );
}

function SpecBody({ product }: { product: SpecProduct }) {
  let n = 0;
  const next = () => String(++n).padStart(2, "0");
  return (
    <div className="space-y-12 md:space-y-14">
      {product.sizes.length > 0 && (
        <BodyBlock index={next()} title="Sizes available">
          <SizeTable groups={product.sizes} />
          {product.pressure && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {product.pressure.map((p) => (
                <div key={p.range} className="flex items-center justify-between rounded-2xl bg-navy px-5 py-4 text-white">
                  <span className="font-mono text-sm text-white/60">{p.range}</span>
                  <span className="text-lg font-bold">
                    {p.rating}
                    <span className="ml-1.5 text-xs font-normal text-white/50">internal</span>
                  </span>
                </div>
              ))}
            </div>
          )}
        </BodyBlock>
      )}

      <BodyBlock index={next()} title={product.sizes.length ? "Material specifications & features" : "Features"}>
        <SpecList items={product.specs} />
      </BodyBlock>

      <BodyBlock index={next()} title="Applications">
        <ul className="grid gap-3 sm:grid-cols-2">
          {product.applications.map((a) => (
            <li key={a} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm font-medium text-ink">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-soft">
                <Check className="h-3.5 w-3.5 text-lime-strong" strokeWidth={2.5} />
              </span>
              {a}
            </li>
          ))}
        </ul>
      </BodyBlock>

      {product.variants?.map((v) => (
        <BodyBlock key={v.name} index={next()} title={`Variant: ${v.name}`}>
          <div className="rounded-3xl border border-brand/15 bg-sky-soft/50 p-4 sm:p-5 md:p-7">
            <p className="text-[0.95rem] leading-relaxed text-ink-soft">{v.summary}</p>
            <div className="mt-6">
              <SizeTable groups={v.sizes} />
            </div>
            <ul className="mt-6 space-y-2.5">
              {v.specs.map((s) => (
                <li key={s} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {v.standards.map((s) => (
                <Chip key={s} tone="blue">{s}</Chip>
              ))}
            </div>
          </div>
        </BodyBlock>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function QuoteCard({ product }: { product: Product }) {
  return (
    <div className="space-y-4">
      {product.kind === "spec" && (product.standards.length > 0 || product.materials.length > 0) && (
        <Reveal className="rounded-3xl border border-line p-6">
          {product.standards.length > 0 && (
            <>
              <p className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">Standards</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.standards.map((s) => (
                  <Chip key={s} tone="blue">{s}</Chip>
                ))}
              </div>
            </>
          )}
          {product.materials.length > 0 && (
            <>
              <p className={cn("font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase", product.standards.length > 0 && "mt-6")}>
                Compounds
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.materials.map((m) => (
                  <Chip key={m} tone="lime">{m}</Chip>
                ))}
              </div>
            </>
          )}
        </Reveal>
      )}

      <Reveal delay={0.05} className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-7">
        <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand/40 blur-3xl" />
        <span className="brand-rule relative" />
        <p className="relative mt-5 text-xl leading-snug font-semibold">Need it built to your specification?</p>
        <p className="relative mt-2 text-sm leading-relaxed text-white/60">
          Share sizes, quantities and the application. Our engineers recommend the right compound and profile.
        </p>
        <div className="relative mt-6 space-y-2.5">
          <ButtonLink href={`/contact?product=${product.slug}`} variant="lime" className="w-full" arrow>
            Request a quote
          </ButtonLink>
          <a
            href={COMPANY.emails[0].href}
            className="flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-semibold transition-colors hover:bg-white/10"
          >
            <Mail className="h-4 w-4" /> {COMPANY.emails[0].label}
          </a>
        </div>
        <p className="relative mt-5 text-center text-xs text-white/40">{COMPANY.hours}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <CatalogueCard />
      </Reveal>
    </div>
  );
}
