/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['yt-dlp']
  },
  // Disable strict mode for production builds
  reactStrictMode: false,
  // Optimize for production
  swcMinify: true,
  // Configure build output
  output: 'standalone',
  // Silence workspace root warning
  outputFileTracingRoot: process.cwd(),
}

module.exports = nextConfig