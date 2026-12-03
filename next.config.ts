import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: { loadPaths: [path.join(process.cwd(), "styles")] },
};

export default nextConfig;
