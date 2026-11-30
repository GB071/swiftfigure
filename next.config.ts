import type { NextConfig } from "next";

// Static export for Cloudflare Pages: no server, no request-time features.
// See docs/project/tech-stack.md for the constraints this implies.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
