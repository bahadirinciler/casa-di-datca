# Casa di Datça — Resmi Web Sitesi

> Bu klasör YALNIZCA Casa di Datça otelinin web sitesidir. inciler.ai, Turizmlink veya HotelRoomExchange
> kodu, verisi, markası ya da iş modeli buraya taşınmaz (bkz. `~/.claude/CLAUDE.md` → Proje ayrımı).

## Otel
- Datça'da **12 odalı** butik otel. Adres: Datça Mah. Küme 1 Evleri No: 6, Datça / Muğla. Sezon: Mayıs – Kasım (03.12.2026 itibarıyla; 2027 açılışı 1 Mayıs; kışın yalnızca ön rezervasyonlu grup/özel konaklama).
- **Resmi telefon/WhatsApp: 0544 633 34 35** (`905446333435`). Sitede ve inciler.ai'de yalnızca bu numara kullanılır.
- Rezervasyon ve kanal yönetimi: **SabeeApp**. Sitedeki ana kanal **WhatsApp**'tır (0544 hattına Punn Digital
  AI bağlı, 7/24 anında yanıt verir ve numara otelde kayıtlı kalır). Hero'daki rezervasyon çubuğu (giriş, çıkış,
  yetişkin, çocuk) hazır bir WhatsApp mesajı açar. `siteConfig.bookingUrl` (SabeeApp motoru) doluysa çubukta ikincil
  "Online Rezervasyon" bağlantısı çıkar (`?checkin=&checkout=&adults=&children=`); ayrı bir rezervasyon sistemi kurulmaz.

## 2027 sezonu konsepti
- **Terra di Datça** restoranı: tarladan sofraya, Akdeniz-İtalyan, odun fırını menüsü.
  **Menüde pizza yoktur.** Metinlerde, görsellerde ve çevirilerde (tr/en/it/ru) pizza geçmez, ima edilmez.
- **Yoga Mia** stüdyosu (29.11.2026 itibarıyla tek "g" ile "Yoga Mia"; eski "Yogga Mia" yazımı kullanılmaz. logo `brand/alt/yoga-mia.png` (Apalu fontuyla yeniden yazıldı); koddaki `yogga` anahtarları eski adla kaldı): 30 kişilik stüdyo ve terası + **75 m² Wellness & Retreat** alanı.
- **Datça Yağhane** (03.12.2026 itibarıyla proje askıda): tescilli markalı zeytinyağı; bahçedeki **Memecik** zeytin ağaçları doğa/gastronomi
  kimliğinin parçasıdır.

## Görsel ve içerik kırmızı çizgisi
- Otel için üretilen ya da sitede kullanılan **hiçbir görselde otelde gerçekte olmayan yapısal bir ekleme
  yapılmaz** (ek havuz, bina, teras, manzara, mobilya vb.). Yalnızca otelin gerçek fiziksel mekânını gösteren
  otantik fotoğraflar esas alınır.
- İzin verilen: renk/ışık düzeltmesi (`tools/grade.swift`), kırpma, kadraj. İzin verilmeyen: AI ile mekân
  üretme/genişletme, stok görseli otelmiş gibi kullanma.
- Var olmayan bir hizmeti, olanağı ya da fiyatı metinde vaat etme.

## Asistan ayrımı
- **Casa di Datça Dijital Asistanı**: otelin 7/24 asistanı (müsaitlik, fiyat, tek çekim / 3-6-9 taksit, nakit/havale, otel içi sorular). Sohbet balonu etiketi "Casa di Datça Asistanı".
- **inciler.ai**: misafirlere ücretsiz kişisel Datça seyahat asistanı; yalnızca koylar, plajlar, yerel restoranlar ve gezi rotaları.
- "Konsiyerj / concierge" kelimesi kullanılmaz. 360° sanal tur, çekimler bitene kadar metinlerde geçmez (oda sekmesi `kuulaEmbedUrl` dolunca kendiliğinden görünür).

## Teknik
- Vite 5 + React 18 + TypeScript + Tailwind 3, `lucide-react` ikonlar. Backend yok, tamamen statik.
- Komutlar: `npm run dev` (http://localhost:3000), `npm run build` (`tsc -b && vite build` → `dist/`),
  `npm run preview`.
- İki sayfa (`vite.config.ts`): `index.html` (ana sayfa) ve `kvkk/index.html`. `base: "./"`: görsel ve
  bağlantı yolları **göreli** kalmalı (GitHub Pages alt adresi için).
- Merkezi ayarlar: `src/config/siteConfig.ts` (telefon, WhatsApp, hero görseli, inciler.ai
  WhatsApp hattı, KVKK veri sorumlusu). Sabit bilgiyi bileşene gömme, buraya ekle.
- Diller: **tr / en / it / ru**. Metinler `src/i18n/translations.ts`; yeni metin her 4 dilde eklenir.
  Dil seçimi `localStorage` `cdd:lang`.
- Odalar: `src/data/rooms.ts` (12 oda, İtalyan yer adlarıyla). KVKK metni: `src/legal/kvkk.ts`.
- Sitede web sohbet penceresi yok (Punn web chat 30.11.2026'da kaldırıldı). Tüm "sor / fiyat al" düğmeleri
  `src/lib/whatsapp.ts` `openWhatsApp(metin)` ile WhatsApp'a gider: mobilde uygulama doğrudan açılır, masaüstünde
  `WhatsAppHandoff` QR kod + WhatsApp Web + telefon penceresi açılır. Hero: `BookingBar`; tek sohbet girişi:
  `WhatsAppButton` (masaüstü sağ alt balon, mobilde rezervasyon çubuğu ekrandan çıkınca alta yapışan buton).
  Kampanyalar sitede gösterilmez (30.11.2026 kaldırıldı); Punn bilgi arşivine eklenir.
  Çocuk sayısı seçilince her çocuk için yaş kutusu açılır (zorunlu), yaşlar WhatsApp mesajına yazılır;
  0–6 yaş ücretsiz (en fazla 2 çocuk), 7 yaş ve üzeri ücretli.
  "Seyahat Rehberi" düğmesi inciler.ai'nin WhatsApp hattına (`incilerWhatsappNumber`) yazar; inciler.ai kodu buraya kopyalanmaz.
- **Sitede Turizmlink yok (03.12.2026 kararı):** Turizmlink otellere yönelik (B2B) bir ürün; misafiri dışarı
  göndermemek ve diğer otellere "Casa'nın yan ürünü" görüntüsü vermemek için üst menü butonu, sağ alt kartı, SSS
  cevabı ve footer linki kaldırıldı (`TurizmlinkBadge`/`TurizmlinkNavButton` kodu ve çeviri metinleri duruyor ama
  kullanılmıyor). Ters yön serbest: Turizmlink kendi sitesinde Casa'yı örnek otel gösterebilir.
- **inciler.ai:** sitede yalnızca "Seyahat Rehberi" bölümü ve düğmesi kalır; footer'daki inciler.ai sitesi linki
  inciler.ai yayına girene kadar kaldırıldı. Terra di Datça ve Yoga Mia bölümleri sitede kalır.
- **Yayın:** Turizmlink linki kalktığı için Casa sitesinin yayını artık Turizmlink'in açılmasını beklemez.
- `public/img`, `public/brand`: gerçek otel fotoğrafları ve marka logoları. `temporary screenshots/` gitignore'da.
- Git deposu; uzak: github.com/bahadirinciler/casa-di-datca (HERKESE AÇIK depo; GitHub Pages önizlemesi https://bahadirinciler.github.io/casa-di-datca/ , noindex). Depoya kişisel veri girmez. Commit/push yalnızca istenince.

## CDD 2027 stratejisi (03.12.2026, Gemini özeti Bahadır onayıyla süzüldü)
- **Asistan:** adı "Casa di Datça Dijital Asistanı"; Punn'daki "Defne" kimliği iptal, Punn talimatlarında inciler.ai
  geçmez. Asistan menü/fiyat uydurmaz, sistemde olmayan indirim ve kesin erken giriş/geç çıkış sözü vermez.
- **Konaklama:** 12 oda, saatlik/günübirlik konaklama yok. Giriş 14:00, çıkış 12:00.
- **Segmentler:** balayı/çiftler (Portofino, jakuzili Cinque Terre), aileler/gruplar (havuz bağlantılı deluxe aile
  odaları Iseo, Maggiore, Garda, Como; Elba; Capri), giriş katı/düz ayak oda isteyenler (tam donanımlı engelli odası yok).
- **Oda gerçekleri:** Elba 1+1, 6 kişilik ve mutfaklı. Deniz manzaralı oda yalnızca 2. kattaki Cinque Terre (jakuzili tek oda) ve Portofino'dur; ikisinin de balkonu/terası yok, deniz manzarası camdan.
- **Terra di Datça:** "tarladan fırına, fırından sofraya" (Akdeniz-İtalyan). Menü, fiyat ve dışarıdan misafir kuralı
  henüz hazır değil; hazır olunca Punn'a ayrı doküman olarak yüklenir.
- **Sezon dışı:** Kasım–Mayıs için Wellness & Retreat kampları düşünülüyor (takvim/paket yok, vaat edilmez).
- **Datça Yağhane:** proje askıda; strateji ve metinlere alınmaz.
- **360°:** Kuula kullanılacak; buton `kuulaEmbedUrl` dolunca kendiliğinden görünür (ek iş yok).
- **Eskalasyon:** grup/etkinlik (5+ oda), özel fiyat, uzun konaklama pazarlığı → işletmeci (Bahadır). Şikâyet,
  iptal/iade uyuşmazlığı, konaklama içi operasyon → otel müdürü (henüz alınmadı; netleşince adı eklenir).
- **Onaylanan politikalar (03.12.2026, Bahadır):**
  - 14 gün öncesine kadar ücretsiz iptal. Daha geç iptalde ve gelinmezse (no-show) kapora iade edilmez.
  - Tarih değişikliği en az 7 gün önceden, müsaitlik ve fiyat farkına göre yapılır.
  - Kesin rezervasyon için ilk gece tutarında kapora alınır.
  - Evcil hayvan (kedi/köpek) kabul edilir; girişte depozito alınır, tutar henüz yazılmadı.
  - Fiziki resepsiyon 09:00–22:00, dijital asistan 7/24 (ileride gece görevlisi düşünülüyor). Kahvaltı 09:00–11:00, serpme.
  - Yoga Mia grup/kamp konaklamaları için hazır.
  - 7 gece ve üzeri konaklamaya özel teklif verilir; oran sabit değildir, teklif Bahadır'dan.
  - Anlaşmalı transfer firması yok; isteyen misafire fiyat alınıp bildirilir.
  - Ekip Türkçe ve İngilizce konuşur; Rusça talepler için ekipten destek sağlanabilir ("Rusça konuşan ekip" denmez).
- **Asistan şimdilik cevaplamaz:** Terra di Datça akşam yemeği / restoran hizmeti (hazır olunca aktif edilir).
- **Onay bekliyor:** 2027 oda fiyatları, kampanya oranları, evcil hayvan depozito tutarı.
- **PMS / kanal yöneticisi:** Exely (03.12.2026 kararı; sözleşme ve API 04.12.2026 bekleniyor). SabeeApp bırakılıyor.
- **Asistan → insan aktarımı:** Punn'da canlı aktarma yok. Kişisel numara misafire verilmez; nasıl haber verileceği
  (otel hattına WhatsApp bildirimi vb.) Punn ekibiyle netleştiriliyor.
- Kişisel WhatsApp taslak akışı bu projenin konusu değildir, buraya yazılmaz.

## Bilinen tutarsızlıklar (karar bekliyor)
- 30 kişilik stüdyo, 75 m² Wellness alanı ve Memecik ağaçları sitede henüz anlatılmıyor (Datça Yağhane askıda).
