// Tailwind v4 ships a dedicated PostCSS plugin that also handles
// @import inlining and vendor prefixing, so autoprefixer is no longer needed.
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
