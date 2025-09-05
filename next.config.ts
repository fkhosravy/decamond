import type { NextConfig } from 'next'
import type { Configuration } from 'webpack'

const nextConfig: NextConfig = {
  // experimental: { appDir: true },
  webpack(config: Configuration) {
    return config
  },
  eslint: {
    ignoreDuringBuilds: true,
  }
}

export default nextConfig