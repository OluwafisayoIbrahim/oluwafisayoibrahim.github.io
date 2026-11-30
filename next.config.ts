import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Support the loopback address used by the local browser preview.
  allowedDevOrigins: ["127.0.0.1"],
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  // GitHub Pages serves static files and cannot run Partial Prerendering.
  cacheComponents: false,
  partialPrefetching: false,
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
