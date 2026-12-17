import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first for browsers that take it (smaller at the same quality), WebP for the rest.
    formats: ["image/avif", "image/webp"],
  },
  // Clean link for the Behance profile. Temporary, so the target can change without browsers caching it.
  async redirects() {
    return [
      {
        source: "/behance",
        destination: "/?utm_source=behance&utm_medium=profile&utm_campaign=sammyjay01",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
