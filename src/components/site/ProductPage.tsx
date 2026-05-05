"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";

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
  const introRef = useRef<HTMLElement>(null);
  const introInView = useInView(introRef, { once: true, margin: "-100px" });

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative overflow-hidden bg-navy-deep text-primary-foreground">
        <motion.img
          src={heroImage}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy-deep/40" />
        <div className="container-x relative py-24 md:py-32">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="eyebrow text-gold"
          >
            Product
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-3 font-serif text-4xl md:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="gold-divider mt-5 origin-left"
          />
        </div>
      </section>

      <motion.section
        ref={introRef}
        initial={{ opacity: 0, y: 40 }}
        animate={introInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7 }}
        className="section-pad"
      >
        <div className="container-x">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={introInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="eyebrow">Product introduction</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
              {title}
            </h2>
            <div className="gold-divider mx-auto mt-4" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={introInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 overflow-hidden rounded-2xl bg-card ring-1 ring-border"
            whileHover={{ scale: 1.01 }}
          >
            <motion.img
              src={introImage}
              alt={title}
              className="mx-auto max-h-[460px] w-full object-contain p-6"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>

          <div className="mx-auto mt-14 max-w-4xl space-y-12">
            {sections.map((s, i) => (
              <ArticleSection key={i} section={s} index={i} />
            ))}
          </div>

          <motion.div
            ref={ctaRef}
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.01 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-hero-gradient p-8 text-center text-primary-foreground md:p-10"
          >
            <div className="flex-1 text-left">
              <p className="eyebrow text-gold">Interested in {title}?</p>
              <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                Request a quote or spec sheet.
              </h3>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy-deep transition hover:brightness-95"
              >
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
}

function ArticleSection({ section, index }: { section: ProductSection; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      className="relative"
    >
      <h3 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
        {section.heading}
      </h3>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.4, delay: 0.2 + 0.1 * index }}
        className="gold-divider mt-3 origin-left"
      />
      <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/85">
        {section.body}
      </div>
    </motion.article>
  );
}
