import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind CSS v4, compiled by Turbopack.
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
