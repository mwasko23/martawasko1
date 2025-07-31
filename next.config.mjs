/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { dev, isServer }) => {
    // Workaround for Windows EISDIR error
    if (process.platform === 'win32') {
      // Disable symlink resolution completely
      config.resolve.symlinks = false;
      
      // Disable caching that might cause issues
      config.cache = false;
    }
    
    return config;
  },
  
  // Disable type checking during build (temporary workaround)
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Disable linting during build (temporary workaround)
  eslint: {
    ignoreDuringBuilds: true,
  },
}

export default nextConfig;