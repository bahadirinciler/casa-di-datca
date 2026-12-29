import { siteConfig } from "../config/siteConfig";

/**
 * Eski Misafir Yılbaşı Kampanyası (12.12.2026–15.01.2027) koşulları — /kampanya/ sayfası.
 * Menüde ve site haritasında yoktur; yalnızca kampanya mesajlarındaki bağlantıyla açılır (noindex).
 * Kampanya bitince sayfa kaldırılabilir. Kararlar: punn/kampanya/1-kampanya-eski-misafir-aralik-2026.md (git dışı).
 */

export type Lang = "tr" | "en" | "ru";
export type Section = { title: string; items: string[] };
export type Content = { label: string; title: string; intro: string; updated: string; sections: Section[]; contact: string };

const L = siteConfig.legal;

export const kampanya: Record<Lang, Content> = {
  tr: {
    label: "Kampanya koşulları",
    title: "Eski Misafir Yılbaşı Kampanyası",
    intro:
      "Bu sayfa, daha önce Casa di Datça'da konaklamış misafirlerimize gönderilen yılbaşı kampanyasının koşullarını açıklar. Sorularınız için WhatsApp'tan bize yazabilirsiniz.",
    updated: "Son güncelleme: 29.12.2026",
    sections: [
      {
        title: "Kapsam ve süre",
        items: [
          "Kampanya, 12 Aralık 2026 – 15 Ocak 2027 tarihleri arasında yapılan rezervasyonlarda geçerlidir; konaklamalar 2027 sezonu (Mayıs–Ekim) içindir.",
          "Kampanya, daha önce otelimizde konaklamış misafirlerimize özeldir. Kişisel kampanya kodunuz (CDD-…) varsa rezervasyonda belirtin; yoksa konaklama yılınızı bildirmeniz yeterlidir, kayıtlarımızdan kontrol ederiz.",
          "Kampanya sınırlı sayıda hediye çekiyle geçerlidir. Casa di Datça, kampanyayı 15 Ocak 2027'dan önce sona erdirebilir; sona ermeden önce yapılmış rezervasyonlar geçerliliğini korur.",
          "Rezervasyonlar müsaitliğe bağlıdır.",
          "1–10 Mayıs ve 1–30 Haziran 2027 tarihleri kampanya kapsamı dışındadır; bu tarihler için rezervasyon alınmaz (10–13 Mayıs'taki %55 indirimli odalar hariç). Hediye çekinde de bu tarihler seçilemez.",
        ],
      },
      {
        title: "İndirimler",
        items: [
          "Doğrudan rezervasyon avantajı: Otelimizden doğrudan yapılan rezervasyonlarda en uygun fiyatımızı sunarız.",
          "Erken rezervasyon indirimi: Mayıs ve Ekim %20, Eylül %15, Temmuz ve Ağustos %10. Kampanyadan yapılan tüm rezervasyonlarda geçerlidir.",
          "Peşin ödeme indirimi: 3 gece ve üzeri konaklamanın tamamı rezervasyon sırasında ödendiğinde %15.",
          "Kişisel ekstra indirim: Kampanya kodunuzda yazan tutar (geçmiş konaklama gecelerinize göre 500–3.000 TL). En az 3 gecelik konaklamalarda kullanılır (ödeme şekli şartı yoktur) ve yalnızca bir kez kullanılır: kendi rezervasyonunuzda ya da aldığınız bir hediye çekinde.",
          "Kişisel ekstra indirim tutarı, geçmişte bizde kaldığınız toplam gece sayısına göre belirlenir: 1 gece 500 TL; 2 gece 1.000 TL; 3 gece 1.500 TL; 4 gece 1.800 TL; 5 gece 2.100 TL; 6 gece 2.300 TL; 7 gece 2.500 TL; 8 gece 2.700 TL; 9 gece 2.900 TL; 10 gece ve üzeri 3.000 TL (en çok).",
          "%55 indirimli odalar: 10–13 Mayıs 2027 (3 gece) tarihlerinde 5 oda (Orvieto, Lerici, Arezzo, Portofino, Lucca), %55 indirimle, tamamı peşin ödemede ve ilk yazanlara verilir. Bu odalara kişisel ekstra indirim eklenmez.",
          "İndirimler art arda uygulanır; oranlar toplanmaz. Size yazılı olarak bildirilen fiyat, vergiler dahil ödeyeceğiniz toplam tutardır.",
        ],
      },
      {
        title: "Ödeme",
        items: [
          "Fiyatlar Türk lirası olarak bildirilir ve rezervasyon günü sabitlenir.",
          "Rezervasyon, 1 gecelik kapora EFT/havale ya da kredi kartıyla ödendiğinde kesinleşir. Kapora alınana kadar oda satışa açık kalır.",
          "1–2 gecelik konaklamalarda kalan tutar otele girişte peşin ödenir. 3 gece ve üzeri konaklamalarda kişisel ekstra indirim uygulanır; kalan tutar rezervasyon sırasında ödenirse ayrıca peşin ödeme indirimi de uygulanır, otelde ödenirse peşin ödeme indirimi uygulanmaz.",
          "Ödeme EFT/havale ya da kredi kartıyla yapılabilir; kredi kartıyla tek çekimde fiyat aynıdır. Taksitli ödemede (9 taksite kadar) vade farkı eklenir. Yurt dışı kartlarla yalnızca tek çekim yapılabilir.",
        ],
      },
      {
        title: "Hediye çeki",
        items: [
          "Kampanya kendiniz için ya da bir yakınınıza hediye olarak alınabilir.",
          "Hediye çekinde ay, oda, gece ve kişi sayısını satın alan kişi seçer ve tutarın tamamını öder. Hediye çeki, alıcının adına ve bir hediye koduyla (HDY-…) hazırlanır.",
          "Hediye çekini alan kişi kodunu WhatsApp'tan bize yazar; kendisi için ayrılan ay içinde, müsaitliğe göre tarihlerini seçer. Fiyatlarımız aylık olduğu için aynı ay içindeki tarih seçimi fiyatı değiştirmez.",
          "Başka bir aya geçişte iki ay arasındaki fiyat farkı alınır; daha uygun bir aya geçişte fark iade edilmez.",
        ],
      },
      {
        title: "Tarih değişikliği ve iptal",
        items: [
          "Kaporalı rezervasyonlar (kalan tutar otelde ödenecek): girişten 7 gün öncesine kadar ücretsiz iptal; daha geç iptalde ve gelinmemesi durumunda kapora iade edilmez.",
          "Tamamı peşin ödenmiş rezervasyonlar ve hediye çekleri: girişten 14 gün öncesine kadar bir kez ücretsiz tarih değişikliği yapılabilir (müsaitlik ve fiyat farkına göre).",
          "Tamamı peşin ödenmiş rezervasyonun girişten 14 günden daha önce iptalinde ödenen tutar iade edilmez; bir sonraki sezonun sonuna kadar geçerli Casa kredisine çevrilir. Daha geç iptalde ve gelinmemesi durumunda iade yapılmaz.",
          "Otelden kaynaklanan bir nedenle konaklama gerçekleşemezse ödemenin tamamı iade edilir.",
          "Belirli bir tarihte verilen konaklama hizmetlerinde, Mesafeli Sözleşmeler Yönetmeliği uyarınca cayma hakkı bulunmamaktadır.",
        ],
      },
      {
        title: "Genel",
        items: [
          "Kişisel ekstra indirim ve Casa kredisi nakde çevrilmez. Kampanya kodu kişiye özeldir.",
          "Kampanya, başka bir indirim ya da kampanyayla birleştirilmez.",
          "Kampanya mesajlarını almak istemiyorsanız mesaja RET yazmanız yeterlidir. Kişisel verilerinizle ilgili bilgi için KVKK Aydınlatma Metnimizi inceleyebilirsiniz.",
        ],
      },
    ],
    contact: `${L.company} · ${L.brand} · ${L.address} · ${L.phone} · ${L.email}`,
  },
  en: {
    label: "Campaign terms",
    title: "Returning Guest New Year Offer",
    intro:
      "This page explains the terms of the New Year offer sent to guests who have previously stayed at Casa di Datça. If you have any questions, write to us on WhatsApp.",
    updated: "Last updated: 29.12.2026",
    sections: [
      {
        title: "Scope and period",
        items: [
          "The offer applies to bookings made between 12 December 2026 and 15 January 2027 for stays in the 2027 season (May–October).",
          "The offer is for guests who have stayed with us before. If you have a personal campaign code (CDD-…), mention it when booking; if you do not, just tell us the year of your stay and we will check our records.",
          "The offer is limited to a set number of gift vouchers. Casa di Datça may end the offer before 15 January 2027; bookings made before that remain valid.",
          "All bookings are subject to availability.",
          "1–10 May and 1–30 June 2027 are not included in this offer and cannot be booked (except the 55%-off rooms on 10–13 May). These dates cannot be chosen for a gift voucher either.",
        ],
      },
      {
        title: "Discounts",
        items: [
          "Direct booking advantage: we offer our best rate for bookings made directly with the hotel.",
          "Early booking discount: May and October 20%, September 15%, July and August 10%. Applies to all bookings made under this offer.",
          "Advance payment discount: 15% when the full amount for a stay of 3 nights or more is paid at the time of booking.",
          "Personal extra discount: the amount stated with your campaign code (TL 500–3,000, based on your past nights with us). It applies to stays of at least 3 nights (no payment-method condition) and can be used once: on your own booking or on a gift voucher you buy.",
          "The personal extra discount depends on your total past nights with us: 1 night TL 500; 2 nights TL 1,000; 3 nights TL 1,500; 4 nights TL 1,800; 5 nights TL 2,100; 6 nights TL 2,300; 7 nights TL 2,500; 8 nights TL 2,700; 9 nights TL 2,900; 10 nights or more TL 3,000 (maximum).",
          "Rooms at 55% off: 5 rooms (Orvieto, Lerici, Arezzo, Portofino, Lucca) for 10–13 May 2027 (3 nights), at 55% off, paid in full in advance, first come first served. The personal extra discount does not apply to these rooms.",
          "Discounts are applied one after another; percentages are not added together. The price we confirm to you in writing is the total amount payable, including taxes.",
        ],
      },
      {
        title: "Payment",
        items: [
          "Prices are quoted in Turkish lira and fixed on the day of booking.",
          "A booking is confirmed once a one-night deposit is paid by bank transfer or credit card. Until then the room remains on sale.",
          "For stays of 1–2 nights, the balance is paid on arrival. For stays of 3 nights or more, the personal extra discount applies; the advance payment discount also applies if the balance is paid at the time of booking, and does not apply if it is paid at the hotel.",
          "You can pay by bank transfer or credit card; a single card payment costs the same. Instalment payments (up to 9) carry an additional interest charge. Foreign cards can only be charged in a single payment.",
        ],
      },
      {
        title: "Gift vouchers",
        items: [
          "You can take the offer for yourself or as a gift for someone close to you.",
          "For a gift voucher, the buyer chooses the month, room, number of nights and guests, and pays the full amount. The voucher is issued in the recipient's name with a gift code (HDY-…).",
          "The recipient sends us the code on WhatsApp and chooses their dates within the reserved month, subject to availability. Our prices are monthly, so choosing different dates within the same month does not change the price.",
          "Moving to another month requires paying the price difference between the two months; no refund is given when moving to a cheaper month.",
        ],
      },
      {
        title: "Changes and cancellation",
        items: [
          "Bookings with a deposit (balance payable at the hotel): free cancellation up to 7 days before arrival; later cancellations and no-shows forfeit the deposit.",
          "Bookings paid in full and gift vouchers: dates can be changed once free of charge up to 14 days before arrival (subject to availability and any price difference).",
          "If a booking paid in full is cancelled more than 14 days before arrival, the amount paid is not refunded but converted into Casa credit valid until the end of the following season. Later cancellations and no-shows are non-refundable.",
          "If the stay cannot take place for a reason on the hotel's side, the full payment is refunded.",
          "Under Turkish distance contract rules, there is no right of withdrawal for accommodation services provided on specific dates.",
        ],
      },
      {
        title: "General",
        items: [
          "The personal extra discount and Casa credit cannot be exchanged for cash. Campaign codes are personal.",
          "The offer cannot be combined with any other discount or offer.",
          "To stop receiving campaign messages, simply reply STOP. For information about your personal data, please see our privacy notice (KVKK, in Turkish).",
        ],
      },
    ],
    contact: `${L.company} · ${L.brand} · ${L.address} · +90 544 633 34 35 · ${L.email}`,
  },
  ru: {
    label: "Условия акции",
    title: "Новогоднее предложение для наших гостей",
    intro:
      "На этой странице описаны условия новогоднего предложения для гостей, которые уже останавливались в Casa di Datça. Если у вас есть вопросы, напишите нам в WhatsApp.",
    updated: "Обновлено: 29.12.2026",
    sections: [
      {
        title: "Срок и участники",
        items: [
          "Предложение действует для бронирований, сделанных с 12 декабря 2026 года по 15 января 2027 года, на проживание в сезоне 2027 (май–октябрь).",
          "Предложение предназначено для гостей, которые уже останавливались у нас. Если у вас есть персональный код (CDD-…), укажите его при бронировании; если кода нет, сообщите год проживания — мы проверим по нашим записям.",
          "Количество подарочных сертификатов ограничено. Casa di Datça может завершить акцию до 15 января 2027 года; сделанные ранее бронирования остаются в силе.",
          "Все бронирования зависят от наличия мест.",
          "Даты с 1 по 10 мая и с 1 по 30 июня 2027 года в акцию не входят и не бронируются (кроме номеров со скидкой 55% на 10–13 мая). Эти даты нельзя выбрать и для подарочного сертификата.",
        ],
      },
      {
        title: "Скидки",
        items: [
          "Преимущество прямого бронирования: при бронировании напрямую в отеле мы предлагаем лучшую цену.",
          "Скидка за раннее бронирование: май и октябрь 20%, сентябрь 15%, июль и август 10%. Действует для всех бронирований по акции.",
          "Скидка за полную предоплату: 15% при оплате всего проживания от 3 ночей в момент бронирования.",
          "Персональная скидка: сумма, указанная вместе с вашим кодом (500–3 000 TL в зависимости от ваших ночей у нас). Действует при проживании от 3 ночей (условий по способу оплаты нет) и используется один раз: для вашего бронирования или для купленного вами подарочного сертификата.",
          "Размер персональной скидки зависит от общего числа ночей, проведённых у нас ранее: 1 ночь — 500 TL; 2 ночи — 1 000 TL; 3 ночи — 1 500 TL; 4 ночи — 1 800 TL; 5 ночей — 2 100 TL; 6 ночей — 2 300 TL; 7 ночей — 2 500 TL; 8 ночей — 2 700 TL; 9 ночей — 2 900 TL; 10 ночей и более — 3 000 TL (максимум).",
          "Номера со скидкой 55%: 5 номеров (Orvieto, Lerici, Arezzo, Portofino, Lucca) на 10–13 мая 2027 года (3 ночи), со скидкой 55%, при полной предоплате, в порядке очереди. Персональная скидка к этим номерам не применяется.",
          "Скидки применяются последовательно, проценты не суммируются. Цена, которую мы сообщаем вам письменно, — это итоговая сумма к оплате с учётом налогов.",
        ],
      },
      {
        title: "Оплата",
        items: [
          "Цены указываются в турецких лирах и фиксируются в день бронирования.",
          "Бронирование подтверждается после оплаты депозита за одну ночь банковским переводом или кредитной картой. До этого номер остаётся в продаже.",
          "При проживании 1–2 ночи остаток оплачивается при заезде. При проживании от 3 ночей действует персональная скидка; скидка за предоплату дополнительно действует, если остаток оплачен при бронировании, и не применяется при оплате в отеле.",
          "Оплатить можно банковским переводом или кредитной картой; при единовременной оплате картой цена та же. При оплате в рассрочку (до 9 платежей) начисляется процент. Иностранные карты принимаются только для единовременной оплаты.",
        ],
      },
      {
        title: "Подарочный сертификат",
        items: [
          "Предложение можно взять для себя или в подарок близкому человеку.",
          "Покупатель сертификата выбирает месяц, номер, количество ночей и гостей и оплачивает всю сумму. Сертификат оформляется на имя получателя с подарочным кодом (HDY-…).",
          "Получатель присылает нам код в WhatsApp и выбирает даты в забронированном месяце при наличии мест. Наши цены помесячные, поэтому выбор дат внутри месяца не меняет цену.",
          "При переносе на другой месяц оплачивается разница в цене; при переносе на более дешёвый месяц разница не возвращается.",
        ],
      },
      {
        title: "Изменение и отмена",
        items: [
          "Бронирования с депозитом (остаток оплачивается в отеле): бесплатная отмена не позднее чем за 7 дней до заезда; при более поздней отмене и неприезде депозит не возвращается.",
          "Полностью оплаченные бронирования и подарочные сертификаты: даты можно один раз бесплатно изменить не позднее чем за 14 дней до заезда (при наличии мест и с учётом разницы в цене).",
          "При отмене полностью оплаченного бронирования более чем за 14 дней до заезда оплата не возвращается, а превращается в кредит Casa, действующий до конца следующего сезона. При более поздней отмене и неприезде возврат не производится.",
          "Если проживание не может состояться по причине, зависящей от отеля, оплата возвращается полностью.",
          "Согласно турецким правилам о дистанционных договорах, право отказа не распространяется на услуги проживания на конкретные даты.",
        ],
      },
      {
        title: "Общие положения",
        items: [
          "Персональная скидка и кредит Casa не обмениваются на деньги. Код акции персональный.",
          "Предложение не суммируется с другими скидками и акциями.",
          "Чтобы не получать сообщения об акциях, ответьте STOP. Информация о персональных данных — в нашем уведомлении KVKK (на турецком языке).",
        ],
      },
    ],
    contact: `${L.company} · ${L.brand} · ${L.address} · +90 544 633 34 35 · ${L.email}`,
  },
};
