import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Static single-page build: the same `dist/` output deploys to Vercel and
// Cloudflare Pages. Routing fallbacks live in vercel.json and public/_redirects.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: false,
  },
});
