import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      name: "titlefx",
      fileName: "titlefx",
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: ["@titlefx/core"],
    },
    minify: "esbuild",
  },
});
