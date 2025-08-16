import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: [
      'react',
      'react-dom',
      'framer-motion'
    ]
  }
};

export default nextConfig;


