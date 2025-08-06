/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // هیچ گزینه خاصی برای appDir یا serverActions نیاز نیست
};

module.exports = {
  env: {
    BASE_URL: process.env.BASE_URL,
  },
}
