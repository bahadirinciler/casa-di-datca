import { useState, type FormEvent, type ReactNode } from "react";
import { Baby, CalendarCheck, CalendarDays, Users } from "lucide-react";
import LegalNote from "./LegalNote";
import WhatsAppIcon from "./WhatsAppIcon";
import { useLang } from "../i18n/LanguageContext";
import { siteConfig } from "../config/siteConfig";
import { openWhatsApp } from "../lib/whatsapp";

const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const addDays = (s: string, n: number) => {
  const d = new Date(s + "T12:00:00");
  d.setDate(d.getDate() + n);
  return iso(d);
};
const fmtDate = (s: string, locale: string) =>
  new Date(s + "T12:00:00").toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

const field =
  "focus-ring block h-11 w-full min-w-0 max-w-full cursor-pointer rounded-lg border border-olive-forest/20 bg-white px-3 text-[16px] text-ink transition-[border-color] duration-200 hover:border-olive/50 sm:text-[0.9rem] [color-scheme:light] [&::-webkit-date-and-time-value]:min-h-[1.5em] [&::-webkit-date-and-time-value]:text-left xl:border-white/80";

function Field({ id, icon, label, children }: { id: string; icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1.5 flex cursor-pointer items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-soft xl:text-white xl:[text-shadow:0_1px_2px_rgba(30,35,20,0.4)]"
      >
        <span className="text-olive-forest xl:text-white">{icon}</span>
        {label}
      </label>
      {children}
    </div>
  );
}

/**
 * Hero'daki rezervasyon çubuğu: giriş, çıkış, yetişkin, çocuk + "WhatsApp'tan Fiyat Al".
 * Seçimler seçili dilde hazır bir WhatsApp mesajına dönüşür; 0544 hattında Punn Dijital Asistanı yanıtlar.
 * siteConfig.bookingUrl (SabeeApp) doluysa yanında ikincil "Online Rezervasyon" bağlantısı çıkar.
 */
export default function BookingBar() {
  const { t, locale } = useLang();
  const c = t.console;
  const b = t.book;
  const today = iso(new Date());
  const [checkin, setCheckin] = useState(today);
  const [checkout, setCheckout] = useState(addDays(today, 1));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  // her çocuk için yaş ("" = seçilmedi); 7 yaş ve üzeri ücretli olduğundan fiyat için yaş şart
  const [ages, setAges] = useState<(number | "")[]>([]);

  function changeChildren(n: number) {
    setChildren(n);
    setAges((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? ""));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    openWhatsApp(c.availMsg(fmtDate(checkin, locale), fmtDate(checkout, locale), adults, ages as number[]));
  }

  const bookingUrl: string = siteConfig.bookingUrl;
  const onlineHref = bookingUrl
    ? `${bookingUrl}${bookingUrl.includes("?") ? "&" : "?"}checkin=${checkin}&checkout=${checkout}&adults=${adults}&children=${children}`
    : "";

  return (
    <div id="rezervasyon" className="relative mx-auto max-w-[1040px] scroll-mt-28">
      <form
        onSubmit={submit}
        aria-label={b.aria}
        className="rounded-2xl border border-olive-forest/35 bg-[#F4F1EA] p-4 shadow-lg md:p-5 xl:border-white/75 xl:bg-[#7F8A5E]/20 xl:shadow-[0_20px_50px_-28px_rgba(38,44,24,0.45)] xl:backdrop-blur-[6px]"
      >
        <div className="grid grid-cols-2 items-end gap-x-2 gap-y-3 sm:gap-x-3 md:grid-cols-4 xl:grid-cols-[auto_minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
          <div className="col-span-2 md:col-span-4 xl:col-span-1 xl:max-w-[11.5rem] xl:self-center xl:pr-1">
            <p className="font-display text-[1.45rem] leading-none text-ink xl:text-white xl:[text-shadow:0_1px_3px_rgba(30,35,20,0.45)]">{b.title}</p>
            <p className="mt-1.5 text-[0.78rem] text-ink-soft xl:text-white/90 xl:[text-shadow:0_1px_2px_rgba(30,35,20,0.4)]">{b.sub}</p>
          </div>
          <Field id="bk-in" icon={<CalendarDays className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.checkin}>
            <input
              id="bk-in"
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
          <Field id="bk-out" icon={<CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.checkout}>
            <input
              id="bk-out"
              type="date"
              required
              min={addDays(checkin, 1)}
              value={checkout}
              onChange={(e) => setCheckout(e.target.value)}
              className={`${field} appearance-none`}
            />
          </Field>
          <Field id="bk-ad" icon={<Users className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.adults}>
            <select id="bk-ad" value={adults} onChange={(e) => setAdults(+e.target.value)} className={`${field} xl:pl-2.5 xl:pr-1 xl:text-[0.84rem]`}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {c.adultN(n)}
                </option>
              ))}
            </select>
          </Field>
          <Field id="bk-ch" icon={<Baby className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.children}>
            <select id="bk-ch" value={children} onChange={(e) => changeChildren(+e.target.value)} className={`${field} xl:pl-2.5 xl:pr-1 xl:text-[0.84rem]`}>
              <option value={0}>{c.noChild}</option>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {c.childN(n)}
                </option>
              ))}
            </select>
          </Field>
          {children > 0 && (
            <div className="col-span-2 border-t border-olive-forest/15 pt-3 md:col-span-4 xl:order-last xl:col-span-full xl:border-white/30">
              <div className="grid grid-cols-2 items-end gap-x-2 gap-y-3 sm:gap-x-3 md:grid-cols-4">
                {ages.map((a, i) => (
                  <Field key={i} id={`bk-age${i}`} icon={<Baby className="h-3.5 w-3.5" strokeWidth={1.75} />} label={c.childAge(i + 1)}>
                    <select
                      id={`bk-age${i}`}
                      required
                      value={a}
                      onChange={(e) => setAges((prev) => prev.map((x, j) => (j === i ? +e.target.value : x)))}
                      className={`${field} xl:pl-2.5 xl:pr-1 xl:text-[0.84rem] ${a === "" ? "text-ink-mute" : ""}`}
                    >
                      <option value="" disabled>
                        {c.agePick}
                      </option>
                      {Array.from({ length: 18 }, (_, n) => (
                        <option key={n} value={n}>
                          {c.ageN(n)}
                        </option>
                      ))}
                    </select>
                  </Field>
                ))}
              </div>
              <p className="mt-2 text-[0.75rem] leading-snug text-ink-soft xl:text-white/90 xl:[text-shadow:0_1px_2px_rgba(30,35,20,0.4)]">
                {c.ageHint}
              </p>
            </div>
          )}
          <button
            type="submit"
            className="focus-ring col-span-2 inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1F8A4C] px-5 text-[0.95rem] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(20,90,50,0.7)] transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-[#19733F] active:translate-y-0 active:scale-[0.97] md:col-span-4 xl:col-span-1 xl:h-11"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {b.cta}
          </button>
        </div>

        <p className="mt-3 text-center text-[0.78rem] leading-snug text-ink-soft xl:text-white/90 xl:[text-shadow:0_1px_2px_rgba(30,35,20,0.4)]">
          {b.note}
          {onlineHref && (
            <>
              {" "}
              <a href={onlineHref} target="_blank" rel="noopener" className="focus-ring font-semibold underline underline-offset-2">
                {b.online}
              </a>
            </>
          )}
        </p>

        <LegalNote
          className="px-2 pt-2.5 text-center text-ink-mute xl:text-white/85 xl:[text-shadow:0_1px_2px_rgba(30,35,20,0.35)]"
          linkClassName="decoration-ink-mute/50 xl:decoration-white/60"
        />
      </form>
    </div>
  );
}
