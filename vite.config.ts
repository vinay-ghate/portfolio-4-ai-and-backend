import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const base = process.env.VITE_BASE_PATH || (process.env.NODE_ENV === "production" ? "/portfolio-4-ai-and-backend/" : "/");

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  // .env files live in the repo root, not in client/.
  envDir: import.meta.dirname,
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    // Polyfill modulepreload for iOS Safari/Chrome Mobile iOS which does not
    // reliably support rel="modulepreload" — prevents "Importing a module
    // script failed" TypeError on iPhone.
    modulePreload: {
      polyfill: true,
    },
    rollupOptions: {
      output: {
        manualChunks: {
          "react-core": ["react", "react-dom"],
          "framer": ["framer-motion"],
          "radix": ["@radix-ui/react-slot", "@radix-ui/react-toast", "@radix-ui/react-tooltip"],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 5000,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
