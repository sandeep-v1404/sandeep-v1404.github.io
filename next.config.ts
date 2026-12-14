import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (a user site, served from the domain root,
 * so no basePath). Pages has no image optimizer: images are pre-sized in
 * public/ and served as-is.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
