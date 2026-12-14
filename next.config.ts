import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/api/docs/assets/[file]": ["./node_modules/swagger-ui-dist/**/*"],
    "/api/ai/n8n-workflow": ["./n8n/**/*"],
  },
};

export default nextConfig;
