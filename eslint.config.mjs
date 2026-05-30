// ESLint 9 "flat config". Next.js 16 removed `next lint`, so we run the
// ESLint CLI directly using the flat-config arrays that eslint-config-next
// now exports.
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextCoreWebVitals,
  {
    ignores: [".next/**", "node_modules/**", "coverage/**"],
  },
];

export default config;
