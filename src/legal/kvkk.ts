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
const kep = L.kep || "[KEP adresi]";

export const kvkk = {
  title: "Kişisel Verilerin Korunması Hakkında Aydınlatma Metni",
  updated: "Son güncelleme: [GG.AA.YYYY]",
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
              ["KEP", kep],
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
            "Web sitemizdeki sohbet, WhatsApp, Instagram ve Facebook Messenger üzerinden gönderdiğiniz mesajlar ile 7/24 telefon hattımıza yaptığınız aramalar, " +
            "yapay zekâ destekli dijital resepsiyon asistanımız tarafından karşılanır. Asistan; müsaitlik, fiyat, rezervasyon ve seyahat sorularınızı yanıtlar, " +
            "gerektiğinde görüşmeyi ekibimize aktarır. Dilediğiniz an bir çalışanımızla görüşmek istediğinizi belirtebilirsiniz.",
        },
        {
          ul: [
            "Bu kanallarda paylaştığınız ad-soyad, iletişim bilgileri, mesaj içerikleri ve konaklama talepleriniz, talebinizi yanıtlamak ve rezervasyonunuzu yürütmek amacıyla işlenir.",
            "Telefon görüşmeleri, görüşmenin başında yapılan anonsla bilgilendirilmeniz ve [açık rıza alma yöntemi — ör. anonsta onay tuşlaması] ile açık rızanızın alınması hâlinde ses kaydı ve yazılı döküm (transkript) olarak kayıt altına alınabilir. Kayda onay vermemeniz hizmet almanıza engel değildir; rızanızı dilediğiniz zaman geri alabilirsiniz.",
            "Asistanın yanıtları otomatik olarak üretilir; rezervasyonun kesinleşmesi, ödeme ve özel talepler ekibimizce teyit edilir.",
            "WhatsApp üzerinden yapılan sesli aramalar dijital resepsiyon kapsamında değildir ve kayıt altına alınmaz.",
            "Hiçbir kanalda kart numarası veya CVV kodu istemeyiz; lütfen paylaşmayınız. Sağlık bilgisi gibi özel nitelikli verilerinizi de, gerekmedikçe, mesajlarda paylaşmamanızı rica ederiz.",
            "Mesajlaşma ve sesli görüşme altyapısı nedeniyle verileriniz yurt dışındaki hizmet sağlayıcılara aktarılabilir; ayrıntılar aşağıdaki “Aktarım” bölümündedir.",
          ],
        },
        { note: "Telefon anonsunun ve kayıt rızasının nasıl alındığı Punn Digital ile teyit edilip yukarıdaki yer tutucuya yazılmalı. Açık rıza bu sayfayla alınamaz; ayrı ve hizmet şartına bağlanmamış bir onay adımı gerekir." },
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
              ["Müşteri işlem", "Mesaj içerikleri, konaklama ve rezervasyon detayları (tarih, kişi sayısı, oda), hizmet talepleri"],
              ["Finans", "Ödeme durumu (ödendi / bekliyor vb.). Kart numarası ve CVV işlenmez."],
              ["Görsel ve işitsel kayıt", "Telefon görüşmesi ses kayıtları ve transkriptleri (yalnızca kayıt özelliği aktif olduğunda ve rızanızla)"],
              ["İşlem güvenliği", "IP adresi, tarih-saat ve işlem kayıtları (log)"],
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
            "Kişisel verileriniz; web sitesi sohbeti, WhatsApp, Instagram, Facebook Messenger, telefon asistanı, e-posta ve rezervasyon sistemleri aracılığıyla, " +
            "elektronik ortamda otomatik veya kısmen otomatik yöntemlerle toplanır ve KVKK m.5'te yer alan aşağıdaki hukuki sebeplere dayanılarak işlenir:",
        },
        {
          ul: [
            "Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (m.5/2-c): rezervasyon ve konaklama süreçleri",
            "Veri sorumlusunun hukuki yükümlülüğünü yerine getirmesi (m.5/2-ç): konaklama bildirimleri, vergi ve muhasebe kayıtları, işlem logları",
            "Bir hakkın tesisi, kullanılması veya korunması (m.5/2-e): uyuşmazlıklarda delil",
            "İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaat (m.5/2-f): hizmet kalitesi ve bilgi güvenliği",
            "Açık rıza (m.5/1): telefon görüşmelerinin ses kaydı ve transkripti; gerektiğinde yurt dışına aktarım",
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
              ["Retell", "Telefon asistanı ses ve transkript işleme", "[ABD — teyit edilecek]"],
              ["Meta (WhatsApp, Instagram, Messenger)", "Sosyal medya ve mesajlaşma platformları", "[ABD / İrlanda — teyit edilecek]"],
              ["Exely", "Otel yönetim sistemi ve kanal yöneticisi (PMS / Channel Manager)", "[teyit edilecek]"],
              ["Yetkili kamu kurum ve kuruluşları", "Kanunen zorunlu bildirimler ve talepler", "Türkiye"],
            ],
          },
        },
        {
          p:
            "Yurt dışındaki alıcılara yapılan aktarımlar, KVKK m.9 uyarınca; yeterlilik kararı bulunmayan durumlarda Kişisel Verileri Koruma Kurulu'nca ilan edilen " +
            "standart sözleşmelerin imzalanması ve Kurum'a bildirilmesi gibi uygun güvencelerden biri sağlanarak gerçekleştirilir.",
        },
        { note: "Bu cümle ancak her yurt dışı alıcı için standart sözleşme imzalanıp 5 iş günü içinde Kurum'a bildirildiyse doğrudur. Punn Digital'den yazılı teyit alın. Retell'in işleme yeri ile Meta ve Exely'nin konumları da teyit edilmeli." },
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
              ["Sohbet ve mesaj kayıtları", "[X gün / yıl]"],
              ["Telefon ses kayıtları", "[X gün]"],
              ["Telefon görüşmesi transkriptleri", "[X gün / yıl]"],
              ["Rezervasyon ve konaklama kayıtları", "[X yıl]"],
              ["IP ve işlem kayıtları (log)", "[X yıl]"],
              ["Yedekler", "[X gün] döngüsüyle silinir"],
            ],
          },
        },
        { p: "Saklama süresi dolan veya işlenme sebebi ortadan kalkan kişisel veriler silinir, yok edilir ya da anonim hâle getirilir." },
      ],
    },

    {
      id: "web-sitesi",
      title: "Web Sitesi Ziyaretleri",
      blocks: [
        {
          p:
            "Sitemizde reklam veya analiz amaçlı çerez kullanılmaz. Seçtiğiniz dil tercihi yalnızca kendi tarayıcınızda saklanır. " +
            "Sitemiz yazı tiplerini Google Fonts hizmetinden yüklediği için, sayfayı açtığınızda IP adresiniz teknik olarak Google'a (ABD) iletilir.",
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
            `Kayıtlı elektronik posta (KEP), güvenli elektronik imza veya mobil imza ile: ${kep}`,
          ],
        },
        {
          p:
            "Başvurunuzda ad-soyad, T.C. kimlik numarası (yabancılar için uyruk ve pasaport numarası), tebligata esas adres, varsa e-posta ve telefon bilgileriniz ile talebinizin açıklaması yer almalıdır. " +
            "Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır; işlemin ayrıca bir maliyet gerektirmesi hâlinde Kurul'ca belirlenen tarife uygulanabilir. " +
            "Başvurunuzun reddedilmesi, yanıtı yetersiz bulmanız veya süresinde yanıt verilmemesi hâlinde KVKK m.14 uyarınca Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.",
        },
      ],
    },
  ] as Section[],
};
