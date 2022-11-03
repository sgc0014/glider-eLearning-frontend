/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    API_URL: 'http://glider-backend-env.eba-qnnndb2c.ap-southeast-1.elasticbeanstalk.com/?fbclid=IwAR3j-4VckKqMLhXr7P69D4JluXQRtBkRts20e00nHzU4NBh-rLcudppgfFg',
    

  }
}

module.exports = nextConfig
