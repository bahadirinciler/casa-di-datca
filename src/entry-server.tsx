/**
 * Derleme sırasında sayfaların hazır HTML'ini üretir (scripts/prerender.mjs kullanır).
 * Amaç: JavaScript çalıştırmayan arama ve yapay zekâ botlarının (GEO) içeriği okuyabilmesi.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import KvkkPage from "./components/KvkkPage";

export const renderHome = () => renderToString(<StrictMode><App /></StrictMode>);
export const renderKvkk = () => renderToString(<StrictMode><KvkkPage /></StrictMode>);
