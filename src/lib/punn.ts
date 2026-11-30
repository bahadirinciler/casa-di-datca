import { useEffect, useState } from "react";
import { siteConfig } from "../config/siteConfig";

/**
 * Punn Digital web sohbet widget'ı (Casa di Datça Dijital Asistanı).
 * Panel: Ayarlar → Kanallar → Web Chat → Yerleştir. Kod oradaki parçacığın aynısıdır.
 * Widget yüklenemezse (ajan kimliği boş, ağ hatası) site WhatsApp balonuyla çalışmaya devam eder.
 */
type PunnGlobal = { q: unknown[] };
declare global {
  interface Window {
    PunnDigital?: PunnGlobal;
  }
}

let loader: Promise<boolean> | null = null;

function loadPunn(): Promise<boolean> {
  const { punnAgentId, punnEmbedSrc } = siteConfig;
  if (!punnAgentId || !punnEmbedSrc) return Promise.resolve(false);
  if (loader) return loader;
  loader = new Promise<boolean>((resolve) => {
    window.PunnDigital = window.PunnDigital || { q: [] };
    window.PunnDigital.q.push(["init", { agentId: punnAgentId }]);
    const s = document.createElement("script");
    s.src = punnEmbedSrc;
    s.async = true;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
  return loader;
}

/** Widget başarıyla yüklendiyse true döner (WhatsApp balonu o zaman gizlenir). */
export function usePunnChat(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    loadPunn().then((ok) => alive && setReady(ok));
    return () => {
      alive = false;
    };
  }, []);
  return ready;
}
