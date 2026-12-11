import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/bypass283", destination: "/review" },
      { source: "/yc-w27", destination: "/review" },
    ];
  },
  outputFileTracingIncludes: {
    "/evidence/[name]": ["./assets/evidence/*.webp", "./assets/evidence/*.jpg", "./assets/evidence/*.png"],
    "/review": ["./assets/evidence/*.webp", "./assets/evidence/*.jpg", "./assets/evidence/*.png"],
  },
};

export default nextConfig;
