import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  reactStrictMode: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'my-portfolio-backend-l007.onrender.com',
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  experimental: {
    inlineCss: true,
    optimizePackageImports: [
      'lucide-react',
      'react-icons',
      'react-icons/si',
      'react-icons/fa',
      'react-icons/fa6',
      'react-icons/tb',
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'shivavishwakarma.tech',
          },
        ],
        destination: 'https://www.shivavishwakarma.tech/:path*',
        permanent: true,
      },
    ];
  },
});

export default nextConfig;
