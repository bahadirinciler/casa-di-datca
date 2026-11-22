import { useLayoutEffect, type RefObject } from "react";

/**
 * Geniş ekranda (≥1024px) hero tanıtım metnini başlığa hizalar:
 *  - metnin ilk satırının büyük harf üstü  = "Datça"daki D'nin üstü
 *  - metnin son satırının taban çizgisi    = "İtalyan" kelimesinin taban çizgisi
 * Yazı boyutu, metnin sütun genişliğinde rahat bir satır aralığıyla (≈1.45–1.85) bu yüksekliği dolduracağı en büyük değere,
 * satır aralığı da yüksekliği birebir tutturacak değere ayarlanır. Dar ekranda stiller temizlenir (CSS'teki değerler geçerli).
 */
export function useAlignLead(
  line1: RefObject<HTMLElement>,
  accent: RefObject<HTMLElement>,
  lead: RefObject<HTMLElement>,
  deps: unknown[],
) {
  useLayoutEffect(() => {
    const ctx = document.createElement("canvas").getContext("2d")!;
    const fontOf = (el: Element, size?: number) => {
      const cs = getComputedStyle(el);
      return `${cs.fontStyle} ${cs.fontWeight} ${size ? size + "px" : cs.fontSize} ${cs.fontFamily}`;
    };
    // bir metin düğümündeki tek karakterin taban çizgisi ve büyük harf üstü
    const glyph = (el: HTMLElement, which: "first" | "last") => {
      const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim()) as Text | undefined;
      if (!node) return null;
      const text = node.textContent!.replace(/\s+$/, "");
      const i = which === "first" ? text.search(/\S/) : text.length - 1;
      const r = document.createRange();
      r.setStart(node, i);
      r.setEnd(node, i + 1);
      const rect = r.getBoundingClientRect();
      ctx.font = fontOf(el);
      const m = ctx.measureText(text[i]);
      const baseline = rect.bottom - m.fontBoundingBoxDescent;
      return { baseline, capTop: baseline - m.actualBoundingBoxAscent };
    };

    const measure = () => {
      const p = lead.current, a = line1.current, b = accent.current;
      if (!p || !a || !b) return;
      if (window.innerWidth < 1024) {
        p.style.fontSize = p.style.lineHeight = p.style.marginTop = "";
        return;
      }
      const d = glyph(a, "first");
      const n = glyph(b, "last");
      if (!d || !n) return;
      const target = n.baseline - d.capTop;
      if (target <= 0) return;

      const metrics = (f: number) => {
        ctx.font = fontOf(p, f);
        const m = ctx.measureText("H");
        return { cap: m.actualBoundingBoxAscent, asc: m.fontBoundingBoxAscent, desc: m.fontBoundingBoxDescent };
      };
      let best: { f: number; lh: number; score: number } | null = null;
      p.style.marginTop = "0px";
      for (let f = 36; f >= 15; f -= 0.5) {
        p.style.fontSize = f + "px";
        p.style.lineHeight = 1.6 * f + "px";
        const lines = Math.round(p.getBoundingClientRect().height / (1.6 * f));
        if (lines < 2) continue;
        const lh = (target - metrics(f).cap) / (lines - 1);
        const ratio = lh / f;
        if (ratio >= 1.45 && ratio <= 1.85) {
          best = { f, lh, score: 0 };
          break; // en büyük uygun yazı boyutu
        }
        const score = Math.abs(ratio - 1.65);
        if (!best || score < best.score) best = { f, lh, score };
      }
      if (!best) return;
      const { cap, asc, desc } = metrics(best.f);
      p.style.fontSize = best.f + "px";
      p.style.lineHeight = best.lh + "px";
      const capTopInLine = (best.lh - (asc + desc)) / 2 + asc - cap;
      const top = p.getBoundingClientRect().top;
      p.style.marginTop = Math.max(0, d.capTop - (top + capTopInLine)) + "px";
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    if (line1.current?.parentElement) ro.observe(line1.current.parentElement);
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
