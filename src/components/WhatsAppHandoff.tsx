import { useEffect, useMemo, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import { Phone, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useLang } from "../i18n/LanguageContext";
import { siteConfig } from "../config/siteConfig";
import { onOpenWhatsApp, waLink, type WaRequest } from "../lib/whatsapp";

/**
 * Masaüstü WhatsApp penceresi: bilgisayarda WhatsApp çoğu zaman açık olmadığı için
 * hazır mesajlı bağlantıyı QR kod olarak gösterir (telefonla okutunca mesaj hazır açılır),
 * yanında WhatsApp Web bağlantısı ve otel telefonu durur. Mobilde açılmaz (lib/whatsapp.ts).
 */
export default function WhatsAppHandoff() {
  const { t } = useLang();
  const b = t.book;
  const [req, setReq] = useState<WaRequest | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => onOpenWhatsApp(setReq), []);

  useEffect(() => {
    if (req === null) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setReq(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [req]);

  const href = req === null ? "" : waLink(req.text, req.number);
  const isHotel = req?.number === siteConfig.whatsappNumber;
  const svg = useMemo(() => {
    if (!href) return "";
    const qr = qrcode(0, "M");
    qr.addData(href);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }, [href]);

  if (req === null) return null;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-ink/45 p-4 backdrop-blur-[2px]"
      onPointerDown={(e) => e.target === e.currentTarget && setReq(null)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={b.qrTitle}
        className="relative w-full max-w-[22rem] rounded-2xl bg-cream p-6 text-center shadow-floating"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => setReq(null)}
          aria-label={b.qrClose}
          className="focus-ring absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-ink-mute transition-[transform] duration-200 hover:bg-cream-sand hover:text-ink active:scale-90"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-[#1F8A4C] text-white">
          <WhatsAppIcon className="h-6 w-6" />
        </span>
        <p className="mt-3 font-display text-[1.5rem] leading-tight text-ink">{b.qrTitle}</p>
        <p className="mt-1.5 text-[0.85rem] leading-snug text-ink-soft">{b.qrText}</p>
        <div
          className="mx-auto mt-4 w-56 rounded-xl border border-cream-line bg-white p-2 [&>svg]:h-auto [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setReq(null)}
          className="focus-ring mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1F8A4C] text-[0.92rem] font-semibold text-white transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-[#19733F] active:translate-y-0 active:scale-[0.97]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {b.qrWeb}
        </a>
        {/* telefon yalnızca otelin hattında; inciler.ai için gösterilmez */}
        {isHotel && (
          <a
            href={siteConfig.phoneHref}
            className="focus-ring mt-3 inline-flex items-center justify-center gap-1.5 text-[0.85rem] text-ink-soft hover:text-ink"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
            {b.qrCall} <span className="font-semibold text-ink">{siteConfig.phone}</span>
          </a>
        )}
      </div>
    </div>
  );
}
