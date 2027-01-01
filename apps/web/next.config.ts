import type { NextConfig } from "next";

const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3001";
const apiUrl = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/shared-types"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/:path*`,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/dev",
        destination: "/playground",
        permanent: false,
      },
      {
        source: "/admin",
        destination: adminUrl,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
