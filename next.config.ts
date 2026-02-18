import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**', // Allow all paths from Unsplash
      },
      // You can add other domains here later (e.g., your Supabase storage URL)
    ],
  },
};

export default nextConfig;