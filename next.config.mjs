/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.VELA_STATIC_EXPORT ? { output: 'export', distDir: '.next-vela', basePath: '/templates/radius' } : {}),
  images: {
    unoptimized: Boolean(process.env.VELA_STATIC_EXPORT),
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "img.logo.dev" },
      { protocol: "https", hostname: "ik.imagekit.io" },
    ],
  },
};
export default nextConfig;
