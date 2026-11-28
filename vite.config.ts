import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 1800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("maplibre-gl") || id.includes("pmtiles")) return "map-vendor";
          if (id.includes("@deck.gl") || id.includes("@luma.gl")) return "deck-vendor";
          if (
            id.includes("framer-motion") ||
            id.includes("lucide-react") ||
            id.includes("zustand")
          ) {
            return "ui-vendor";
          }
        },
      },
    },
  },
});
