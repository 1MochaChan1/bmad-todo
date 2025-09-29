import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // appDir: true,
  },
  // Ensure Next.js uses src/app as the app directory
  // No extra config needed if using Next.js 13+ with src/app
};

export default nextConfig;
