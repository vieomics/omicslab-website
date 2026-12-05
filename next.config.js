/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // GitHub Pages only maps `/blogs/` to `blogs/index.html`; `/blogs` is then
  // answered with a 301, so both the old and the slash form stay valid. The
  // sitemap, canonicals and internal links all use the slashed form.
  trailingSlash: true,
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
