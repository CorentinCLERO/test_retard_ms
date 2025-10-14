import { defineConfig } from "vite";

export default defineConfig({
  root: ".",          // Racine du projet
  build: { outDir: "dist" },
  server: {
    port: 5173,
    open: true,
  },
});
