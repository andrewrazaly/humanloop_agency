/** @type {import('next').NextConfig} */
const nextConfig = {
  // `output: 'export'` was removed so the contact form can have a real endpoint.
  images: { unoptimized: true },
  // Always send the title and description in <head>, for every visitor and crawler.
  htmlLimitedBots: /.*/,
  eslint: { ignoreDuringBuilds: true },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    // Old pages Google still knows about. Permanent, so it moves on to the new one.
    // Browsers remember these, so don't reuse the old addresses.
    const moved = (source, destination) => ({ source, destination, statusCode: 301 });
    // Old pages that described products that don't exist. Temporary (307), so any can come back.
    const to = (source, destination) => ({ source, destination, permanent: false });
    return [
      moved("/case-studies", "/examples"),
      moved("/testimonials", "/examples"),
      moved("/careers", "/about"),
      to("/projects", "/examples"),
      to("/docs", "/how-it-works"),
      to("/knowledge-base", "/how-it-works"),
      to("/api", "/services/app-development"),
      to("/blog/admin", "/blog"),
      to("/blog/automation", "/blog"),
    ];
  },
};

module.exports = nextConfig;
