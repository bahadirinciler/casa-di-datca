import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const page = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  // sayfalar: ana sayfa, /kvkk/ (KVKK Aydınlatma Metni), /kampanya/ (kampanya koşulları; menüde yok, noindex)
  build: { rollupOptions: { input: { main: page("index.html"), kvkk: page("kvkk/index.html"), kampanya: page("kampanya/index.html"), gizlilik: page("gizlilik/index.html") } } },
  server: { port: 3000, host: true },
  preview: { port: 3000 },
});
