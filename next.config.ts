import type { NextConfig } from 'next';

/**
 * Every page lives under `src/app/[lang]`. Spanish and Italian keep that segment in their address (`/es`, `/it`);
 * English pages stay where they always were, so `/atlas` shows `/en/atlas` and `/en/atlas` leads back to `/atlas`.
 */
const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: '/', destination: '/en' },
      { source: '/:path((?!(?:en|es|it)(?:/|$)|_next/|_vercel/).*)', destination: '/en/:path' },
    ];
  },
  async headers() {
    return [
      { source: '/fonts/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      // Preview images keep their inner address: some apps do not follow a redirect to one.
      { source: '/en/:path((?!.*(?:opengraph|twitter)-image).*)', destination: '/:path', permanent: true },
    ];
  },
};

export default nextConfig;
