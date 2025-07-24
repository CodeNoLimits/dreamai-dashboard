/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  
  // Disable ESLint and TypeScript checks during build
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Performance Optimizations
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts'],
  },
  
  // Compression and Caching
  compress: true,
  
  // Bundle optimization
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      }
    }
    return config
  },

  // Environment variables for monitoring
  env: {
    CUSTOM_KEY: 'dreamai-dashboard',
    BUILD_TIME: new Date().toISOString(),
    TERMINAL_COORDINATION: 'enabled',
  },
  
  // Remove powered by header
  poweredByHeader: false,
}

module.exports = nextConfig