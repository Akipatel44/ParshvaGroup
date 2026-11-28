import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ButtonLink, Chip, SectionHeading } from "@/components/site/ui";
import { CertGrid, LabEquipment } from "@/components/site/sections";
import { FactoryGallery } from "@/components/site/FactoryGallery";
import { COMPANY, VALUES } from "@/lib/company";
import factoryFront from "@/assets/factory/factory-front.webp";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Parshva Group was established by young, dynamic and professional engineers. Learn about our vision, mission, policies, Sanand infrastructure and certifications.",
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <Story />
      <Values />
      <Infrastructure />
      <Quality />
      <Certifications />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]" />
      <div className="container-x relative grid gap-12 pt-16 pb-16 md:pt-24 lg:grid-cols-12 lg:items-end lg:pb-24">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">About Parshva Group</p>
          <h1 className="mt-5 text-5xl leading-[1.02] font-extrabold tracking-[-0.035em] text-ink md:text-7xl">
            Rubber engineering,
            <br />
            <span className="text-brand">built by engineers.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Parshva Group was established by young, dynamic and professional engineers: rubber technologists and
            mechanical engineers who build products to international standards.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-line">
            <Image
              src={factoryFront}
              alt="Parshva Group plant at Bol GIDC, Sanand (architectural render)"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 font-mono text-[0.7rem] text-muted-foreground">
            Plot E-246, Bol GIDC, Sanand · architectural render
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  const facts = [
    { k: "Processes", v: "Extrusion & moulding" },
    { k: "Curing", v: "Microwave curing system" },
    { k: "Compounds", v: "EPDM · SBR · Neoprene · Nitrile · Silicone" },
    { k: "Location", v: "Sanand, Ahmedabad, Gujarat" },
  ];
  return (
    <section className="section-pad">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading index="01" eyebrow="Our story" title="Steady growth, built on technology and people." />
        </div>
        <Reveal className="space-y-6 text-[1.05rem] leading-relaxed text-ink-soft lg:col-span-7">
          <p>
            <strong className="font-semibold text-ink">{COMPANY.legalName}</strong> is a group of experienced,
            energetic, young and professional rubber technologists and mechanical engineers. The company manufactures{" "}
            <strong className="font-semibold text-ink">multiple rubber products</strong> through extrusion and
            moulding processes, as per international standards.
          </p>
          <p>
            The company has steadily grown since its inception. While acquiring the latest technology for development
            and production, we have kept introducing innovative products and providing customised solutions for
            various business sectors.
          </p>
          <p>
            Our sophisticated manufacturing facility is equipped with the latest machinery, including a microwave
            curing system for EPDM and silicone rubber profiles, and comprehensive testing equipment. Every facility is
            run by a well-trained, qualified team of engineers and technicians, and a dedicated engineering team
            supports clients from product development through to supply.
          </p>
          <dl className="!mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.k} className="bg-white p-5">
                <dt className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">{f.k}</dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section id="values" className="relative scroll-mt-24 overflow-hidden bg-navy text-white section-pad">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_65%)]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-lime/15 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              tone="dark"
              index="02"
              eyebrow="What guides us"
              title="Vision, mission & policies."
              lead="The principles every product, process and partnership at Parshva is measured against."
            />
          </div>
        </div>
        <ol className="relative lg:col-span-7">
          <span className="absolute top-2 bottom-2 left-[0.4rem] w-px bg-gradient-to-b from-lime via-sky to-brand" aria-hidden />
          {VALUES.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.05} className="relative pb-12 pl-12 last:pb-0">
              <span className="absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border-2 border-navy bg-lime ring-4 ring-lime/20" />
              <p className="font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-2xl font-bold">{v.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-white/70">{v.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Infrastructure() {
  return (
    <section id="infrastructure" className="section-pad scroll-mt-16 bg-surface">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Infrastructure"
          title={<><span className="whitespace-nowrap">State-of-the-art</span> infrastructure.</>}
          lead="A purpose-planned plant at Bol GIDC, Sanand, with extrusion and moulding lines, microwave curing for EPDM and silicone profiles, and an in-house testing laboratory."
          action={
            <div className="flex flex-wrap gap-2">
              <Chip tone="blue">Extrusion</Chip>
              <Chip tone="blue">Moulding</Chip>
              <Chip tone="lime">Microwave curing</Chip>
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

function Quality() {
  const steps = [
    { title: "Material inspection", text: "Every raw batch is checked against specification before it enters production." },
    { title: "In-process testing", text: "Cure characteristics, dimensions and tolerances are validated across the line." },
    { title: "Final quality control", text: "Finished goods are verified to the applicable international standard before dispatch." },
  ];
  return (
    <section className="section-pad">
      <div className="container-x">
        <SectionHeading index="04" eyebrow="Quality control" title="A disciplined QC process." />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="relative rounded-3xl border border-line p-7">
              <span className="font-mono text-5xl font-medium text-ink/10">{String(i + 1).padStart(2, "0")}</span>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute top-9 right-7 hidden h-5 w-5 text-ink/20 md:block" />
              )}
              <h3 className="mt-6 text-xl font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section-pad scroll-mt-16 border-t border-line">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title="Recognised quality marks."
          lead="Our compounds and products are certified to global quality and safety schemes."
          action={
            <ButtonLink href="/contact" variant="outline" arrow>
              Request certificates
            </ButtonLink>
          }
        />
        <div className="mt-12">
          <CertGrid />
        </div>
      </div>
    </section>
  );
}
