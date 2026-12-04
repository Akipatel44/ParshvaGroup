import type { NextConfig } from "next";

// The site is exported as plain HTML/CSS/JS (`out/`) and served by Hostinger's
// LiteSpeed web server, so there is no Node server at runtime:
// - images are served as-is (pre-sized WebP in public/media and src/assets);
// - redirects and clean URLs live in public/.htaccess, not here.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
