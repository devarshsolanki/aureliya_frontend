const apiOrigin = (process.env.API_ORIGIN || "http://127.0.0.1:4000").replace(
  /\/$/,
  "",
);

module.exports = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
          },
        ],
      },
    ];
  },
  async rewrites() {
    // Older catalog and order records may still contain the original URLs.
    return [
      ...Array.from({ length: 9 }, (_, i) => ({
        source: `/image_${i + 1}.png`,
        destination: `/image_${i + 1}.webp`,
      })),
      { source: "/ritual.png", destination: "/image_5.webp" },
      { source: "/ritual.webp", destination: "/image_5.webp" },
      {
        source: "/api/v1/:path*",
        destination: `${apiOrigin}/api/v1/:path*`,
      },
    ];
  },
};
