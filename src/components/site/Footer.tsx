import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/lib/catalog";
import { CATALOGUE, CERTIFICATIONS, COMPANY } from "@/lib/company";
import { ButtonLink, CatalogueCard } from "./ui";
import logo from "@/assets/brand/parshva-logo.svg";
import { InstagramIcon } from "./InstagramIcon";
import { XIcon } from "./XIcon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand via-sky to-lime" />

      {/* Closing statement */}
      <div className="container-x relative grid gap-8 border-b border-white/10 py-14 md:gap-10 md:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="eyebrow text-sky">Work with Parshva</p>
          <p className="mt-4 text-[2.1rem] leading-[1.06] font-bold tracking-tight sm:text-5xl md:mt-5 md:text-6xl">
            <span className="text-white">{COMPANY.tagline[0]}</span>
            <br />
            <span className="text-gradient-lime">{COMPANY.tagline[1]}</span>
          </p>
        </div>
        <div className="grid gap-3 sm:flex sm:flex-wrap lg:col-span-4 lg:justify-end">
          <ButtonLink href="/contact" variant="lime" size="lg" arrow>
            Request a quote
          </ButtonLink>
          <ButtonLink href={COMPANY.phones[0].href} variant="outline-light" size="lg">
            <Phone className="h-4 w-4" /> Call us
          </ButtonLink>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-x relative grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:gap-y-12 md:py-16 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-4">
          <span className="inline-flex rounded-2xl bg-white px-4 py-3 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)]">
            <Image src={logo} alt="Parshva Group" unoptimized className="h-9 w-auto sm:h-10" />
          </span>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            {COMPANY.legalName} manufactures precision rubber gaskets, seals and engineered elastomer
            components through extrusion and moulding, to international standards.
          </p>
          <CatalogueCard tone="dark" className="mt-6 max-w-sm sm:mt-8" />
          <ul className="mt-6 flex flex-wrap items-center gap-1.5 sm:gap-2" aria-label="Certifications">
            {CERTIFICATIONS.map((c) => (
              <li key={c.name} className="flex h-9 items-center rounded-lg bg-white px-1.5 sm:h-11 sm:px-2.5" title={c.detail}>
                <Image src={c.logo} alt={c.detail} className="h-5 w-auto sm:h-7" sizes="80px" />
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Products" className="col-span-1 lg:col-span-3">
          {CATEGORIES.map((c) => (
            <FooterLink key={c.id} href={`/products#${c.id}`}>
              {c.name}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Company" className="col-span-1 lg:col-span-2">
          <FooterLink href="/about">About us</FooterLink>
          <FooterLink href="/about#values">Vision &amp; mission</FooterLink>
          <FooterLink href="/board-of-directors">Board of Directors</FooterLink>
          <FooterLink href="/organisational-structure">Organisational structure</FooterLink>
          <FooterLink href="/about#infrastructure">Infrastructure</FooterLink>
          <FooterLink href="/certifications">Certifications</FooterLink>
          <FooterLink href="/products">All products</FooterLink>
          <li>
            <a
              href={CATALOGUE.href}
              download={CATALOGUE.fileName}
              className="group inline-flex items-center gap-1.5 text-[0.85rem] leading-snug text-lime transition-colors hover:text-white sm:text-sm"
            >
              Catalogue (PDF) <Download className="h-3.5 w-3.5" />
            </a>
          </li>
          <FooterLink href="/contact">Contact</FooterLink>
        </FooterCol>

        <FooterCol title="Get in touch" className="col-span-2 lg:col-span-3">
          <li className="flex gap-3 text-sm text-white/70">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
            <a href={COMPANY.address.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
              {COMPANY.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </a>
          </li>
          <li className="flex gap-3 text-sm text-white/70">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
            <span className="space-y-1">
              {COMPANY.phones.map((p) => (
                <a key={p.href} href={p.href} className="block hover:text-white">
                  {p.label}
                </a>
              ))}
            </span>
          </li>
          <li className="flex gap-3 text-sm text-white/70">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
            <span className="space-y-1">
              {COMPANY.emails.map((e) => (
                <a key={e.href} href={e.href} className="block hover:text-white">
                  {e.label}
                </a>
              ))}
            </span>
          </li>
          <li>
            <a
              href={COMPANY.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-1 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] py-2 pr-4 pl-2 transition-all hover:border-white/25 hover:bg-white/[0.08]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)] text-white shadow-[0_8px_20px_-10px_rgb(214_36_159/0.8)]">
                <InstagramIcon className="h-[18px] w-[18px]" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-white">{COMPANY.social.instagram.handle}</span>
                <span className="block text-xs text-white/50 group-hover:text-white/70">Follow us on Instagram</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </li>
          <li>
            <a
              href={COMPANY.social.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] py-2 pr-4 pl-2 transition-all hover:border-white/25 hover:bg-white/[0.08]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white ring-1 ring-white/15">
                <XIcon className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-white">{COMPANY.social.x.handle}</span>
                <span className="block text-xs text-white/50 group-hover:text-white/70">Follow us on X</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </li>
        </FooterCol>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {COMPANY.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={COMPANY.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${COMPANY.social.instagram.handle}`}
              className="text-white/45 transition-colors hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={COMPANY.social.x.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`X ${COMPANY.social.x.handle}`}
              className="text-white/45 transition-colors hover:text-white"
            >
              <XIcon className="h-3.5 w-3.5" />
            </a>
            <p className="font-mono tracking-wide">{COMPANY.website}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <p className="font-mono text-[0.7rem] tracking-[0.14em] text-white/40 uppercase">{title}</p>
      <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-1 text-[0.85rem] leading-snug text-white/70 transition-colors hover:text-white sm:text-sm"
      >
        {children}
        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    </li>
  );
}
