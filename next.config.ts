import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // The old static site redirected .html URLs to the clean ones; keep doing that.
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:path*.html', destination: '/:path*', permanent: true },
      // Pages the old site had already moved
      { source: '/flowforge', destination: '/inventory-management', permanent: true },
      { source: '/company', destination: '/', permanent: true },
      { source: '/growx', destination: '/sales-pipeline-crm', permanent: true },
      { source: '/athenalms', destination: '/projects', permanent: true },
      { source: '/websites/kevin-portfolio', destination: '/websites/siddhants-world', permanent: true },
    ];
  },
  async headers() {
    return [
      { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default config;
