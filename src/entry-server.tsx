/**
 * Derleme sırasında sayfaların hazır HTML'ini üretir (scripts/prerender.mjs kullanır).
 * Amaç: JavaScript çalıştırmayan arama ve yapay zekâ botlarının (GEO) içeriği okuyabilmesi.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import KvkkPage from "./components/KvkkPage";
import KampanyaPage from "./components/KampanyaPage";
import { gizlilik } from "./legal/gizlilik";

export const renderHome = () => renderToString(<StrictMode><App /></StrictMode>);
export const renderKvkk = () => renderToString(<StrictMode><KvkkPage /></StrictMode>);
export const renderKampanya = () => renderToString(<StrictMode><KampanyaPage /></StrictMode>);
export const renderGizlilik = () => renderToString(<StrictMode><KvkkPage doc={gizlilik} eyebrow="Gizlilik" /></StrictMode>);
