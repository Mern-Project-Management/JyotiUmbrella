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
  async redirects() {
    return [
      {
        source: "/products/compact-umbrellas",
        destination: "/compact-umbrellas",
        permanent: true,
      },
      {
        source: "/products/automatic-umbrellas",
        destination: "/automatic-umbrellas",
        permanent: true,
      },
      {
        source: "/products/folding-umbrellas",
        destination: "/folding-umbrellas",
        permanent: true,
      },
      {
        source: "/products/golf-umbrellas",
        destination: "/golf-umbrellas",
        permanent: true,
      },
      {
        source: "/products/windproof-umbrellas",
        destination: "/windproof-umbrellas",
        permanent: true,
      },
      {
        source: "/products/travel-umbrellas",
        destination: "/travel-umbrellas",
        permanent: true,
      },
      {
        source: "/products/premium-umbrellas",
        destination: "/premium-umbrellas",
        permanent: true,
      },
      {
        source: "/products/transparent-umbrellas",
        destination: "/transparent-umbrellas",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

