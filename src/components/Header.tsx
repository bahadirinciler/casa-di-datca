import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";
import { LANGS } from "../i18n/translations";

/** TR | EN | IT | RU dil seçici; seçim tarayıcıda hatırlanır */
function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.nav.lang} className={`flex items-center ${className}`}>
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span aria-hidden className="mx-1 h-3 w-px bg-ink/20 sm:mx-1.5" />}
          <button
            type="button"
            lang={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`focus-ring rounded-sm px-1 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-opacity duration-200 hover:opacity-100 active:opacity-50 sm:text-[0.7rem] ${
              lang === l ? "text-olive-forest opacity-100" : "text-ink-soft opacity-60"
            }`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}

const ext = (external?: boolean) => (external ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** İnce çerçeveli, otel misafirlerini yormayan kalıcı turizmlink bağlantısı */
export function TurizmlinkNavButton({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const { t } = useLang();
  const c =
    tone === "light"
      ? "border-cream/35 text-cream hover:border-cream/70 hover:bg-cream/10 [&_.muted]:text-cream/65 [&_.bar]:bg-cream/30"
      : "border-ink/20 text-ink hover:border-olive hover:bg-olive/5 [&_.muted]:text-ink-mute [&_.bar]:bg-ink/15";
  return (
    <a
      href={siteConfig.turizmlinkUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`focus-ring inline-flex items-center gap-2 whitespace-nowrap border px-3.5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] transition-[transform,opacity] duration-300 ease-spring hover:-translate-y-px active:translate-y-0 active:scale-[0.97] ${c} ${className}`}
    >
      <span className="muted">{t.badge.creators}</span>
      <span aria-hidden className="bar h-3 w-px" />
      turizmlink.com
      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden />
    </a>
  );
}

export default function Header() {
  const { t } = useLang();
  // 7 başlık, sayfadaki bölüm sırasıyla aynı (kampanyalar hero'daki inciler.ai kutusunda)
  const links: { href: string; label: string; sub?: string; lang?: string; external?: boolean; onClick?: () => void }[] = [
    { href: "#hikayemiz", label: t.nav.story },
    { href: "#odalar", label: t.nav.rooms },
    { href: "#deneyim", label: t.nav.experience },
    { href: "#terra-di-datca", label: t.nav.terra, sub: t.nav.terraSub, lang: "it" },
    { href: "#yogga-mia", label: t.nav.yogga, sub: t.nav.yoggaSub, lang: "it" },
    { href: "#seyahat-rehberi", label: t.nav.guide, sub: "inciler.ai" },
    { href: "#sss", label: t.nav.faq },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // üst bant her zaman krem zeminde (logo koyu); kaydırınca yalnızca incelir
  const solid = true;
  const text = solid ? "text-ink" : "text-cream";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,box-shadow] duration-500 ${
        scrolled ? "bg-cream/95 shadow-[0_1px_0_rgba(28,27,20,0.08)] backdrop-blur" : "bg-cream"
      }`}
    >
      <div className={`container-x flex items-center justify-between gap-6 xl:grid xl:px-10 min-[1440px]:px-24 xl:grid-cols-[1fr_auto_1fr] transition-[height] duration-500 ${scrolled ? "h-16 lg:h-20" : "h-20 lg:h-28"}`}>
        <a href="#top" aria-label={t.nav.home} className="focus-ring shrink-0 transition-opacity hover:opacity-75 active:opacity-60">
          {/* orijinal logo; fotoğraf üzerindeyken beyaza çevrilir */}
          <img
            src="/brand/casa-logo.png"
            alt="Casa di Datça"
            width={1340}
            height={420}
            className={`w-auto max-w-none transition-[filter,height] duration-500 ${scrolled ? "h-11 lg:h-14" : "h-12 lg:h-[4.5rem]"}`}
          />
        </a>

        <nav aria-label={t.nav.main} className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...ext(l.external)}
              onClick={(e) => {
                if (!l.onClick) return;
                e.preventDefault();
                l.onClick();
              }}
              className={`label focus-ring relative inline-flex whitespace-nowrap !text-[11px] !tracking-[0.16em] flex-col items-center transition-opacity duration-200 hover:opacity-60 active:opacity-40 ${solid ? "text-ink-soft" : "text-cream/90"}`}
            >
              {l.lang ? <span lang={l.lang}>{l.label}</span> : l.label}
              {l.sub && (
                <>
                  <span className="absolute top-full mt-1 whitespace-nowrap font-sans text-[0.68rem] font-medium normal-case tracking-[0.08em] opacity-70">
                    {l.sub}
                  </span>
                  {/* görünmez kopya: alt başlık etiketten genişse linkin genişliğini ona göre ayırır (komşularla çakışmasın) */}
                  <span aria-hidden className="invisible h-0 overflow-hidden whitespace-nowrap font-sans text-[0.68rem] font-medium normal-case tracking-[0.08em]">
                    {l.sub}
                  </span>
                </>
              )}
            </a>
          ))}
        </nav>


        <div className="flex items-center gap-2 xl:justify-self-end">
          <LangSwitch />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobil-menu"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          className={`focus-ring grid h-10 w-10 place-items-center transition-[transform,opacity] hover:opacity-70 active:scale-90 xl:hidden ${text}`}
        >
          {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
        </div>
      </div>

      {open && (
        <nav id="mobil-menu" aria-label={t.nav.mobile} className="container-x border-t border-cream-line bg-cream pb-8 pt-4 xl:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-cream-line">
                <a
                  href={l.href}
                  {...ext(l.external)}
                  onClick={(e) => {
                    setOpen(false);
                    if (!l.onClick) return;
                    e.preventDefault();
                    l.onClick();
                  }} className="focus-ring flex items-baseline gap-3 py-4 font-display text-3xl text-ink active:opacity-60">
                  {l.lang ? <span lang={l.lang}>{l.label}</span> : l.label}
                  {l.sub && <span className="font-sans text-sm text-ink-mute">{l.sub}</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
