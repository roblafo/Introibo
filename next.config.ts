import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // An early lesson that is now several, one for each tense.
  redirects: async () => [
    { source: "/learn/past-and-future", destination: "/learn/future-active", permanent: true },
  ],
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
