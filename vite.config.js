import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { getNews } from "./server/news.js";

// Netlify'daki /api/haberler adresini bilgisayarda da çalıştırır.
function newsApi() {
  const handler = async (_request, response) => {
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    try {
      response.end(JSON.stringify(await getNews()));
    } catch (error) {
      response.statusCode = 502;
      response.end(JSON.stringify({ error: error.message }));
    }
  };
  return {
    name: "haber-api",
    configureServer: (server) => { server.middlewares.use("/api/haberler", handler); },
    configurePreviewServer: (server) => { server.middlewares.use("/api/haberler", handler); },
  };
}

export default defineConfig({ plugins: [react(), newsApi()] });
