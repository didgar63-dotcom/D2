/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true } // برای Github Pages هم سازگار است اگر لازم شد
};
module.exports = nextConfig;
