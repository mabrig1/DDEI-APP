// Build-time Tailwind config. build.js scans the generated pages in dist/ (so
// markup injected by build.js itself is included) plus the standalone scripts
// that render markup at runtime, and writes one minified stylesheet that
// replaces the in-browser Tailwind Play CDN compiler on every page.
module.exports = {
  content: ['./dist/*.html', './*.js', '!./build.js', '!./tailwind.config.js'],
  theme: { extend: {} },
  plugins: [],
};
