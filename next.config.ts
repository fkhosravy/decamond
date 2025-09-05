import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

module.exports = {
  experimental: { appDir: true },
  webpack(config) {
    return config
  },
}

export default nextConfig;
