/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true
  },
  env: {
    API_URL: 'https://dev.kamalaqualitypashmina.com'
  }
};

module.exports = nextConfig;
