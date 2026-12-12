import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";
import BookingBar from "./BookingBar";

/**
 * Tam ekran ana fotoğraf; başlık fotoğrafın sol altında, açık tonda. Rezervasyon kartı fotoğrafın alt kenarına
 * yarı biner. Giriş paragrafı altta, sakin bir serif giriş cümlesi olarak durur. Mobilde ayrı, daha basık kadraj.
 */
export default function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="bg-cream pt-20 lg:pt-28">
      <div className="relative isolate overflow-hidden">
        <picture>
          <source media="(max-width: 639px)" srcSet="img/hero-mobil.jpg" />
          <img
            src={siteConfig.heroImage}
            alt={t.hero.alt}
            className="h-[min(78svh,640px)] min-h-[440px] w-full object-cover object-[50%_80%] sm:h-[calc(100svh-5rem)] sm:max-h-[980px] lg:h-[calc(100svh-7rem)]"
            fetchPriority="high"
          />
        </picture>
        {/* başlığın okunması için yalnızca alt kısımda yumuşak koyulaşma */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(24,27,17,0.72)_0%,rgba(24,27,17,0.35)_32%,rgba(24,27,17,0)_58%)]" />

        <div className="container-x absolute inset-x-0 bottom-0 pb-10 sm:pb-24 xl:pb-32">
          <p className="mb-4 text-[0.95rem] text-white/80 sm:mb-5">{t.hero.eyebrow}</p>
          <h1 className="max-w-[14ch] font-display leading-[0.92] tracking-tightest text-white text-[clamp(3.2rem,8vw,8.5rem)] [text-shadow:0_2px_24px_rgba(20,22,14,0.35)]">
            {t.hero.line1}{" "}
            <span className="italic">
              {t.hero.line2.pre}
              {t.hero.line2.accent}
              {t.hero.line2.post}
            </span>
          </h1>
        </div>
      </div>

      {/* rezervasyon kartı: sm ve üstünde fotoğrafın alt kenarına yarı biner */}
      <div className="relative z-20 px-5 pt-6 sm:-mt-14 sm:px-10 sm:pt-0 xl:-mt-16">
        <BookingBar />
      </div>

      <div className="container-x pb-24 pt-16 sm:pb-32 sm:pt-24">
        <p className="mx-auto max-w-[34ch] text-center font-display text-[clamp(1.55rem,2.6vw,2.4rem)] leading-[1.3] text-ink">
          {t.hero.lead}
        </p>
      </div>
    </section>
  );
}
