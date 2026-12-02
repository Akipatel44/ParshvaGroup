import Link from "next/link";
import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { CATEGORY_BY_ID, sizeRange, type Product } from "@/lib/catalog";
import { CATALOGUE } from "@/lib/company";
import catalogueCover from "@/assets/catalogue-cover.webp";

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonVariant = "primary" | "lime" | "outline" | "outline-light" | "ghost";

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_1px_0_rgb(255_255_255/0.15)_inset,0_8px_24px_-10px_rgb(5_103_174/0.7)] hover:bg-brand-700",
  lime: "bg-lime text-ink hover:bg-[#b5cf45] shadow-[0_8px_24px_-12px_rgb(168_196_49/0.9)]",
  outline: "border border-ink/15 bg-white text-ink hover:border-ink/30 hover:bg-surface",
  "outline-light": "border border-white/25 text-white hover:bg-white/10 hover:border-white/40",
  ghost: "text-ink hover:text-brand",
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const external = /^(tel:|mailto:|https?:)/.test(href);
  const classes = cn(
    "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out-expo",
    size === "md" ? "h-11 px-5 text-sm" : "h-13 px-7 text-[0.95rem]",
    BUTTON_STYLES[variant],
    className,
  );
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  action,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:gap-8",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", dark && "text-sky")}>
          {index && <span className={dark ? "text-white/40" : "text-ink/35"}>{index}</span>}
          <span className="h-px w-6 bg-current opacity-50" aria-hidden />
          {eyebrow}
        </p>
        <h2
          className={cn(
            "mt-4 text-[1.85rem] leading-[1.1] font-bold sm:text-4xl md:mt-5 md:text-5xl",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {lead && (
          <p className={cn("mt-4 text-base leading-relaxed md:mt-5 md:text-lg", dark ? "text-white/65" : "text-muted-foreground")}>
            {lead}
          </p>
        )}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Product card                                                        */
/* ------------------------------------------------------------------ */

export function ProductImage({
  product,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw",
  priority,
}: {
  product: Product;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const shared = "object-contain mix-blend-multiply";
  if (product.kind === "spec") {
    return (
      <Image
        src={product.image}
        alt={product.name}
        sizes={sizes}
        priority={priority}
        className={cn(shared, className)}
      />
    );
  }
  return (
    <Image
      src={product.image}
      alt={product.name}
      width={600}
      height={600}
      sizes={sizes}
      priority={priority}
      className={cn(shared, className)}
    />
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const range = sizeRange(product);
  const label = product.kind === "spec" ? product.family : CATEGORY_BY_ID[product.category].name;
  return (
    <Reveal delay={Math.min(index, 6) * 0.05} className="h-full">
      <Link
        href={`/${product.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border sm:rounded-2xl border-line bg-white transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_48px_-24px_rgb(11_26_42/0.28)]"
      >
        <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_50%_30%,#ffffff_0%,var(--canvas)_100%)] p-4 pt-8 sm:aspect-[4/3] sm:p-8">
          <ProductImage
            product={product}
            className="h-full max-h-24 w-auto max-w-full transition-transform sm:max-h-44 duration-700 ease-out-expo group-hover:scale-[1.06]"
          />
          {range && (
            <span className="absolute top-2 left-2 rounded-full border border-line bg-white/90 px-2 py-0.5 font-mono text-[0.6rem] font-medium whitespace-nowrap text-ink-soft backdrop-blur sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[0.68rem]">
              {range}
            </span>
          )}
          <span className="absolute top-3 right-3 hidden h-8 w-8 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100 sm:flex">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1 border-t border-line p-3.5 sm:gap-1.5 sm:p-5">
          <p className="truncate font-mono text-[0.6rem] tracking-wider text-muted-foreground uppercase sm:text-[0.68rem]">{label}</p>
          <h3 className="text-sm leading-snug font-semibold text-ink transition-colors group-hover:text-brand sm:text-base">
            {product.name}
          </h3>
        </div>
      </Link>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Chips                                                               */
/* ------------------------------------------------------------------ */

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "lime" | "dark";
  className?: string;
}) {
  const tones = {
    neutral: "border-line bg-white text-ink-soft",
    blue: "border-brand/15 bg-sky-soft text-brand-800",
    lime: "border-lime/30 bg-lime-soft text-[#55660f]",
    dark: "border-white/12 bg-white/5 text-white/80",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.72rem] font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Catalogue download                                                  */
/* ------------------------------------------------------------------ */

/** A button that downloads the PDF product catalogue directly. */
export function CatalogueButton({
  variant = "outline",
  size = "md",
  className,
  label = "Download catalogue",
}: {
  variant?: ButtonVariant;
  size?: "md" | "lg";
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={CATALOGUE.href}
      download={CATALOGUE.fileName}
      className={cn(
        "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out-expo",
        size === "md" ? "h-11 px-5 text-sm" : "h-13 px-7 text-[0.95rem]",
        BUTTON_STYLES[variant],
        className,
      )}
    >
      <Download className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
      {label}
      <span className="font-mono text-[0.7rem] font-normal opacity-60">PDF · {CATALOGUE.size}</span>
    </a>
  );
}

/** Card with the catalogue cover, used on the catalogue page and product pages. */
export function CatalogueCard({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <a
      href={CATALOGUE.href}
      download={CATALOGUE.fileName}
      className={cn(
        "group flex items-center gap-4 rounded-2xl border p-3 pr-4 transition-all duration-300 sm:gap-5",
        dark
          ? "border-white/12 bg-white/[0.06] hover:bg-white/[0.1]"
          : "border-line bg-white hover:border-brand/30 hover:shadow-[0_20px_40px_-24px_rgb(11_26_42/0.35)]",
        className,
      )}
    >
      <span className="relative w-16 shrink-0 overflow-hidden rounded-md shadow-[0_10px_24px_-10px_rgb(11_26_42/0.5)] ring-1 ring-ink/10 transition-transform duration-500 ease-out-expo group-hover:-rotate-2 sm:w-[4.5rem]">
        <Image src={catalogueCover} alt="" sizes="72px" className="h-auto w-full" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block font-mono text-[0.65rem] tracking-wider uppercase", dark ? "text-lime" : "text-brand")}>
          Product catalogue
        </span>
        <span className={cn("mt-1 block text-[0.95rem] leading-snug font-semibold", dark ? "text-white" : "text-ink")}>
          Full range, specs &amp; sizes
        </span>
        <span className={cn("mt-0.5 block text-xs", dark ? "text-white/55" : "text-muted-foreground")}>
          {CATALOGUE.pages} pages · PDF · {CATALOGUE.size}
        </span>
      </span>
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-y-0.5",
          dark ? "bg-lime text-ink" : "bg-brand text-white",
        )}
      >
        <Download className="h-4 w-4" />
      </span>
    </a>
  );
}
