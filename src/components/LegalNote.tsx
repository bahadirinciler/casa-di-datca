import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";

/**
 * Katmanlı aydınlatma notu (KVKK): yapay zekâ asistanının bulunduğu her yerde, küçük ve sakin.
 * Bağlantı KVKK sayfasını yeni sekmede açar ki sohbet kaybolmasın.
 */
export default function LegalNote({ className = "", linkClassName = "" }: { className?: string; linkClassName?: string }) {
  const { t } = useLang();
  const l = t.legal;
  return (
    <p className={`text-[0.68rem] leading-[1.5] ${className}`}>
      {l.noteA}
      <a
        href={siteConfig.legal.href}
        target="_blank"
        rel="noopener"
        className={`focus-ring rounded-sm underline underline-offset-2 transition-opacity duration-200 hover:opacity-70 active:opacity-50 ${linkClassName}`}
      >
        {l.noteLink}
      </a>
      {l.noteB}
    </p>
  );
}
