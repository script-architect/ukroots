/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page is prerendered at build time. cacheComponents is off on purpose:
  // it disables `dynamicParams = false`, which gives unknown URLs a real 404 status.
  poweredByHeader: false,
  // Styles travel inside the page, so first-time visitors on slow phones see the loader and not a white screen.
  experimental: { inlineCss: true },
  // Lets phones on the same Wi-Fi run the dev site by its network address. No effect on the live site.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    minimumCacheTTL: 2678400,
    localPatterns: [{ pathname: "/images/**", search: "" }],
  },
  async redirects() {
    // 308s so old .NET / WordPress URLs keep their ranking
    return [
      ["/about", "/about-us"],
      ["/home", "/"],
      ["/home/privacy", "/privacy"],
      ["/contact", "/contact-us"],
      ["/stays", "/accommodations"],
      ["/yoga", "/treatment/yoga"],
      ["/punchkarma", "/panchkarma"],
      ["/panchakarma", "/panchkarma"],
      ["/treatment/punchkarma", "/panchkarma"],
      ["/treatment/panchakarma", "/panchkarma"],
      ["/treatment", "/treatments"],
      ["/treatment/:slug((?!yoga$)[^/]+)", "/:slug"],
      ["/uncategorized/:slug", "/blog/:slug"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    const month = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/:path*", headers: security },
      { source: "/:dir(images|videos|og)/:path*", headers: month },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
