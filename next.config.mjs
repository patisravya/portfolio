/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export a static site that GitHub Pages can host.
  output: 'export',

  // Your repository is named "portfolio", so the site is served from /portfolio.
  basePath: '/portfolio',

  // GitHub Pages serves static files; Next Image Optimization needs a server.
  images: {
    unoptimized: true,
  },

  // Keep this only if you intentionally want TypeScript build errors ignored.
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig
