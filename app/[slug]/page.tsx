import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCT_PAGES } from "@/lib/product-pages";
import { ProductPage } from "@/components/site/ProductPage";
import { IMAGES } from "@/lib/site-assets";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Not Found",
    };
  }

  return {
    title: `${product.title} — Parshva Group`,
    description: product.description,
    openGraph: {
      title: `${product.title} — Parshva Group`,
      description: product.description,
      images: [
        {
          url: product.introImage,
        },
      ],
    },
  };
}

export function generateStaticParams() {
  return PRODUCT_PAGES.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPageRoute({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <ProductPage
      title={product.title}
      heroImage={product.heroImage}
      introImage={product.introImage}
      sections={product.sections}
    />
  );
}
