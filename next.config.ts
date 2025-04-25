import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    EDEN_AI_API_KEY: process.env.EDEN_AI_API_KEY || '',
    ENABLE_AI_DETECTION: process.env.ENABLE_AI_DETECTION || 'true',
  },
};

export default nextConfig;
