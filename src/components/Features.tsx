import FeatureSection from "./FeatureSection";
import { useLang } from "../i18n/LanguageContext";

/** 04 — Terra di Datça: butik restoran ve gastronomi (görsel: restoran / IMG_6695) */
export function TerraDiDatca() {
  const { t } = useLang();
  return <FeatureSection id="terra-di-datca" {...t.terra} img="/img/terra/restoran.jpg" tone="sand" />;
}

/** 05 — Yogga Mia: esenlik & yoga (görsel: ortak alan / IMG_6647) */
export function YoggaMia() {
  const { t } = useLang();
  return <FeatureSection id="yogga-mia" {...t.yogga} img="/img/yogga/salon.jpg" flip />;
}
