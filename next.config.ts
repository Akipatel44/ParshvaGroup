import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "parshvagroup.com" }],
  },
  async redirects() {
    return [
      // Product renamed from "Push In Gasket"; keep old links working.
      { source: "/push-in-gasket", destination: "/push-on-rubber-gasket", permanent: true },
    ];
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
