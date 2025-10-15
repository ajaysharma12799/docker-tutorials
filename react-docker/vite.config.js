import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // Hack where we are allow vite app to be accessible from everywhere
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
  plugins: [react()],
});
