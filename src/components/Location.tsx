import { Fragment } from "react";
import { ArrowRight, AudioLines, CalendarRange, Wind } from "lucide-react";
import Reveal from "./Reveal";
import BrandText from "./BrandText";
import { useLang } from "../i18n/LanguageContext";
import { siteConfig } from "../config/siteConfig";
import { openWhatsApp } from "../lib/whatsapp";

// Süreler örnek/yaklaşıktır — otel sahibi tarafından doğrulanmalı (metinler: i18n/translations.ts).

const featureIcons = [CalendarRange, Wind, AudioLines];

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
 * (başlık, proje anlatımı, 3 özellik kartı, CTA); altında konum ve mesafeler.
 */
export default function Location() {
  const { t } = useLang();
  const l = t.location;
  const g = t.guide;
  return (
    <section id="seyahat-rehberi" className="farm-bg farm-bg-left scroll-mt-20 border-t border-cream-line py-28 sm:py-40">
      <div className="container-x">
        {/* inciler.ai vitrini */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="label text-ink-soft"><BrandText text={g.label} /></p>
            <Reveal as="h2" className="mt-8 font-display text-[clamp(2.8rem,5vw,5.4rem)] leading-[0.98] tracking-tightest text-ink">
              {g.title1}
              <br />
              <em className="text-olive">{g.title2}</em>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-[1.05rem] leading-[1.75] text-ink-soft">
              <Rich text={g.text} />
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {g.features.map((f, i) => {
            const Icon = featureIcons[i];
            return (
              <Reveal as="li" key={f} delay={i * 100} className="flex flex-col gap-6 rounded-2xl border border-olive-forest/20 bg-cream-sand/70 p-6 sm:p-7">
                <span className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-olive-forest text-cream">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="font-display text-xl text-ink-mute">0{i + 1}</span>
                </span>
                <span className="font-display text-[1.55rem] leading-[1.15] tracking-tight text-ink">{f}</span>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => openWhatsApp(g.askMsg, siteConfig.incilerWhatsappNumber)}
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-badge-terracotta px-6 py-4 text-left text-[0.95rem] font-medium text-cream shadow-[0_8px_20px_-8px_rgba(131,57,31,0.7)] transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-badge-terracotta-dark active:translate-y-0 active:scale-[0.97]"
          >
            {g.cta}
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
          </button>
        </div>

        {/* konum ve mesafeler */}
        <div className="mt-28 grid gap-12 border-t border-cream-line pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="label text-ink-soft">{g.locLabel}</p>
            <h3 className="mt-6 font-display text-[clamp(2.4rem,4vw,4.2rem)] leading-[0.98] tracking-tightest text-ink">
              {l.title1} <em className="text-olive">{l.title2}</em>
            </h3>
            <p className="mt-8 max-w-md text-[1.05rem] leading-[1.7] text-ink-soft">{l.text}</p>
          </div>
          <ul className="self-end lg:col-span-6 lg:col-start-7">
            {l.distances.map((d) => (
              <li key={d.place} className="flex items-baseline justify-between gap-6 border-b border-cream-line py-5">
                <span className="text-[1.02rem] text-ink">{d.place}</span>
                <span className="font-display text-[clamp(2rem,3vw,3rem)] leading-none text-olive">{d.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
