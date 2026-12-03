"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Download, Mail, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CategoryId, NavCategory, NavItem } from "@/lib/catalog";
import { CATALOGUE, COMPANY } from "@/lib/company";
import logo from "@/assets/brand/parshva-logo.svg";
import { InstagramIcon } from "./InstagramIcon";
import { XIcon } from "./XIcon";

const LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/board-of-directors", label: "Board of Directors" },
  { href: "/organisational-structure", label: "Organisation" },
  { href: "/about#infrastructure", label: "Infrastructure" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
];

export function Header({ nav }: { nav: NavCategory[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<CategoryId>("ductile-iron");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  const isActive = (href: string) => href !== "/" && pathname === href.split("#")[0] && !href.includes("#");

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        scrolled || megaOpen || mobileOpen
          ? "border-b border-line bg-canvas/85 shadow-[0_8px_30px_-20px_rgb(11_26_42/0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-canvas/70 backdrop-blur-md",
      )}
      onMouseLeave={scheduleClose}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link href="/" className="relative z-10 shrink-0" aria-label="Parshva Group home">
          <Image src={logo} alt="Parshva Group" unoptimized priority className="h-9 w-auto md:h-10" />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          <button
            type="button"
            onMouseEnter={openMega}
            onClick={() => setMegaOpen((o) => !o)}
            aria-expanded={megaOpen}
            aria-controls="mega-menu"
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium whitespace-nowrap transition-colors",
              megaOpen ? "bg-surface text-ink" : "text-ink-soft hover:text-ink",
            )}
          >
            Products
            <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", megaOpen && "rotate-180")} />
          </button>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onMouseEnter={scheduleClose}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "inline-flex h-10 items-center rounded-full px-3 text-sm font-medium whitespace-nowrap transition-colors",
                isActive(l.href) ? "bg-white/80 text-ink shadow-[0_1px_0_rgb(11_26_42/0.06)] ring-1 ring-line" : "text-ink-soft hover:text-ink",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={COMPANY.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Parshva Group on Instagram (${COMPANY.social.instagram.handle})`}
            title={`Follow ${COMPANY.social.instagram.handle} on Instagram`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-white/70 transition-all hover:-translate-y-0.5 hover:border-[#d6249f]/40 hover:shadow-[0_8px_20px_-10px_rgb(214_36_159/0.6)] xl:inline-flex"
          >
            <InstagramIcon brand className="h-[18px] w-[18px]" />
          </a>
          <a
            href={COMPANY.social.x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Parshva Group on X (${COMPANY.social.x.handle})`}
            title={`Follow ${COMPANY.social.x.handle} on X`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-white/70 text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white xl:inline-flex"
          >
            <XIcon className="h-4 w-4" />
          </a>
          <a
            href={COMPANY.phones[0].href}
            aria-label={`Call ${COMPANY.phones[0].label}`}
            title={`Call ${COMPANY.phones[0].label}`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-white/70 text-ink-soft transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand 2xl:inline-flex"
          >
            <Phone className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="hidden h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand sm:inline-flex"
          >
            Request a quote
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={openMega}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_30px_60px_-30px_rgb(11_26_42/0.35)] xl:block"
          >
            <MegaMenu nav={nav} active={active} setActive={setActive} />
          </motion.div>
        )}
      </AnimatePresence>

    </header>

    {/* Mobile drawer. Rendered outside <header>: the header's backdrop-filter
        would otherwise become the containing block for these fixed layers. */}
    <AnimatePresence>
      {mobileOpen && (
        <MobileDrawer nav={nav} pathname={pathname} onClose={() => setMobileOpen(false)} />
      )}
    </AnimatePresence>
    </>
  );
}

function MegaMenu({
  nav,
  active,
  setActive,
}: {
  nav: NavCategory[];
  active: CategoryId;
  setActive: (id: CategoryId) => void;
}) {
  const category = nav.find((c) => c.id === active) ?? nav[0];
  const items = category.items;
  const core = nav.filter((c) => c.core);
  const wider = nav.filter((c) => !c.core);

  const CategoryButton = ({ id, name, count }: { id: CategoryId; name: string; count: number }) => (
    <button
      type="button"
      onMouseEnter={() => setActive(id)}
      onFocus={() => setActive(id)}
      onClick={() => setActive(id)}
      className={cn(
        "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors",
        active === id ? "bg-surface font-semibold text-ink" : "text-ink-soft hover:text-ink",
      )}
    >
      {name}
      <span className="font-mono text-[0.7rem] text-ink/35">{String(count).padStart(2, "0")}</span>
    </button>
  );

  return (
    <div className="container-x grid grid-cols-12 gap-8 py-8">
      <div className="col-span-3 border-r border-line pr-6">
        <p className="eyebrow mb-3 px-3.5 text-ink/40">Engineered lines</p>
        {core.map((c) => (
          <CategoryButton key={c.id} id={c.id} name={c.name} count={c.items.length} />
        ))}
        <p className="eyebrow mt-6 mb-3 px-3.5 text-ink/40">Wider range</p>
        {wider.map((c) => (
          <CategoryButton key={c.id} id={c.id} name={c.name} count={c.items.length} />
        ))}
      </div>

      <div className="col-span-6">
        <div className="mb-4 flex items-baseline justify-between">
          <p className="text-sm font-semibold text-ink">{category.name}</p>
          <Link
            href={`/products#${category.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
          >
            View category <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-1.5">
          {items.map((p) => {
            const range = p.range;
            return (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-surface"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-surface p-1.5 group-hover:bg-white">
                    <Thumb item={p} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink group-hover:text-brand">{p.name}</span>
                    {range && <span className="block font-mono text-[0.68rem] text-muted-foreground">{range}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="col-span-3">
        <div className="flex h-full flex-col justify-between rounded-2xl bg-navy p-6 text-white">
          <div>
            <span className="brand-rule" />
            <p className="mt-5 text-lg leading-snug font-semibold">{category.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">{category.description}</p>
          </div>
          <div className="mt-6 space-y-3">
            <a
              href={CATALOGUE.href}
              download={CATALOGUE.fileName}
              className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.08] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.14]"
            >
              <span>
                Download catalogue
                <span className="block font-mono text-[0.68rem] font-normal text-white/50">PDF · {CATALOGUE.size}</span>
              </span>
              <Download className="h-4 w-4 text-lime" />
            </a>
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline">
              All products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const DRAWER_EASE = [0.16, 1, 0.3, 1] as const;

const MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/board-of-directors", label: "Board of Directors" },
  { href: "/organisational-structure", label: "Organisation" },
  { href: "/about#infrastructure", label: "Infrastructure" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
];

/** Staggered entrance for the drawer's rows. */
const rowVariants = {
  hidden: { opacity: 0, x: 24 },
  show: (i: number) => ({ opacity: 1, x: 0, transition: { delay: 0.08 + i * 0.045, duration: 0.45, ease: DRAWER_EASE } }),
};

function MobileDrawer({
  nav,
  pathname,
  onClose,
}: {
  nav: NavCategory[];
  pathname: string;
  onClose: () => void;
}) {
  const [open, setOpen] = useState<CategoryId | null>(null);
  const isCurrent = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div className="xl:hidden">
      {/* Blurred, dimmed page behind the drawer. Tapping it closes the menu. */}
      <motion.button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[60] cursor-default bg-navy/45 backdrop-blur-md"
      />

      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.5, ease: DRAWER_EASE }}
        className="fixed top-0 right-0 bottom-0 z-[70] flex w-[min(84vw,23rem)] flex-col overflow-hidden rounded-l-[1.75rem] bg-white/90 shadow-[-30px_0_80px_-20px_rgb(6_22_38/0.45)] backdrop-blur-2xl"
      >
        {/* Brand ribbon */}
        <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-lime via-sky to-brand" aria-hidden />

        {/* Top bar */}
        <div className="flex h-16 shrink-0 items-center justify-between pr-4 pl-6">
          <Image src={logo} alt="Parshva Group" unoptimized className="h-8 w-auto" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink transition-colors active:bg-surface-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6">
          {/* Primary links */}
          <ul className="mt-2">
            {MAIN_LINKS.map((l, i) => {
              const current = isCurrent(l.href);
              return (
                <motion.li key={l.href} custom={i} variants={rowVariants} initial="hidden" animate="show">
                  <Link
                    href={l.href}
                    onClick={onClose}
                    aria-current={current ? "page" : undefined}
                    className="group flex items-center gap-4 border-b border-line/70 py-3"
                  >
                    <span className={cn("font-mono text-[0.7rem]", current ? "text-lime-strong" : "text-ink/30")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-[1.5rem] leading-none font-bold tracking-tight transition-colors",
                        current ? "text-brand" : "text-ink group-active:text-brand",
                      )}
                    >
                      {l.label}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-all",
                        current ? "text-brand" : "-translate-x-1 text-ink/25 group-active:translate-x-0",
                      )}
                    />
                  </Link>
                </motion.li>
              );
            })}
          </ul>

          {/* Product categories */}
          <motion.p
            custom={MAIN_LINKS.length}
            variants={rowVariants}
            initial="hidden"
            animate="show"
            className="eyebrow mt-8 mb-3 text-ink/40"
          >
            Browse products
          </motion.p>
          <ul className="space-y-2">
            {nav.map((c, i) => {
              const expanded = open === c.id;
              return (
                <motion.li
                  key={c.id}
                  custom={MAIN_LINKS.length + 1 + i}
                  variants={rowVariants}
                  initial="hidden"
                  animate="show"
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors",
                    expanded ? "border-brand/20 bg-sky-soft/60" : "border-line bg-white/70",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen((o) => (o === c.id ? null : c.id))}
                    aria-expanded={expanded}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.95rem] font-semibold text-ink">{c.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{c.tagline}</span>
                    </span>
                    <span className="font-mono text-[0.68rem] text-ink/35">{String(c.items.length).padStart(2, "0")}</span>
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        expanded ? "rotate-180 bg-brand text-white" : "bg-surface text-ink/60",
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: DRAWER_EASE }}
                      >
                        <ul className="space-y-1 px-2 pb-2">
                          {c.items.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`/${p.slug}`}
                                onClick={onClose}
                                className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors active:bg-white"
                              >
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                                  <Thumb item={p} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-sm font-medium text-ink">{p.name}</span>
                                  {p.range && (
                                    <span className="block font-mono text-[0.65rem] text-muted-foreground">{p.range}</span>
                                  )}
                                </span>
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link
                              href={`/products#${c.id}`}
                              onClick={onClose}
                              className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold text-brand"
                            >
                              View all {c.name} <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        {/* Pinned actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45, ease: DRAWER_EASE }}
          className="shrink-0 space-y-2.5 border-t border-line bg-white/80 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <a
            href={CATALOGUE.href}
            download={CATALOGUE.fileName}
            className="flex items-center justify-between gap-3 rounded-2xl border border-brand/15 bg-sky-soft/70 px-4 py-2.5"
          >
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-ink">Download catalogue</span>
              <span className="block font-mono text-[0.65rem] text-muted-foreground">
                {CATALOGUE.pages} pages · PDF · {CATALOGUE.size}
              </span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
              <Download className="h-4 w-4" />
            </span>
          </a>
          <Link
            href="/contact"
            onClick={onClose}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-lime text-sm font-semibold text-ink shadow-[0_8px_24px_-12px_rgb(168_196_49/0.9)]"
          >
            Request a quote <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="grid grid-cols-[1fr_1fr_auto_auto] gap-2">
            <a
              href={COMPANY.phones[0].href}
              className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-line bg-white text-[0.8rem] font-semibold text-ink"
            >
              <Phone className="h-4 w-4" /> Call
            </a>
            <a
              href={COMPANY.emails[0].href}
              className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-line bg-white text-[0.8rem] font-semibold text-ink"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
            <a
              href={COMPANY.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${COMPANY.social.instagram.handle}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white"
            >
              <InstagramIcon brand className="h-[18px] w-[18px]" />
            </a>
            <a
              href={COMPANY.social.x.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`X ${COMPANY.social.x.handle}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white"
            >
              <XIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </motion.aside>
    </div>
  );
}

function Thumb({ item }: { item: NavItem }) {
  const common = "h-full w-full object-contain mix-blend-multiply";
  return typeof item.image === "string" ? (
    <Image src={item.image} alt="" width={96} height={96} className={common} />
  ) : (
    <Image src={item.image} alt="" sizes="48px" className={common} />
  );
}
