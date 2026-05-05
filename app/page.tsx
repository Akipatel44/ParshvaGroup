"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Factory,
  Microscope,
  Headset,
  Sparkles,
  Globe2,
  Car,
  Refrigerator,
  Stethoscope,
  Zap,
  Armchair,
  Cog,
  Activity,
  Waves,
  Building2,
  CheckCircle2,
} from "lucide-react";
import factoryExterior from "@/assets/factory-exterior.jpg";
import labSetup from "@/assets/lab-setup.jpg";
import machineRheometer from "@/assets/machine-rheometer.jpg";
import machineGravityBalance from "@/assets/machine-gravity-balance.jpg";
import machineDumbbelCutter from "@/assets/machine-dumbbel-cutter.jpg";
import clayPipeGasket from "@/assets/clay-pipe-gasket.jpg";
import vibrationMount from "@/assets/vibration-mount.jpg";

const INDUSTRY_ICONS: Record<string, typeof Car> = {
  Automotive: Car,
  "Home Appliance": Refrigerator,
  Medical: Stethoscope,
  Electrical: Zap,
  "Furniture & Architecture": Armchair,
  Engineering: Cog,
};
import { IMAGES, PRODUCTS, INDUSTRIES } from "@/lib/site-assets";

// Convert imported images to strings
const getImageSrc = (img: any) => (typeof img === "string" ? img : img.src);
const factoryExteriorSrc = getImageSrc(factoryExterior);
const labSetupSrc = getImageSrc(labSetup);
const machineRheometerSrc = getImageSrc(machineRheometer);
const machineGravityBalanceSrc = getImageSrc(machineGravityBalance);
const machineDumbbelCutterSrc = getImageSrc(machineDumbbelCutter);
const clayPipeGasketSrc = getImageSrc(clayPipeGasket);
const vibrationMountSrc = getImageSrc(vibrationMount);

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSlider />
      <QualityStrip />
      <ProductsGrid />
      <VibrationMotionSection />
      <ClayPipeGasketSection />
      <InfrastructureSection />
      <FactorySection />
      <QCSection />
      <IndustriesSection />
      <WhyUsSection />
      <CTASection />
    </motion.div>
  );
}

function HeroSlider() {
  const slides = IMAGES.heroSlides.map(
    (slide) => (typeof slide === "string" ? slide : slide.src)
  );
  const slideLinks: Array<string | null> = [
    null,
    "/rubber-molded-parts",
    "/rubber-mounting",
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="relative overflow-hidden bg-card">
      <div className="relative aspect-[1920/800] w-full md:aspect-[1920/720]">
        {slides.map((src, idx) => {
          const href = slideLinks[idx];
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                i === idx ? "z-10 opacity-100 pointer-events-auto" : "z-0 opacity-0 pointer-events-none"
              }`}
              aria-hidden={i !== idx}
            >
              {href ? (
                <Link href={href} aria-label={`Slide ${idx + 1} — view product`} className="block h-full w-full">
                  <img
                    src={src}
                    alt={`Parshva Group banner ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </Link>
              ) : (
                <img
                  src={src}
                  alt={`Parshva Group banner ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          );
        })}

        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? "w-8 bg-gold" : "w-3 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function QualityStrip() {
  const items = [
    {
      icon: ShieldCheck,
      title: "International Standards",
      text: "Built to exacting global quality benchmarks.",
    },
    {
      icon: Factory,
      title: "Extrusion & Molding",
      text: "Multiple rubber products from both processes.",
    },
    {
      icon: Microscope,
      title: "Microwave Curing",
      text: "Advanced EPDM & silicone profile curing.",
    },
    {
      icon: Headset,
      title: "Dedicated Support",
      text: "Engineer-led support from spec to supply.",
    },
  ];

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="section-pad bg-card"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow">Why Parshva</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
            Engineering quality into every compound
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              whileHover={{ y: -4, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.12)" }}
              className="card-elevated p-6 hover:border-gold/50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ProductsGrid() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="section-pad"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="eyebrow">Our Products</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
              Premium rubber products,{" "}
              <span className="text-gradient-gold">built to spec</span>
            </h2>
            <div className="gold-divider mt-4" />
          </div>
          <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold"
            >
              Request a catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, idx) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)" }}
            >
              <Link
                href={`/${p.slug}`}
                className="card-elevated group block overflow-hidden hover:border-gold/60"
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <motion.img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-contain p-4"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <div className="flex items-center justify-between border-t border-border p-5">
                  <h3 className="font-serif text-base font-semibold text-foreground">
                    {p.name}
                  </h3>
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 3 }}
                  >
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-gold" />
                  </motion.span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function FactorySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7 }}
      className="section-pad bg-card"
    >
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden rounded-2xl ring-1 ring-border bg-card"
          whileHover={{ scale: 1.02 }}
        >
          <motion.img
            src={IMAGES.factory}
            alt="Parshva factory"
            className="h-80 w-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="eyebrow">Our Facility</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
            A modern plant, equipped for precision
          </h2>
          <div className="gold-divider mt-4" />
          <p className="mt-6 text-base leading-relaxed text-foreground/85">
            Our company has installed the most sophisticated manufacturing
            facility, well equipped with latest technology machinery — a{" "}
            <strong>MICROWAVE CURING SYSTEM</strong> for EPDM and silicone
            rubber profiles — alongside comprehensive testing equipment.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/85">
            All facilities are handled by a well trained and qualified team of
            engineers and technicians. We keep a dedicated engineers&apos; team for
            client support from product development through supply.
          </p>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-block"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              More about us <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function QCSection() {
  const steps = [
    {
      img: IMAGES.qc[0],
      title: "Material Inspection",
      text: "Every raw batch is checked against spec before it enters production.",
    },
    {
      img: IMAGES.qc[1],
      title: "In-Process Testing",
      text: "Curing, dimensions and tolerances are validated across the line.",
    },
    {
      img: IMAGES.qc[2],
      title: "Final QC",
      text: "Finished goods verified to international standards before dispatch.",
    },
  ];

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7 }}
      className="section-pad bg-card"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow">Quality Control</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
            A disciplined QC process
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.12)" }}
              className="card-elevated overflow-hidden"
            >
              <div className="aspect-video overflow-hidden bg-card">
                <motion.img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function IndustriesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7 }}
      className="section-pad bg-card"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow">Industries we serve</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
            Trusted across sectors
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map((ind, idx) => {
            const Icon = INDUSTRY_ICONS[ind.name] ?? Factory;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                whileHover={{ y: -4, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.1)" }}
                className="card-elevated group flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden p-4 text-center hover:border-gold/50"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-foreground transition-colors duration-300 group-hover:bg-white/10 group-hover:text-gold"
                >
                  <Icon className="h-8 w-8" strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {ind.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

function WhyUsSection() {
  const items = [
    {
      img: IMAGES.whyUs.team,
      icon: Sparkles,
      title: "Experienced Team",
      text: "Rubber technologists & mechanical engineers with deep domain expertise.",
    },
    {
      img: IMAGES.whyUs.support,
      icon: Headset,
      title: "End-to-End Support",
      text: "Dedicated engineers from product development to final supply.",
    },
    {
      img: IMAGES.whyUs.smart,
      icon: Globe2,
      title: "Smart, Global Reach",
      text: "International standards — trusted by clients across the USA and worldwide.",
    },
  ];

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7 }}
      className="section-pad bg-card"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow">Why choose us</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
            Built on expertise. Scaled by trust.
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ img, icon: Icon, title, text }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.12)" }}
              className="card-elevated overflow-hidden"
            >
              <div className="relative h-56 overflow-hidden bg-card">
                <motion.img
                  src={typeof img === "string" ? img : img.src}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-white">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function VibrationMotionSection() {
  const items = [
    {
      icon: Activity,
      title: "Vibration Isolation Pad",
      points: [
        "For mounting elevator traction units",
        "Eliminates vibrations, chattering, pulsation & machine noise",
        "Custom designs available on request",
      ],
    },
    {
      icon: Cog,
      title: "Guide Shoe",
      points: [
        "Fitted in Guide Shoe Assembly",
        "Minimizes minor misalignment in guide rail assembly",
        "Custom design available on request",
      ],
    },
    {
      icon: Waves,
      title: "Bridge Bearing Pad",
      points: [
        "For use in POT Bearing Assembly",
        "Neoprene material complies with BS EN 1337",
        "Handles thermal, rotational & live load deflection",
      ],
    },
  ];

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7 }}
      className="section-pad bg-card"
    >
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <p className="eyebrow">Engineered Solutions</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
              Vibration & Motion Control
            </h2>
            <div className="gold-divider mt-4" />
            <p className="mt-6 text-base leading-relaxed text-foreground/85">
              Precision rubber components engineered to absorb vibration,
              isolate motion and extend equipment life — for elevators, bridges,
              and heavy industrial assemblies.
            </p>
            <motion.div
              className="mt-8 overflow-hidden rounded-2xl ring-1 ring-border bg-white"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.img
                src={vibrationMountSrc}
                alt="Anti-vibration mount"
                className="h-64 w-full object-contain p-6"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          </motion.div>

          <div className="grid gap-5 lg:col-span-7">
            {items.map(({ icon: Icon, title, points }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                whileHover={{ x: 4, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.1)" }}
                className="card-elevated p-6 hover:border-gold/50"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-secondary text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {title}
                    </h3>
                    <ul className="mt-3 space-y-1.5">
                      {points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 text-sm text-foreground/80"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function ClayPipeGasketSection() {
  const advantages = [
    "Facilitates longer pipe lengths",
    "Fewer total pipes per lay length",
    "Gasket assembly possible at the pipe manufacturer's end",
    "Less pipe breakage during assembly",
    "Faster, hassle-free installation",
    "Lower labor cost than conventional methods",
    "Accommodates ground movement via flexible joint design",
  ];

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7 }}
      className="section-pad"
    >
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden rounded-2xl ring-1 ring-border bg-card"
          whileHover={{ scale: 1.02 }}
        >
          <motion.img
            src={clayPipeGasketSrc}
            alt="Vitrified Clay Pipe Gasket"
            className="h-full w-full object-contain p-10"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="eyebrow">Wastewater & Drainage</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">
            Clay Pipe Gasket
          </h2>
          <div className="gold-divider mt-4" />
          <p className="mt-6 text-base leading-relaxed text-foreground/85">
            Stoneware gaskets engineered for wastewater applications across
            domestic and industrial municipal regions — for low pressure
            pipelines draining industrial sewage, rainwater and public discharge
            water.
          </p>
          <h3 className="mt-8 font-serif text-lg font-semibold text-foreground">
            Key Advantages
          </h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {advantages.map((a, idx) => (
              <motion.li
                key={a}
                initial={{ opacity: 0, x: 10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                transition={{ duration: 0.3, delay: 0.4 + idx * 0.05 }}
                className="flex items-start gap-2 text-sm text-foreground/85"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{a}</span>
              </motion.li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Conforms to{" "}
            <strong className="text-foreground">ASTM C 425-04 / EN 681-1</strong>,
            with material options in SBR, EPDM and NBR per intended application.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}

function InfrastructureSection() {
  const machines = [
    { img: machineRheometerSrc, name: "Moving Die Rheometer" },
    { img: machineGravityBalanceSrc, name: "Specific Gravity Balance" },
    { img: machineDumbbelCutterSrc, name: "Dumbbell Cutter" },
  ];

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden bg-navy-gradient text-primary-foreground"
    >
      <div className="container-x section-pad">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow text-gold">Our Facility</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold md:text-5xl">
            State-of-the-Art{" "}
            <span className="text-gradient-gold">Infrastructure</span>
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-6 text-base leading-relaxed text-white/80">
            A modern manufacturing plant equipped with advanced testing & curing
            technology, operated by a qualified team of engineers and rubber
            technologists.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 overflow-hidden rounded-2xl ring-1 ring-white/15"
          whileHover={{ scale: 1.01 }}
        >
          <motion.img
            src={factoryExteriorSrc}
            alt="Parshva Group factory exterior"
            className="h-96 w-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {machines.map((m, idx) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}
              className="overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur transition hover:ring-gold/40"
            >
              <div className="aspect-[4/5] overflow-hidden bg-white">
                <motion.img
                  src={m.img}
                  alt={m.name}
                  className="h-full w-full object-contain p-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <div className="flex items-center gap-2 p-4">
                <Building2 className="h-4 w-4 text-gold" />
                <h3 className="font-serif text-sm font-semibold uppercase tracking-wider">
                  {m.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7 }}
      className="section-pad"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ scale: 1.01 }}
          className="card-elevated overflow-hidden bg-hero-gradient text-primary-foreground"
        >
          <div className="flex flex-col items-center justify-between gap-6 p-10 md:flex-row">
            <div>
              <h2 className="font-serif text-3xl font-bold md:text-4xl text-foreground">
                Ready to get started?
              </h2>
              <p className="mt-2 text-base text-white/90">
                Reach out to our team for custom manufacturing solutions
                tailored to your specifications.
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary hover:opacity-90 transition-opacity"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
