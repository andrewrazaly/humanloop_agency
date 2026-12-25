/** @type {import('next').NextConfig} */
const nextConfig = {
  // `output: 'export'` was removed so the contact form can have a real endpoint.
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    // Old pages that made claims nobody could check, or described products that
    // don't exist. Temporary (307), so any of them can come back.
    const to = (source, destination) => ({ source, destination, permanent: false });
    return [
      to('/case-studies', '/examples'),
      to('/testimonials', '/examples'),
      to('/projects', '/examples'),
      to('/careers', '/about'),
      to('/docs', '/how-it-works'),
      to('/knowledge-base', '/how-it-works'),
      to('/api', '/services/app-development'),
      to('/blog/admin', '/blog'),
      to('/blog/automation', '/blog'),
    ];
  },
};

module.exports = nextConfig;
