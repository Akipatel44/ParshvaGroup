import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["parshvagroup.com"],
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
