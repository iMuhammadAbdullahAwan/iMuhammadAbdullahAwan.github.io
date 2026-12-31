import type { NextConfig } from "next";

// Set GITHUB_PAGES=true to build a fully static site into ./out
// (used by the GitHub Pages workflow). NEXT_PUBLIC_BASE_PATH is the repo
// name, e.g. "/portfolio", when the site is served from a sub-path.
const isStaticExport = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
// RELATIVE_ASSETS=true makes asset URLs relative ("./_next/..."), so the
// exported folder can be opened from any sub-path (handy for quick previews).
const relativeAssets = process.env.RELATIVE_ASSETS === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  basePath,
  ...(relativeAssets ? { assetPrefix: "." } : {}),
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
