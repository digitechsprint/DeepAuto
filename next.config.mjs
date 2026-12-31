/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  reactStrictMode: true,
  // Pages removed when the site was cut down to the approved content
  async redirects() {
    return [
      { source: "/locations", destination: "/contact", permanent: false },
      { source: "/products/:category/:product", destination: "/products/:category", permanent: false },
    ];
  },
};

export default nextConfig;
