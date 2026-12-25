import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";
import BookingBar from "./BookingBar";

/**
 * Ana fotoğraf; başlık binanın üstüne binmeyecek şekilde sağ yarıda (mobilde üstte). Kart ilk ekranda görünür. Rezervasyon kartı fotoğrafın alt kenarına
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
            className="h-[min(56svh,480px)] min-h-[360px] w-full object-cover object-[50%_80%] sm:h-[calc(100svh-5rem-7rem)] sm:min-h-[520px] sm:max-h-[900px] lg:h-[calc(100svh-7rem-6rem)]"
            fetchPriority="high"
          />
        </picture>
        {/* başlığın okunması için: mobilde üstte (gökyüzü), sm+ sağda (zeytinlik) yumuşak koyulaşma; bina açık kalır */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(24,27,17,0.55)_0%,rgba(24,27,17,0.2)_45%,rgba(24,27,17,0)_70%)] sm:bg-[linear-gradient(to_left,rgba(24,27,17,0.6)_0%,rgba(24,27,17,0.3)_38%,rgba(24,27,17,0)_62%)]" />

        {/* başlık binanın üstüne binmez: mobilde üstte, sm+ sağ yarıda (zeytinlik) */}
        <div className="container-x absolute inset-x-0 top-0 flex pt-8 sm:inset-y-0 sm:items-center sm:justify-end sm:pb-24 sm:pt-0">
          <div className="sm:max-w-[46%]">
            <p className="mb-3 text-[0.95rem] text-white/85 sm:mb-5">{t.hero.eyebrow}</p>
            <h1 className="max-w-[14ch] font-display leading-[0.92] tracking-tightest text-white text-[clamp(2.9rem,7vw,7.5rem)] [text-shadow:0_2px_24px_rgba(20,22,14,0.4)]">
              {t.hero.line1}{" "}
              <span className="italic">
                {t.hero.line2.pre}
                {t.hero.line2.accent}
                {t.hero.line2.post}
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* rezervasyon kartı: sm ve üstünde fotoğrafın alt kenarına yarı biner */}
      <div className="relative z-20 px-5 -mt-10 sm:-mt-14 sm:px-10 xl:-mt-16">
        <BookingBar />
      </div>

      <div className="container-x pb-24 pt-16 sm:pb-32 sm:pt-24">
        <p className="mx-auto max-w-[70rem] text-balance text-center font-display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.25] text-ink">
          {t.hero.lead}
        </p>
      </div>
    </section>
  );
}
