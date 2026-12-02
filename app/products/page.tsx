import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { CatalogueCard, ProductCard } from "@/components/site/ui";
import { CATEGORIES, PRODUCT_RANGE, PRODUCTS, productsIn } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Product catalogue",
  description:
    "Ductile iron, PVC and fire-protection pipe gaskets, vibration and motion control components, and a wider range of rubber profiles, mouldings and industrial rubber products.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
        <div className="container-x relative grid gap-8 pt-12 pb-10 md:pt-24 md:pb-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow">Product catalogue</p>
            <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.035em] text-ink sm:text-5xl md:text-7xl">
              {PRODUCTS.length} products.
              <br />
              <span className="text-brand">One standard of quality.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Engineered pipe gaskets and motion-control components, backed by a wider range of rubber profiles,
              mouldings and industrial rubber goods.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <CatalogueCard />
          </Reveal>
        </div>
      </section>

      {/* Sticky category nav */}
      <div className="sticky top-16 z-30 border-b border-line bg-canvas/85 backdrop-blur-xl md:top-[4.5rem]">
        <nav aria-label="Categories" className="container-x flex gap-1.5 overflow-x-auto py-3 no-scrollbar">
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="shrink-0 rounded-full border border-line px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap sm:px-4 sm:py-2 sm:text-sm text-ink-soft transition-colors hover:border-brand/30 hover:text-ink"
            >
              {c.name}
              <span className="ml-2 font-mono text-[0.7rem] text-ink/35">{productsIn(c.id).length}</span>
            </a>
          ))}
          <a
            href="#range"
            className="shrink-0 rounded-full border border-line px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap sm:px-4 sm:py-2 sm:text-sm text-ink-soft transition-colors hover:border-brand/30 hover:text-ink"
          >
            Full range
          </a>
        </nav>
      </div>

      <div className="container-x space-y-16 py-12 md:space-y-32 md:py-24">
        {CATEGORIES.map((c, ci) => {
          const items = productsIn(c.id);
          return (
            <section key={c.id} id={c.id} className="scroll-mt-36">
              <Reveal className="grid gap-3 border-b border-line pb-6 md:grid-cols-12 md:items-end md:gap-4 md:pb-8">
                <div className="md:col-span-7">
                  <p className="font-mono text-xs text-ink/40">
                    {String(ci + 1).padStart(2, "0")} · {c.core ? "Engineered line" : "Wider range"}
                  </p>
                  <h2 className="mt-3 text-[1.7rem] font-bold text-ink sm:text-3xl md:text-4xl">{c.name}</h2>
                </div>
                <p className="text-[0.95rem] leading-relaxed text-muted-foreground md:col-span-5">{c.description}</p>
              </Reveal>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
                {items.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
              </div>
            </section>
          );
        })}

        <section id="range" className="scroll-mt-36">
          <Reveal className="grid gap-3 border-b border-line pb-6 md:grid-cols-12 md:items-end md:gap-4 md:pb-8">
            <div className="md:col-span-7">
              <p className="font-mono text-xs text-ink/40">Also manufactured</p>
              <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">The full range</h2>
            </div>
            <p className="text-[0.95rem] leading-relaxed text-muted-foreground md:col-span-5">
              Beyond the lines above we produce washers, grommets, pressure cooker rings, RCC pipe rings, automotive
              parts and more. Ask us about your component.
            </p>
          </Reveal>
          <ul className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-8 sm:grid-cols-4 sm:rounded-3xl lg:grid-cols-7">
            {PRODUCT_RANGE.map((item, i) => {
              const inner = (
                <>
                  <span className="flex h-16 items-center justify-center sm:h-24">
                    <Image src={item.image} alt="" sizes="140px" className="max-h-14 w-auto object-contain mix-blend-multiply sm:max-h-20" />
                  </span>
                  <span className="mt-2 block text-center text-[0.7rem] leading-tight font-medium text-ink sm:mt-3 sm:text-xs">{item.name}</span>
                </>
              );
              return (
                <Reveal as="li" key={item.name} delay={(i % 7) * 0.03} className="bg-white">
                  {item.href ? (
                    <Link href={item.href} className="block h-full p-3 transition-colors hover:bg-sky-soft/50 sm:p-5">
                      {inner}
                    </Link>
                  ) : (
                    <div className="h-full p-3 sm:p-5">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}
