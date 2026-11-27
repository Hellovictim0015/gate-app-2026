import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Bulk import sends the whole CSV/JSON file to a server action.
    serverActions: { bodySizeLimit: "5mb" },
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // Pin the workspace root to this project so Turbopack does not scan the parent
    // C:\Users\chand folder (it contains another package-lock.json).
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
