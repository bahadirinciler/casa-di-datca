import Reveal from "./Reveal";
import { useLang } from "../i18n/LanguageContext";

const statNumbers = ["12", "10", "3"];

const body = "max-w-2xl text-[1.05rem] leading-[1.85] text-ink-soft sm:text-[1.12rem]";

/** 01 — Hikâyemiz: İnciler Ailesi'nin anlatımı, imza + üç rakam */
export default function House() {
  const { t } = useLang();
  const st = t.story;
  return (
    <section id="hikayemiz" className="farm-bg scroll-mt-20 py-28 sm:py-40">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <p className="label text-ink-soft lg:col-span-3">{st.label}</p>

        <div className="lg:col-span-9">
          <Reveal as="p" className="max-w-4xl font-display text-[clamp(1.9rem,3vw,3.1rem)] leading-[1.15] tracking-[-0.015em] text-ink">
            {st.lead1} <span className="text-ink-soft">{st.lead2}</span>
          </Reveal>
          <Reveal as="p" className={`${body} mt-8`}>
            {st.p1}
          </Reveal>
          <Reveal as="p" className={`${body} mt-8`}>
            {st.p2a}
            <em className="font-display text-[1.2em] leading-none text-ink">agriturismo</em>
            {st.p2b}
          </Reveal>
          <Reveal as="p" className={`${body} mt-8`}>
            {st.p3}
          </Reveal>

          <Reveal as="blockquote" className="mt-14 max-w-3xl">
            <p className="font-display text-[clamp(1.7rem,2.6vw,2.6rem)] italic leading-[1.2] text-olive">
              <span className="not-italic text-ink-soft">{st.quoteIntro}</span>
              {st.quote}
            </p>
          </Reveal>
          <Reveal as="p" className={`${body} mt-8`}>
            {st.closing}
          </Reveal>
          <Reveal as="p" className="mt-8 font-display text-[1.9rem] italic leading-none text-ink">
            {st.sign}
          </Reveal>

          <div className="mt-20 grid grid-cols-1 gap-12 border-t border-cream-line pt-14 sm:mt-24 sm:grid-cols-3">
            {statNumbers.map((n, i) => (
              <Reveal key={n} delay={i * 120}>
                <p className="font-display text-[clamp(4.5rem,7vw,7rem)] leading-none text-olive">{n}</p>
                <p className="label mt-6 text-ink-soft">{st.stats[i]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal className="container-x mt-24 sm:mt-32">
        <div className="aspect-[4/3] overflow-hidden bg-cream-line sm:aspect-[20/9]">
          <img src="img/hero-taskonak.jpg" alt={st.imgAlt} loading="lazy" className="h-full w-full object-cover" />
        </div>
      </Reveal>
    </section>
  );
}
