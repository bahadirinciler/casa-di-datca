import { useEffect, useState } from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useLang } from "../i18n/LanguageContext";
import { openWhatsApp } from "../lib/whatsapp";

/**
 * Sitedeki tek sohbet girişi (Casa di Datça Asistanı = WhatsApp'taki Punn Dijital Asistanı).
 * Geniş ekranda sağ altta yuvarlak buton + etiket.
 * Mobilde (<640px) yuvarlak buton yerine, hero'daki rezervasyon çubuğu ekrandan çıkınca
 * alta yapışan tam genişlikte "Fiyat Al · WhatsApp" çubuğu görünür (çubuk görünürken gizlenir, iki giriş üst üste binmez).
 */
export default function WhatsAppButton() {
  const { t } = useLang();
  const [barVisible, setBarVisible] = useState(true);

  useEffect(() => {
    const bar = document.getElementById("rezervasyon");
    if (!bar) return;
    const io = new IntersectionObserver(([e]) => setBarVisible(e.isIntersecting), { threshold: 0 });
    io.observe(bar);
    return () => io.disconnect();
  }, []);

  const open = () => openWhatsApp(t.wa.default);

  return (
    <>
      {/* geniş ekran: sağ alt yuvarlak buton */}
      <button
        type="button"
        onClick={open}
        aria-label={t.wa.tooltip}
        data-wa-bubble
        className="focus-ring group fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#1F8A4C] text-white shadow-floating ring-1 ring-cream/10 transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 active:translate-y-0 active:scale-95 sm:grid"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span
          aria-hidden
          className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-full border border-olive-forest/15 bg-cream/95 px-3 py-1.5 text-[0.78rem] font-semibold tracking-[0.01em] text-olive-forest shadow-floating backdrop-blur-sm"
        >
          {t.chat.name}
        </span>
      </button>

      {/* mobil: rezervasyon çubuğu ekrandan çıkınca alta yapışan çubuk */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-olive-forest/15 bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm transition-transform duration-300 ease-soft sm:hidden ${
          barVisible ? "pointer-events-none translate-y-full" : "translate-y-0"
        }`}
        aria-hidden={barVisible}
      >
        <button
          type="button"
          onClick={open}
          tabIndex={barVisible ? -1 : 0}
          className="focus-ring inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1F8A4C] text-[0.95rem] font-semibold text-white active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {t.book.cta}
        </button>
      </div>
    </>
  );
}
