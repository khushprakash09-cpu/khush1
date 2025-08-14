/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['images.pexels.com'],
    unoptimized: true
  },
  experimental: {
    esmExternals: false
  }
};

module.exports = nextConfig;
