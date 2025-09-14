/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable strict mode for stability
  reactStrictMode: false,
  // Optimize for production
  swcMinify: true,
  // Silence workspace root warning
  outputFileTracingRoot: __dirname,
  // Webpack optimization for Docker builds
  webpack: (config, { isServer }) => {
    // Reduce memory usage during build
    config.optimization = {
      ...config.optimization,
      minimize: true,
    }
    return config
  },
  // Disable source maps in production to save memory
  productionBrowserSourceMaps: false,
}

module.exports = nextConfig