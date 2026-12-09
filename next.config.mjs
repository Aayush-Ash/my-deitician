/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/cart',
        destination: '/enquire',
        permanent: true,
      },
      {
        source: '/buy',
        destination: '/enquire',
        permanent: true,
      },
      {
        source: '/checkout',
        destination: '/enquire',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
