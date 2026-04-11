import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL(
        "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/**"
      ),
    ],
  },
};

export default nextConfig;
