import { defineConfig } from "vite"

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      name: "TitlefxCore",
      fileName: "index",
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: ["@titlefx/utils", "@titlefx/presets"],
    },
    minify: "esbuild",
  },
})