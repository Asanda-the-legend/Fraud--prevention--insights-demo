// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ Disable all global redirects
  async redirects() {
    return [];
  },

  // ✅ Enable strict mode
  reactStrictMode: true,

  // ✅ Configure image handling safely
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "your-supabase-project.supabase.co",
      },
      // Add other trusted domains/CDNs here
    ],
  },
};

export default nextConfig;