import { useLang } from "../i18n/LanguageContext";
import BrandText from "./BrandText";

const brandLogos = ["/brand/alt/terra-di-datca.png", "/brand/alt/yogga-mia.png", "/brand/alt/italyan.png"];

/** SSS'nin hemen altında, footer'dan önce: Casa di Datça ailesi logoları */
export default function FamilyLogos() {
  const { t } = useLang();
  const x = t.experience;
  return (
    <section aria-label={x.family} className="bg-cream-sand pb-24 sm:pb-32">
      <div className="container-x border-t border-cream-line pt-12">
        <p className="label text-ink-soft"><BrandText text={x.family} /></p>
        <ul className="mt-8 grid grid-cols-1 items-center gap-8 sm:grid-cols-3 sm:gap-10">
          {brandLogos.map((src, i) => (
            <li key={src} className="flex justify-center bg-cream/70 px-6 py-8">
              <img src={src} alt={x.brands[i]} loading="lazy" className="h-24 w-auto sm:h-28" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
