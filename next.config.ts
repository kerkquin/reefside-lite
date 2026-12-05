import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Hosting in a subfolder? Build with NEXT_PUBLIC_BASE_PATH=/your-folder (see README).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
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
