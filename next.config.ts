import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // A stray lockfile in the home folder must not be mistaken for the workspace root.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
