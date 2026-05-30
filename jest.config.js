// next/jest wires up SWC so it understands TypeScript + JSX,
// loads next.config + .env files, and maps the "@/*" path alias for us.
const nextJest = require("next/jest");

const createJestConfig = nextJest({
  // Path to the Next.js app so next.config.js and .env are loaded in tests.
  dir: "./",
});

/** @type {import('jest').Config} */
const customJestConfig = {
  // Runs after the test framework is set up, before each test file.
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  // Components touch the DOM, so we need a browser-like environment.
  testEnvironment: "jest-environment-jsdom",
  // Map the "@/..." TypeScript path alias to the project root so imports
  // like "@/services/notification" resolve the same way they do in Next.
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
};

// Exported this way so next/jest can inject its async config.
module.exports = createJestConfig(customJestConfig);
