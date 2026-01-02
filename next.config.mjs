/** @type {import('next').NextConfig} */
const nextConfig = {
  // Core configuration
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Build optimizations
  webpack: (config, { dev, isServer }) => {
    // Windows-specific optimizations
    if (process.platform === 'win32') {
      // Better watch options for Windows
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: /node_modules/,
      };
      
      // Use filesystem cache in production
      if (!dev) {
        config.cache = {
          type: 'filesystem',
        };
      }
    }
    
    return config;
  },
  
  // Turbopack config (Next.js 16 default)
  turbopack: {},

  // Experimental settings for better Windows compatibility
  experimental: {
    workerThreads: false,
    cpus: 1,
  },
  
  // TypeScript and ESLint settings
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
}

export default nextConfig;