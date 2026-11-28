"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  ExternalLink,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CERT_CATEGORIES, type CertCategory, type Certificate } from "@/lib/certificates";

const EASE = [0.16, 1, 0.3, 1] as const;

export function CertificateGallery({ certificates }: { certificates: Certificate[] }) {
  const [filter, setFilter] = useState<CertCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? certificates : certificates.filter((c) => c.categories.includes(filter))),
    [certificates, filter],
  );

  const counts = useMemo(() => {
    const m = new Map<CertCategory, number>();
    certificates.forEach((c) => c.categories.forEach((cat) => m.set(cat, (m.get(cat) ?? 0) + 1)));
    return m;
  }, [certificates]);

  return (
    <>
      {/* Filters */}
      <div className="-mx-5 overflow-x-auto px-5 no-scrollbar md:mx-0 md:px-0" role="tablist" aria-label="Filter certificates">
        <div className="flex w-max gap-2">
          {[{ id: "all" as const, label: "All certificates", count: certificates.length }, ...CERT_CATEGORIES.map((c) => ({ ...c, count: counts.get(c.id) ?? 0 }))].map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors",
                filter === f.id
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink-soft hover:border-ink/25 hover:text-ink",
              )}
            >
              {f.label}
              <span className={cn("font-mono text-[0.7rem]", filter === f.id ? "text-white/60" : "text-ink/35")}>{f.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((cert) => (
            <motion.li
              key={cert.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <CertificateCard cert={cert} onOpen={() => setOpenIndex(certificates.indexOf(cert))} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {openIndex !== null && (
          <CertificateViewer
            certificates={certificates}
            index={openIndex}
            onIndex={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */

function CertificateCard({ cert, onOpen }: { cert: Certificate; onOpen: () => void }) {
  const landscape = cert.preview.width > cert.preview.height;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_30px_60px_-30px_rgb(11_26_42/0.35)]">
      {/* Document preview: the page "peeks" out of a tinted tray */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${cert.standard} certificate`}
        className="relative block h-60 overflow-hidden bg-gradient-to-b from-surface to-surface-2 px-8 pt-8 text-left sm:h-64"
      >
        <div
          className={cn(
            "relative mx-auto overflow-hidden rounded-t-lg bg-white shadow-[0_18px_40px_-16px_rgb(11_26_42/0.35)] ring-1 ring-ink/5 transition-transform duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:rotate-0",
            landscape ? "mt-6 w-full -rotate-1" : "w-[78%] rotate-1",
          )}
        >
          <Image
            src={cert.preview}
            alt=""
            sizes="(min-width: 1024px) 26vw, (min-width: 640px) 40vw, 80vw"
            className="h-auto w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/90 to-transparent" />
        {cert.logo && (
          <span className="absolute top-4 left-4 flex h-11 items-center rounded-xl bg-white px-2.5 shadow-sm ring-1 ring-line">
            <Image src={cert.logo} alt="" sizes="80px" className="h-7 w-auto max-w-[4.5rem] object-contain" />
          </span>
        )}
        <span className="absolute right-4 bottom-4 flex h-9 items-center gap-1.5 rounded-full bg-ink/85 px-3 text-xs font-semibold text-white opacity-100 backdrop-blur transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5" /> View
        </span>
      </button>

      {/* Details */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="font-mono text-xs font-medium tracking-wide text-brand">{cert.standard}</p>
          {cert.validUntil && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lime-soft px-2.5 py-1 text-[0.68rem] font-semibold text-[#55660f]">
              <BadgeCheck className="h-3.5 w-3.5" /> Valid to {cert.validUntil.split(" ").at(-1)}
            </span>
          )}
        </div>
        <h3 className="mt-2 text-lg leading-snug font-semibold text-ink">{cert.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-sm">
          <div className="col-span-2 bg-white px-3.5 py-2.5">
            <dt className="font-mono text-[0.62rem] tracking-wider text-muted-foreground uppercase">Certificate no.</dt>
            <dd className="mt-0.5 font-mono text-[0.82rem] font-medium break-all text-ink">{cert.number}</dd>
          </div>
          <div className={cn("bg-white px-3.5 py-2.5", !cert.validUntil && "col-span-2")}>
            <dt className="font-mono text-[0.62rem] tracking-wider text-muted-foreground uppercase">Issued</dt>
            <dd className="mt-0.5 font-medium text-ink">{cert.issued}</dd>
          </div>
          {cert.validUntil && (
            <div className="bg-white px-3.5 py-2.5">
              <dt className="font-mono text-[0.62rem] tracking-wider text-muted-foreground uppercase">Valid until</dt>
              <dd className="mt-0.5 font-medium text-ink">{cert.validUntil}</dd>
            </div>
          )}
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{cert.scope}</p>

        <div className="mt-auto flex items-center gap-2 pt-6">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <Expand className="h-4 w-4" /> View
          </button>
          <a
            href={cert.file}
            download
            aria-label={`Download ${cert.standard} certificate (${cert.fileType})`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/25 hover:bg-surface"
          >
            <Download className="h-4 w-4" /> {cert.fileType}
          </a>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

function CertificateViewer({
  certificates,
  index,
  onIndex,
  onClose,
}: {
  certificates: Certificate[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const cert = certificates[index];
  const go = useCallback(
    (d: number) => onIndex((index + d + certificates.length) % certificates.length),
    [index, certificates.length, onIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={`${cert.standard} certificate`}>
      <motion.button
        type="button"
        aria-label="Close viewer"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 cursor-default bg-navy/75 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="absolute inset-0 flex flex-col overflow-hidden bg-white md:inset-6 md:rounded-[1.75rem] lg:inset-10 lg:flex-row"
      >
        {/* Document */}
        <div className="relative flex min-h-0 flex-1 flex-col bg-surface-2">
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-line bg-white/80 px-4 backdrop-blur lg:hidden">
            <p className="truncate font-mono text-xs font-medium text-brand">{cert.standard}</p>
            <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full bg-surface">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto overscroll-contain p-4 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={cert.slug}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="mx-auto w-full max-w-3xl lg:flex lg:h-full lg:max-w-none lg:items-center lg:justify-center"
              >
                {/* Phones: full width, scroll to read. Desktop: whole page fitted to the viewer height. */}
                <Image
                  src={cert.preview}
                  alt={`${cert.standard} certificate issued to Parshva Rubber Products Pvt Ltd`}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  placeholder="blur"
                  className="mx-auto h-auto w-full rounded-lg bg-white shadow-[0_30px_60px_-30px_rgb(11_26_42/0.45)] ring-1 ring-ink/5 lg:h-full lg:w-auto lg:max-w-full lg:object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / next */}
          <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-5">
            {[
              { d: -1, Icon: ChevronLeft, label: "Previous certificate" },
              { d: 1, Icon: ChevronRight, label: "Next certificate" },
            ].map(({ d, Icon, label }) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                aria-label={label}
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg ring-1 ring-line backdrop-blur transition-transform hover:scale-105"
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <aside className="flex max-h-[45%] shrink-0 flex-col border-t border-line lg:max-h-none lg:w-[24rem] lg:border-t-0 lg:border-l">
          <div className="hidden h-16 shrink-0 items-center justify-between border-b border-line px-6 lg:flex">
            <p className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")} / {String(certificates.length).padStart(2, "0")}
            </p>
            <button type="button" onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-surface transition-colors hover:bg-surface-2">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
            <div className="flex items-center gap-3">
              {cert.logo && (
                <span className="flex h-11 items-center rounded-xl bg-white px-2.5 ring-1 ring-line">
                  <Image src={cert.logo} alt="" sizes="80px" className="h-7 w-auto max-w-[4.5rem] object-contain" />
                </span>
              )}
              <p className="font-mono text-sm font-medium text-brand">{cert.standard}</p>
            </div>
            <h2 className="mt-4 text-xl leading-snug font-bold text-ink sm:text-2xl">{cert.title}</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{cert.issuer}</p>

            <dl className="mt-6 space-y-3 text-sm">
              {[
                ["Certificate no.", cert.number],
                ["Issued", cert.issued],
                ...(cert.validUntil ? [["Valid until", cert.validUntil]] : []),
                ["Scope", cert.scope],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-line pb-3">
                  <dt className="font-mono text-[0.68rem] tracking-wider text-muted-foreground uppercase">{k}</dt>
                  <dd className={cn("text-ink", k === "Certificate no." && "font-mono break-all")}>{v}</dd>
                </div>
              ))}
            </dl>

            {cert.details.length > 0 && (
              <ul className="mt-5 space-y-2">
                {cert.details.map((d) => (
                  <li key={d} className="flex gap-2.5 text-sm text-ink-soft">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime-strong" />
                    {d}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="shrink-0 space-y-2.5 border-t border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={cert.file}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                <ExternalLink className="h-4 w-4" /> Open {cert.fileType}
              </a>
              <a
                href={cert.file}
                download
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                <Download className="h-4 w-4" /> Download
              </a>
            </div>
            {cert.verify && (
              <a
                href={cert.verify.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-1 text-xs font-medium text-muted-foreground hover:text-brand"
              >
                Verify on {cert.verify.label} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </aside>
      </motion.div>
    </div>
  );
}
