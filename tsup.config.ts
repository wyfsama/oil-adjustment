import { defineConfig } from "tsup";

// 类型声明由 tsc（tsconfig.build.json）生成，这里只打包 JS。
export default defineConfig([
  {
    entry: { index: "src/index.ts" },
    format: ["esm"],
    dts: false,
    outDir: "dist/esm",
    outExtension: () => ({ js: ".mjs" }),
    clean: true,
  },
  {
    entry: { index: "src/index.ts" },
    format: ["cjs"],
    dts: false,
    outDir: "dist/cjs",
    outExtension: () => ({ js: ".cjs" }),
    clean: true,
  },
]);
