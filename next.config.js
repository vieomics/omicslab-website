/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Every blog page is prerendered with the full post collection (related
  // posts, metadata). With ~500 pages and a busy self-hosted runner, the
  // default 60s per-page window can expire and fail the whole export, so give
  // the heaviest pages more room.
  staticPageGenerationTimeout: 180,
  images: {
    unoptimized: true,
  },
  experimental: {
    globalNotFound: true,
  },
};

module.exports = nextConfig;
