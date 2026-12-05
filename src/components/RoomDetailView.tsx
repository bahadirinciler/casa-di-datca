import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BedDouble, BedSingle, ChevronLeft, ChevronRight, Compass, Sofa } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import { rooms, type Room } from "../data/rooms";
import { closeRoom, useRoomSlug } from "../lib/roomRoute";
import { openWhatsApp } from "../lib/whatsapp";

type Tab = "photos" | "video" | "tour";

const isFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

/** Fotoğraf geçiş galerisi: oklar, klavye (← →) ve küçük resimler */
function Gallery({ room }: { room: Room }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const n = room.images.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
    };
    if (n > 1) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);

  if (!n)
    return (
      <div className="grid h-full place-items-center bg-cream-sand text-center">
        <div>
          <p className="font-display text-[3rem] leading-none text-olive">{room.romanNumeral}</p>
          <p className="mt-4 text-[0.95rem] text-ink-soft">{t.rooms.noPhotos}</p>
        </div>
      </div>
    );

  const arrow =
    "focus-ring absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-ink shadow-floating backdrop-blur transition-[transform] duration-200 ease-spring hover:scale-105 active:scale-95";

  return (
    <div className="relative h-full">
      {room.images.map((src, k) => (
        <img
          key={src}
          src={src}
          alt={`${t.rooms.alt(room.name)} — ${t.rooms.photoN(k + 1, n)}`}
          loading={k === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-soft ${k === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={k !== i}
        />
      ))}
      {n > 1 && (
        <>
          <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label={t.rooms.prev} className={`${arrow} left-3 sm:left-5`}>
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => setI((i + 1) % n)} aria-label={t.rooms.next} className={`${arrow} right-3 sm:right-5`}>
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2 sm:bottom-5">
            {room.images.map((src, k) => (
              <button
                key={src}
                type="button"
                onClick={() => setI(k)}
                aria-label={t.rooms.photoN(k + 1, n)}
                aria-current={k === i}
                className="focus-ring group grid h-6 w-6 place-items-center rounded-full"
              >
                <span className={`h-1.5 rounded-full bg-cream transition-[transform,opacity] duration-300 ${k === i ? "w-1.5 scale-x-[3] opacity-100" : "w-1.5 opacity-60 group-hover:opacity-90"}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ComingSoon({ text }: { text: string }) {
  return (
    <div className="grid h-full place-items-center bg-olive-deep px-6 text-center text-cream">
      <div>
        <Compass className="mx-auto h-9 w-9 text-olive-mist" strokeWidth={1.25} aria-hidden />
        <p className="mt-5 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight">{text}</p>
      </div>
    </div>
  );
}

/**
 * Oda sayfası (#oda/<slug>): tam ekran editoryal görünüm.
 * Üstte 3 sekmeli medya (Fotoğraflar · Video Tur · 360° Sanal Tur — Kuula), altta hikâye + teknik bilgiler ve inciler.ai butonu.
 */
export default function RoomDetailView() {
  const slug = useRoomSlug();
  const { t, lang } = useLang();
  const room = rooms.find((r) => r.slug === slug);
  const [tab, setTab] = useState<Tab>("photos");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTab("photos");
    scroller.current?.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!room) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRoom();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [room]);

  if (!room) return null;

  const r = t.rooms;
  const idx = rooms.indexOf(room);
  const nextRoom = rooms[(idx + 1) % rooms.length];
  const tabs: { id: Tab; label: string }[] = [
    { id: "photos", label: r.tabs.photos },
    ...(room.videoUrl ? [{ id: "video" as Tab, label: r.tabs.video }] : []),
    // 360° sekmesi yalnızca odanın Kuula bağlantısı girilince görünür
    ...(room.kuulaEmbedUrl ? [{ id: "tour" as Tab, label: r.tabs.tour }] : []),
  ];

  const specs = [
    room.view && { k: r.view, v: room.view[lang] },
    room.outdoor && { k: r.outdoor, v: room.outdoor[lang] },
    { k: r.inRoom, v: room.extras ? `${r.inRoomBase} · ${room.extras[lang]}` : r.inRoomBase },
  ].filter(Boolean) as { k: string; v: string }[];

  function ask() {
    const msg = r.askMsg(room!.name);
    openWhatsApp(msg);
  }

  return (
    <div
      ref={scroller}
      role="dialog"
      aria-modal="true"
      aria-label={`${room.romanNumeral} ${room.name}`}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-cream"
    >
      {/* üst çubuk */}
      <div className="sticky top-0 z-10 border-b border-cream-line bg-cream/95 backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <button
            type="button"
            onClick={closeRoom}
            className="focus-ring inline-flex items-center gap-2 rounded-sm text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-soft transition-opacity hover:opacity-70 active:opacity-50"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            {r.back}
          </button>
          <p className="truncate font-display text-[1.35rem] leading-none text-ink">
            <span className="text-olive">{room.romanNumeral}</span> {room.name}
          </p>
        </div>
      </div>

      <div className="container-x pb-28 pt-8 sm:pt-12">
        <p className="label text-ink-soft">{r.label}</p>
        <h1 className="mt-4 font-display text-[clamp(3.2rem,7vw,7rem)] leading-[0.95] tracking-tightest text-ink">
          <span className="text-olive">{room.romanNumeral}</span> {room.name}
        </h1>

        {/* medya sekmeleri */}
        <div role="tablist" aria-label={room.name} className="mt-10 flex gap-6 border-b border-cream-line">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              role="tab"
              aria-selected={tab === tb.id}
              onClick={() => setTab(tb.id)}
              className={`focus-ring relative -mb-px whitespace-nowrap border-b-2 pb-3 text-[0.74rem] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-100 active:opacity-60 ${
                tab === tb.id ? "border-olive-forest text-ink" : "border-transparent text-ink-soft opacity-70"
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-6 aspect-[4/5] overflow-hidden bg-cream-line sm:aspect-[16/9] lg:aspect-[2.2/1]">
          {tab === "photos" && <Gallery room={room} />}
          {tab === "video" &&
            room.videoUrl &&
            (isFile(room.videoUrl) ? (
              <video src={room.videoUrl} controls playsInline className="h-full w-full bg-ink object-contain" />
            ) : (
              <iframe src={room.videoUrl} title={r.videoTitle(room.name)} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full border-0" />
            ))}
          {tab === "tour" &&
            (room.kuulaEmbedUrl ? (
              <iframe
                src={room.kuulaEmbedUrl}
                title={r.tourTitle(room.name)}
                allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
                allowFullScreen
                loading="lazy"
                className="h-full w-full border-0"
              />
            ) : (
              <ComingSoon text={r.tourSoon} />
            ))}
        </div>

        {/* hikâye + teknik bilgiler */}
        <div className="mt-16 grid gap-14 sm:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="label text-ink-soft">{r.storyTitle}</p>
            <p className="mt-6 font-display text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.2] tracking-[-0.01em] text-ink">{room.shortDesc[lang]}</p>
            <p className="mt-8 max-w-2xl text-[1.05rem] leading-[1.85] text-ink-soft sm:text-[1.1rem]">{room.story[lang]}</p>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="label text-ink-soft">{r.specsTitle}</p>
            <dl className="mt-6 border-t border-cream-line">
              {(room.sizeSqm || room.beds) && (
                <div className="flex items-baseline justify-between gap-6 border-b border-cream-line py-4">
                  <dt className="text-[0.8rem] uppercase tracking-[0.12em] text-ink-mute">{r.bed}</dt>
                  <dd className="flex flex-col items-end gap-1.5 text-right text-[0.98rem] text-ink">
                    {room.sizeSqm && <span>{room.sizeSqm} m²</span>}
                    {room.beds &&
                      (
                        [
                          [room.beds.double, BedDouble, room.beds.king ? r.beds.king : r.beds.double],
                          [room.beds.single, BedSingle, r.beds.single],
                          [room.beds.sofa, Sofa, r.beds.sofa],
                        ] as const
                      )
                        .filter(([n]) => n > 0)
                        .map(([n, Icon, label]) => (
                          <span key={label(1)} className="inline-flex items-center gap-2">
                            <Icon className="h-4 w-4 shrink-0 text-olive" strokeWidth={1.5} aria-hidden />
                            {label(n)}
                          </span>
                        ))}
                  </dd>
                </div>
              )}
              {specs.map((s) => (
                <div key={s.k} className="flex items-baseline justify-between gap-6 border-b border-cream-line py-4">
                  <dt className="text-[0.8rem] uppercase tracking-[0.12em] text-ink-mute">{s.k}</dt>
                  <dd className="text-right text-[0.98rem] text-ink">{s.v}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={ask}
              className="focus-ring mt-8 flex w-full items-center justify-between gap-3 rounded-xl bg-badge-terracotta px-5 py-4 text-left text-[0.95rem] font-medium leading-snug text-cream shadow-[0_10px_24px_-10px_rgba(131,57,31,0.7)] transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-badge-terracotta-dark active:translate-y-0 active:scale-[0.98]"
            >
              {r.cta}
              <ArrowRight className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden />
            </button>
          </aside>
        </div>

        {/* sonraki oda */}
        <a
          href={`#oda/${nextRoom.slug}`}
          className="focus-ring group mt-24 flex items-center justify-between gap-6 border-t border-cream-line pt-10 transition-opacity active:opacity-60"
        >
          <span>
            <span className="label block text-ink-soft">{nextRoom.romanNumeral}</span>
            <span className="mt-3 block font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-none text-ink transition-transform duration-500 ease-soft group-hover:translate-x-1.5">
              {nextRoom.name}
            </span>
          </span>
          <ArrowRight className="h-7 w-7 shrink-0 text-olive transition-transform duration-300 ease-spring group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
        </a>
      </div>
    </div>
  );
}
