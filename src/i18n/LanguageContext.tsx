import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { LANGS, LOCALES, translations, type Dict, type Lang } from "./translations";

const KEY = "cdd:lang";

/** Önce ziyaretçinin seçimi, yoksa tarayıcı dili, o da desteklenmiyorsa Türkçe */
function initialLang(): Lang {
  if (typeof window === "undefined") return "tr"; // derleme sırasında hazır HTML Türkçe üretilir
  try {
    const saved = window.localStorage.getItem(KEY) as Lang | null;
    if (saved && LANGS.includes(saved)) return saved;
  } catch {
    /* depolama kapalı olabilir */
  }
  const nav = (navigator.languages ?? [navigator.language]).map((l) => l.slice(0, 2).toLowerCase());
  return (nav.find((l) => (LANGS as readonly string[]).includes(l)) as Lang | undefined) ?? "tr";
}

type Ctx = { lang: Lang; t: Dict; locale: string; setLang: (l: Lang) => void };

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(l: Lang) {
    setLangState(l);
    try {
      window.localStorage.setItem(KEY, l);
    } catch {
      /* yalnızca bu ziyarette geçerli olur */
    }
  }

  return <LanguageContext.Provider value={{ lang, t: translations[lang], locale: LOCALES[lang], setLang }}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  const c = useContext(LanguageContext);
  if (!c) throw new Error("useLang must be used inside LanguageProvider");
  return c;
}
