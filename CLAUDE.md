# Casa di Datça — Resmi Web Sitesi (yalnızca site kodu)

> Bu klasör YALNIZCA Casa di Datça'nın web sitesidir. Otel işletme/pazarlama işleri (Punn, Exely, Instagram, kampanya)
> `/Users/bahadirinciler/CDD` altındadır; politikalar `CDD/bilgi/otel-bilgileri.md` (gerekince oku).
> Turizmlink, HRE kodu/verisi buraya taşınmaz.

## Otel (site için özet)
- **12 odalı** butik otel, Datça Mah. Küme 1 Evleri No: 6, Datça / Muğla. Telefon/WhatsApp **0544 633 34 35** (`905446333435`).
- Sezon **1 Mayıs – 30 Ekim**. Sitede hâlâ "Mayıs – Kasım" yazıyor (siteConfig, translations 4 dil, index.html şeması, llms.txt): düzeltme bekliyor.
- `rooms.ts`'de Orvieto "avlu" yazıyor; gerçekte dağ manzaralı: düzeltilecek.
- **Terra di Datça**: tarladan sofraya, Akdeniz-İtalyan, odun fırını. **Pizza yok** (hiçbir dilde, görselde ima edilmez).
- **Yoga Mia** (tek "g"; logo `brand/alt/yoga-mia.png`; koddaki `yogga` anahtarları eski adla kaldı): 30 kişilik stüdyo ve terası
  + 75 m² Wellness & Retreat alanı. Datça Yağhane Hikâyemiz metninde (ailenin geçmişi olarak) geçer (12.12.2026 kararı). 75 m² Wellness ve Memecik ağaçları sitede henüz anlatılmıyor.

## İçerik kırmızı çizgisi
- Görselde otelde olmayan yapısal ekleme yok; yalnızca gerçek otel fotoğrafı. İzinli: renk/ışık (`tools/grade.swift`), kırpma, kadraj.
- Var olmayan hizmet/olanak/fiyat vaat edilmez. "Konsiyerj" kelimesi kullanılmaz. 360° tur metinlerde geçmez
  (oda sekmesi `kuulaEmbedUrl` dolunca kendiliğinden görünür).
- **inciler.ai ayrı proje değildir** (13.12.2026 kararı): Casa di Datça Dijital Asistanı'nın adıdır; ücretsiz seyahat danışmanlığı Casa'nın misafire sunduğu hizmettir. Ayrı numara/site yok; her şey otelin 0544 hattından.

## Teknik
- Vite 5 + React 18 + TypeScript + Tailwind 3, `lucide-react`. Backend yok, statik.
- `npm run dev` (http://localhost:3000), `npm run build` (`tsc -b && vite build` → `dist/`), `npm run preview`.
- Sayfalar (`vite.config.ts`): `index.html`, `kvkk/index.html`, `kampanya/` (menüde yok, noindex). `base: "./"`: yollar **göreli**.
- Merkezi ayarlar `src/config/siteConfig.ts`; sabit bilgi bileşene gömülmez.
- Diller **tr / en / it / ru**, `src/i18n/translations.ts`; yeni metin 4 dilde. Dil seçimi `localStorage` `cdd:lang`.
- Odalar `src/data/rooms.ts` (12 oda). KVKK metni `src/legal/kvkk.ts` (`legal.draft=false`; kararlar `CDD/bilgi/kvkk.md`).
- Web sohbet penceresi yok. Tüm "sor / fiyat al" düğmeleri `src/lib/whatsapp.ts` `openWhatsApp(metin)`: mobilde uygulama, masaüstünde
  `WhatsAppHandoff` (QR + WhatsApp Web + telefon). Hero `BookingBar` (giriş, çıkış, yetişkin, çocuk → hazır WhatsApp mesajı);
  `siteConfig.bookingUrl` doluysa ikincil "Online Rezervasyon" (`?checkin=&checkout=&adults=&children=`). Sohbet girişi `WhatsAppButton`.
- Çocuk seçilince her çocuk için zorunlu yaş kutusu; yaşlar mesaja yazılır; 0–6 yaş ücretsiz (en fazla 2), 7+ ücretli.
- Kampanyalar sitede gösterilmez. "Seyahat Rehberi" bölümü ve düğmesi otelin hattına yazar (`incilerWhatsappNumber` kaldırıldı).
- **Sitede Turizmlink yok** (03.12.2026): `TurizmlinkBadge`/`TurizmlinkNavButton` kodu ve çevirileri duruyor ama kullanılmıyor.
- Yazı tipleri gömülü (@fontsource); Google Fonts yok.
- `public/img`, `public/brand`: gerçek otel fotoğrafları ve logolar. `temporary screenshots/` gitignore'da.
- Yayın: www.casadidatca.com (GitHub Pages + Cloudflare). Depo **HERKESE AÇIK** (github.com/bahadirinciler/casa-di-datca):
  kişisel veri, fiyat rakamı, şifre girmez. Commit/push yalnızca istenince.

## Fikir (karar bekliyor)
- Misafir yorumları / UGC videoları bölümü: yalnızca gerçek yorum (kaynak + tarih), yazılı izin, ücretli/ikramlı içerik açıkça belirtilir.
