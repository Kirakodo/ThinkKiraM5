// ThinkKira Übersicht – eigenes ES-Modul
import { defineConfig } from "vite";
import { nodeShims } from "./src/node-shims/alias.js";

export default defineConfig({
  resolve: { alias: nodeShims },
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: "src/overview-main.js",
      formats: ["es"],
      fileName: () => "thinkkira-overview.js",
      cssFileName: "thinkkira-overview",
    },
    rollupOptions: { output: { codeSplitting: false } },
  },
});
