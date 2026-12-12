import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { useLang } from "../i18n/LanguageContext";
import { rooms } from "../data/rooms";
import { roomHref } from "../lib/roomRoute";

/**
 * Odalar • İtalya Koleksiyonu: yatay kaydırılan oda şeridi. Her kart dikey (4:5) fotoğraf, oda adı,
 * m² / kişi / manzara ve kısa açıklama; tıklayınca oda sayfası (RoomDetailView) açılır.
 * Masaüstünde sağ üstte önceki/sonraki okları; mobilde parmakla kaydırılır. Veriler: src/data/rooms.ts
 */
export default function Rooms() {
  const { t, lang } = useLang();
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 24) * 2, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "focus-ring grid h-12 w-12 place-items-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-cream disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="odalar" className="scroll-mt-20 bg-cream-sand py-28 sm:py-40">
      <div className="container-x flex items-end justify-between gap-10">
        <div>
          <p className="text-[0.95rem] text-ink-soft">{t.rooms.label}</p>
          <Reveal as="h2" className="mt-5 font-display text-[clamp(2.8rem,5.4vw,5.8rem)] leading-[0.98] tracking-tightest text-ink">
            {t.rooms.title1}
            <br />
            <em>{t.rooms.title2}</em>
          </Reveal>
        </div>
        <div className="hidden shrink-0 gap-3 md:flex">
          <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label={t.rooms.railPrev} className={arrow}>
            <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label={t.rooms.railNext} className={arrow}>
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* şerit: kenar boşluğu container-x ile aynı hizadan başlar, sağa doğru taşar */}
      <ul
        ref={rail}
        className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:mt-20 sm:scroll-px-10 sm:px-10 lg:scroll-px-24 lg:px-24 min-[1500px]:scroll-px-[calc((100vw-1500px)/2+6rem)] min-[1500px]:px-[calc((100vw-1500px)/2+6rem)] [&::-webkit-scrollbar]:hidden"
      >
        {rooms.map((r) => {
          const meta = [r.sizeSqm ? `${r.sizeSqm} m²` : "", r.capacity ? t.rooms.people(r.capacity) : "", r.view?.[lang] ?? ""].filter(Boolean);
          return (
            <li key={r.id} className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[28vw] xl:w-[22vw] min-[1500px]:w-[330px]">
              <a href={roomHref(r.slug)} aria-label={t.rooms.openAria(r.name)} className="focus-ring group block">
                <div className="aspect-[4/5] overflow-hidden bg-cream-line">
                  {r.cover ? (
                    <img
                      src={r.cover}
                      alt={t.rooms.alt(r.name)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-ink-soft">{t.rooms.soon}</div>
                  )}
                </div>
                <h3 className="mt-6 font-display text-[2rem] leading-none tracking-tight text-ink">{r.name}</h3>
                <p className="mt-3 text-[0.88rem] text-ink-soft">{meta.join(", ")}</p>
                <p className="mt-3 line-clamp-2 text-[0.95rem] leading-[1.6] text-ink-soft">{r.shortDesc[lang]}</p>
                <span className="mt-5 inline-block border-b border-ink/30 pb-0.5 text-[0.92rem] text-ink transition-colors duration-300 group-hover:border-ink">
                  {t.rooms.explore}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
