import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // PGlite (local-development database) ships WebAssembly; load it from node_modules.
  serverExternalPackages: ['@electric-sql/pglite'],
  images: {
    formats: ['image/avif', 'image/webp'],
    // Required allowlist since Next.js 16.
    qualities: [75],
  },
};

export default nextConfig;
