/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  reactStrictMode: true,
  async headers() {
    const cache = (value) => [{ key: "Cache-Control", value }];
    const day = "public, max-age=86400, stale-while-revalidate=2592000";
    return [
      ...["/images", "/videos", "/models", "/hdri", "/draco", "/audio"].map((dir) => ({ source: `${dir}/:path*`, headers: cache(day) })),
      // These file names change whenever the photo changes, so they can be kept.
      { source: "/images/r/:path*", headers: cache("public, max-age=31536000, immutable") },
    ];
  },
  // Pages removed when the site was cut down to the approved content
  async redirects() {
    return [
      { source: "/locations", destination: "/contact", permanent: false },
      { source: "/products/:category/:product", destination: "/products/:category", permanent: false },
    ];
  },
};

export default nextConfig;
