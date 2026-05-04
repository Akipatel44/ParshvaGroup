"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ProductSection = { heading: string; body: React.ReactNode };

export function ProductPage({
  title,
  heroImage,
  introImage,
  sections,
}: {
  title: string;
  heroImage: string;
  introImage: string;
  sections: ProductSection[];
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep text-primary-foreground">
        <img
          src={heroImage}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy-deep/40" />
        <div className="container-x relative py-24 md:py-32">
          <p className="eyebrow text-gold">Product</p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div className="gold-divider mt-5" />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Product introduction</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-navy md:text-4xl">
              {title}
            </h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="mt-12 overflow-hidden rounded-2xl bg-ivory ring-1 ring-border">
            <img
              src={introImage}
              alt={title}
              className="mx-auto max-h-[460px] w-full object-contain p-6"
            />
          </div>

          <div className="mx-auto mt-14 max-w-4xl space-y-12">
            {sections.map((s, i) => (
              <article key={i} className="relative">
                <h3 className="font-serif text-2xl font-semibold text-navy md:text-3xl">
                  {s.heading}
                </h3>
                <div className="gold-divider mt-3" />
                <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">
                  {s.body}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-hero-gradient p-8 text-center text-primary-foreground md:p-10">
            <div className="flex-1 text-left">
              <p className="eyebrow text-gold">Interested in {title}?</p>
              <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                Request a quote or spec sheet.
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy-deep transition hover:brightness-95"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
