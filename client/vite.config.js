import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward /api requests to the Express server during development
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
