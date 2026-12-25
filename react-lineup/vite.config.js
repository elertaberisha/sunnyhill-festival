import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sirv from "sirv";

// Serve the original site next to the React page during development and preview.
function serveMainSite(server) {
  const webDir = fileURLToPath(new URL("../web/", import.meta.url));
  const serve = sirv(webDir, { dev: true });
  server.middlewares.use("/web", (req, res) => serve(req, res));
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "main-site",
      configureServer: serveMainSite,
      configurePreviewServer: serveMainSite
    }
  ],
  base: "./",
  server: { host: "127.0.0.1" }
});
