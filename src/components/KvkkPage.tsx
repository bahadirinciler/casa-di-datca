import { Fragment, type ReactNode } from "react";
import { ArrowLeft, ArrowUp } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { kvkk as kvkkDoc, type Block, type Section } from "../legal/kvkk";

const L = siteConfig.legal;
const draft = L.draft;

/** [yer tutucu] parçalarını taslak modda sarı işaretler */
function Text({ s }: { s: string }) {
  const parts = s.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[.*\]$/.test(p) ? (
          <mark key={i} className={draft ? "rounded-sm bg-[#F1DFA6] px-1 text-ink" : "bg-transparent text-inherit"}>
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

const linkCls =
  "focus-ring rounded-sm text-olive underline decoration-olive/40 underline-offset-[3px] transition-opacity duration-200 hover:opacity-75 active:opacity-60";

/** Tablo hücresindeki e-posta / telefonu tıklanabilir yapar */
function Cell({ s }: { s: string }): ReactNode {
  if (s === L.email) return <a href={`mailto:${L.email}`} className={linkCls}>{s}</a>;
  if (s === L.phone) return <a href={L.phoneHref} className={linkCls}>{s}</a>;
  return <Text s={s} />;
}

function BlockView({ b }: { b: Block }) {
  if ("p" in b) return <p><Text s={b.p} /></p>;
  if ("ul" in b)
    return (
      <ul className="space-y-2.5">
        {b.ul.map((li, i) => (
          <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-olive/50">
            <Text s={li} />
          </li>
        ))}
      </ul>
    );
  if ("table" in b) {
    const hasHead = b.table.head.some(Boolean);
    return (
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[32rem] border-collapse text-left text-[0.95rem] sm:min-w-0">
          {hasHead && (
            <thead>
              <tr>
                {b.table.head.map((h, i) => (
                  <th key={i} className="label border-b border-ink/20 pb-3 pr-6 font-medium text-ink-mute">{h}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {b.table.rows.map((r, i) => (
              <tr key={i} className="border-b border-cream-line align-top">
                {r.map((c, j) => (
                  <td key={j} className={`py-3.5 pr-6 ${j === 0 ? "w-[34%] font-medium text-ink" : "text-ink-soft"}`}>
                    <Cell s={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (!draft) return null;
  return (
    <p className="rounded-lg border border-dashed border-[#C9A646] bg-[#FBF3DA] px-4 py-3 text-[0.88rem] leading-[1.6] text-[#6B5316]">
      <span className="font-semibold">İç not (yayında görünmez): </span>
      {b.note}
    </p>
  );
}

type LegalDoc = { title: string; updated: string; intro: string; sections: Section[] };

/** /kvkk/ — KVKK Aydınlatma Metni (yalnızca Türkçe). #dijital-resepsiyon bölümüne doğrudan bağlanılabilir.
 *  /gizlilik/ aynı bileşeni kendi metniyle kullanır (doc, eyebrow). */
export default function KvkkPage({ doc = kvkkDoc, eyebrow = "KVKK" }: { doc?: LegalDoc; eyebrow?: string } = {}) {
  const kvkk = doc;
  return (
    <>
      <header className="border-b border-cream-line bg-cream">
        <div className="container-x flex h-20 items-center justify-between gap-6 lg:h-24">
          <a href="../" aria-label="Casa di Datça ana sayfa" className="focus-ring shrink-0 rounded-sm transition-opacity duration-200 hover:opacity-75 active:opacity-60">
            <img src="../brand/casa-logo.png" alt="Casa di Datça" width={1340} height={420} className="h-11 w-auto lg:h-14" />
          </a>
          <a
            href="../"
            className="focus-ring group inline-flex items-center gap-2 rounded-full px-3 py-2 text-[0.85rem] font-medium text-ink-soft transition-[transform] duration-200 ease-spring hover:text-ink active:scale-95"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" strokeWidth={1.75} aria-hidden />
            Ana sayfa
          </a>
        </div>
      </header>

      {draft && (
        <div role="note" className="bg-[#FBF3DA] text-[#6B5316]">
          <p className="container-x py-3 text-[0.85rem] leading-[1.5]">
            <span className="font-semibold">Taslak:</span> Bu metin hukuki inceleme ve <mark className="rounded-sm bg-[#F1DFA6] px-1 text-ink">[işaretli]</mark> alanlar doldurulmadan yayına alınmamalıdır.
          </p>
        </div>
      )}

      <main id="top" className="farm-bg container-x pb-28 pt-16 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-8 lg:col-start-1">
            <p className="label text-ink-soft">{eyebrow}</p>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] tracking-tightest text-ink">{kvkk.title}</h1>
            <p className="mt-5 text-[0.85rem] text-ink-mute"><Text s={kvkk.updated} /></p>
            <p className="mt-10 max-w-3xl text-[1.08rem] leading-[1.75] text-ink-soft">{kvkk.intro}</p>
          </div>

          {/* içindekiler — geniş ekranda sağda yapışkan */}
          <nav aria-label="İçindekiler" className="lg:col-span-4 lg:row-span-2 lg:col-start-9">
            <div className="lg:sticky lg:top-10">
              <p className="label mb-4 text-ink-mute">İçindekiler</p>
              <ol className="space-y-1 border-l border-cream-line">
                {kvkk.sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="focus-ring -ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-[0.9rem] leading-snug text-ink-soft transition-colors duration-200 hover:border-olive hover:text-ink active:opacity-60"
                    >
                      <span className="w-5 shrink-0 tabular-nums text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 lg:col-span-8 lg:col-start-1">
            {kvkk.sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className={`scroll-mt-8 border-t border-cream-line py-12 first:border-t-0 first:pt-0 ${
                  s.id === "dijital-resepsiyon" ? "-mx-5 border-t-0 bg-cream-sand px-5 sm:-mx-8 sm:rounded-2xl sm:px-8" : ""
                }`}
              >
                <p className="font-display text-xl text-ink-mute">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-tight tracking-tight text-ink">{s.title}</h2>
                <div className="mt-6 max-w-3xl space-y-5 text-[1rem] leading-[1.75] text-ink-soft">
                  {s.blocks.map((b, j) => (
                    <BlockView key={j} b={b} />
                  ))}
                </div>
              </section>
            ))}

            <a
              href="#top"
              className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full border border-cream-line px-4 py-2 text-[0.85rem] font-medium text-ink-soft transition-[transform] duration-200 ease-spring hover:-translate-y-0.5 hover:border-olive/50 hover:text-ink active:translate-y-0 active:scale-95"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              Başa dön
            </a>
          </div>
        </div>
      </main>

      <footer className="bg-olive-deep py-14 text-cream">
        <div className="container-x flex flex-col gap-4 text-[0.9rem] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {L.company} · {L.brand}
          </p>
          <a href={`mailto:${L.email}`} className="focus-ring rounded-sm transition-opacity duration-200 hover:text-cream active:opacity-60">
            {L.email}
          </a>
        </div>
      </footer>
    </>
  );
}
