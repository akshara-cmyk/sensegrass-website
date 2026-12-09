/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes the finished site to /out (served by Netlify).
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
