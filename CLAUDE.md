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
- **Casa di Datça Dijital Asistanı**: otelin 7/24 asistanı (müsaitlik, fiyat, tek çekim / 12 taksite kadar (taksitte vade farkı), nakit/havale, otel içi sorular). Sohbet balonu etiketi "Casa di Datça Asistanı".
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
  Punn → Ayarlar → AI Kişiliği (03.12.2026'da Punn açtı): insan kimliği yok (yaş/deneyim/memleket boş, cinsiyet
  belirtilmez), kısa tanım "yapay zekâ destekli dijital asistan"; sorulunca gerçek kişi olmadığını söyler.
  Bilgi kaynağı Punn'da tek dosya: `punn/Casa_Di_Datca_Egitim_Seti_Revize_v7.xlsx` (git dışı).
- **Konaklama:** 12 oda, saatlik/günübirlik konaklama yok. Giriş 14:00, çıkış 12:00.
- **Segmentler:** balayı/çiftler (Portofino, jakuzili Cinque Terre), aileler/gruplar (havuz bağlantılı deluxe aile
  odaları Iseo, Maggiore, Garda, Como; Elba; Capri), giriş katı/düz ayak oda isteyenler (tam donanımlı engelli odası yok).
- **Oda gerçekleri:** Elba 1+1, 6 kişilik ve mutfaklı. Deniz manzaralı oda yalnızca 2. kattaki Cinque Terre (jakuzili tek oda; banyosunda duşakabin yok, jakuzili küvet var) ve Portofino'dur; ikisinin de balkonu/terası yok, deniz manzarası camdan. Cinque Terre dışındaki tüm odalarda duşakabin var.
- **Oda fiyat grupları (05.12.2026, Bahadır; ucuzdan pahalıya):** 1. Standart: Orvieto (2), Lerici (2), Arezzo (3).
  2. Deluxe: Portofino (2), Lucca (4). 3. Havuz aile odaları: Iseo, Maggiore, Como, Garda (4'er) + balayı odası Cinque Terre (2).
  4. Aile suit / ev: Elba (6), Capri (6). Yatak notu (05.12.2026): Iseo, Maggiore ve Lucca: 1 çift kişilik + açılır çekyat (2 kişi);
  Como ve Garda (55 m²): 1 çift + 2 tek; Elba ve Capri: 5.-6. kişi açılır çekyatta. Oda bilgileri sitede `rooms.ts`'de (m², yatak, manzara, veranda). Kıtlık gerçektir: asistan "bu oda tipimizden yalnızca
  bu odamız kaldı" diyebilir (müsaitlik doğruysa).
- **Terra di Datça:** "tarladan fırına, fırından sofraya" (Akdeniz-İtalyan). Açılış planı: 1 Mayıs 2027 (05.12.2026). Menü, fiyat ve dışarıdan misafir kuralı
  henüz hazır değil; hazır olunca Punn'a ayrı doküman olarak yüklenir.
- **Sezon dışı:** Kasım–Mayıs için Wellness & Retreat kampları düşünülüyor (takvim/paket yok, vaat edilmez).
- **Datça Yağhane:** proje askıda; strateji ve metinlere alınmaz.
- **360°:** Kuula kullanılacak; buton `kuulaEmbedUrl` dolunca kendiliğinden görünür (ek iş yok).
- **Eskalasyon:** grup/etkinlik (5+ oda), özel fiyat, uzun konaklama pazarlığı → işletmeci (Bahadır). Şikâyet,
  iptal/iade uyuşmazlığı, konaklama içi operasyon → otel müdürü (henüz alınmadı; netleşince adı eklenir).
- **Onaylanan politikalar (03.12.2026, Bahadır):**
  - 7 gün öncesine kadar ücretsiz iptal (06.12.2026'da 14 günden 7 güne indi). Daha geç iptalde ve gelinmezse (no-show) kapora iade edilmez.
  - OTA'larda (Booking vb.) de iptal 7 gün (06.12.2026): hiçbir kanal doğrudan rezervasyondan esnek olmaz. Öneri: OTA'da ayrıca biraz
    daha ucuz "iade edilmez" fiyat. Asistan OTA misafirini iptale yönlendirmez; karar misafirindir (OTA sözleşmesi riski).
  - Tarih değişikliği en az 7 gün önceden, müsaitlik ve fiyat farkına göre yapılır.
  - Kesin rezervasyon için ilk gece tutarında kapora alınır.
  - Evcil hayvan (kedi/köpek) kabul edilir; kilo sınırı yok; saldırgan/dövüş ırkları (Pit Bull, American Terrier vb.; liste netleşecek) kabul edilmez. Havuz alanına tasmayla girebilir. Girişte 2.500 TL nakit depozito,
    çıkışta hasar yoksa iade (04.12.2026). Ortak alanda serbest bırakılmaz, tasmayla gezdirilir, bahçedeki tuvaleti sahibi toplar.
  - Otelde 24 saat görevli var: gündüz resepsiyonu 07:30'da başlar, gece görevlisi 17:30–07:30 otelde (05.12.2026); dijital asistan 7/24. Varışta ödeme yok; ödeme yapılana kadar oda satışta kalır. Kahvaltı 09:00–11:00, serpme.
  - Yoga Mia grup/kamp konaklamaları için hazır.
  - Uzun konaklamada (04.12.2026: 5 gece ve üzeri) asistan fiyat aşamasında Bahadır'a yönlendirir; özel teklif Bahadır'dan, oran sabit değildir.
  - Anlaşmalı transfer firması yok; isteyen misafire fiyat alınıp bildirilir.
  - Ekip Türkçe ve İngilizce konuşur; Rusça talepler için ekipten destek sağlanabilir ("Rusça konuşan ekip" denmez).
- **04.12.2026 kararları (Bahadır):**
  - Asistan Exely bağlanana kadar fiyat vermez; bilgileri toplar, fiyatı ekip iletir. Exely API'yi Punn (Helin Hn) bağlayacak;
    sonra müsaitlik, fiyat ve ek ücretler Exely'den gelir.
  - Erken giriş otelin o günkü durumuna göre (oda hazırsa istenen saatte). Ücretsiz geç çıkış yok; yalnızca ücret karşılığı,
    duruma göre. Hiçbir konuda "garanti" dili kullanılmaz.
  - Kutlama/süsleme/pasta ücretli, talebe göre fiyatlandırılır. Belge: Kültür ve Turizm Bakanlığı onaylı.
  - Şikâyet ve operasyon talepleri şimdilik Bahadır'a (bildirim); müdür alınınca onun hattı yazılır.
  - Taksit/ödeme linki: PayNKolay (ayrıca çalışılacak). 05.12.2026 PayNKolay incelendi: 12 taksite kadar link; tek çekimde fiyat aynı (komisyonu otel öder), 2–12 taksitte vade farkı misafire yansıtılır; yabancı kart yalnızca tek çekim; ödeme yalnızca TL. Ayrıntı `punn/paynkolay-egitimi.md` (git dışı). Satış süreci taslağı: `punn/satis-sureci-senaryo.md` (git dışı).
  - Punn kaynak planı: Excel eğitim seti + Konaklama Rehberi + oda fotoğrafları (oda adlı klasörler) + Kampanyalar
    (yalnızca kampanya varken; bitince silinir) + rol oyunundan çıkacak satış/itiraz dosyası. Rezervasyon sonrası
    Punn misafire 2 kez yazar (varışa 1 hafta kala hatırlatma + giriş günü varış bilgisi) ve inciler.ai linkini verir; misafir
    inciler.ai'yi kendisi başlatır, Casa misafir verisini inciler.ai'ye aktarmaz (05.12.2026; ayrıntı inciler.ai/notlar); çıkış sonrası Google yorum linki gönderilir: https://g.page/r/CcQ_P7VK1VHZEBM/review (olumsuz deneyimde gönderilmez).
  - Minimum gece şartı şu an yok (Exely'de tanımlanırsa oradan gelir). Bahçede çocuk oyun parkı var. Wi-Fi tek ortak
    şifre; şifre yalnızca Punn dosyasında (repo herkese açık, buraya yazılmaz).
- **Asistan şimdilik cevaplamaz:** Terra di Datça akşam yemeği / restoran hizmeti (hazır olunca aktif edilir).
  İstisna (04.12.2026): gruplara akşam yemeği verilebilir; detay ve fiyat Bahadır'dan.
- **Onay bekliyor:** 2027 oda fiyatları, kampanya oranları.
- **PMS / kanal yöneticisi:** Exely (03.12.2026 kararı; sözleşme ve API 04.12.2026 bekleniyor). SabeeApp bırakılıyor.
  06.12.2026: Exely'de OTA'lardan düşük **doğrudan satış fiyatı** tanımlanacak ("doğrudan rezervasyon avantajı"; "size özel fiyat" ve
  sahte "kampanya" denmez); AI asistan (Punn) Exely'de ayrı bir satış kanalı olur. Telefonda fiyat verilmez, fiyat WhatsApp'tan yazılı gider.
- **Asistan → insan aktarımı:** Punn'da canlı aktarma yok. Kişisel numara misafire verilmez; nasıl haber verileceği
  (otel hattına WhatsApp bildirimi vb.) Punn ekibiyle netleştiriliyor.
- Kişisel WhatsApp taslak akışı bu projenin konusu değildir, buraya yazılmaz.

## KVKK (07.12.2026, Bahadır kararları; hukuk ajanı raporuyla)
- Aydınlatma metni (`src/legal/kvkk.ts`) dolduruldu, taslak modu kapatıldı (`legal.draft=false`). Yayından sonra bir avukata okutulmalı.
- 0544 hattını Punn'un sesli AI'ı açıyor. Kayıt/anons/ayrı onay ve yurt dışı aktarım standart sözleşmesi Punn'dan teyit bekliyor
  (`punn/helin-sorulari.md` 21, 24–26). Metinde dürüst ifade: "güvencelerin tamamlanmasına ilişkin çalışmalar sürmektedir".
- Saklama: mesaj 3 yıl, ses 90 gün, transkript 1 yıl, rezervasyon/fatura 10 yıl, Wi-Fi ve log 2 yıl, kamera 30 gün, yedek 35 gün.
- KEP yok (KEP satırları kod içinde koşullu). Kimlik fotokopisi alınmaz; bildirim KBS ile.
- Kameralar: bina içi ortak alanlar, bahçe, otopark, mutfak, bar (odalarda yok). Açık işler: kamera bulunan alanlara uyarı levhası;
  mutfak/bar kameraları için çalışan aydınlatma metni; kamera cihazının kayıt süresi 30 güne ayarlı mı; Wi-Fi modemi 5651 kayıtlarını tutuyor mu (teknisyen).
- Yazı tipleri siteye gömüldü (@fontsource), Google Fonts kaldırıldı: ziyaretçi IP'si Google'a gitmez.

## Fikir notları (karar bekliyor)
- **Misafir yorumları / UGC videoları bölümü (Bahadır, 06.12.2026):** sitede gerçek misafir yorumları ve bizi anlatan videolar.
  Kurallar: yalnızca gerçek yorum (kaynak + tarih, ör. Google); yüzü/sesi görünen videoda misafirin yazılı izni (KVKK);
  ücretli/ikramlı içerik varsa açıkça belirtilir (Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği); uydurma/düzenlenmiş yorum yok.

## Bilinen tutarsızlıklar (karar bekliyor)
- 75 m² Wellness alanı ve Memecik ağaçları sitede henüz anlatılmıyor (Datça Yağhane askıda). 30 kişilik stüdyo, stüdyonun
  konaklayan misafirlere ücretsiz olduğu ve 20 takım mat/blok/yastık 06.12.2026'da Yoga Mia bölümüne eklendi.
