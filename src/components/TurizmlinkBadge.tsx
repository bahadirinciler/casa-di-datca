import { useEffect, useState } from "react";
import { ArrowUpRight, Camera, X } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";

/** sessionStorage gizli sekmede veya engelli olduğunda hata fırlatabilir; kart yine de çalışmalı. */
function wasDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(siteConfig.turizmlinkPromoStorageKey) === "1";
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    window.sessionStorage.setItem(siteConfig.turizmlinkPromoStorageKey, "1");
  } catch {
    /* depolama yoksa sadece bu sayfa görünümünde kapalı kalır */
  }
}

/**
 * Sol alttaki turizmlink.com iş birliği kartı.
 * Metinlerin üstüne binmemesi için:
 *  - Kart açık hâlde yalnızca masaüstünde, sayfanın en üstündeyken görünür (hero'nun sol altı bu iş için boş bırakıldı).
 *  - Kaydırınca ya da mobilde, sayfa kenarındaki ince dikey sekmeye dönüşür; tıklayınca (masaüstünde üstüne gelince) kart açılır.
 */
export default function TurizmlinkBadge() {
  const { t } = useLang();
  const b = t.badge;
  const [mounted, setMounted] = useState(false); // DOM'da mı
  const [visible, setVisible] = useState(false); // giriş/çıkış animasyonu
  const [expanded, setExpanded] = useState(false); // kart mı, sekme mi
  const [pinned, setPinned] = useState(false); // kullanıcı sekmeye tıklayıp kartı kendisi açtı

  useEffect(() => {
    if (!siteConfig.showTurizmlinkPromo) return;
    // ince sekme her zaman gelir; kartı daha önce kapatan ziyaretçiye kart kendiliğinden açılmaz
    const dismissed = wasDismissed();
    const t = window.setTimeout(() => {
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      // kart sol altta ~360x270 px yer kaplar; rezervasyon çubuğuyla çakışacaksa sekme olarak başlar
      const bar = document.getElementById("rezervasyon")?.getBoundingClientRect();
      const clash = !!bar && bar.left < 370 && bar.bottom > window.innerHeight - 280 && bar.top < window.innerHeight;
      setExpanded(!dismissed && wide && window.scrollY < 80 && !clash);
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    }, dismissed ? 1200 : siteConfig.turizmlinkPromoDelayMs);
    return () => window.clearTimeout(t);
  }, []);

  // kaydırılınca kart kendiliğinden sekmeye döner (kullanıcı açtıysa biraz daha toleranslı)
  useEffect(() => {
    if (!mounted || !expanded) return;
    const start = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - start) > (pinned ? 400 : 80)) {
        setExpanded(false);
        setPinned(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mounted, expanded, pinned]);

  useEffect(() => {
    if (!mounted || !expanded) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mounted, expanded]);

  function open() {
    setExpanded(true);
    setPinned(true);
  }

  /** X: kart kapanır, sol kenardaki ince sekmeye geri döner (sekme hiç kaybolmaz) */
  function close() {
    rememberDismissal();
    setExpanded(false);
    setPinned(false);
  }

  if (!siteConfig.showTurizmlinkPromo || !mounted) return null;

  const anim = `transition-[opacity,transform] duration-500 ease-spring motion-reduce:transition-none`;

  if (!expanded) {
    return (
      <div
        className={`fixed bottom-28 left-0 z-40 flex flex-col items-stretch ${anim} ${visible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
      >
        <button
          type="button"
          onClick={open}
          onMouseEnter={() => window.matchMedia("(hover: hover)").matches && open()}
          aria-label={b.open}
          className="focus-ring group flex w-5 flex-col items-center gap-2 border border-l-0 border-badge-terracotta bg-badge-terracotta py-3 text-cream sm:w-8 sm:border-cream-line sm:bg-cream sm:py-4 sm:text-ink shadow-floating transition-[transform] duration-300 ease-spring hover:translate-x-0.5 active:scale-95"
        >
          <Camera className="h-3 w-3 sm:h-3.5 sm:w-3.5 sm:text-olive" strokeWidth={1.75} aria-hidden />
          <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] [writing-mode:vertical-rl] rotate-180 sm:text-[0.62rem] sm:tracking-[0.18em]">
            {b.tabBrand} · <span className="sm:text-badge-terracotta">{b.tabOffer}</span>
          </span>
        </button>
      </div>
    );
  }

  return (
    <aside
      role="complementary"
      aria-label={b.aria}
      className={[
        "fixed bottom-24 left-4 z-40 sm:bottom-6 sm:left-6",
        "w-[calc(100vw-2rem)] max-w-[320px]",
        "border border-cream-line bg-cream p-5 pr-9 shadow-floating",
        anim,
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={close}
        aria-label={b.close}
        className="focus-ring absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center text-ink-mute transition-[transform,opacity] duration-200 ease-soft hover:bg-cream-sand hover:text-ink active:scale-90"
      >
        <X className="h-4 w-4" strokeWidth={1.5} />
      </button>

      <div className="mb-3 flex items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-olive/30 text-olive">
          <Camera className="h-4 w-4" strokeWidth={1.5} />
        </span>
        <h2 className="font-display text-[1.3rem] leading-[1.05] tracking-tight text-ink">{b.title}</h2>
      </div>

      <p className="mb-4 text-[0.82rem] leading-[1.65] text-ink-soft">
        {b.before}
        <strong className="font-semibold text-ink">{b.strong}</strong>
        {b.middle}
        <a
          href={siteConfig.turizmlinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring font-semibold text-olive underline decoration-olive/40 underline-offset-2 transition-opacity hover:opacity-75 active:opacity-60"
        >
          turizmlink.com
        </a>
        {b.after}
      </p>

      <a
        href={siteConfig.turizmlinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="label focus-ring inline-flex items-center gap-2 whitespace-nowrap border border-olive-btn px-4 py-2.5 !text-[0.64rem] !tracking-[0.16em] text-olive-btn transition-[transform,opacity] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-olive-btn hover:text-cream active:translate-y-0 active:scale-[0.97]"
      >
        {b.cta}
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
      </a>
    </aside>
  );
}
