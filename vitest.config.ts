import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@worldkit/cities": path.resolve(
        __dirname,
        "./packages/cities/src/index.ts",
      ),
      "@worldkit/cities-data": path.resolve(
        __dirname,
        "./packages/cities-data/src/index.ts",
      ),
      "@worldkit/countries": path.resolve(
        __dirname,
        "./packages/countries/src/index.ts",
      ),
      "@worldkit/currencies": path.resolve(
        __dirname,
        "./packages/currencies/src/index.ts",
      ),
      "@worldkit/flags": path.resolve(
        __dirname,
        "./packages/flags/src/index.ts",
      ),
      "@worldkit/formatters": path.resolve(
        __dirname,
        "./packages/formatters/src/index.ts",
      ),
      "@worldkit/languages": path.resolve(
        __dirname,
        "./packages/languages/src/index.ts",
      ),
      "@worldkit/phone": path.resolve(
        __dirname,
        "./packages/phone/src/index.ts",
      ),
      "@worldkit/postal": path.resolve(
        __dirname,
        "./packages/postal/src/index.ts",
      ),
      "@worldkit/postal-data": path.resolve(
        __dirname,
        "./packages/postal-data/src/index.ts",
      ),
      "@worldkit/search": path.resolve(
        __dirname,
        "./packages/search/src/index.ts",
      ),
      "@worldkit/states": path.resolve(
        __dirname,
        "./packages/states/src/index.ts",
      ),
      "@worldkit/timezone": path.resolve(
        __dirname,
        "./packages/timezone/src/index.ts",
      ),
      "@worldkit/validators": path.resolve(
        __dirname,
        "./packages/validators/src/index.ts",
      ),
      "@worldkit/data": path.resolve(__dirname, "./packages/data/src/index.ts"),
      "@worldkit/core": path.resolve(__dirname, "./packages/core/src/index.ts"),
      "@worldkit/react": path.resolve(
        __dirname,
        "./packages/react/src/index.tsx",
      ),
    },
  },
  test: {
    globals: true,
    environment: "node",
    include: ["packages/**/*.test.ts", "packages/**/*.test.tsx"],
  },
});
