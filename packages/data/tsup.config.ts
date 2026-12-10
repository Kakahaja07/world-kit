import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  minify: false,
  // Generated data tables: a source map would double the package and help no one debug
  sourcemap: false,
});
