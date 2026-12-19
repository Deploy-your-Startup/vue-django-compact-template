import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  base: "/static/compact/",
  build: { outDir: "../backend/api/static/compact", emptyOutDir: true },
});
