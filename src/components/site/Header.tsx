"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GASKET_PRODUCTS,
  RUBBER_PRODUCTS,
  OTHER_PRODUCTS,
  type ProductItem,
} from "@/lib/site-assets";
import logo from "@/assets/parshva-logo.png";

const logoUrl = typeof logo === "string" ? logo : logo.src;

type Dropdown = { label: string; items: ProductItem[] };

const dropdowns: Dropdown[] = [
  { label: "Products", items: OTHER_PRODUCTS },
  { label: "Gasket Products", items: GASKET_PRODUCTS },
  { label: "Rubber Products", items: RUBBER_PRODUCTS },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border/70 bg-background/92 shadow-[0_12px_40px_-28px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          : "border-border/40 bg-background/78 backdrop-blur-xl"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-4 md:h-22">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={logoUrl}
            alt="Parshva Group"
            className="h-12 w-auto md:h-16 lg:h-20"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className="relative px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-gold after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[2px] after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="relative px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-gold after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[2px] after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
          >
            About
          </Link>

          {dropdowns.map((d) => (
            <div
              key={d.label}
              className="relative"
              onMouseEnter={() => setOpenMenu(d.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-gold"
              >
                {d.label}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <AnimatePresence>
                {openMenu === d.label && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute left-0 top-full z-50 pt-2"
                  >
                    <div className="w-64 overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)]">
                      <div className="h-0.5 bg-gradient-to-r from-navy via-gold to-navy" />
                      <ul className="py-2">
                        {d.items.map((item, idx) => (
                          <motion.li
                            key={item.slug}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.03, duration: 0.2 }}
                          >
                            <Link
                              href={`/${item.slug}`}
                              className="block px-4 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted hover:text-gold"
                              onClick={() => setOpenMenu(null)}
                            >
                              {item.name}
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <Link
            href="/contact"
            className="relative px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-gold after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[2px] after:origin-center after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+919033515515"
            className="hidden items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-gold hover:text-gold md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            +91 9033515515
          </a>
          <Link
            href="/contact"
            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 md:inline-block"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground/80 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <nav className="container-x flex flex-col py-3">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80"
              >
                About
              </Link>
              {dropdowns.map((d) => (
                <div key={d.label} className="border-t border-border/60">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileOpen((m) => (m === d.label ? null : d.label))
                    }
                    className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-foreground"
                  >
                    {d.label}
                    <motion.span
                      animate={{ rotate: mobileOpen === d.label ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {mobileOpen === d.label && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pb-2 pl-3"
                      >
                        {d.items.map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={`/${item.slug}`}
                              onClick={() => setOpen(false)}
                              className="block rounded-md px-3 py-2 text-sm text-foreground/75 hover:text-gold"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-md bg-primary px-4 py-2.5 text-center text-sm font-medium text-primary-foreground"
              >
                Contact — Get a Quote
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
