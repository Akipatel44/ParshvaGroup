"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IMAGES } from "@/lib/site-assets";

export default function AboutPage() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-hero-gradient py-20 text-primary-foreground md:py-28"
      >
        <div className="container-x">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="eyebrow text-gold"
          >
            Our story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-3 font-serif text-4xl md:text-5xl"
          >
            About Us
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="gold-divider mt-5 origin-left"
          />
        </div>
      </motion.section>

      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7 }}
        className="section-pad"
      >
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="overflow-hidden rounded-2xl ring-1 ring-border"
            whileHover={{ scale: 1.02 }}
          >
            <motion.img
              src={IMAGES.about}
              alt="Parshva Group"
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6 text-base leading-relaxed text-foreground/85"
          >
            <p>
              <strong className="font-serif text-xl text-foreground">
                PARSHVA RUBBER PRODUCTS PVT LTD.
              </strong>{" "}
              is the group of well experienced, energetic, young &amp;
              professional Rubber Technologist &amp; Mechanical Engineers. The
              company is manufacturing a{" "}
              <strong>MULTIPLE Rubber products</strong> from Extrusion &amp;
              Molding process as per International standards. Our company boasts
              of a steady growth since its inception. While acquiring latest
              technology for development and production, we have steadily been
              introducing innovative products and providing customized solutions
              for various business sectors.
            </p>
            <p>
              The company has installed most sophisticated manufacturing
              facility, well equipped with latest technology machinery called
              MICROWAVE CURING SYSTEM FOR EPDM AND SILICONE RUBBER PROFILES and
              testing equipment. All these facilities are handled by well
              trained and qualified team of engineers &amp; technicians. We have
              dedicated engineers&apos; team for client support from product
              development to product supply.
            </p>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
}
