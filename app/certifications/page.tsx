import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, FileCheck2, Mail } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ButtonLink, SectionHeading } from "@/components/site/ui";
import { CertificateGallery } from "@/components/site/CertificateGallery";
import { CERTIFICATES, ISSUER_COUNT } from "@/lib/certificates";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Certifications & approvals",
  description:
    "ISO 9001:2015, NSF/ANSI/CAN 61, UL 194, WRAS, EN 681-1, ISO 4633 and BIS (IS 5382, IS 7466) certificates held by Parshva Rubber Products Pvt Ltd.",
};

export default function CertificationsPage() {
  const byslug = Object.fromEntries(CERTIFICATES.map((c) => [c.slug, c]));
  const stack = [byslug["ul-194-mechanical-joint"], byslug["iso-9001-2015"], byslug["wras-material-approval"]];
  const latestYear = Math.max(
    ...CERTIFICATES.map((c) => Number(c.validUntil?.match(/\d{4}/)?.[0] ?? 0)),
  );

  const stats = [
    { value: String(CERTIFICATES.length), label: "Certificates & licences" },
    { value: String(ISSUER_COUNT), label: "Independent issuing bodies" },
    { value: String(latestYear), label: "Licences valid through" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]" />
        <div className="container-x relative grid items-center gap-10 pt-12 pb-14 md:pt-20 md:pb-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Certifications &amp; approvals</p>
            <h1 className="mt-5 text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl">
              Certified to the standards{" "}
              <span className="text-brand">your projects demand.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Our quality system, compounds and gaskets are independently certified for potable water, pipe joints and
              Indian Standards. View or download every certificate below.
            </p>
            <dl className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-line border-y border-line">
              {stats.map((s) => (
                <div key={s.label} className="px-3 py-4 first:pl-0 sm:px-5">
                  <dd className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{s.value}</dd>
                  <dt className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Fanned stack of certificates */}
          <Reveal delay={0.1} className="relative mx-auto h-72 w-full max-w-md sm:h-96 lg:col-span-5 lg:h-[30rem]">
            {stack.map((c, i) => (
              <div
                key={c.slug}
                className="absolute top-1/2 left-1/2 w-[46%] overflow-hidden rounded-md bg-white shadow-[0_30px_60px_-20px_rgb(11_26_42/0.45)] ring-1 ring-ink/5 sm:w-[52%]"
                style={{
                  transform: `translate(-50%, -50%) translateX(${(i - 1) * 34}%) rotate(${(i - 1) * 9}deg)`,
                  zIndex: i === 1 ? 3 : 2 - Math.abs(i - 1),
                }}
              >
                <Image src={c.preview} alt="" sizes="(min-width: 1024px) 20vw, 45vw" priority={i === 1} className="h-auto w-full" />
              </div>
            ))}
            <div className="absolute -bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold whitespace-nowrap text-ink shadow-lg ring-1 ring-line">
              <FileCheck2 className="h-4 w-4 text-lime-strong" /> Originals available on request
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Documents"
            title="All certificates"
            lead="Tap any certificate to view it full size, or download the original file."
          />
          <div className="mt-8 md:mt-10">
            <CertificateGallery certificates={CERTIFICATES} />
          </div>
        </div>
      </section>

      {/* Tender / verification help */}
      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white md:p-12">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand/40 blur-[100px]" />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="brand-rule" />
                <h2 className="mt-5 text-2xl leading-tight font-bold sm:text-3xl md:text-4xl">
                  Need certificates for a tender or vendor registration?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
                  We can share attested copies, test reports and annexures for any certificate on this page. Each
                  certificate can also be verified directly with its issuing body.
                </p>
              </div>
              <div className="grid gap-3 sm:flex sm:flex-wrap lg:col-span-5 lg:justify-end">
                <ButtonLink href="/contact" variant="lime" size="lg" arrow>
                  Request documents
                </ButtonLink>
                <ButtonLink href={COMPANY.emails[0].href} variant="outline-light" size="lg">
                  <Mail className="h-4 w-4" /> Email sales
                </ButtonLink>
              </div>
            </div>
            <ul className="relative mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
              <li className="mr-2 self-center text-xs text-white/45">Verify online</li>
              {Array.from(new Map(CERTIFICATES.filter((c) => c.verify).map((c) => [c.verify!.url, c.verify!])).values()).map(
                (v) => (
                  <li key={v.url}>
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-white/35 hover:text-white"
                    >
                      {v.label} <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ),
              )}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
