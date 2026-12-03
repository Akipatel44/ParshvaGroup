import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { CATEGORY_BY_ID, PRODUCTS } from "@/lib/catalog";
import { COMPANY } from "@/lib/company";
import { InstagramIcon } from "@/components/site/InstagramIcon";
import { XIcon } from "@/components/site/XIcon";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Request a quote for rubber gaskets, seals and vibration-control components. Parshva Group, Plot E-246, Bol GIDC, Sanand, Ahmedabad, Gujarat.",
};

export default function ContactPage() {
  const options = PRODUCTS.map((p) => ({ slug: p.slug, name: p.name, group: CATEGORY_BY_ID[p.category].name }));
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_60%)]" />
      <div className="container-x relative grid gap-10 py-12 md:gap-12 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-5 text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl">
              Let&apos;s talk about{" "}
              <br className="hidden sm:block" />
              <span className="text-brand">your specification.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Send us sizes, quantities, standards or a drawing. Our engineers reply within one business day.
            </p>
          </Reveal>

          <div className="mt-8 space-y-3 sm:mt-10">
            <InfoRow icon={Phone} title="Call">
              {COMPANY.phones.map((p) => (
                <a key={p.href} href={p.href} className="block font-semibold text-ink hover:text-brand">
                  {p.label}
                </a>
              ))}
            </InfoRow>
            <InfoRow icon={Mail} title="Email">
              {COMPANY.emails.map((e) => (
                <a key={e.href} href={e.href} className="block hover:text-brand">
                  <span className="font-semibold text-ink">{e.label}</span>
                  <span className="block text-xs text-muted-foreground sm:ml-2 sm:inline">{e.purpose}</span>
                </a>
              ))}
            </InfoRow>
            <InfoRow icon={MapPin} title="Visit">
              <a href={COMPANY.address.mapsUrl} target="_blank" rel="noreferrer" className="block text-ink hover:text-brand">
                <span className="block font-semibold">{COMPANY.legalName}</span>
                {COMPANY.address.lines.map((l) => (
                  <span key={l} className="block text-ink-soft">
                    {l}
                  </span>
                ))}
              </a>
            </InfoRow>
            <InfoRow icon={Clock} title="Hours">
              <span className="text-ink">{COMPANY.hours}</span>
            </InfoRow>
            <Reveal>
              <a
                href={COMPANY.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#d6249f]/30 hover:shadow-[0_18px_40px_-24px_rgb(214_36_159/0.55)] sm:gap-4 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)] text-white">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1 space-y-1 text-sm">
                  <span className="block font-mono text-[0.68rem] tracking-wider text-muted-foreground uppercase">Instagram</span>
                  <span className="block font-semibold text-ink">{COMPANY.social.instagram.handle}</span>
                  <span className="block text-xs text-muted-foreground">Factory, products and updates</span>
                </span>
                <span className="shrink-0 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#d6249f]">
                  Follow
                </span>
              </a>
            </Reveal>
            <Reveal>
              <a
                href={COMPANY.social.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_18px_40px_-24px_rgb(11_26_42/0.5)] sm:gap-4 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black text-white">
                  <XIcon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1 space-y-1 text-sm">
                  <span className="block font-mono text-[0.68rem] tracking-wider text-muted-foreground uppercase">X (Twitter)</span>
                  <span className="block font-semibold text-ink">{COMPANY.social.x.handle}</span>
                  <span className="block text-xs text-muted-foreground">News and announcements</span>
                </span>
                <span className="shrink-0 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-black">
                  Follow
                </span>
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_40px_80px_-40px_rgb(11_26_42/0.25)] sm:rounded-[2rem] sm:p-6 md:p-10">
            <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">Request a quote</p>
            <h2 className="mt-2 text-2xl font-bold text-ink">Tell us what you need</h2>
            <div className="mt-6 sm:mt-8">
              <Suspense fallback={null}>
                <ContactForm products={options} />
              </Suspense>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, title, children }: { icon: typeof Phone; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="flex gap-3.5 rounded-2xl border border-line bg-white p-4 sm:gap-4 sm:p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-soft text-brand">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 space-y-1 text-sm">
        <p className="font-mono text-[0.68rem] tracking-wider text-muted-foreground uppercase">{title}</p>
        {children}
      </div>
    </Reveal>
  );
}
