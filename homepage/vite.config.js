import { defineConfig } from "vite";

export default defineConfig({
  root: "frontend/html",
  base: "./",
  build: {
    outDir: "../../dist",
    emptyOutDir: true,
  },
  appType: "mpa",
});
