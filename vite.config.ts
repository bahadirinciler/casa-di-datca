import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const page = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  // iki sayfa: ana sayfa + /kvkk/ (KVKK Aydınlatma Metni)
  build: { rollupOptions: { input: { main: page("index.html"), kvkk: page("kvkk/index.html") } } },
  server: { port: 3000, host: true },
  preview: { port: 3000 },
});
