/**
 * GitHub Pages serves project sites from `https://<user>.github.io/<repo>/`, so
 * the whole app has to be emitted with that extra path segment. The value is
 * injected by the deployment workflow (`actions/configure-pages`); it stays
 * empty for local development.
 *
 * @type {import('next').NextConfig}
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // GitHub Pages only serves static files, so the site is pre-rendered to HTML.
  output: "export",

  // Prefixes every route and every /_next asset with the repository name.
  basePath,

  // Emits `about/index.html` instead of `about.html`, which is what a plain
  // static host expects when resolving directory URLs.
  trailingSlash: true,

  images: {
    // The Next.js image optimiser needs a server; static hosts serve the
    // original files instead.
    unoptimized: true,
  },
};

export default nextConfig;
