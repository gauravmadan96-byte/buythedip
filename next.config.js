/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Old routes from the first scaffold → new SEO URLs (permanent 308).
  async redirects() {
    return [
      { source: '/fundamental', destination: '/fundamental-analysis', permanent: true },
      { source: '/fundamental/:path*', destination: '/fundamental-analysis/:path*', permanent: true },
      { source: '/technical', destination: '/technical-analysis', permanent: true },
      { source: '/technical/:path*', destination: '/technical-analysis/:path*', permanent: true },
      { source: '/offline', destination: '/courses', permanent: true },
      { source: '/offline-classes', destination: '/courses', permanent: true },
      { source: '/offline-stock-market-classes', destination: '/courses', permanent: true },
      { source: '/course', destination: '/courses', permanent: true },
      { source: '/mentor', destination: '/about', permanent: true },
      { source: '/blog', destination: '/learn', permanent: true },
      { source: '/brochure', destination: '/api/brochure', permanent: false },
      { source: '/contact-us', destination: '/contact', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
