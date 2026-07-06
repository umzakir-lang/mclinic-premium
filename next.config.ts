import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    // Allow all local /photos/** paths including those with special chars
    localPatterns: [
      { pathname: "/photos/**" },
    ],
    // Disable optimization for local photos to avoid encoding issues
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default withNextIntl(nextConfig);
