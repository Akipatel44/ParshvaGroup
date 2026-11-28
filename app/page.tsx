import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  Building2,
  Car,
  Download,
  Droplets,
  Factory,
  FlaskConical,
  Flame,
  Fuel,
  Microscope,
  Pickaxe,
  Sprout,
  Users,
  Waves,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ButtonLink, CatalogueButton, Chip, SectionHeading } from "@/components/site/ui";
import { CategoryBento, CertStrip, LabEquipment, RangeMarquee, StandardsBand } from "@/components/site/sections";
import { FactoryGallery } from "@/components/site/FactoryGallery";
import { getProduct, PRODUCTS, type SpecProduct } from "@/lib/catalog";
import { CATALOGUE, CERTIFICATIONS, COMPANY } from "@/lib/company";
import heroImage from "@/assets/factory/factory-aerial.webp";
import oRings from "@/assets/products/o-rings-closeup.webp";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CertStrip />
      <ProductLines />
      <Range />
      <WhoWeAre />
      <StandardsBand index="04" />
      <Infrastructure />
      <Applications />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  const featured = getProduct("c900-c905-rieber-gasket") as SpecProduct;
  const stats = [
    { value: "2″–48″", label: "Ductile iron gasket range" },
    { value: String(CERTIFICATIONS.length), label: "Certification marks" },
    { value: "12+", label: "International standards" },
    { value: `${PRODUCTS.length}+`, label: "Products across 7 lines" },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center] opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      <div className="absolute inset-0 -z-10 bg-grid-dark [mask-image:linear-gradient(to_right,black,transparent_60%)]" />

      <div className="container-x pt-16 pb-10 md:pt-24 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-1.5 text-xs text-white/80 backdrop-blur">
                <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-ink">
                  NSF 61
                </span>
                Certified compounds for potable water
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-7 text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[5.25rem]">
                Driven by <span className="text-gradient-brand">innovation.</span>
                <br />
                Defined by <span className="text-gradient-lime">quality.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                Precision rubber gaskets for ductile iron, PVC and fire-protection pipelines, plus vibration-control
                components, made in Sanand, Gujarat to AWWA, ASTM, EN, IS and UL standards.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
              <ButtonLink href="/products" variant="lime" size="lg" arrow>
                Explore products
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light" size="lg">
                Request a quote
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.18}>
              <a
                href={CATALOGUE.href}
                download={CATALOGUE.fileName}
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                <Download className="h-4 w-4 text-lime transition-transform group-hover:translate-y-0.5" />
                <span className="underline decoration-white/25 underline-offset-4 group-hover:decoration-white/60">
                  Download product catalogue
                </span>
                <span className="font-mono text-[0.7rem] text-white/45">PDF · {CATALOGUE.size}</span>
              </a>
            </Reveal>
          </div>

          {/* Floating spec card */}
          <Reveal delay={0.2} y={28} className="hidden lg:col-span-5 lg:block">
            <Link
              href={`/${featured.slug}`}
              className="group ml-auto block max-w-sm rounded-3xl border border-white/15 bg-white/10 p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] backdrop-blur-xl transition-transform duration-500 ease-out-expo hover:-translate-y-1"
            >
              <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-white p-8">
                <Image
                  src={featured.image}
                  alt={featured.name}
                  sizes="360px"
                  className="max-h-full w-auto object-contain transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
              </div>
              <div className="px-3 pt-4 pb-2">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.68rem] tracking-wider text-lime uppercase">Featured</p>
                  <ArrowRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-1" />
                </div>
                <p className="mt-1.5 text-lg font-semibold">{featured.name}</p>
                <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
                  {[
                    ["Sizes", `${featured.sizes[0].values[0]}″–${featured.sizes[0].values.at(-1)}″`],
                    ["Std.", "ASTM F477"],
                    ["Tech", "IN-LUBE"],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-navy/40 px-2 py-2.5">
                      <dt className="font-mono text-[0.6rem] tracking-wider text-white/45 uppercase">{k}</dt>
                      <dd className="mt-0.5 text-xs font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Link>
          </Reveal>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-white/10 md:mt-24 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={0.25 + i * 0.05}
              className="border-white/10 py-5 pr-4 odd:border-r even:pl-5 md:border-r md:py-6 md:pl-6 md:first:pl-0 md:last:border-r-0 [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[1.7rem] font-bold tracking-tight sm:text-3xl md:text-4xl">{s.value}</dd>
              <dd className="mt-1 text-sm text-white/55">{s.label}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ProductLines() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Product lines"
          title="Gaskets and seals, engineered for the pipe they join."
          action={
            <div className="grid gap-3 sm:flex sm:flex-wrap">
              <CatalogueButton variant="primary" />
              <ButtonLink href="/products" variant="outline" arrow>
                View all products
              </ButtonLink>
            </div>
          }
        />
        <div className="mt-12 md:mt-16">
          <CategoryBento />
        </div>
      </div>
    </section>
  );
}

function Range() {
  return (
    <section className="border-y border-line bg-surface py-16 md:py-20">
      <div className="container-x mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-ink/35">02</span>
            <span className="h-px w-6 bg-current opacity-50" aria-hidden />
            We produce
          </p>
          <h2 className="mt-4 text-2xl font-bold text-ink md:text-3xl">A complete range, from MJ gaskets to silicone plugs.</h2>
        </Reveal>
        <Reveal delay={0.05} className="hidden md:block">
          <p className="text-sm text-muted-foreground">Hover to pause</p>
        </Reveal>
      </div>
      <RangeMarquee />
    </section>
  );
}

/* ------------------------------------------------------------------ */

function WhoWeAre() {
  const capabilities = [
    { icon: Factory, title: "Extrusion & moulding", text: "Multiple rubber products from both processes, to international standards." },
    { icon: Waves, title: "Microwave curing", text: "Microwave curing system for EPDM and silicone rubber profiles." },
    { icon: Microscope, title: "In-house testing", text: "Rheometer, gravity balance and specimen cutting on site." },
    { icon: Users, title: "Engineer-led support", text: "A dedicated engineering team from development to supply." },
  ];
  return (
    <section className="section-pad">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative self-start lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[4/5]">
            <Image
              src={oRings}
              alt="Moulded rubber O-rings"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          </div>
          <div className="relative mx-4 -mt-12 rounded-2xl border border-line bg-white p-5 shadow-[0_30px_60px_-30px_rgb(11_26_42/0.45)] sm:absolute sm:-right-4 sm:-bottom-6 sm:mx-0 sm:mt-0 sm:max-w-[16rem] md:-right-8">
            <span className="brand-rule" />
            <p className="mt-3 text-sm leading-relaxed text-ink">
              <span className="font-semibold">Established by young, dynamic &amp; professional engineers:</span> rubber
              technologists and mechanical engineers.
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading
            index="03"
            eyebrow="Who we are"
            title="Rubber engineering, done by engineers."
            lead={
              <>
                {COMPANY.legalName} manufactures multiple rubber products through extrusion and moulding to
                international standards. Since inception we have grown steadily, acquiring the latest technology for
                development and production and introducing innovative, customised solutions for every sector we serve.
              </>
            }
          />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 md:mt-12">
            {capabilities.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.05} className="bg-white p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-soft text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-5 font-semibold text-ink">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8">
            <ButtonLink href="/about" variant="ghost" arrow className="px-0">
              More about Parshva Group
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Infrastructure() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Infrastructure"
          title={<><span className="whitespace-nowrap">State-of-the-art</span> infrastructure.</>}
          lead="Our new plant at Bol GIDC, Sanand is planned for clean material flow from compounding to dispatch, with a dedicated testing laboratory on site."
          action={
            <div className="flex flex-wrap gap-2">
              <Chip tone="blue">Bol GIDC, Sanand</Chip>
              <Chip tone="lime">Microwave curing line</Chip>
            </div>
          }
        />
        <Reveal className="mt-12 md:mt-16">
          <FactoryGallery />
        </Reveal>
        <div className="mt-16 md:mt-20">
          <LabEquipment />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Applications() {
  const apps = [
    { icon: Droplets, name: "Potable water mains" },
    { icon: Waves, name: "Sewage & drainage" },
    { icon: Sprout, name: "Irrigation" },
    { icon: Flame, name: "Fire protection & sprinklers" },
    { icon: Fuel, name: "Oil & gas" },
    { icon: FlaskConical, name: "Chemical processing" },
    { icon: Pickaxe, name: "Mining & energy" },
    { icon: ArrowUpDown, name: "Elevators" },
    { icon: Building2, name: "Bridges & structures" },
    { icon: Car, name: "Automotive" },
  ];
  return (
    <section className="section-pad">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Applications"
          title="Where our products perform."
          align="center"
          lead="From municipal water networks to elevator shafts and bridge bearings."
        />
        <ul className="mt-10 grid grid-cols-2 gap-px md:mt-14 overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {apps.map(({ icon: Icon, name }, i) => (
            <Reveal
              as="li"
              key={name}
              delay={i * 0.03}
              className="group flex flex-col items-start gap-4 bg-white p-5 transition-colors duration-300 hover:bg-sky-soft/60 sm:gap-6 md:p-7"
            >
              <Icon className="h-6 w-6 text-brand transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.6} />
              <p className="text-sm font-semibold text-ink md:text-base">{name}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
