import WhatsAppIcon from "./WhatsAppIcon";
import { useLang } from "../i18n/LanguageContext";
import { waLink } from "../lib/inciler";

/**
 * Sağ alttaki yuvarlak WhatsApp butonu: ara pencere açmadan doğrudan wa.me sohbetini başlatır.
 * Başlangıç mesajı seçili dilde gider; üzerine gelince (veya klavyeyle odaklanınca) ipucu görünür.
 * Sağ alt köşede kalmalı ki sol alttaki TurizmlinkBadge ile çakışmasın.
 */
export default function IncilerChatBubble() {
  const { t } = useLang();
  return (
    <a
      href={waLink(t.wa.default)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.wa.tooltip}
      data-wa-bubble
      className="focus-ring group fixed bottom-8 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-olive-forest text-cream shadow-floating ring-1 ring-cream/10 transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 active:translate-y-0 active:scale-95 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6" />
      {/* her zaman görünen etiket */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-full border border-olive-forest/15 bg-cream/95 px-3 py-1.5 text-[0.78rem] font-semibold tracking-[0.01em] text-olive-forest shadow-floating backdrop-blur-sm"
      >
        {t.chat.name}
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full right-0 mb-3 translate-y-1 whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-[0.78rem] font-medium text-cream opacity-0 shadow-floating transition-[opacity,transform] duration-200 ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {t.wa.tooltip}
      </span>
    </a>
  );
}
