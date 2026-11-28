"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CategoryId, NavCategory, NavItem } from "@/lib/catalog";
import { COMPANY } from "@/lib/company";
import logo from "@/assets/brand/parshva-logo.svg";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/about#infrastructure", label: "Infrastructure" },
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
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        scrolled || megaOpen || mobileOpen
          ? "border-b border-line bg-white/90 shadow-[0_8px_30px_-20px_rgb(11_26_42/0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-white/70 backdrop-blur-md",
      )}
      onMouseLeave={scheduleClose}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link href="/" className="relative z-10 shrink-0" aria-label="Parshva Group home">
          <Image src={logo} alt="Parshva Group" unoptimized priority className="h-9 w-auto md:h-10" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <button
            type="button"
            onMouseEnter={openMega}
            onClick={() => setMegaOpen((o) => !o)}
            aria-expanded={megaOpen}
            aria-controls="mega-menu"
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors",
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
              className={cn(
                "inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors",
                isActive(l.href) ? "text-ink" : "text-ink-soft hover:text-ink",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={COMPANY.phones[0].href}
            className="hidden items-center gap-2 px-3 text-sm font-medium text-ink-soft transition-colors hover:text-brand xl:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phones[0].label}
          </a>
          <Link
            href="/contact"
            className="hidden h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand sm:inline-flex"
          >
            Request a quote
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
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
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_30px_60px_-30px_rgb(11_26_42/0.35)] lg:block"
          >
            <MegaMenu nav={nav} active={active} setActive={setActive} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-white md:top-[4.5rem] lg:hidden"
          >
            <MobileMenu nav={nav} />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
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
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline"
          >
            Full product catalogue <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ nav }: { nav: NavCategory[] }) {
  const [open, setOpen] = useState<CategoryId | null>(null);
  return (
    <nav className="container-x flex min-h-full flex-col py-6" aria-label="Mobile">
      <p className="eyebrow mb-2 text-ink/40">Products</p>
      <ul className="divide-y divide-line border-y border-line">
        {nav.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => setOpen((o) => (o === c.id ? null : c.id))}
              aria-expanded={open === c.id}
              className="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-ink"
            >
              {c.name}
              <ChevronDown className={cn("h-4 w-4 text-ink/50 transition-transform", open === c.id && "rotate-180")} />
            </button>
            <AnimatePresence initial={false}>
              {open === c.id && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  {c.items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/${p.slug}`} className="block py-2.5 pl-4 text-sm text-ink-soft">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href={`/products#${c.id}`} className="block py-3 pl-4 text-sm font-semibold text-brand">
                      View all {c.name.toLowerCase()}
                    </Link>
                  </li>
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <ul className="mt-6 space-y-1">
        {[{ href: "/products", label: "Full catalogue" }, ...LINKS].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="block py-2.5 text-2xl font-semibold tracking-tight text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-3 pt-10">
        <Link
          href="/contact"
          className="flex h-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white"
        >
          Request a quote
        </Link>
        <a
          href={COMPANY.phones[0].href}
          className="flex h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-ink"
        >
          <Phone className="h-4 w-4" /> {COMPANY.phones[0].label}
        </a>
      </div>
    </nav>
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
