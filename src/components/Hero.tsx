import { useRef } from "react";
import { siteConfig } from "../config/siteConfig";
import { useAlignLead } from "../lib/useAlignLead";
import { useLang } from "../i18n/LanguageContext";
import IncilerHeroConsole from "./IncilerHeroConsole";

/**
 * Panoramik sinema şeridi ana görsel (üzerine kutu binmez); altında krem zeminde ortalı inciler.ai konsolu,
 * onun altında başlık. Mobilde ayrı, daha basık kadraj kullanılır.
 */
export default function Hero() {
  const { t, lang } = useLang();
  const line1 = useRef<HTMLSpanElement>(null);
  const accent = useRef<HTMLSpanElement>(null);
  const lead = useRef<HTMLParagraphElement>(null);
  useAlignLead(line1, accent, lead, [lang]);
  return (
    <section id="top" className="bg-cream pt-20 lg:pt-28">
      <div className="relative">
        {/* geniş kadraj: dağ, deniz ve gökyüzü üstte; altta ana bina girişi ve avlu görünür */}
        <div className="relative isolate overflow-hidden">
          {/* mobilde ayrı, daha basık kadraj: ev, vadi, dağ ve deniz birlikte görünsün */}
          <picture>
            <source media="(max-width: 639px)" srcSet="/img/hero-mobil.jpg" />
            <img
              src={siteConfig.heroImage}
              alt={t.hero.alt}
              className="aspect-[16/11] w-full object-cover object-bottom sm:aspect-[2801/1376]"
              fetchPriority="high"
            />
          </picture>
        </div>

        {/* inciler.ai konsolu: büyük ekranda (≥1280px) fotoğrafın ortasındaki tarla bandına oturur; daha küçük ekranda fotoğrafın altında */}
        <div className="relative z-20 bg-[#F9F7F2] py-10 md:py-12 xl:absolute xl:inset-x-0 xl:top-[25%] xl:bg-transparent xl:py-0">
          <div className="container-x">
            <IncilerHeroConsole />
          </div>
        </div>
      </div>

      <div className="container-x flex flex-col gap-8 pb-24 pt-10 sm:pb-32 sm:pt-12 lg:pt-16 lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-20">
        <div className="lg:shrink-0 lg:text-right">
          <p className="label mb-6 text-ink-soft">{t.hero.eyebrow}</p>
          <h1 className="font-display leading-[0.88] tracking-tightest text-ink">
            <span ref={line1} className="block text-[clamp(3.8rem,7.5vw,8rem)]">{t.hero.line1}</span>
            <span className="block whitespace-nowrap text-[clamp(3.8rem,7.5vw,8rem)] italic text-olive">
              {t.hero.line2.pre}
              {/* el yazısı, İtalyan bayrağı renklerinde (yeşil–beyaz–kırmızı); beyaz kısım krem zeminde ince gölgeyle seçilir */}
              <span ref={accent} className="-mx-[0.12em] inline-block bg-[linear-gradient(100deg,#2F8A4A_0%,#2F8A4A_40%,#FBFAF5_47%,#FBFAF5_62%,#C8323B_70%,#C8323B_100%)] bg-clip-text px-[0.12em] pb-[0.08em] -mt-[0.25em] pt-[0.5em] align-[-0.06em] font-script text-[1.25em] not-italic leading-[0.9] tracking-normal text-transparent [filter:drop-shadow(0_0_0.6px_rgba(47,49,33,0.55))_drop-shadow(0_2px_3px_rgba(47,49,33,0.18))]">
                {t.hero.line2.accent}
              </span>
              {t.hero.line2.post}
            </span>
          </h1>
        </div>
        {/* geniş ekranda: sayfanın sol hizasından başlar, ilk satırın üstü "D"nin üstüyle, son satırın tabanı "İtalyan"ın tabanıyla hizalı (useAlignLead) */}
        <p ref={lead} className="max-w-sm text-[1.05rem] leading-[1.7] text-ink-soft lg:min-w-0 lg:max-w-none lg:flex-1">
          {t.hero.lead}
        </p>
      </div>
    </section>
  );
}
