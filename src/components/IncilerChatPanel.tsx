import { useEffect, useRef, useState, type FormEvent } from "react";
import LegalNote from "./LegalNote";
import { ArrowUpRight, Phone, Send, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { siteConfig } from "../config/siteConfig";
import { useLang } from "../i18n/LanguageContext";
import { detectTopic, getReply, onAskInciler, waLink, type ChatMsg, type Topic } from "../lib/inciler";

/**
 * Site içi inciler.ai sohbet penceresi. Konsoldan gelen soruyla açılır, yanıt verir;
 * başlık çubuğundaki düğme sohbeti ön-doldurulmuş mesajla (seçili dilde) WhatsApp'a taşır.
 * Masaüstünde sağ altta panel, mobilde tam ekran sayfa.
 */
export default function IncilerChatPanel() {
  const { t, lang } = useLang();
  const langRef = useRef({ t, lang });
  langRef.current = { t, lang };
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // giriş animasyonu
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [waText, setWaText] = useState<string>("");
  const listRef = useRef<HTMLDivElement>(null);
  const msgsRef = useRef(msgs);
  msgsRef.current = msgs;

  async function ask(text: string, topic: Topic = detectTopic(text), wa?: string) {
    const history = [...msgsRef.current, { role: "user", text } as ChatMsg];
    setMsgs(history);
    setWaText(wa ?? text);
    setTyping(true);
    const r = await getReply(history, topic, langRef.current.t, langRef.current.lang);
    setTyping(false);
    setMsgs((m) => [...m, { role: "assistant", text: r.text, link: r.link }]);
  }

  useEffect(
    () =>
      onAskInciler(({ text, topic, wa }) => {
        setOpen(true);
        void ask(text, topic, wa);
      }),
    [],
  );

  useEffect(() => {
    if (!open) {
      setShown(false);
      return;
    }
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    // mobilde arka sayfa kaymasın
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    if (mobile) document.documentElement.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  function send(e: FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || typing) return;
    setInput("");
    void ask(q);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t.chat.aria}
      className={[
        "fixed inset-0 z-50 flex flex-col bg-cream sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(620px,calc(100vh-8rem))] sm:w-[400px] sm:rounded-2xl sm:border sm:border-olive-forest/20 sm:shadow-2xl",
        "transition-[opacity,transform] duration-300 ease-soft motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      ].join(" ")}
    >
      {/* başlık çubuğu: kimlik + kapat, altında belirgin "WhatsApp'ta Devam Et" */}
      <div className="border-b border-cream-line px-3 pb-3 pt-3 sm:px-4">
        <div className="flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-olive-forest text-cream">
            <span className="font-display text-[1.1rem] leading-none">C</span>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-cream bg-[#5FA35A]" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[0.92rem] font-semibold leading-tight text-ink">{t.chat.name}</p>
            <p className="truncate text-[0.72rem] leading-tight text-ink-mute">{t.chat.sub}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.chat.close}
            className="focus-ring grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-mute transition-[transform] duration-200 hover:bg-cream-sand hover:text-ink active:scale-90"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
        <a
          href={waLink(waText || t.wa.default)}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-olive-btn text-[0.84rem] font-semibold text-cream transition-[transform] duration-300 ease-spring hover:-translate-y-0.5 hover:bg-olive-hover active:translate-y-0 active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
          {t.chat.continueWa}
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        </a>
      </div>

      {/* mesajlar */}
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {/* sohbet başlangıcında katmanlı KVKK notu */}
        <LegalNote className="mx-auto max-w-[19rem] pb-1 text-center text-ink-mute" linkClassName="decoration-ink-mute/50" />
        {[{ role: "assistant", text: t.chat.greeting } as ChatMsg, ...msgs].map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={
                m.role === "user"
                  ? "max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-olive-forest px-3.5 py-2.5 text-[0.88rem] leading-[1.55] text-cream"
                  : "max-w-[88%] whitespace-pre-line rounded-2xl rounded-bl-md border border-cream-line bg-white px-3.5 py-2.5 text-[0.88rem] leading-[1.6] text-ink"
              }
            >
              {m.text}
              {m.link && (
                <a
                  href={m.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-olive-btn px-3 py-1.5 text-[0.78rem] font-semibold text-olive-btn transition-[transform] duration-200 ease-spring hover:-translate-y-0.5 hover:bg-olive-btn hover:text-cream active:translate-y-0 active:scale-95"
                >
                  {m.link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                </a>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start" aria-label={t.chat.typing}>
            <div className="flex gap-1 rounded-2xl rounded-bl-md border border-cream-line bg-white px-4 py-3.5">
              {[0, 150, 300].map((d) => (
                <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-mute motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* yazı kutusu + sesli resepsiyon */}
      <div className="border-t border-cream-line px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <form onSubmit={send} className="flex items-center gap-2">
          <label htmlFor="ic-chat-in" className="sr-only">
            {t.chat.inputLabel}
          </label>
          <input
            id="ic-chat-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.chat.placeholder}
            autoComplete="off"
            className="focus-ring h-11 min-w-0 flex-1 rounded-xl border border-cream-line bg-white px-3.5 text-[16px] text-ink placeholder:text-ink-mute sm:text-[0.9rem]"
          />
          <button
            type="submit"
            aria-label={t.chat.send}
            disabled={typing}
            className="focus-ring grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-badge-terracotta text-cream transition-[transform,opacity] duration-200 ease-spring hover:-translate-y-0.5 hover:bg-badge-terracotta-dark active:translate-y-0 active:scale-95 disabled:opacity-50"
          >
            <Send className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </form>
        <a
          href={siteConfig.voiceReceptionHref}
          className="focus-ring mt-2.5 flex items-center justify-center gap-1.5 rounded text-[0.74rem] text-ink-soft underline decoration-ink-mute/40 underline-offset-2 transition-opacity hover:opacity-75 active:opacity-60"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          {t.chat.voice}
        </a>
      </div>
    </div>
  );
}
