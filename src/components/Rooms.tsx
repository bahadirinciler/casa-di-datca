import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { useLang } from "../i18n/LanguageContext";
import { rooms } from "../data/rooms";
import { roomHref } from "../lib/roomRoute";

/**
 * 02 — Odalar • İtalya Koleksiyonu: solda yapışkan dikey görsel, sağda Romen rakamlı liste.
 * Üzerine gelince soldaki görsel o odaya geçer; tıklayınca oda sayfası (RoomDetailView) açılır.
 * Mobilde her odanın görseli listede kendi satırında görünür. Veriler: src/data/rooms.ts
 */
export default function Rooms() {
  const { t, lang } = useLang();
  const [active, setActive] = useState(rooms[0].id);

  return (
    <section id="odalar" className="farm-bg farm-bg-left scroll-mt-20 bg-cream-sand py-28 sm:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative aspect-[4/5] overflow-hidden bg-cream-line lg:sticky lg:top-28">
            {rooms.map((r) => {
              const on = active === r.id;
              const cls = `absolute inset-0 h-full w-full transition-[opacity,transform] duration-700 ease-soft ${on ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`;
              return r.cover ? (
                <img key={r.id} src={r.cover} alt={t.rooms.alt(r.name)} loading="lazy" className={`${cls} object-cover`} />
              ) : (
                <div key={r.id} className={`${cls} grid place-items-center bg-cream-line text-center`} aria-hidden={!on}>
                  <div>
                    <p className="font-display text-[3.5rem] leading-none text-olive">{r.romanNumeral}</p>
                    <p className="mt-4 font-display text-[2.4rem] leading-none text-ink">{r.name}</p>
                    <p className="label mt-6 text-ink-soft">{t.rooms.soon}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="label text-ink-soft">{t.rooms.label}</p>
          <Reveal as="h2" className="mt-8 font-display text-[clamp(3.2rem,6vw,6.6rem)] leading-[0.95] tracking-tightest text-ink">
            {t.rooms.title1}
            <br />
            <em className="text-olive">{t.rooms.title2}</em>
          </Reveal>

          <ul className="mt-16 border-t border-cream-line">
            {rooms.map((r) => (
              <li key={r.id} className="border-b border-cream-line">
                <a
                  href={roomHref(r.slug)}
                  onMouseEnter={() => setActive(r.id)}
                  onFocus={() => setActive(r.id)}
                  aria-label={t.rooms.openAria(r.name)}
                  className="focus-ring group grid w-full grid-cols-[3rem_1fr] gap-x-4 py-7 text-left transition-opacity active:opacity-70 sm:grid-cols-[5rem_1fr_auto] lg:grid-cols-[3.5rem_1fr_auto] lg:py-4"
                >
                  <span className={`font-display text-2xl transition-colors lg:text-xl ${active === r.id ? "text-olive" : "text-ink-mute"}`}>{r.romanNumeral}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-[clamp(2.1rem,3.2vw,3.2rem)] leading-none tracking-tight text-ink transition-transform lg:text-[clamp(1.6rem,2.1vw,2.2rem)] duration-500 ease-soft group-hover:translate-x-1.5">
                      {r.name}
                    </span>
                    <span className="mt-3 block max-w-md text-[0.98rem] leading-[1.7] text-ink-soft lg:mt-1.5 lg:max-w-xl lg:text-[0.9rem] lg:leading-[1.55]">{r.shortDesc[lang]}</span>
                    {r.cover && <img src={r.cover} alt="" loading="lazy" className="mt-5 aspect-[16/10] w-full max-w-sm object-cover lg:hidden" />}
                  </span>
                  <span className="col-start-2 mt-4 flex items-end justify-between gap-4 sm:col-start-3 sm:row-start-1 sm:mt-0 sm:flex-col sm:items-end">
                    <span className="label pt-2 text-ink-soft">{r.capacity ? t.rooms.people(r.capacity) : ""}</span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-olive-forest">
                      {t.rooms.explore}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-spring group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
