import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/countries.generated.ts"],
  // ESM only: country files load with import(), one at a time
  format: ["esm"],
  // Transpile without bundling, so `import(\`../countries/${iso2}.mjs\`)` stays as
  // written: bundling would copy every country file into dist
  bundle: false,
  dts: true,
  clean: true,
  sourcemap: true,
});
