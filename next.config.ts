import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@tailwindcss/postcss"],
  output: "export",
};

export default nextConfig;
