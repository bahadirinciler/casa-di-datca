import Reveal from "./Reveal";
import BrandText from "./BrandText";
import { openWhatsApp } from "../lib/whatsapp";

type Props = {
  id: string;
  label: string;
  title1: string;
  title2: string;
  text: string;
  cta: string;
  askMsg: string;
  img: string;
  alt: string;
  /** görsel sağda mı (varsayılan solda) */
  flip?: boolean;
  /** koyu zemin varyantı */
  tone?: "cream" | "sand";
};

/**
 * Editoryal tanıtım bölümü (Terra di Datça, Yoga Mia): büyük görsel + etiket, iki satırlık serif başlık,
 * açıklama ve WhatsApp'ta ilgili mesajı açan koyu zeytin düğme.
 */
export default function FeatureSection({ id, label, title1, title2, text, cta, askMsg, img, alt, flip, tone = "cream" }: Props) {
  return (
    <section id={id} className={`farm-bg scroll-mt-20 py-28 sm:py-40 ${tone === "sand" ? "bg-cream-sand" : ""}`}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : "lg:col-start-1"}`}>
          <div className="aspect-[4/3] overflow-hidden bg-cream-line lg:aspect-[5/4]">
            <img src={img} alt={alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1 lg:pr-6" : "lg:col-start-8 lg:pl-6"}`}>
          <p className="label text-ink-soft"><BrandText text={label} /></p>
          <Reveal as="h2" className="mt-8 font-display text-[clamp(2.8rem,4.6vw,4.8rem)] leading-[0.98] tracking-tightest text-ink">
            {title1}
            <br />
            <em>{title2}</em>
          </Reveal>
          <p className="mt-8 text-[1.05rem] leading-[1.75] text-ink-soft">{text}</p>
          <button
            type="button"
            onClick={() => openWhatsApp(askMsg)}
            className="focus-ring mt-10 inline-flex items-center rounded-[3px] bg-olive-deep px-6 py-4 text-left text-[0.92rem] font-medium text-cream transition-colors duration-300 hover:bg-ink"
          >
            {cta}
          </button>
        </div>
      </div>
    </section>
  );
}
