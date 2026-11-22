import { siteConfig } from "../config/siteConfig";
import type { ChipTopic, Dict, Lang } from "../i18n/translations";

/**
 * inciler.ai site içi sohbet akışı.
 * Konsol (IncilerHeroConsole) bir soru gönderince `askInciler` ile olay yayınlar,
 * sohbet penceresi (IncilerChatPanel) bunu dinleyip açılır ve seçili dilde yanıtlar.
 */

export type Topic = ChipTopic | "general";

export type AskDetail = { text: string; topic?: Topic; wa?: string };

const EVENT = "inciler:ask";

export function askInciler(detail: AskDetail) {
  window.dispatchEvent(new CustomEvent<AskDetail>(EVENT, { detail }));
}

export function onAskInciler(fn: (d: AskDetail) => void) {
  const h = (e: Event) => fn((e as CustomEvent<AskDetail>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}

/** Ön-doldurulmuş WhatsApp bağlantısı (metin seçili dilde gelir) */
export const waLink = (text?: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type Reply = { text: string; link?: { href: string; label: string } };

/** Serbest yazılan soruyu konuya eşler (TR · EN · IT · RU anahtar kelimeler) */
const keywords: [Topic, RegExp][] = [
  ["ugc", /iş ?birli|ugc|içerik|influencer|turizmlink|creator|collabor|partner|сотруднич|блогер|контент/i],
  ["offers", /kampanya|indirim|taksit|erken|fırsat|off.?sezon|2027|offer|discount|deal|instal|offert|sconto|a rate|скидк|акци|предложен|рассроч/i],
  ["availability", /müsait|fiyat|ücret|rezerv|tarih|gece|kişi|yetişkin|çocuk|availab|price|rate|book|night|disponib|prezz|prenot|notte|налич|цен|стоимост|брон|ноч|свобод/i],
  ["bays", /koy|plaj|deniz|rüzg[aâ]r|rota|gez|knidos|tekne|bay|beach|sea|wind|route|baia|spiaggia|mare|vento|бухт|пляж|мор|ветер|маршрут|книд/i],
  ["house", /restoran|terra|yoga|oda|360|konsept|havuz|kahvaltı|room|pool|breakfast|restaurant|camer|piscina|colazion|ristorant|номер|бассейн|завтрак|ресторан|йог/i],
];

export function detectTopic(text: string): Topic {
  return keywords.find(([, re]) => re.test(text))?.[0] ?? "general";
}

export function cannedReply(topic: Topic, t: Dict, lang: Lang): Reply {
  const r = t.replies;
  switch (topic) {
    case "offers": {
      const active = siteConfig.campaigns.filter((c) => c.active);
      if (!active.length) return { text: r.offersNone };
      const list = active.map((c, i) => `${i + 1}. ${c.title[lang]}: ${c.detail[lang]}`).join("\n");
      return { text: `${r.offersIntro(active.length)}\n${list}\n\n${r.offersOutro}` };
    }
    case "house": {
      const url: string = siteConfig.room360Url;
      return url
        ? { text: r.house + r.house360Ready, link: { href: url, label: r.tour360 } }
        : { text: r.house + r.house360Soon };
    }
    case "ugc":
      return { text: r.ugc, link: { href: siteConfig.turizmlinkUrl, label: r.ugcLink } };
    default:
      return { text: r[topic] };
  }
}

export type ChatMsg = { role: "user" | "assistant"; text: string; link?: Reply["link"] };

/** Endpoint (ör. Punn Digital) tanımlıysa ondan, değilse hazır yanıtlardan cevap üretir. */
export async function getReply(history: ChatMsg[], topic: Topic, t: Dict, lang: Lang): Promise<Reply> {
  const endpoint: string = siteConfig.incilerChatEndpoint;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: history.map(({ role, text }) => ({ role, text })) }),
      });
      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data.reply) return { text: data.reply, link: topic === "ugc" ? cannedReply("ugc", t, lang).link : undefined };
      }
    } catch {
      /* servis yanıt vermezse hazır yanıta düş */
    }
  }
  await new Promise((r) => setTimeout(r, 650));
  return cannedReply(topic, t, lang);
}
