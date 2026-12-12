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

          <Reveal as="blockquote" className="my-16 max-w-3xl border-l border-ink/25 pl-6 sm:my-20 sm:pl-10">
            <p className="text-[0.95rem] text-ink-soft">{st.quoteIntro}</p>
            <p className="mt-3 font-display text-[clamp(1.8rem,2.8vw,2.8rem)] italic leading-[1.2] text-ink">{st.quote}</p>
          </Reveal>
          <Reveal as="p" className={body}>
            {st.closing}
          </Reveal>
          {/* imza: el yazısı */}
          <Reveal as="p" className="mt-8 font-script text-[2.6rem] leading-none text-ink">
            {st.sign}
          </Reveal>

          <dl className="mt-20 grid grid-cols-3 border-t border-ink/15 sm:mt-24">
            {statNumbers.map((n, i) => (
              <div key={n} className={`flex flex-col-reverse justify-end pt-8 ${i > 0 ? "border-l border-ink/15 pl-5 sm:pl-10" : ""}`}>
                <dt className="mt-3 text-[0.9rem] text-ink-soft">{st.stats[i]}</dt>
                <dd className="font-display text-[clamp(2.6rem,4.2vw,4rem)] leading-none text-ink">{n}</dd>
              </div>
            ))}
          </dl>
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
