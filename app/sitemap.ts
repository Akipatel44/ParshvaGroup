import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/catalog";

export const dynamic = "force-static";

const SITE = "https://parshvagroup.com";

const PAGES = [
  "",
  "/products",
  "/about",
  "/board-of-directors",
  "/organisational-structure",
  "/certifications",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({
      url: `${SITE}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...PRODUCTS.map((p) => ({
      url: `${SITE}/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
