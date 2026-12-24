// vite build + vite build --ssr sonrası: dist/*.html içindeki boş #root'u hazır HTML ile doldurur.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ssrDir = resolve(".ssr");
const { renderHome, renderKvkk, renderKampanya, renderGizlilik } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);

for (const [file, render] of [["dist/index.html", renderHome], ["dist/kvkk/index.html", renderKvkk], ["dist/kampanya/index.html", renderKampanya], ["dist/gizlilik/index.html", renderGizlilik]]) {
  const html = readFileSync(file, "utf8");
  if (!html.includes('<div id="root"></div>')) throw new Error(`#root bulunamadı: ${file}`);
  writeFileSync(file, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));
  console.log(`prerender: ${file}`);
}
rmSync(ssrDir, { recursive: true, force: true });
