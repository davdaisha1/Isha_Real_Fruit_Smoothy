/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'images.higgs.ai',
      'd8j0ntlcm91z4.cloudfront.net',
      'images.unsplash.com'
    ]
  }
};

module.exports = nextConfig;
