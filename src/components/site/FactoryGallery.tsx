"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import aerial from "@/assets/factory/factory-aerial.webp";
import front from "@/assets/factory/factory-front.webp";
import top from "@/assets/factory/factory-top.webp";
import plan from "@/assets/factory/factory-plan.webp";

const VIEWS = [
  { id: "aerial", label: "Aerial view", image: aerial },
  { id: "approach", label: "Site approach", image: front },
  { id: "plan", label: "Plan view", image: top },
  { id: "elevation", label: "Top elevation", image: plan },
];

export function FactoryGallery() {
  const [i, setI] = useState(0);
  const view = VIEWS[i];
  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-navy ring-1 ring-line">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={view.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={view.image}
              alt={`Parshva Group Sanand plant: ${view.label.toLowerCase()} (architectural render)`}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/70 to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[0.7rem] text-ink backdrop-blur md:bottom-6 md:left-6">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          Bol GIDC, Sanand · {view.label}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2 md:gap-4" role="tablist" aria-label="Plant views">
        {VIEWS.map((v, idx) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={idx === i}
            onClick={() => setI(idx)}
            className={cn(
              "group relative aspect-[16/10] overflow-hidden rounded-xl ring-1 transition-all duration-300 md:rounded-2xl",
              idx === i ? "ring-2 ring-brand" : "opacity-60 ring-line hover:opacity-100",
            )}
          >
            <Image src={v.image} alt="" fill sizes="25vw" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-navy/80 to-transparent px-3 pt-6 pb-2 text-left text-xs font-medium text-white md:block">
              {v.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
