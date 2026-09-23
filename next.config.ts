import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "https",
        hostname: "logo.clearbit.com",
      },
      {
        protocol: "https",
        hostname: "eseriesumbrella.com",
      },
      {
        protocol: "https",
        hostname: "demo.hyginelab.in",
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "*.gstatic.com",
      },
    ],
  },
  // Optimize build performance and memory usage
  experimental: {
    // @ts-ignore - turbo config not in types yet
    turbo: {
      memoryLimit: 4096, // Set memory limit to 4GB
    },
  },
};

export default nextConfig;

