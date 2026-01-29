import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration for React project.
// Defines a proxy to redirect requests to `/api` to the backend on port 3001.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
});
