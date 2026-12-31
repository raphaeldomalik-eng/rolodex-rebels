/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.rolodexrebels.co.uk" }],
        destination: "https://rolodexrebels.co.uk/:path*",
        permanent: true,
      },
      { source: "/contact", destination: "/start-a-project", permanent: true },
      { source: "/services/digital-and-creative", destination: "/services/digital-creative", permanent: true },
      { source: "/services/grassroots/music-street-teams", destination: "/services/grassroots", permanent: true },
      { source: "/who-we-help/live-music", destination: "/who-we-help/promoters-venues-festivals", permanent: true },
    ];
  },
};

export default nextConfig;
