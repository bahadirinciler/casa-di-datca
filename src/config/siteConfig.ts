import type { Lang } from "../i18n/translations";
/**
 * Casa di Datça — merkezi site ayarları.
 * Turizmlink yönlendirmesi ve sol alttaki iş birliği kartı buradan yönetilir.
 */
export const siteConfig = {
  name: "Casa di Datça",
  tagline: "Eski Datça'nın karşısında, 10 dönümlük vadide taş mimarili butik otel.",
  address: "Datça Mah. Küme 1 Evleri No: 6, Datça / Muğla",
  phone: "0544 633 34 35",
  phoneHref: "tel:+905446333435",
  season: "Nisan – Kasım",

  /** Hero görseli: "img/hero-sinema.jpg" (DJI_0982 geniş, sinema oranı), "img/hero-drone.jpg" (DJI_0982 yakın kadraj, havuz şezlongları görünür), "img/hero-drone-genis.jpg" (geniş kadraj), "img/hero-taskonak.jpg" (IMG_6759), "img/hero-villa.jpg" veya "img/hero-vadi.jpg" */
  heroImage: "img/hero-sinema.jpg",

  /** turizmlink.com — butik otel & UGC iş birliği platformu */
  turizmlinkUrl: "https://www.turizmlink.com",

  /** Sol alttaki "İçerik Üreticisi & İş Ortağı mısınız?" kartı: true = açık, false = tamamen kapalı */
  showTurizmlinkPromo: true,

  /** Kartın sayfa açıldıktan kaç ms sonra görüneceği */
  turizmlinkPromoDelayMs: 4000,

  /** Kartı kapatan ziyaretçi için o oturumda tekrar göstermemek üzere kullanılan sessionStorage anahtarı */
  turizmlinkPromoStorageKey: "cdd:turizmlink-promo-dismissed",

  /** inciler.ai — menüdeki "Seyahat Rehberi" ve footer bağlantısı */
  incilerAiUrl: "https://inciler.ai",

  /**
   * Rezervasyon arama motoru: bir online rezervasyon adresi girilirse "Müsaitlik Sorgula" oraya
   * ?checkin=YYYY-MM-DD&checkout=...&adults=..&children=.. ile gider. Boşsa tarihleri WhatsApp mesajı olarak gönderir.
   */
  bookingUrl: "",

  /**
   * Site içi inciler.ai sohbeti için yanıt servisi (ör. Punn Digital web chat API).
   * Boşsa pencere hazır yanıtlarla çalışır ve ziyaretçiyi WhatsApp'a yönlendirir.
   * Doluysa POST { messages: [{ role, text }] } gönderilir, { reply: string } beklenir.
   */
  incilerChatEndpoint: "",

  /**
   * Punn Digital web sohbet widget'ı = Casa di Datça Dijital Asistanı (satış + konaklayan misafir talepleri).
   * Panel → Ayarlar → Kanallar → Web Chat → Yerleştir'deki agentId. Boş bırakılırsa widget yüklenmez.
   * Widget yüklenince sağ alttaki WhatsApp balonu gizlenir; yüklenemezse balon kalır.
   */
  punnAgentId: "pd_9DoeK4MobLoCoFrgzmiposB9I3nOzkI8",
  punnEmbedSrc: "https://chat.punndigital.com/embed.js",

  /**
   * Kampanyalar (toplam 5 planlı). Hayata geçen kampanyayı `active: true` yapın ya da listeye ekleyin;
   * inciler.ai "2027 Özel Kampanyalar" yanıtı yalnızca aktif olanları sayar.
   */
  campaigns: [
    {
      active: true,
      title: {
        tr: "Eski misafirlerimize erken rezervasyon indirimi",
        en: "Early-booking discount for returning guests",
        it: "Sconto prenota prima per gli ospiti che tornano",
        ru: "Скидка за раннее бронирование для постоянных гостей",
      },
      detail: {
        tr: "Seçili eski misafirlerimize erken rezervasyonda özel indirim.",
        en: "A special early-booking discount for selected past guests.",
        it: "Uno sconto speciale sulla prenotazione anticipata per alcuni nostri ospiti abituali.",
        ru: "Специальная скидка при раннем бронировании для избранных гостей, уже бывавших у нас.",
      },
    },
  ] as { active: boolean; title: Record<Lang, string>; detail: Record<Lang, string> }[],

  /** 360° oda turu bağlantısı. Yüklenince buraya yazın; boşken "çok yakında" denir. */
  room360Url: "",

  /** "7/24 Sesli Dijital Resepsiyon" numarası (tel: bağlantısı) */
  voiceReceptionHref: "tel:+905446333435",

  /** Sağ alttaki sohbet balonu bu numarayla WhatsApp konuşması açar (ülke kodu ile, boşluksuz) */
  whatsappNumber: "905446333435",
  /** WhatsApp'ta hazır gelen ilk mesaj (boş bırakılabilir) */
  whatsappMessage: "Merhaba, Casa di Datça hakkında bilgi almak istiyorum.",

  /**
   * KVKK — veri sorumlusu bilgileri (KVKK sayfası, footer ve sohbet notları buradan okur).
   * Metnin kendisi: src/legal/kvkk.ts
   */
  legal: {
    company: "Mila Turizm İnşaat Limited Şirketi",
    brand: "Casa di Datça",
    address: "Datça Mahallesi, Küme 1 Evleri No: 6, 48900 Datça / Muğla / Türkiye",
    taxOffice: "Datça Vergi Dairesi",
    taxNo: "6210523656",
    email: "milaturizm@casadidatca.com",
    phone: "0544 633 34 35",
    phoneHref: "tel:+905446333435",
    /** Şirketin KEP adresi (varsa yazın; boşken metinde yer tutucu görünür) */
    kep: "",
    /** KVKK sayfasının adresi (ana sayfaya göre) */
    href: "kvkk/",
    /**
     * true: sayfanın üstünde "Taslak" uyarısı ve iç notlar görünür, [köşeli parantezli] yer tutucular sarı işaretlenir.
     * Hukuki inceleme bitip yer tutucular doldurulunca false yapın.
     */
    draft: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Hazır mesajlı WhatsApp konuşma bağlantısı (balon, hero butonu ve footer kullanır) */
export const whatsappHref =
  `https://wa.me/${siteConfig.whatsappNumber}` +
  (siteConfig.whatsappMessage ? `?text=${encodeURIComponent(siteConfig.whatsappMessage)}` : "");
