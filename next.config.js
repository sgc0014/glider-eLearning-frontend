/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true
  },
  env: {
    API_URL: 'https://dev.kamalaqualitypashmina.com',
    IMAGE_URL: 'https://s3.ap-southeast-1.amazonaws.com/assets.glider.com/'
  },
  images: {
    domains: ['localhost', 's3.ap-southeast-1.amazonaws.com']
  },
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 's3.ap-southeast-1.amazonaws.com',
      pathname: '/assets.glider.com/**'
    }
  ],
};

module.exports = nextConfig;
