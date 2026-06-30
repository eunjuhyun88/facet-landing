import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves from /<repo>/; Vercel/Netlify serve from root.
  // The Pages workflow sets GITHUB_PAGES=true so both targets work unchanged.
  base: process.env.GITHUB_PAGES ? "/facet-landing/" : "/",
  plugins: [react()],
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ["three"],
          r3f: ["@react-three/fiber", "@react-three/drei"],
        },
      },
    },
  },
});
