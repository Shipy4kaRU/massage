/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/massage',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
