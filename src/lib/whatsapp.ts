import { siteConfig } from "../config/siteConfig";

/**
 * Sitedeki tüm "sor / fiyat al" düğmeleri tek kanala gider: WhatsApp (0544 633 34 35).
 * Bu hatta Punn Digital yapay zekâsı (Casa di Datça Dijital Asistanı) 7/24 yanıt verir
 * ve misafirin numarası otelde kayıtlı kalır.
 *
 * Mobilde wa.me doğrudan WhatsApp uygulamasını hazır mesajla açar.
 * Masaüstünde WhatsAppHandoff penceresi açılır: QR kod (telefonla okut), WhatsApp Web bağlantısı ve telefon.
 */

/** Ön-doldurulmuş WhatsApp bağlantısı (numara verilmezse otelin 0544 hattı) */
export const waLink = (text?: string, number: string = siteConfig.whatsappNumber) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type WaRequest = { text: string; number: string };

const EVENT = "cdd:whatsapp";

export function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.matchMedia("(pointer: coarse)").matches;
}

/**
 * Mesajı WhatsApp'ta açar (mobil: uygulama; masaüstü: QR penceresi).
 * Numara her zaman otelin hattıdır (inciler.ai de Casa di Datça Dijital Asistanı'nın adıdır, ayrı hat yoktur).
 */
export function openWhatsApp(text: string, number: string = siteConfig.whatsappNumber) {
  if (isMobileDevice()) {
    window.location.href = waLink(text, number);
    return;
  }
  window.dispatchEvent(new CustomEvent<WaRequest>(EVENT, { detail: { text, number } }));
}

export function onOpenWhatsApp(fn: (req: WaRequest) => void) {
  const h = (e: Event) => fn((e as CustomEvent<WaRequest>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
