/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '192.168.0.48:3000'],
    },
  },
  allowedDevOrigins: ['192.168.0.48'],
}

export default nextConfig;