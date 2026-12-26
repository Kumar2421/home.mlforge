import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/category/all",
        destination: "https://marlo.mlforge.in/marlo/data/personal-site-seo",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
