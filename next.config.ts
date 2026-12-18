import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 90 é usado na foto do hero, para ela não ficar pixelada.
  images: { qualities: [75, 90] },
  async headers() {
    // arquivos novos de projeto ganham nome novo; as logos podem mudar, por isso 1 dia
    return [
      { source: "/projetos/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/logo.webp", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/logo-horizontal.webp", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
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
