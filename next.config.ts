import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * En-têtes de sécurité appliqués à toutes les réponses.
 * CSP volontairement limitée aux directives sans risque de casse (pas de
 * script-src : Next, LiveKit et pdf.js chargent du code inline/worker).
 * Caméra, micro et géolocalisation restent permis pour la page elle-même
 * (pointage par visage, appels, présence géolocalisée).
 */
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(self), microphone=(self), geolocation=(self), payment=(), usb=(), serial=(), interest-cohort=()",
  },
  // HTTPS seulement en production publique (le serveur local d'école est en HTTP).
  ...(process.env.NODE_ENV === "production" && process.env.AUTH_INSECURE_COOKIES !== "1"
    ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // Permet `NEXT_DIST_DIR=.next-prod pnpm build` en parallèle de `pnpm dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Redis / BullMQ : non bundlés (évite warning child-processor).
  // exceljs (+ unzipper/fstream/rimraf) : externalisés pour éviter le warning
  // Turbopack « Package rimraf can't be external » sur les pages qui exportent Excel.
  serverExternalPackages: [
    "bullmq",
    "ioredis",
    "exceljs",
    "unzipper",
    "fstream",
    "rimraf",
    "@prisma/client",
    "pg",
  ],
  experimental: {
    // Défaut Next = 10 Mo ; les vidéos branche vont jusqu’à 50 Mo (+ overhead multipart).
    middlewareClientMaxBodySize: "64mb",
    serverActions: {
      bodySizeLimit: "64mb",
    },
  },
  turbopack: {
    resolveAlias: {
      "@/prisma/generated/prisma/client": "./prisma/generated/prisma/client.ts",
      "@/prisma/generated/prisma/enums": "./prisma/generated/prisma/enums.ts",
      "./prisma/generated/prisma/client": "./prisma/generated/prisma/client.ts",
      "./prisma/generated/prisma/enums": "./prisma/generated/prisma/enums.ts",
    },
  },
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: "/api/uploads/:path*",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  webpack: (config) => {
    // react-pdf / pdfjs : pas de canvas natif côté serveur
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };
    return config;
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
