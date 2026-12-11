import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { kampanya, type Lang } from "../legal/kampanya";

const L = siteConfig.legal;
const LANGS: Lang[] = ["tr", "en", "ru"];
const HOME: Record<Lang, string> = { tr: "Ana sayfa", en: "Home", ru: "Главная" };
const KVKK: Record<Lang, string> = { tr: "KVKK Aydınlatma Metni", en: "Privacy notice (KVKK)", ru: "Уведомление KVKK" };

/** /kampanya/ — Eski Misafir Yılbaşı Kampanyası koşulları (menüde yok, noindex). Dil: ?lang=en | ru */
export default function KampanyaPage() {
  const [lang, setLang] = useState<Lang>("tr");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "ru") setLang(q);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const c = kampanya[lang];

  return (
    <>
      <header className="border-b border-cream-line bg-cream">
        <div className="container-x flex h-20 items-center justify-between gap-4 lg:h-24">
          <a href="../" aria-label="Casa di Datça" className="focus-ring shrink-0 rounded-sm transition-opacity duration-200 hover:opacity-75 active:opacity-60">
            <img src="../brand/casa-logo.png" alt="Casa di Datça" width={1340} height={420} className="h-10 w-auto lg:h-14" />
          </a>
          <div className="flex items-center gap-1 sm:gap-3">
            <div role="group" aria-label="Dil / Language" className="flex rounded-full border border-cream-line p-0.5">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`focus-ring rounded-full px-2.5 py-1 text-[0.78rem] font-medium uppercase transition-colors duration-200 ${
                    lang === l ? "bg-ink text-cream" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a
              href="../"
              className="focus-ring group hidden items-center gap-2 rounded-full px-3 py-2 text-[0.85rem] font-medium text-ink-soft transition-[transform] duration-200 ease-spring hover:text-ink active:scale-95 sm:inline-flex"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" strokeWidth={1.75} aria-hidden />
              {HOME[lang]}
            </a>
          </div>
        </div>
      </header>

      <main className="farm-bg container-x pb-28 pt-16 sm:pt-24">
        <div className="max-w-3xl">
          <p className="label text-ink-soft">{c.label}</p>
          <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.04] tracking-tightest text-ink">{c.title}</h1>
          <p className="mt-5 text-[0.85rem] text-ink-mute">{c.updated}</p>
          <p className="mt-10 text-[1.08rem] leading-[1.75] text-ink-soft">{c.intro}</p>

          {c.sections.map((s, i) => (
            <section key={s.title} className="border-t border-cream-line py-12 first-of-type:mt-12">
              <p className="font-display text-xl text-ink-mute">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight tracking-tight text-ink">{s.title}</h2>
              <ul className="mt-6 space-y-3 text-[1rem] leading-[1.75] text-ink-soft">
                {s.items.map((it, j) => (
                  <li key={j} className="relative pl-5 before:absolute before:left-0 before:top-[0.85em] before:h-px before:w-2.5 before:bg-olive/50">
                    {it}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <p className="border-t border-cream-line pt-10 text-[0.9rem] leading-[1.7] text-ink-mute">
            {c.contact}
            <br />
            <a
              href={`../${L.href}`}
              className="focus-ring rounded-sm text-olive underline decoration-olive/40 underline-offset-[3px] transition-opacity duration-200 hover:opacity-75"
            >
              {KVKK[lang]}
            </a>
          </p>
        </div>
      </main>

      <footer className="bg-olive-deep py-14 text-cream">
        <div className="container-x flex flex-col gap-4 text-[0.9rem] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {L.company} · {L.brand}
          </p>
          <a href={`mailto:${L.email}`} className="focus-ring rounded-sm transition-opacity duration-200 hover:text-cream active:opacity-60">
            {L.email}
          </a>
        </div>
      </footer>
    </>
  );
}
