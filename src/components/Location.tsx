import { Fragment } from "react";
import Reveal from "./Reveal";
import BrandText from "./BrandText";
import { useLang } from "../i18n/LanguageContext";
import { siteConfig } from "../config/siteConfig";
import { openWhatsApp } from "../lib/whatsapp";

// Süreler örnek/yaklaşıktır — otel sahibi tarafından doğrulanmalı (metinler: i18n/translations.ts).

/** "**kalın**" işaretli metni <strong> ile yazar */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

/**
 * 06 — Seyahat Rehberi (powered by inciler.ai): inciler.ai'yi merkeze alan editoryal vitrin
 * (başlık, proje anlatımı, 3 özellik satırı, CTA); altında konum ve mesafeler.
 */
export default function Location() {
  const { t } = useLang();
  const l = t.location;
  const g = t.guide;
  return (
    <section id="seyahat-rehberi" className="farm-bg scroll-mt-20 border-t border-cream-line py-28 sm:py-40">
      <div className="container-x">
        {/* inciler.ai vitrini */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="label text-ink-soft"><BrandText text={g.label} /></p>
            <Reveal as="h2" className="mt-8 font-display text-[clamp(2.8rem,5vw,5.4rem)] leading-[0.98] tracking-tightest text-ink">
              {g.title1}
              <br />
              <em>{g.title2}</em>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-[1.05rem] leading-[1.75] text-ink-soft">
              <Rich text={g.text} />
            </p>
          </div>
        </div>

        <ul className="mt-16 grid border-t border-ink/15 sm:grid-cols-3">
          {g.features.map((f, i) => (
            <li key={f} className={`py-8 font-display text-[1.55rem] leading-[1.2] tracking-tight text-ink sm:pr-8 ${i > 0 ? "border-t border-ink/15 sm:border-l sm:border-t-0 sm:pl-8" : ""}`}>
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => openWhatsApp(g.askMsg, siteConfig.incilerWhatsappNumber)}
            className="focus-ring inline-flex items-center rounded-[3px] bg-olive-deep px-6 py-4 text-left text-[0.92rem] font-medium text-cream transition-colors duration-300 hover:bg-ink"
          >
            {g.cta}
          </button>
        </div>

        {/* konum ve mesafeler */}
        <div className="mt-28 grid gap-12 border-t border-cream-line pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="label text-ink-soft">{g.locLabel}</p>
            <h3 className="mt-6 font-display text-[clamp(2.4rem,4vw,4.2rem)] leading-[0.98] tracking-tightest text-ink">
              {l.title1} <em>{l.title2}</em>
            </h3>
            <p className="mt-8 max-w-md text-[1.05rem] leading-[1.7] text-ink-soft">{l.text}</p>
          </div>
          <ul className="self-end lg:col-span-6 lg:col-start-7">
            {l.distances.map((d) => (
              <li key={d.place} className="flex items-baseline justify-between gap-6 border-b border-cream-line py-5">
                <span className="text-[1.02rem] text-ink">{d.place}</span>
                <span className="font-display text-[clamp(2rem,3vw,3rem)] leading-none text-ink">{d.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
