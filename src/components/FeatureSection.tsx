import { ArrowRight } from "lucide-react";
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
 * açıklama ve inciler.ai sohbetini ilgili mesajla açan terakota düğme.
 */
export default function FeatureSection({ id, label, title1, title2, text, cta, askMsg, img, alt, flip, tone = "cream" }: Props) {
  return (
    <section id={id} className={`farm-bg ${flip ? "" : "farm-bg-left"} scroll-mt-20 py-28 sm:py-40 ${tone === "sand" ? "bg-cream-sand" : ""}`}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : "lg:col-start-1"}`}>
          <div className="aspect-[4/3] overflow-hidden bg-cream-line lg:aspect-[3/2]">
            <img src={img} alt={alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1 lg:pr-6" : "lg:col-start-8 lg:pl-6"}`}>
          <p className="label text-ink-soft"><BrandText text={label} /></p>
          <Reveal as="h2" className="mt-8 font-display text-[clamp(2.8rem,4.6vw,4.8rem)] leading-[0.98] tracking-tightest text-ink">
            {title1}
            <br />
            <em className="text-olive">{title2}</em>
          </Reveal>
          <p className="mt-8 text-[1.05rem] leading-[1.75] text-ink-soft">{text}</p>
          <button
            type="button"
            onClick={() => openWhatsApp(askMsg)}
            className="focus-ring mt-10 inline-flex items-center gap-2 rounded-lg bg-badge-terracotta px-5 py-3.5 text-left text-[0.9rem] font-medium text-cream shadow-[0_8px_20px_-8px_rgba(131,57,31,0.7)] transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-badge-terracotta-dark active:translate-y-0 active:scale-[0.97]"
          >
            {cta}
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
