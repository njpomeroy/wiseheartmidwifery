import type { NextConfig } from "next";

/*
 * Default build: a static export in `out/`, for static hosts (GitHub Pages, Cloudflare Pages).
 * Set NEXT_OUTPUT=standalone to build the Node server output instead (the Dockerfile does this).
 * Set PAGES_BASE_PATH (for example "/wiseheartmidwifery") when the site is served from a sub-path,
 * as on a GitHub Pages project site.
 */
const standalone = process.env.NEXT_OUTPUT === "standalone";
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: standalone ? "standalone" : "export",
  basePath,
  images: {
    // Static hosts have no image optimization server.
    unoptimized: !standalone,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
