/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable strict mode for stability
  reactStrictMode: false,
  // Silence workspace root warning
  outputFileTracingRoot: __dirname,
  // Enable standalone output for Docker
  output: 'standalone',
  // Webpack optimization for Docker builds
  webpack: (config, { isServer }) => {
    // Reduce memory usage during build
    config.optimization = {
      ...config.optimization,
      minimize: true,
    }
    // Disable webpack cache in Docker environment
    if (process.env.NODE_ENV === 'production') {
      config.cache = false
    }
    return config
  },
  // Disable source maps in production to save memory
  productionBrowserSourceMaps: false,
}

module.exports = nextConfig