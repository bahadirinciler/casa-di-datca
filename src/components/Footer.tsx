import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";
import { waLink } from "../lib/whatsapp";

const footLink =
  "focus-ring rounded-sm text-[0.95rem] leading-[1.7] text-cream/75 transition-opacity duration-200 hover:text-cream active:opacity-60";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer id="iletisim" className="bg-olive-deep pb-32 pt-24 text-cream sm:pb-16">
      <div className="container-x">
        <p className="font-display text-[clamp(3rem,7vw,7rem)] leading-none tracking-tightest">
          Casa di <em className="text-olive-mist">Datça</em>
        </p>

        <div className="mt-20 grid gap-12 border-t border-cream/15 pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="label mb-5 text-cream/50">{t.footer.address}</h2>
            <address className="not-italic">
              <p className="text-[0.95rem] leading-[1.7] text-cream/75">{siteConfig.address}</p>
              <p className="mt-2 text-[0.95rem] text-cream/50">{t.footer.season}: {t.season}</p>
            </address>
          </div>

          <div className="lg:col-span-3">
            <h2 className="label mb-5 text-cream/50">{t.footer.contact}</h2>
            <ul className="space-y-2">
              <li>
                <a href={siteConfig.phoneHref} className={footLink}>
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={waLink(t.wa.default)} target="_blank" rel="noopener noreferrer" className={footLink}>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h2 className="label mb-5 text-cream/50">{t.footer.ecosystem}</h2>
            <ul className="space-y-2">
              <li>
                <a href={siteConfig.incilerAiUrl} target="_blank" rel="noopener noreferrer" className={footLink}>
                  {t.footer.inciler}
                  <ArrowUpRight className="ml-1 inline-block h-3 w-3 align-[-1px]" aria-hidden />
                </a>
              </li>
              <li>
                <a href={siteConfig.turizmlinkUrl} target="_blank" rel="noopener noreferrer" className={footLink}>
                  {t.footer.turizmlink}
                  <ArrowUpRight className="ml-1 inline-block h-3 w-3 align-[-1px]" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Casa di Datça · {siteConfig.legal.company}</p>
          <a
            href={siteConfig.legal.href}
            className="focus-ring self-start rounded-sm text-[0.8rem] text-cream/70 underline decoration-cream/30 underline-offset-[3px] transition-opacity duration-200 hover:text-cream active:opacity-60"
          >
            {t.legal.footer}
          </a>
        </div>
      </div>
    </footer>
  );
}
