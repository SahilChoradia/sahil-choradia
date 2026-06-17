import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "whatsapp-web.js",
    "puppeteer",
    "unzipper",
    "@aws-sdk/client-s3",
  ],
};

export default nextConfig;
