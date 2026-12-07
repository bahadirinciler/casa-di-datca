import { siteConfig } from "../config/siteConfig";

/**
 * KVKK Aydınlatma Metni — 6698 sayılı Kanun m.10 ve Aydınlatma Yükümlülüğü Tebliği.
 *
 * DÜZENLEME KILAVUZU
 * - [Köşeli parantez] içindeki her şey yer tutucudur; taslak modda sarı işaretlenir. Yayından önce hepsi doldurulmalı.
 * - { note: "…" } blokları yalnızca taslak modda görünür (hukukçu / Punn Digital ile teyit edilecek konular).
 * - Taslak modu kapatmak için: src/config/siteConfig.ts → legal.draft = false
 * - Bu metin hukuki inceleme gerektirir; Punn Digital sözleşmesi ve gerçek veri akışlarıyla karşılaştırılmalıdır.
 */

export type Block =
  | { p: string }
  | { ul: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string };

export type Section = { id: string; title: string; blocks: Block[] };

const L = siteConfig.legal;
const kep: string = L.kep; // şirketin KEP adresi yok (07.12.2026); boşken KEP satırları gösterilmez

export const kvkk = {
  title: "Kişisel Verilerin Korunması Hakkında Aydınlatma Metni",
  updated: "Son güncelleme: 07.12.2026",
  intro:
    `${L.company} (“${L.brand}”, “Şirket”) olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca veri sorumlusu sıfatıyla, ` +
    "misafirlerimizin ve bizimle iletişime geçen kişilerin kişisel verilerini hangi amaçlarla, hangi hukuki sebeplere dayanarak işlediğimizi, kimlere aktardığımızı ve haklarınızı bu metinle bilgilerinize sunarız.",

  sections: [
    {
      id: "veri-sorumlusu",
      title: "Veri Sorumlusu",
      blocks: [
        {
          table: {
            head: ["", ""],
            rows: [
              ["Unvan", L.company],
              ["İşletme", L.brand],
              ["Adres", L.address],
              ["Vergi Dairesi / No", `${L.taxOffice} / ${L.taxNo}`],
              ["E-posta", L.email],
              ["Telefon", L.phone],
              ...(kep ? [["KEP", kep]] : []),
            ],
          },
        },
      ],
    },

    {
      id: "dijital-resepsiyon",
      title: "Dijital Resepsiyon ve Telefon Asistanı Ön Bilgilendirme",
      blocks: [
        {
          p:
            "WhatsApp, Instagram ve Facebook Messenger üzerinden gönderdiğiniz mesajlar ile telefon hattımıza yaptığınız aramalar, " +
            "yapay zekâ destekli dijital asistanımız (Casa di Datça Dijital Asistanı) tarafından 7/24 karşılanır. Asistan; müsaitlik, rezervasyon, ödeme ve konaklama " +
            "sorularınızı yanıtlar, gerektiğinde talebinizi ekibimize iletir. Dilediğiniz an bir çalışanımızla görüşmek istediğinizi belirtebilirsiniz; ekibimiz size döner.",
        },
        {
          ul: [
            "Bu kanallarda paylaştığınız ad-soyad, iletişim bilgileri, mesaj içerikleri ve konaklama talepleriniz, talebinizi yanıtlamak ve rezervasyonunuzu yürütmek amacıyla işlenir.",
            "Telefon görüşmeniz sesli asistan tarafından gerçek zamanlı olarak işlenir. Görüşmenin ses kaydı veya yazılı dökümü (transkript) ancak görüşmenin başında bilgilendirilmeniz ve ayrıca açık onayınızın alınması hâlinde saklanır. Kayda onay vermemeniz hizmet almanıza engel değildir; onayınızı dilediğiniz zaman geri alabilirsiniz.",
            "Asistanın yanıtları otomatik olarak üretilir; rezervasyonun kesinleşmesi, ödeme ve özel talepler ekibimizce teyit edilir.",
            "WhatsApp üzerinden yapılan sesli aramalar dijital resepsiyon kapsamında değildir ve kayıt altına alınmaz.",
            "Hiçbir kanalda kart numarası veya CVV kodu istemeyiz; lütfen paylaşmayınız. Kartla ödemeler, size gönderilen bağlantı üzerinden ödeme kuruluşu PayNKolay'ın güvenli ödeme sayfasında yapılır; kart bilgileriniz Şirketimizle paylaşılmaz. Sağlık bilgisi gibi özel nitelikli verilerinizi de, gerekmedikçe, mesajlarda paylaşmamanızı rica ederiz.",
            "Mesajlaşma ve sesli görüşme altyapısı nedeniyle verileriniz yurt dışındaki hizmet sağlayıcılara aktarılabilir; ayrıntılar aşağıdaki “Aktarım” bölümündedir.",
          ],
        },
        { note: "Punn Digital'den teyit bekleniyor (07.12.2026): sesli asistan kayıt yapıyor mu, anons ve ayrı açık onay nasıl alınıyor, kayıtsız çalışma mümkün mü. Cevaba göre bu bölüm güncellenmeli." },
      ],
    },

    {
      id: "veriler",
      title: "İşlenen Kişisel Veri Kategorileri",
      blocks: [
        {
          table: {
            head: ["Kategori", "Örnek veriler"],
            rows: [
              ["Kimlik", "Ad, soyad; konaklama sırasında yasal bildirim için kimlik/pasaport bilgileri"],
              ["İletişim", "Telefon numarası, e-posta adresi, sosyal medya kullanıcı adı"],
              ["Müşteri işlem", "Mesaj içerikleri, konaklama ve rezervasyon detayları (tarih, kişi sayısı, çocuk yaşları, oda), hizmet talepleri"],
              ["Finans", "Ödeme tutarı ve durumu (ödendi / bekliyor vb.), havale bilgileri. Kart numarası ve CVV Şirketimizce işlenmez."],
              ["Görsel ve işitsel kayıt", "Otelin ortak alanlarındaki güvenlik kamerası görüntüleri; telefon görüşmesi ses kayıtları ve transkriptleri (yalnızca açık onayınızla)"],
              ["İşlem güvenliği", "IP adresi, tarih-saat ve işlem kayıtları (log); otel Wi-Fi bağlantı kayıtları (cihaz bilgisi, iç IP, bağlantı zamanı)"],
            ],
          },
        },
      ],
    },

    {
      id: "amaclar",
      title: "İşleme Amaçları",
      blocks: [
        {
          ul: [
            "Soru ve taleplerinizin yanıtlanması, müsaitlik ve fiyat bilgisinin verilmesi",
            "Rezervasyonun oluşturulması, değiştirilmesi, iptali ve ödeme sürecinin takibi",
            "Konaklama hizmetinin sunulması ve misafir taleplerinin karşılanması",
            "Konaklayan misafirlere ilişkin yasal bildirimlerin yapılması",
            "Hizmet kalitesinin ölçülmesi ve iletişim kanallarımızın iyileştirilmesi",
            "Misafirlerimizin, çalışanlarımızın ve tesisin güvenliğinin sağlanması (güvenlik kameraları)",
            "Otel Wi-Fi hizmetine ilişkin 5651 sayılı Kanun kapsamındaki kayıt yükümlülüklerinin yerine getirilmesi",
            "Bilgi güvenliğinin sağlanması, hukuki uyuşmazlıklarda delil olarak kullanılması",
          ],
        },
      ],
    },

    {
      id: "hukuki-sebepler",
      title: "Hukuki Sebepler ve Toplama Yöntemi",
      blocks: [
        {
          p:
            "Kişisel verileriniz; WhatsApp, Instagram, Facebook Messenger, telefon asistanı, e-posta, rezervasyon sistemleri ve rezervasyonunuzu ilettiği hâllerde " +
            "Booking.com gibi çevrim içi seyahat acenteleri aracılığıyla, otelde ise güvenlik kameraları ve Wi-Fi sistemi aracılığıyla, " +
            "elektronik ortamda otomatik veya kısmen otomatik yöntemlerle toplanır ve KVKK m.5'te yer alan aşağıdaki hukuki sebeplere dayanılarak işlenir:",
        },
        {
          ul: [
            "Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (m.5/2-c): rezervasyon ve konaklama süreçleri",
            "Veri sorumlusunun hukuki yükümlülüğünü yerine getirmesi (m.5/2-ç): kimlik bildirimleri, vergi ve muhasebe kayıtları, Wi-Fi ve işlem kayıtları",
            "Bir hakkın tesisi, kullanılması veya korunması (m.5/2-e): uyuşmazlıklarda delil",
            "İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaat (m.5/2-f): hizmet kalitesi, bilgi güvenliği ve ortak alanlarda güvenlik kamerası kaydı",
            "Açık rıza (m.5/1): telefon görüşmelerinin ses kaydı ve transkriptinin saklanması",
          ],
        },
        { note: "Hukuki sebeplerin her veri akışıyla eşleşmesi hukuk danışmanınızca teyit edilmeli." },
      ],
    },

    {
      id: "aktarim",
      title: "Kişisel Verilerin Aktarıldığı Taraflar ve Yurt Dışına Aktarım",
      blocks: [
        { p: "Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak ve hizmetin gerektirdiği ölçüde aşağıdaki taraflarla paylaşılır:" },
        {
          table: {
            head: ["Alıcı", "Rolü", "Konum"],
            rows: [
              ["Punn Kreatif Dijital Teknolojileri ve Tic. Ltd. Şti. (Punn Digital)", "Dijital resepsiyon hizmet sağlayıcısı (veri işleyen)", "Türkiye"],
              ["Hostinger", "Sunucu ve veritabanı barındırma; telefon kayıtlarının saklanması", "Avrupa Birliği (Litvanya)"],
              ["OpenAI (API)", "Yapay zekâ mesajlaşma altyapısı", "ABD"],
              ["Retell", "Telefon asistanı ses işleme altyapısı", "Yurt dışı (ABD)"],
              ["Meta (WhatsApp, Instagram, Messenger)", "Mesajlaşma platformları", "Yurt dışı (Meta Platforms Ireland Ltd. / Meta Platforms Inc., ABD)"],
              ["PayNKolay", "Ödeme kuruluşu: kartla ödeme kendi güvenli ödeme sayfasında alınır; ödeme bağlantısı için ad, tutar ve iletişim bilgisi aktarılır", "Türkiye"],
              ["SabeeApp", "Önceki rezervasyon ve kanal yönetim sistemi (geçiş süresince)", "Avrupa Birliği"],
              ["Bankalar", "Havale ve ödeme işlemleri", "Türkiye"],
              ["Mali müşavir ve e-fatura hizmet sağlayıcısı", "Muhasebe, vergi ve fatura yükümlülükleri", "Türkiye"],
              ["Yetkili kamu kurum ve kuruluşları", "Kanunen zorunlu bildirimler ve talepler", "Türkiye"],
            ],
          },
        },
        {
          p:
            "Yurt dışındaki alıcılara aktarım, KVKK m.9 uyarınca yeterlilik kararı veya Kişisel Verileri Koruma Kurulu'nca ilan edilen standart sözleşme gibi " +
            "uygun güvencelere dayandırılır. Hizmet sağlayıcılarımızla bu güvencelerin tamamlanmasına ilişkin çalışmalar sürmektedir. " +
            "Hangi alıcı için hangi güvencenin uygulandığını başvurunuz üzerine bildiririz.",
        },
        { note: "Punn Digital'den standart sözleşme ve Kurum'a bildirim belgesi istenecek (07.12.2026, Bahadır: dürüst cümleyle yayına çıkılır). Exely sözleşmesi imzalanınca tüzel kişi ve sunucu konumuyla tabloya eklenir." },
      ],
    },

    {
      id: "saklama",
      title: "Saklama Süreleri",
      blocks: [
        {
          table: {
            head: ["Veri", "Saklama süresi"],
            rows: [
              ["Mesaj ve yazışma kayıtları", "Son mesajdan itibaren 3 yıl"],
              ["Telefon ses kayıtları (onayınızla)", "90 gün"],
              ["Telefon görüşmesi transkriptleri (onayınızla)", "1 yıl"],
              ["Rezervasyon, konaklama ve fatura kayıtları", "İlgili yılın sonundan itibaren 10 yıl"],
              ["Wi-Fi bağlantı kayıtları", "2 yıl"],
              ["IP ve işlem kayıtları (log)", "2 yıl"],
              ["Güvenlik kamerası kayıtları", "30 gün (olay incelemesi gereken kayıtlar inceleme süresince)"],
              ["Yedekler", "35 günlük döngüyle üzerine yazılır"],
            ],
          },
        },
        { p: "Saklama süresi dolan veya işlenme sebebi ortadan kalkan kişisel veriler silinir, yok edilir ya da anonim hâle getirilir. Kimlik bildirimleri yasal Kimlik Bildirme Sistemi üzerinden yapılır; kimlik belgelerinizin fotokopisi alınmaz." },
        { note: "Punn'a mesaj, ses ve transkript saklama süreleri sorulacak; Wi-Fi modeminin 5651 kayıtlarını tutup tutmadığı teknisyene kontrol ettirilecek; kamera kayıt süresi cihaz ayarıyla karşılaştırılacak (07.12.2026)." },
      ],
    },

    {
      id: "kamera",
      title: "Güvenlik Kameraları",
      blocks: [
        {
          p:
            "Misafirlerimizin, çalışanlarımızın ve tesisin güvenliği için otelin bina içi ortak alanları, bahçe, otopark, mutfak ve bar alanlarında güvenlik kamerası bulunur. " +
            "Odalarda, banyo ve tuvaletlerde kamera yoktur. Kamera bulunan alanlar uyarı levhalarıyla belirtilir. Kayıtlar yalnızca yetkili kişilerce, güvenlik ve olay " +
            "incelemesi amacıyla izlenir; kanunen yetkili kurumların talebi dışında üçüncü kişilerle paylaşılmaz.",
        },
      ],
    },

    {
      id: "web-sitesi",
      title: "Web Sitesi Ziyaretleri",
      blocks: [
        {
          p:
            "Sitemizde reklam veya analiz amaçlı çerez kullanılmaz. Seçtiğiniz dil tercihi yalnızca kendi tarayıcınızda saklanır. " +
            "Sitemizi sunan barındırma ve içerik dağıtım hizmet sağlayıcıları (GitHub, Cloudflare; ABD), sayfayı açtığınızda IP adresinizi bağlantının kurulması için teknik olarak işler.",
        },
      ],
    },

    {
      id: "haklar",
      title: "KVKK m.11 Kapsamındaki Haklarınız",
      blocks: [
        { p: "Veri sorumlusuna başvurarak:" },
        {
          ul: [
            "Kişisel verilerinizin işlenip işlenmediğini öğrenme,",
            "İşlenmişse buna ilişkin bilgi talep etme,",
            "İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,",
            "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,",
            "Eksik veya yanlış işlenmişse düzeltilmesini isteme,",
            "KVKK m.7'de öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,",
            "Düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,",
            "İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,",
            "Kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
          ],
        },
        { p: "haklarına sahipsiniz." },
      ],
    },

    {
      id: "basvuru",
      title: "Başvuru Yöntemi",
      blocks: [
        { p: "Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak aşağıdaki yollarla iletebilirsiniz:" },
        {
          ul: [
            `Yazılı olarak: ıslak imzalı dilekçeyle, ${L.address} adresine elden, posta veya noter aracılığıyla`,
            `E-posta ile: daha önce tarafımıza bildirdiğiniz ve sistemimizde kayıtlı e-posta adresinizden ${L.email} adresine`,
            kep
              ? `Kayıtlı elektronik posta (KEP), güvenli elektronik imza veya mobil imza ile: ${kep}`
              : `Güvenli elektronik imza veya mobil imza ile imzalanmış olarak: ${L.email}`,
          ],
        },
        {
          p:
            "Başvurunuzda ad-soyad, T.C. kimlik numarası (yabancılar için uyruk ve pasaport numarası), tebligata esas adres, varsa e-posta ve telefon bilgileriniz ile talebinizin açıklaması yer almalıdır. " +
            "Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır; işlemin ayrıca bir maliyet gerektirmesi hâlinde Kurul'ca belirlenen tarife uygulanabilir. " +
            "Başvurunuzun reddedilmesi, yanıtı yetersiz bulmanız veya süresinde yanıt verilmemesi hâlinde KVKK m.14 uyarınca, yanıtı öğrendiğiniz tarihten itibaren 30 gün " +
            "ve her hâlde başvuru tarihinden itibaren 60 gün içinde Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.",
        },
      ],
    },
  ] as Section[],
};
