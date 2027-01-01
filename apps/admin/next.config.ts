import type { NextConfig } from "next";

const webUrl = process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000";
const apiUrl = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/shared-types"],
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
        destination: `${webUrl}/playground`,
        permanent: false,
      },
      {
        source: "/web",
        destination: webUrl,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
