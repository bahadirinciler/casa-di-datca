import { useLayoutEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { useLang } from "../i18n/LanguageContext";
import { TurizmlinkNavButton } from "./Header";

type T = ReturnType<typeof useLang>["t"];

/** experience.items sırasıyla eşleşen gerçek otel fotoğrafları; null = fotoğrafı yok, yalnızca yazı */
const itemImages: ({ src: string; alt: (t: T) => string } | null)[] = [
  { src: "img/galeri/kahvalti.jpg", alt: (t) => t.experience.gallery[2] }, // Bahçede Akdeniz Kahvaltısı
  { src: "img/deneyim/havuz.jpg", alt: (t) => t.experience.poolAlt }, // Havuz Başı
  null, // Panoramik Teras (fotoğraf yok)
  { src: "img/galeri/kutuphane.jpg", alt: (t) => t.experience.gallery[1] }, // Kütüphane & Resepsiyon
  { src: "img/deneyim/bahce.jpg", alt: (t) => t.experience.gardenAlt }, // 1 Dönümlük Çim Bahçe (hamak, salıncak)
  { src: "img/galeri/yoga.jpg", alt: (t) => t.yogga.alt }, // Yoga Mia Salonu
];

/** fotoğraflı maddeler sırayla sol / sağ */
const imageSide = (i: number) => (itemImages.slice(0, i).filter(Boolean).length % 2 === 0 ? "left" : "right");

/** 03 — Deneyim: büyük başlık (2. satır 1. satırın ortasından başlar), ardından görsel + metin eşleşmeli 6 madde */
export default function Experience() {
  const { t } = useLang();
  const x = t.experience;
  // ikinci satır (italik), ilk satırın tam ortasından başlar; telefonda (≤640px) sola yaslı kalır
  const line1 = useRef<HTMLSpanElement>(null);
  const [indent, setIndent] = useState(0);
  useLayoutEffect(() => {
    const el = line1.current;
    if (!el) return;
    const measure = () => setIndent(window.innerWidth >= 640 ? el.offsetWidth / 2 : 0);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [x.title1]);
  return (
    <section id="deneyim" className="scroll-mt-20 py-28 sm:py-40">
      <div className="container-x">
        <p className="label text-ink-soft">{x.label}</p>
        <Reveal as="h2" className="mt-8 font-display text-[clamp(3.4rem,6.6vw,7.2rem)] leading-[0.95] tracking-tightest text-ink">
          <span ref={line1} className="inline-block">
            {x.title1}
          </span>
          <em className="block text-olive" style={{ paddingLeft: indent }}>
            {x.title2}
          </em>
        </Reveal>

        {/* 6 deneyim: her madde kendi gerçek fotoğrafıyla, sağlı sollu. Teras fotoğrafı olmadığından yalnızca yazı. */}
        <div className="mt-20 space-y-24 sm:mt-28 sm:space-y-32">
          {x.items.map((it, i) => {
            const img = itemImages[i];
            const num = String(i + 1).padStart(2, "0");
            if (!img) {
              return (
                <Reveal key={i} className="mx-auto max-w-3xl border-y border-cream-line py-16 text-center sm:py-20">
                  <p className="font-display text-2xl italic text-olive">{num}</p>
                  <h3 className="mt-5 font-display text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.02] tracking-tight text-ink">{it.title}</h3>
                  <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-[1.8] text-ink-soft">{it.text}</p>
                </Reveal>
              );
            }
            const flip = imageSide(i) === "right";
            return (
              <div key={i} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
                  <div className="aspect-[4/3] overflow-hidden bg-cream-line">
                    <img src={img.src} alt={img.alt(t)} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                </Reveal>
                <Reveal delay={120} className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : ""}`}>
                  <p className="font-display text-2xl italic text-olive">{num}</p>
                  <h3 className="mt-4 font-display text-[clamp(2.2rem,3.4vw,3.2rem)] leading-[1.04] tracking-tight text-ink">{it.title}</h3>
                  <div className="mt-6 h-px w-16 bg-olive/40" />
                  <p className="mt-6 max-w-md text-[1.05rem] leading-[1.8] text-ink-soft">{it.text}</p>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Deneyim bölümünün altında: misafirleri yormayan ince turizmlink bağlantısı */}
        <div className="mt-24 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-cream-line pt-8">
          <p className="text-[0.95rem] text-ink-soft">{x.share}</p>
          <TurizmlinkNavButton />
        </div>
      </div>
    </section>
  );
}
