import type { NextConfig } from 'next'
import type { Configuration } from 'webpack'

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  // experimental: { appDir: true },
  webpack(config: Configuration) {
    return config
  },
  
}

export default nextConfig