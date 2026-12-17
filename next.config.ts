import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Fotos dos docentes vêm do SIGAA
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'sigaa.ufma.br',
        pathname: '/sigaa/verFoto',
      },
    ],
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
