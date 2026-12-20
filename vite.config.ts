import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  publicDir: "static",
  plugins: [
    tanstackStart({
      // Listed by hand so prerender and sitemap use the served, slashed URLs.
      pages: [{ path: "/" }, { path: "/about/" }],
      sitemap: { host: "https://www.p-jain.dev" },
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
      },
    }),
    react(),
  ],
});
