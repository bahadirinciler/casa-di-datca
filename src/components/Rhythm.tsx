import Reveal from "./Reveal";
import { useLang } from "../i18n/LanguageContext";

/** 03 — Ritim: koyu zeytin bant, tek büyük cümle */
export default function Rhythm() {
  const { t } = useLang();
  return (
    <section className="bg-olive-deep py-28 text-cream sm:py-44">
      <div className="container-x">
        <p className="label text-cream/60">{t.rhythm.label}</p>
        <Reveal as="p" className="mt-10 max-w-6xl font-display text-[clamp(3rem,6.2vw,6.8rem)] leading-[1.02] tracking-tightest">
          {t.rhythm.a.trim()}
        </Reveal>
        {/* ikinci cümle: daha küçük, sağa yaslı italik; üstteki ana cümleden ayrışır */}
        <Reveal as="p" delay={150} className="ml-auto mt-10 max-w-3xl text-right font-display text-[clamp(1.8rem,3.2vw,3.4rem)] italic leading-[1.12] tracking-tight text-olive-mist sm:mt-14">
          {t.rhythm.b}
        </Reveal>
      </div>
    </section>
  );
}
