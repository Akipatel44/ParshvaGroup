import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, PRODUCTS } from "@/lib/catalog";
import { ProductDetail } from "@/components/site/ProductDetail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not found" };
  const image = product.kind === "spec" ? product.image.src : product.image;
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/${product.slug}` },
    openGraph: { title: `${product.name} | Parshva Group`, description: product.summary, images: [{ url: image }] },
  };
}

export default async function ProductRoute({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
