import { siteConfig } from "../config/siteConfig";
import type { Section } from "./kvkk";

/**
 * Gizlilik Politikası (/gizlilik/). Meta (WhatsApp Business) profilindeki "gizlilik politikası" alanı için ayrı, kısa ve okunaklı sayfa.
 * Ayrıntılı hukuki metin KVKK Aydınlatma Metni'dir (/kvkk/); bu sayfa ona bağlanır ve onunla çelişmemelidir.
 * Yeni bir veri akışı eklenince (ör. e-posta pazarlaması, yeni sağlayıcı) iki metin birlikte güncellenir.
 */

const L = siteConfig.legal;

export const gizlilik = {
  title: "Gizlilik Politikası",
  updated: "Son güncelleme: 24.12.2026",
  intro:
    `${L.company} (“${L.brand}”) olarak gizliliğinize saygı duyuyoruz. Bu sayfa; web sitemizi, WhatsApp, Instagram, Facebook Messenger ve telefon üzerinden ` +
    "bizimle iletişime geçtiğinizde, rezervasyon yaptığınızda ve kampanya ya da bilgilendirme mesajlarımızı aldığınızda kişisel bilgilerinizin nasıl kullanıldığını kısaca anlatır. " +
    "Hukuki ayrıntılar KVKK Aydınlatma Metni'ndedir (www.casadidatca.com/kvkk/). An English summary is at the end of this page.",

  sections: [
    {
      id: "kimiz",
      title: "Biz Kimiz",
      blocks: [
        {
          table: {
            head: ["", ""],
            rows: [
              ["İşletme", L.brand],
              ["Unvan", L.company],
              ["Adres", L.address],
              ["E-posta", L.email],
              ["Telefon / WhatsApp", L.phone],
            ],
          },
        },
      ],
    },

    {
      id: "topladigimiz-bilgiler",
      title: "Hangi Bilgileri Topluyoruz",
      blocks: [
        {
          ul: [
            "Ad, soyad, telefon numarası, e-posta adresi ve iletişim dili",
            "Bize WhatsApp, Instagram, Facebook Messenger, telefon veya e-posta ile yazdığınız mesajların içeriği",
            "Rezervasyon bilgileri: tarihler, kişi sayısı, çocuk yaşları, oda tercihi, özel istekler",
            "Konaklama sırasında yasal bildirim için gereken kimlik bilgileri",
            "Ödeme durumu (ödendi / bekliyor). Kart numaranızı ve CVV kodunuzu istemeyiz ve saklamayız.",
          ],
        },
      ],
    },

    {
      id: "nasil-kullaniyoruz",
      title: "Bilgilerinizi Nasıl Kullanıyoruz",
      blocks: [
        {
          ul: [
            "Sorularınızı yanıtlamak, müsaitlik ve fiyat bilgisi vermek",
            "Rezervasyonunuzu oluşturmak, değiştirmek, iptal etmek ve ödeme sürecini takip etmek",
            "Konaklamanız süresince hizmet vermek ve yasal bildirimleri yapmak",
            "Daha önce bizde konaklamış misafirlerimize kampanya ve bilgilendirme mesajı göndermek (aşağıdaki “İletişim Tercihleriniz” bölümüne bakın)",
            "Hizmet kalitesini artırmak, güvenliği sağlamak ve hukuki yükümlülüklerimizi yerine getirmek",
          ],
        },
        { p: "Bilgilerinizi satmayız ve reklam ağlarıyla paylaşmayız." },
      ],
    },

    {
      id: "yapay-zeka",
      title: "Dijital Asistan",
      blocks: [
        {
          p:
            "WhatsApp, Instagram ve Messenger mesajlarınız ile telefon aramalarınız, yapay zekâ destekli dijital asistanımız (Casa di Datça Dijital Asistanı) tarafından karşılanabilir. " +
            "Asistanın yanıtları otomatik üretilir; rezervasyonun kesinleşmesi ve ödeme ekibimizce teyit edilir. Dilediğiniz an bir çalışanımızla görüşmek istediğinizi yazabilirsiniz.",
        },
      ],
    },

    {
      id: "iletisim-tercihleri",
      title: "İletişim Tercihleriniz",
      blocks: [
        {
          p:
            "Kampanya ve bilgilendirme mesajlarımızı almak istemiyorsanız, WhatsApp mesajındaki “RET” (İngilizce mesajlarda “STOP”) düğmesine basabilir ya da “RET” yazabilirsiniz. " +
            `Aynı talebi ${L.email} adresine e-posta ile veya ${L.phone} numarasından da iletebilirsiniz. Talebiniz doğrultusunda adresinize/numaranıza pazarlama mesajı göndermeyi bırakırız. ` +
            "Rezervasyonunuzla ilgili zorunlu bilgilendirmeler bundan etkilenmez.",
        },
      ],
    },

    {
      id: "paylasim",
      title: "Bilgilerinizi Kimlerle Paylaşıyoruz",
      blocks: [
        { p: "Bilgileriniz yalnızca hizmeti sunmak için gerektiği ölçüde, aşağıdaki hizmet sağlayıcılarla paylaşılır. Tam liste ve yurt dışına aktarım güvenceleri KVKK Aydınlatma Metni'ndedir." },
        {
          ul: [
            "Mesajlaşma platformları: Meta (WhatsApp, Instagram, Messenger)",
            "Dijital resepsiyon ve yapay zekâ mesajlaşma altyapısı: Punn Digital ve onun alt hizmet sağlayıcıları",
            "Rezervasyon ve oda yönetim sistemi: Smartinn",
            "Kartla ödeme: PayNKolay (kart bilgileriniz yalnızca ödeme kuruluşunun güvenli sayfasında girilir)",
            "Mali müşavir, bankalar ve kanunen yetkili kamu kurumları",
          ],
        },
      ],
    },

    {
      id: "web-sitesi",
      title: "Web Sitemiz ve Çerezler",
      blocks: [
        {
          p:
            "Sitemizde reklam veya analiz amaçlı çerez kullanılmaz. Seçtiğiniz dil yalnızca kendi tarayıcınızda saklanır. " +
            "Sitemizi sunan barındırma ve içerik dağıtım sağlayıcıları, sayfayı açtığınızda IP adresinizi bağlantının kurulması için teknik olarak işler.",
        },
      ],
    },

    {
      id: "saklama",
      title: "Ne Kadar Süre Saklıyoruz",
      blocks: [
        {
          p:
            "Bilgilerinizi, işleme amacının gerektirdiği süre ve kanunların öngördüğü süre boyunca saklarız (ör. mesaj kayıtları son mesajdan itibaren 3 yıl, rezervasyon ve fatura kayıtları 10 yıl). " +
            "Süre dolunca silinir, yok edilir veya anonim hâle getirilir. Ayrıntılı süreler KVKK Aydınlatma Metni'ndedir.",
        },
      ],
    },

    {
      id: "haklariniz",
      title: "Haklarınız",
      blocks: [
        {
          p:
            "Kişisel verilerinize erişme, düzeltilmesini veya silinmesini isteme, işlenmesine itiraz etme ve KVKK m.11'deki diğer haklarınızı kullanmak için " +
            `${L.email} adresine yazabilirsiniz. Başvuru yöntemi ve süreler KVKK Aydınlatma Metni'ndedir.`,
        },
      ],
    },

    {
      id: "english",
      title: "English Summary",
      blocks: [
        {
          p:
            `${L.brand} (operated by ${L.company}, Datça, Türkiye) collects the details you give us (name, phone, e-mail, language, message content, booking details) ` +
            "when you contact us through WhatsApp, Instagram, Messenger, phone, e-mail or our website, and when you book. We use them to answer you, handle your booking and stay, " +
            "and, if you have stayed with us before, to send you offers about our hotel. We do not sell your data. We never ask for or store card numbers; card payments are taken on our payment provider's secure page.",
        },
        {
          p:
            "Our messaging runs through Meta (WhatsApp, Instagram, Messenger), Punn Digital (our digital reception provider) and Smartinn (our booking system); " +
            `we also share data with our accountant, banks and authorities where the law requires. To stop marketing messages, tap STOP in our WhatsApp message, reply STOP, or write to ${L.email}. ` +
            `To access, correct or delete your data, contact ${L.email}. Our website uses no advertising or analytics cookies. The full legal text (Turkish) is at www.casadidatca.com/kvkk/.`,
        },
      ],
    },
  ] as Section[],
};
