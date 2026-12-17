import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 80, 85],
  },
  async redirects() {
    return [
      { source: "/projects/forme", destination: "/projects/vanta", permanent: true },
      {
        source: "/projects/forme/products/everyday-tee",
        destination: "/projects/vanta/products/essential-oversized-tee",
        permanent: true,
      },
      {
        source: "/projects/forme/products/form-shirt",
        destination: "/projects/vanta/products/core-long-sleeve",
        permanent: true,
      },
      {
        source: "/projects/forme/products/studio-jacket",
        destination: "/projects/vanta/products/signature-zip-hoodie",
        permanent: true,
      },
      {
        source: "/projects/forme/products/straight-trouser",
        destination: "/projects/vanta/products/relaxed-fit-sweatpants",
        permanent: true,
      },
      {
        source: "/projects/forme/products/soft-knit",
        destination: "/projects/vanta/products/heavyweight-hoodie",
        permanent: true,
      },
      {
        source: "/projects/forme/products/daily-tote",
        destination: "/projects/vanta/products/essential-cap",
        permanent: true,
      },
      { source: "/work/forme", destination: "/work/vanta", permanent: true },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
