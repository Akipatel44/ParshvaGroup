import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "parshvagroup.com" }],
  },
  async redirects() {
    return [
      // Product renamed from "Push In Gasket"; keep old links working.
      { source: "/push-in-gasket", destination: "/push-on-rubber-gasket", permanent: true },
      // "Mechanical Joint & Transition" split into two products.
      { source: "/mj-transition-joint-gasket", destination: "/mechanical-joint-gasket", permanent: true },
      // Vitrified clay pipes removed from the range.
      { source: "/vitrified-clay-pipes", destination: "/products", permanent: true },
    ];
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
