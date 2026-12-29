import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self), interest-cohort=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Legacy index.php -> Home
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      // Legacy smaartvision.com WordPress routes -> clean Smart Technologies routes
      {
        source: "/our-services",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/service",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/activities",
        destination: "/services/energy-power",
        permanent: true,
      },
      {
        source: "/telecom-services",
        destination: "/services/telecom-it",
        permanent: true,
      },
      {
        source: "/energies-solution",
        destination: "/services/energy-power",
        permanent: true,
      },
      {
        source: "/manpower",
        destination: "/services/manpower",
        permanent: true,
      },
      {
        source: "/technical-staff",
        destination: "/services/manpower#technical-staff",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
