/** @type {import('next').NextConfig} */
const nextConfig = {
  // Skip the build-time route validation on Windows
  skipMiddlewareUrlNormalize: true,
  skipTrailingSlashRedirect: true,
  
  // Optimize bundle for better error handling
  poweredByHeader: false,
  reactStrictMode: true,
  
  // Better error handling
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
  
  webpack: (config, { dev, isServer }) => {
    // Workaround for Windows EISDIR error
    if (process.platform === 'win32') {
      // Disable symlink resolution completely
      config.resolve.symlinks = false;
      
      // Disable caching that might cause issues
      config.cache = false;
      
      // Additional fix for EISDIR errors
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
      
      // Ignore route.ts files in resolve
      config.module.rules.push({
        test: /route\.ts$/,
        use: {
          loader: 'ignore-loader'
        }
      });
      
      // Ignore certain modules that cause issues on Windows
      config.watchOptions = {
        ignored: /node_modules/,
      };
    }
    
    // Better error handling in production
    if (!dev) {
      config.optimization = {
        ...config.optimization,
        minimize: true,
      };
    }
    
    return config;
  },
  
  // Experimental flag that might help with Windows issues
  experimental: {
    workerThreads: false,
    cpus: 1,
    // Skip route type checking
    typedRoutes: false,
  },
  
  // Enable TypeScript checking in development only
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // Enable linting but don't block builds
  eslint: {
    ignoreDuringBuilds: false,
  },
  
  // Remove standalone output for better compatibility
  // output: 'standalone',
}

export default nextConfig;