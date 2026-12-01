/** @type {import('next').NextConfig} */

// GitHub Pages "project site" lives at /<repo>, so the build needs a basePath.
// Local dev/build without the env var keeps the site at "/".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig = {
  reactStrictMode: true,
  // Static HTML export -> folder "out/" yang bisa di-host di GitHub Pages
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
