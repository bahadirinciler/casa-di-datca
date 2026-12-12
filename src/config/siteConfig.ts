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
  season: "1 Mayıs – 30 Ekim",

  /** Hero görseli: "img/hero-sinema.jpg" (DJI_0982 geniş, sinema oranı), "img/hero-drone.jpg" (DJI_0982 yakın kadraj, havuz şezlongları görünür), "img/hero-drone-genis.jpg" (geniş kadraj), "img/hero-taskonak.jpg" (IMG_6759), "img/hero-villa.jpg" veya "img/hero-vadi.jpg" */
  heroImage: "img/hero-sinema.jpg",

  /** turizmlink.com — butik otel & UGC iş birliği platformu */
  turizmlinkUrl: "https://www.turizmlink.com",

  /** Sol alttaki "İçerik Üreticisi & İş Ortağı mısınız?" kartı: true = açık, false = tamamen kapalı */
  showTurizmlinkPromo: false,

  /** Kartın sayfa açıldıktan kaç ms sonra görüneceği */
  turizmlinkPromoDelayMs: 4000,

  /** Kartı kapatan ziyaretçi için o oturumda tekrar göstermemek üzere kullanılan sessionStorage anahtarı */
  turizmlinkPromoStorageKey: "cdd:turizmlink-promo-dismissed",

  /** inciler.ai — menüdeki "Seyahat Rehberi" ve footer bağlantısı */
  incilerAiUrl: "https://inciler.ai",
  /** inciler.ai WhatsApp hattı (0543 501 89 76): Seyahat Rehberi düğmesi buraya hazır mesajla yazar. Otelin 0544 hattıyla karıştırılmaz. */
  incilerWhatsappNumber: "905435018976",

  /**
   * SabeeApp online rezervasyon adresi. Doluysa hero'daki rezervasyon çubuğunda "WhatsApp'tan Fiyat Al"ın yanında
   * ikincil "Online Rezervasyon" bağlantısı çıkar (?checkin=YYYY-MM-DD&checkout=...&adults=..&children=..).
   * Ana kanal her zaman WhatsApp'tır (0544 hattında Punn Dijital Asistanı 7/24 yanıtlar).
   */
  bookingUrl: "",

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
    draft: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Hazır mesajlı WhatsApp konuşma bağlantısı (balon, hero butonu ve footer kullanır) */
export const whatsappHref =
  `https://wa.me/${siteConfig.whatsappNumber}` +
  (siteConfig.whatsappMessage ? `?text=${encodeURIComponent(siteConfig.whatsappMessage)}` : "");
