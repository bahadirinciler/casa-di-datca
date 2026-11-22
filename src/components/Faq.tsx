import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";

/** Metinler taslaktır; doğru bilgilerle güncellenecek (i18n/translations.ts). */

/** 07 — SSS: açılır-kapanır sorular (yerleşik <details>, klavye ile erişilebilir) */
export default function Faq() {
  const { t } = useLang();
  const f = t.faq;
  // "__ugc__" yer tutucusu: turizmlink.com bağlantılı cevap
  const faqs = f.items(t.season).map((it) => (it.q === "__ugc__" ? { q: f.ugcQ, a: "" } : it));
  return (
    <section id="sss" className="scroll-mt-20 bg-cream-sand py-28 sm:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="label text-ink-soft">{f.label}</p>
          <Reveal as="h2" className="mt-8 font-display text-[clamp(3rem,5.6vw,6rem)] leading-[0.95] tracking-tightest text-ink">
            {f.title1}
            <br />
            <em className="text-olive">{f.title2}</em>
          </Reveal>
        </div>

        <ul className="border-t border-cream-line lg:col-span-7 lg:col-start-6">
          {faqs.map((item) => (
            <li key={item.q} className="border-b border-cream-line">
              <details className="group">
                <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-6 py-7 transition-opacity hover:opacity-70 active:opacity-50 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-[clamp(1.5rem,2.2vw,2.1rem)] leading-tight tracking-tight text-ink">{item.q}</span>
                  <Plus className="h-5 w-5 shrink-0 text-olive transition-transform duration-300 ease-soft group-open:rotate-45" strokeWidth={1.5} aria-hidden />
                </summary>
                <p className="max-w-2xl pb-8 text-[1rem] leading-[1.7] text-ink-soft">
                  {item.q === f.ugcQ ? (
                    <>
                      {f.ugcBefore}
                      <a href={siteConfig.turizmlinkUrl} target="_blank" rel="noopener noreferrer" className="focus-ring text-olive underline underline-offset-4 hover:text-olive-hover active:opacity-60">
                        turizmlink.com
                      </a>
                      {f.ugcAfter}
                    </>
                  ) : (
                    item.a
                  )}
                </p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
