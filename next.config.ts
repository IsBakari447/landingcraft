import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["192.168.1.11:3000", "localhost:3000"],
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "/API/:path*",
      },
    ];
  },
};

export default nextConfig;
