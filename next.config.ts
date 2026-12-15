import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'" },
      ],
    }];
  },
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
