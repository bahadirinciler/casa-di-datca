import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import LegalNote from "./LegalNote";
import { ArrowRight, Baby, CalendarCheck, CalendarDays, Users, X } from "lucide-react";
import { askInciler, detectTopic } from "../lib/inciler";
import { useLang } from "../i18n/LanguageContext";
import BrandText from "./BrandText";
import { siteConfig } from "../config/siteConfig";

const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const addDays = (s: string, n: number) => {
  const d = new Date(s + "T12:00:00");
  d.setDate(d.getDate() + n);
  return iso(d);
};
const fmtDate = (s: string, locale: string) => new Date(s + "T12:00:00").toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

const field =
  "focus-ring block h-10 w-full min-w-0 max-w-full cursor-pointer rounded-lg border border-cream-line bg-white px-3 text-[0.88rem] text-ink transition-[border-color] duration-200 hover:border-olive/50 [color-scheme:light] [&::-webkit-date-and-time-value]:min-h-[1.5em] [&::-webkit-date-and-time-value]:text-left";

function Field({ id, icon, label, children }: { id: string; icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 flex cursor-pointer items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-soft">
        <span className="text-olive-forest">{icon}</span>
        {label}
      </label>
      {children}
    </div>
  );
}

/** Takvim simgesiyle açılan kompakt tarih / misafir seçici */
function DatePopover({ onClose }: { onClose: () => void }) {
  const { t, locale } = useLang();
  const c = t.console;
  const today = iso(new Date());
  const [checkin, setCheckin] = useState(today);
  const [checkout, setCheckout] = useState(addDays(today, 1));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (ref.current && !ref.current.contains(t) && !t.closest("[data-date-toggle]")) onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    ref.current?.querySelector("input")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [onClose]);

  function submit(e: FormEvent) {
    e.preventDefault();
    e.stopPropagation();
    const text = c.availMsg(fmtDate(checkin, locale), fmtDate(checkout, locale), adults, children);
    askInciler({ text, topic: "availability", wa: text });
    onClose();
  }

  return (
    <form
      ref={ref}
      onSubmit={submit}
      aria-label={c.popAria}
      className="absolute inset-x-0 top-[calc(100%-3.25rem)] z-30 grid grid-cols-2 gap-x-2 gap-y-3 rounded-2xl border border-olive-forest/20 bg-cream p-4 shadow-floating sm:right-auto sm:w-[26rem]"
    >
      <div className="col-span-2 flex items-center justify-between">
        <p className="font-display text-[1.25rem] leading-none text-ink">{c.popTitle}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={c.popClose}
          className="focus-ring grid h-8 w-8 place-items-center rounded-full text-ink-mute transition-[transform] duration-200 hover:bg-cream-sand hover:text-ink active:scale-90"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      <Field id="ic-in" icon={<CalendarDays className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.checkin}>
        <input
          id="ic-in"
          type="date"
          required
          min={today}
          value={checkin}
          onChange={(e) => {
            setCheckin(e.target.value);
            if (checkout <= e.target.value) setCheckout(addDays(e.target.value, 1));
          }}
          className={`${field} appearance-none`}
        />
      </Field>
      <Field id="ic-out" icon={<CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.checkout}>
        <input id="ic-out" type="date" required min={addDays(checkin, 1)} value={checkout} onChange={(e) => setCheckout(e.target.value)} className={`${field} appearance-none`} />
      </Field>
      <Field id="ic-ad" icon={<Users className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.adults}>
        <select id="ic-ad" value={adults} onChange={(e) => setAdults(+e.target.value)} className={field}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {c.adultN(n)}
            </option>
          ))}
        </select>
      </Field>
      <Field id="ic-ch" icon={<Baby className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.children}>
        <select id="ic-ch" value={children} onChange={(e) => setChildren(+e.target.value)} className={field}>
          <option value={0}>{c.noChild}</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {c.childN(n)}
            </option>
          ))}
        </select>
      </Field>
      <button
        type="submit"
        className="focus-ring col-span-2 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-badge-terracotta text-[0.88rem] font-medium text-cream transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-badge-terracotta-dark active:translate-y-0 active:scale-[0.97]"
      >
        {c.ask}
        <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      </button>
    </form>
  );
}

/**
 * Hero'daki inciler.ai yapay zekâ tatil & rezervasyon konsolu:
 * tek satırlık yazı alanı + takvim (hızlı tarih seçici) + gönder, kutunun içinde altta 3 hızlı aksiyon.
 * Gönderilen soru site içi sohbet penceresini (IncilerChatPanel) açar.
 */
export default function IncilerHeroConsole() {
  const { t } = useLang();
  const c = t.console;
  const [text, setText] = useState("");
  const [dateOpen, setDateOpen] = useState(false);

  function submit(e?: FormEvent) {
    e?.preventDefault();
    const q = text.trim();
    if (!q) {
      document.getElementById("ic-prompt")?.focus();
      return;
    }
    askInciler({ text: q, topic: detectTopic(q) });
    setText("");
  }

  const chip = (topic: string) => t.chips.find((ch) => ch.topic === topic)!;
  const quick = [
    { key: "availability", emoji: chip("availability").emoji, label: chip("availability").label, onClick: () => setDateOpen(true) },
    {
      key: "tour",
      emoji: "🔄",
      label: c.tourChip,
      // 360° turlar yüklenince doğrudan Kuula galerisi açılır; şimdilik odalar bölümüne gider
      onClick: () =>
        siteConfig.room360Url
          ? window.open(siteConfig.room360Url, "_blank", "noopener")
          : document.getElementById("odalar")?.scrollIntoView({ behavior: "smooth" }),
    },
    { key: "offers", emoji: chip("offers").emoji, label: chip("offers").label, onClick: () => askInciler({ text: chip("offers").text, topic: "offers" }) },
  ];

  return (
    <div id="rezervasyon" className="relative mx-auto max-w-[860px] scroll-mt-28">
      <form
        onSubmit={submit}
        aria-label={c.aria}
        className="relative rounded-2xl border border-olive-forest/35 bg-[#F4F1EA] p-4 shadow-lg md:px-6 md:py-4 xl:border-white/75 xl:bg-[#7F8A5E]/15 xl:shadow-[0_20px_50px_-28px_rgba(38,44,24,0.45)] xl:backdrop-blur-[6px]"
      >
        <p className="mb-2 flex items-center gap-2 px-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-olive-forest sm:text-[0.66rem] xl:text-white xl:[text-shadow:0_1px_2px_rgba(30,35,20,0.35)]">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive-forest/60 xl:bg-white/70 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-olive-forest xl:bg-white" />
          </span>
          <BrandText text={c.badge} />
        </p>

        <label htmlFor="ic-prompt" className="sr-only">
          {c.promptLabel}
        </label>
        {/* geniş ekranda tek satır: [yazı alanı][Tarih & Kişi][Sor]; mobilde yazı alanı üstte, düğmeler altta */}
        <div className="flex flex-wrap items-center gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-y-0">
          <input
            id="ic-prompt"
            type="text"
            enterKeyHint="send"
            autoComplete="off"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={c.placeholder}
            className="focus-ring h-11 w-full min-w-0 text-ellipsis rounded-xl border border-olive-forest/20 bg-white px-4 text-[16px] text-ink placeholder:text-ink-mute sm:h-12 sm:flex-1 sm:text-[0.93rem] xl:border-white/80 xl:bg-white/90"
          />
          <button
            type="button"
            data-date-toggle
            onClick={() => setDateOpen((v) => !v)}
            aria-expanded={dateOpen}
            aria-label={c.dateAria}
            className="focus-ring inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-olive-forest/25 bg-white px-3 text-[0.82rem] font-medium text-olive-forest transition-[transform] duration-200 ease-spring hover:-translate-y-0.5 hover:bg-olive-forest/5 active:translate-y-0 active:scale-95 aria-expanded:bg-olive-forest/10 sm:h-12 sm:w-12 sm:justify-center sm:px-0 xl:border-white/70 xl:bg-white/80 xl:hover:bg-white"
            title={c.dateBtn}
          >
            <CalendarDays className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden />
            <span className="sm:hidden">{c.dateBtn}</span>
          </button>
          <button
            type="submit"
            className="focus-ring ml-auto inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-badge-terracotta px-4 text-[0.86rem] font-medium text-cream shadow-[0_8px_20px_-8px_rgba(131,57,31,0.7)] transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-badge-terracotta-dark active:translate-y-0 active:scale-[0.97] sm:ml-0 sm:h-12 sm:px-5 xl:bg-badge-terracotta/90 xl:shadow-[0_6px_16px_-8px_rgba(131,57,31,0.5)]"
          >
            {c.submit}
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </button>

          {/* ince ayırıcı + 3 hızlı aksiyon; geniş ekranda yazı alanının tam ortasına hizalı */}
          <div className="mt-2 h-px w-full bg-olive-forest/15 xl:bg-white/45 sm:col-span-3 sm:mt-3" aria-hidden />
          <ul className="flex w-full flex-wrap justify-center gap-2 pt-2 sm:col-span-3 sm:pt-3 lg:col-span-1">
          {quick.map((q) => (
            <li key={q.key}>
              <button
                type="button"
                onClick={q.onClick}
                className="focus-ring inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-olive-forest/25 bg-white px-3 py-1.5 text-[0.76rem] font-medium leading-tight text-ink shadow-[0_1px_2px_rgba(47,49,33,0.06)] transition-[transform] duration-200 ease-spring hover:-translate-y-0.5 hover:border-olive-forest/50 hover:bg-olive-forest/5 active:translate-y-0 active:scale-95 sm:px-4 sm:text-[0.8rem] lg:px-3.5 lg:text-[0.78rem] xl:border-white/70 xl:bg-white/75 xl:hover:border-white xl:hover:bg-white"
              >
                <span aria-hidden>{q.emoji}</span>
                {q.label}
              </button>
            </li>
          ))}
          </ul>
          <LegalNote
            className="w-full px-2 pt-2.5 text-center text-ink-mute sm:col-span-3 xl:text-white/85 xl:[text-shadow:0_1px_2px_rgba(30,35,20,0.35)]"
            linkClassName="decoration-ink-mute/50 xl:decoration-white/60"
          />
        </div>
      </form>

      {dateOpen && <DatePopover onClose={() => setDateOpen(false)} />}
    </div>
  );
}
