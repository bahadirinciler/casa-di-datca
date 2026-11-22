import { useLayoutEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { useLang } from "../i18n/LanguageContext";
import { TurizmlinkNavButton } from "./Header";

const gallery = [
  { src: "/img/galeri/havuz-aksam.jpg", cls: "lg:col-span-5 aspect-[16/11]" },
  { src: "/img/galeri/kutuphane.jpg", cls: "lg:col-span-3 aspect-[4/5]" },
  // bahçede kahvaltı (restoran / RC407971)
  { src: "/img/galeri/kahvalti.jpg", cls: "lg:col-span-4 aspect-[16/11]" },
];

/** 03 — Deneyim: büyük başlık (2. satır 1. satırın ortasından başlar), asimetrik iki görsel, dört numaralı madde */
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

        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="aspect-[3/2] overflow-hidden bg-cream-line">
              <img src="/img/deneyim/havuz.jpg" alt={x.poolAlt} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9 lg:mt-56">
            <div className="aspect-[4/5] overflow-hidden bg-cream-line">
              <img src="/img/deneyim/kemer.jpg" alt={x.archAlt} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid items-end gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 120} className={g.cls.split(" ")[0]}>
              <div className={`${g.cls.split(" ")[1]} overflow-hidden bg-cream-line`}>
                <img src={g.src} alt={x.gallery[i]} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>

        {/* 6 deneyim, 3×2 editoryal ızgara */}
        <ul className="mt-24 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-16">
          {x.items.map((it, i) => (
            <Reveal as="li" key={i} delay={(i % 3) * 100} className="border-t border-cream-line pt-6">
              <p className="font-display text-xl text-ink-mute">0{i + 1}</p>
              <h3 className="mt-4 font-display text-[clamp(1.7rem,2.2vw,2rem)] leading-tight tracking-tight text-ink">{it.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-[1.7] text-ink-soft">{it.text}</p>
            </Reveal>
          ))}
        </ul>

        {/* Deneyim bölümünün altında: misafirleri yormayan ince turizmlink bağlantısı */}
        <div className="mt-24 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-cream-line pt-8">
          <p className="text-[0.95rem] text-ink-soft">{x.share}</p>
          <TurizmlinkNavButton />
        </div>
      </div>
    </section>
  );
}
