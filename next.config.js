/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    API_URL: 'http://glider-backend-env.eba-qnnndb2c.ap-southeast-1.elasticbeanstalk.com/',
    

  }
}

module.exports = nextConfig
