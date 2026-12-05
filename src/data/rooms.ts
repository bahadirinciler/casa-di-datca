import type { Lang } from "../i18n/translations";

/**
 * Casa di Datça odaları: fotoğraf, video ve Kuula 360° bağlantılarını bu tek dosyadan güncelleyin.
 * Listedeki sıra = sitede yukarıdan aşağıya sıra.
 *
 *  - cover:        listede soldaki dikey (4:5) görsel. Boşsa ("") odanın adıyla sade bir çerçeve görünür.
 *  - images:       oda sayfasındaki fotoğraf galerisi (yatay görseller önerilir).
 *  - videoUrl:     .mp4 dosyası ya da YouTube/Vimeo "embed" bağlantısı. Boşsa "Video Tur" sekmesi gizlenir.
 *  - kuulaEmbedUrl: Kuula'daki "Share → Embed" bağlantısı (ör. https://kuula.co/share/collection/XXXX?...).
 *                   Boşsa 360° sekmesinde "çok yakında" yazar.
 *  - sizeSqm / beds: bilinmiyorsa null bırakın.
 *
 * m², yatak, manzara ve balkon/veranda: Bahadır'ın tablosu (05.12.2026).
 */

type L = Record<Lang, string>;

export type Room = {
  id: string;
  slug: string;
  romanNumeral: string;
  name: string;
  capacity: number | null;
  sizeSqm: number | null;
  /** yatak sayıları (çift kişilik, tek kişilik, açılır çekyat); null ise yatak satırında yalnızca m² görünür */
  beds: { double: number; single: number; sofa: number; king?: boolean } | null;
  /** manzara */
  view: L | null;
  /** balkon / veranda / bahçe; "Yok" da yazılabilir, null ise satır gizlenir */
  outdoor: L | null;
  /** TV · klima · minibar satırına eklenecek odaya özel donanım (jakuzi, mutfak vb.) */
  extras: L | null;
  shortDesc: L;
  story: L;
  features: Record<Lang, string[]>;
  cover: string;
  images: string[];
  videoUrl: string;
  kuulaEmbedUrl: string;
};

const gallery = (id: string, n: number) => Array.from({ length: n }, (_, i) => `img/rooms/${id}/${i + 1}.jpg`);

export const rooms: Room[] = [
  {
    id: "cinque-terre",
    slug: "cinque-terre",
    romanNumeral: "I",
    name: "Cinque Terre",
    capacity: 2,
    sizeSqm: 20,
    beds: { double: 1, single: 0, sofa: 0 },
    view: { tr: "Deniz ve dağ manzarası", en: "Sea and mountain view", it: "Vista mare e montagne", ru: "Вид на море и горы" },
    outdoor: { tr: "Yok", en: "None", it: "No", ru: "Нет" },
    extras: { tr: "Jakuzili küvet", en: "Jacuzzi bathtub", it: "Vasca idromassaggio", ru: "Ванна-джакузи" },
    shortDesc: {
      tr: "Özel jakuzisi ve panoramik deniz manzarasıyla, gün batımını baş başa izleyebileceğiniz en özel odamız.",
      en: "Our most exclusive room featuring a private jacuzzi and panoramic sea views for intimate sunsets.",
      it: "La nostra camera più esclusiva con vasca idromassaggio privata e vista panoramica sul mare.",
      ru: "Наш самый эксклюзивный номер с собственной джакузи и панорамным видом на море.",
    },
    story: {
      tr: "Ligurya'nın sarp yamaçlarına tutunmuş beş köy, Cinque Terre; teraslanmış bağlar, denize bakan patikalar ve ufka uzanan bir manzara. Evin en özel odası da bu adı taşıyor: özel jakuzisi ve panoramik deniz manzarasıyla, gün batımını baş başa izlemek için.",
      en: "Cinque Terre — five villages clinging to the steep Ligurian slopes, with terraced vineyards, paths above the sea and a view that runs to the horizon. The house's most exclusive room carries its name: a private jacuzzi and panoramic sea views, made for watching the sunset together.",
      it: "Le Cinque Terre: cinque borghi aggrappati ai ripidi pendii liguri, vigneti a terrazze, sentieri sul mare e una vista che arriva all'orizzonte. La camera più esclusiva della casa porta il loro nome: vasca idromassaggio privata e vista panoramica sul mare, per guardare il tramonto insieme.",
      ru: "Чинкве-Терре — пять деревень на крутых склонах Лигурии: террасные виноградники, тропы над морем и вид до самого горизонта. Самый эксклюзивный номер дома носит это имя: собственная джакузи и панорамный вид на море, чтобы встречать закат вдвоём.",
    },
    features: {
      tr: ["Özel jakuzi", "Panoramik deniz manzarası", "Gün batımı manzarası"],
      en: ["Private jacuzzi", "Panoramic sea view", "Sunset views"],
      it: ["Vasca idromassaggio privata", "Vista panoramica sul mare", "Vista sul tramonto"],
      ru: ["Собственная джакузи", "Панорамный вид на море", "Вид на закат"],
    },
    cover: "img/rooms/cinque-terre.jpg",
    images: [...gallery("cinque-terre", 1), "img/rooms/cinque-terre.jpg"],
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "portofino",
    slug: "portofino",
    romanNumeral: "II",
    name: "Portofino",
    capacity: 2,
    sizeSqm: 20,
    beds: { double: 1, single: 0, sofa: 0 },
    view: { tr: "Deniz ve dağ manzarası", en: "Sea and mountain view", it: "Vista mare e montagne", ru: "Вид на море и горы" },
    outdoor: { tr: "Yok", en: "None", it: "No", ru: "Нет" },
    extras: null,
    shortDesc: {
      tr: "Kesintisiz deniz manzarası, keten dokular ve ışık alan pencereleriyle İtalyan rivierası dinginliği.",
      en: "Italian Riviera serenity with uninterrupted sea views, linen textures, and sunlit windows.",
      it: "La quiete della Riviera italiana con vista mare ininterrotta, tessuti in lino e finestre luminose.",
      ru: "Спокойствие Итальянской Ривьеры с бескрайним видом на море, льняным текстилем и светлыми окнами.",
    },
    story: {
      tr: "Ligurya kıyısında, renkli evleri limana dökülen küçük balıkçı köyü Portofino; sabahları teknelerin sesi, akşamları pastel cephelere vuran ışık. Bu oda o riviera dinginliğini taşıyor: kesintisiz deniz manzarası, keten dokular ve gün boyu ışık alan pencereler.",
      en: "Portofino is the little Ligurian fishing village whose colourful houses tumble down to the harbour — boats in the morning, evening light on pastel façades. This room carries that Riviera calm: uninterrupted sea views, linen textures and windows full of light all day.",
      it: "Portofino è il piccolo borgo di pescatori ligure le cui case colorate scendono fino al porto: barche al mattino, luce della sera sulle facciate pastello. Questa camera ne porta la quiete da Riviera: vista mare ininterrotta, tessuti in lino e finestre piene di luce tutto il giorno.",
      ru: "Портофино — маленькая лигурийская рыбацкая деревушка, чьи разноцветные дома спускаются к гавани: лодки по утрам, вечерний свет на пастельных фасадах. Этот номер хранит спокойствие Ривьеры: бескрайний вид на море, льняной текстиль и окна, полные света весь день.",
    },
    features: {
      tr: ["Kesintisiz deniz manzarası", "Keten dokular", "Gün boyu ışık alan pencereler"],
      en: ["Uninterrupted sea view", "Linen textures", "Sunlit windows"],
      it: ["Vista mare ininterrotta", "Tessuti in lino", "Finestre luminose"],
      ru: ["Бескрайний вид на море", "Льняной текстиль", "Светлые окна"],
    },
    cover: "img/rooms/portofino.jpg",
    images: ["img/rooms/portofino.jpg"],
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "lerici",
    slug: "lerici",
    romanNumeral: "III",
    name: "Lerici",
    capacity: 2,
    sizeSqm: 20,
    beds: { double: 1, single: 0, sofa: 0 },
    view: { tr: "Avlu manzarası", en: "Courtyard view", it: "Vista sul cortile", ru: "Вид на внутренний дворик" },
    outdoor: { tr: "Veranda, müstakil giriş", en: "Veranda, private entrance", it: "Veranda, ingresso indipendente", ru: "Веранда, отдельный вход" },
    extras: null,
    shortDesc: {
      tr: "Taş avluya açılan özel terasında sabah kahvenizi yudumlayabileceğiniz huzurlu bir durak.",
      en: "A peaceful retreat with a private terrace opening onto the stone courtyard for your morning coffee.",
      it: "Un rifugio tranquillo con terrazza privata affacciata sul cortile in pietra per il caffè del mattino.",
      ru: "Уютный уголок с собственной террасой, выходящей в каменный дворик, для утреннего кофе.",
    },
    story: {
      tr: "Şairler Körfezi'nde, kalesinin altında renkli evleriyle Lerici; Shelley'den Byron'a pek çok şairin ilham bulduğu sade bir kıyı kasabası. Lerici odası da o sakinliği seviyor: taş avluya açılan özel terasında güne sabah kahvenizle, ağır ağır başlarsınız.",
      en: "Lerici, with its colourful houses beneath the castle on the Gulf of Poets — a simple seaside town where poets from Shelley to Byron found inspiration. The Lerici room loves that calm too: on its private terrace opening onto the stone courtyard, the day begins slowly with your morning coffee.",
      it: "Lerici, con le sue case colorate sotto il castello nel Golfo dei Poeti: un semplice borgo di mare dove poeti da Shelley a Byron trovarono ispirazione. Anche la camera Lerici ama quella calma: sulla terrazza privata affacciata sul cortile in pietra, la giornata comincia lenta con il caffè del mattino.",
      ru: "Леричи — разноцветные дома под крепостью на берегу Залива поэтов, простой приморский городок, где черпали вдохновение поэты от Шелли до Байрона. Номер «Леричи» тоже любит покой: на собственной террасе с выходом в каменный дворик день начинается неспешно, с утреннего кофе.",
    },
    features: {
      tr: ["Özel teras", "Taş avluya çıkış"],
      en: ["Private terrace", "Access to the stone courtyard"],
      it: ["Terrazza privata", "Accesso al cortile in pietra"],
      ru: ["Собственная терраса", "Выход в каменный дворик"],
    },
    cover: "img/rooms/lerici.jpg",
    images: [...gallery("lerici", 2), "img/rooms/lerici.jpg"],
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "orvieto",
    slug: "orvieto",
    romanNumeral: "IV",
    name: "Orvieto",
    capacity: 2,
    sizeSqm: 15,
    beds: { double: 1, single: 0, sofa: 0 },
    view: { tr: "Avlu manzarası", en: "Courtyard view", it: "Vista sul cortile", ru: "Вид на внутренний дворик" },
    outdoor: { tr: "Yok", en: "None", it: "No", ru: "Нет" },
    extras: null,
    shortDesc: {
      tr: "Sade taş dokusu ve sıcak atmosferiyle çiftler için dingin, işlevsel ve bütçe dostu ekonomik oda.",
      en: "A serene, functional, and budget-friendly economy double room with simple stone textures and a warm atmosphere.",
      it: "Camera matrimoniale economica, serena e funzionale, con sobrie pareti in pietra e un’atmosfera accogliente.",
      ru: "Уютный, функциональный и бюджетный двухместный номер эконом-класса с лаконичной каменной отделкой.",
    },
    story: {
      tr: "Umbria'da, volkanik bir kaya platosunun tepesine kurulmuş Orvieto; ışıl ışıl katedrali, taş sokakları ve bağlarıyla gökyüzüne yakın, sakin bir kasaba. Orvieto odası da o sadeliği taşıyor: sade taş dokusu ve sıcak atmosferiyle çiftler için dingin, işlevsel ve bütçe dostu bir oda.",
      en: "Orvieto, built on top of a volcanic rock plateau in Umbria — a quiet town close to the sky, with its glittering cathedral, stone streets and vineyards. The Orvieto room shares that simplicity: with simple stone textures and a warm atmosphere, it is a serene, functional and budget-friendly room for couples.",
      it: "Orvieto, costruita in cima a una rupe di tufo in Umbria: una città tranquilla e vicina al cielo, con il suo duomo scintillante, le strade di pietra e i vigneti. La camera Orvieto ne condivide la semplicità: sobrie pareti in pietra e un'atmosfera accogliente per una camera serena, funzionale ed economica per le coppie.",
      ru: "Орвьето, возведённый на вершине вулканического плато в Умбрии, — тихий город, близкий к небу, с сияющим собором, каменными улочками и виноградниками. Номер «Орвьето» разделяет эту простоту: лаконичная каменная отделка и тёплая атмосфера — спокойный, функциональный и бюджетный номер для пар.",
    },
    features: {
      tr: ["Ekonomik çift kişilik oda", "Çift kişilik yatak", "Taş dokulu banyo ve duş", "Klima"],
      en: ["Economy double room", "Double bed", "Stone-textured bathroom with shower", "Air conditioning"],
      it: ["Camera matrimoniale economica", "Letto matrimoniale", "Bagno in pietra con doccia", "Aria condizionata"],
      ru: ["Двухместный номер эконом-класса", "Двуспальная кровать", "Ванная с каменной отделкой и душем", "Кондиционер"],
    },
    cover: "img/rooms/orvieto.jpg",
    images: gallery("orvieto", 4),
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "arezzo",
    slug: "arezzo",
    romanNumeral: "V",
    name: "Arezzo",
    capacity: 3,
    sizeSqm: 25,
    beds: { double: 1, single: 1, sofa: 0 },
    view: { tr: "Avlu manzarası", en: "Courtyard view", it: "Vista sul cortile", ru: "Вид на внутренний дворик" },
    outdoor: { tr: "Yok", en: "None", it: "No", ru: "Нет" },
    extras: null,
    shortDesc: {
      tr: "Sade taş mimarisi ve ferah yerleşimiyle üç kişilik konaklamalar için ekonomik ve konforlu aile odası.",
      en: "An economical and comfortable family room with simple stone architecture and a spacious layout for three.",
      it: "Camera familiare economica e confortevole con sobria architettura in pietra, ideale per tre ospiti.",
      ru: "Экономичный и комфортный семейный номер с лаконичной каменной архитектурой для троих гостей.",
    },
    story: {
      tr: "Toskana'nın taş sokaklı ortaçağ kasabası Arezzo; Piero della Francesca'nın freskleri ve meydanında kurulan antika pazarıyla zamanın yavaşladığı bir yer. Arezzo odası da o yalınlığı taşıyor: sade taş mimarisi ve ferah yerleşimiyle üç kişilik konaklamalar için ekonomik ve konforlu bir aile odası.",
      en: "Arezzo, Tuscany's medieval town of stone streets — home to Piero della Francesca's frescoes and the antiques fair in its square, a place where time slows down. The Arezzo room shares that simplicity: plain stone architecture and a spacious layout make it an economical, comfortable family room for three.",
      it: "Arezzo, borgo medievale toscano dalle strade di pietra: gli affreschi di Piero della Francesca e la fiera antiquaria in piazza, un luogo dove il tempo rallenta. La camera Arezzo ne condivide l'essenzialità: sobria architettura in pietra e spazi ampi per una camera familiare economica e confortevole per tre.",
      ru: "Ареццо — средневековый тосканский городок с каменными улочками, фресками Пьеро делла Франческа и антикварной ярмаркой на площади, где время замедляется. Номер «Ареццо» разделяет эту простоту: лаконичная каменная архитектура и просторная планировка — экономичный и комфортный семейный номер для троих.",
    },
    features: {
      tr: ["Taş mimari", "Ferah yerleşim", "Ekonomik aile odası"],
      en: ["Stone architecture", "Spacious layout", "Economy family room"],
      it: ["Architettura in pietra", "Spazi ampi", "Camera familiare economica"],
      ru: ["Каменная архитектура", "Просторная планировка", "Семейный номер эконом-класса"],
    },
    cover: "img/rooms/arezzo.jpg",
    images: gallery("arezzo", 2),
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "lucca",
    slug: "lucca",
    romanNumeral: "VI",
    name: "Lucca",
    capacity: 4,
    sizeSqm: 35,
    beds: { double: 1, single: 0, sofa: 1 },
    view: { tr: "Avlu manzarası", en: "Courtyard view", it: "Vista sul cortile", ru: "Вид на внутренний дворик" },
    outdoor: { tr: "Yok", en: "None", it: "No", ru: "Нет" },
    extras: null,
    shortDesc: {
      tr: "Avluya bakan, dört kişilik aileler için sıcak ve ferah deluxe aile odası.",
      en: "A warm, airy deluxe family room for families of four, overlooking the courtyard.",
      it: "Camera familiare deluxe calda e luminosa per famiglie di quattro persone, affacciata sul cortile.",
      ru: "Тёплый и просторный семейный номер делюкс для семьи из четырёх человек с видом на дворик.",
    },
    story: {
      tr: "Toskana'da, ağaçlı surlarının üstünde bisikletle dolaşılan şehir Lucca; Puccini'nin doğduğu, kuleleri ve sakin meydanlarıyla bilinen bir kasaba. Lucca odası da o şehir gibi sıcak ve kolay: avluya bakan, dört kişilik aileler için ferah bir deluxe aile odası.",
      en: "Lucca, the Tuscan town where people cycle along the tree-lined walls — Puccini's birthplace, known for its towers and quiet squares. The Lucca room is as warm and easy-going as the town: a spacious deluxe family room for families of four, overlooking the courtyard.",
      it: "Lucca, la città toscana dove si pedala sulle mura alberate: città natale di Puccini, famosa per le sue torri e le piazze tranquille. La camera Lucca è accogliente e semplice come la città: una spaziosa camera familiare deluxe per famiglie di quattro persone, affacciata sul cortile.",
      ru: "Лукка — тосканский город, где катаются на велосипедах по обсаженным деревьями крепостным стенам, родина Пуччини, известная башнями и тихими площадями. Номер «Лукка» такой же тёплый и простой: просторный семейный номер делюкс для семьи из четырёх человек с видом на дворик.",
    },
    features: {
      tr: ["Deluxe aile odası", "Dört kişilik aileler için", "Avlu manzarası"],
      en: ["Deluxe family room", "For families of four", "Courtyard view"],
      it: ["Camera familiare deluxe", "Per famiglie di quattro persone", "Vista sul cortile"],
      ru: ["Семейный номер делюкс", "Для семьи из четырёх человек", "Вид на внутренний дворик"],
    },
    cover: "img/rooms/lucca.jpg",
    images: gallery("lucca", 3),
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "iseo",
    slug: "iseo-maggiore",
    romanNumeral: "VII",
    name: "Iseo & Maggiore",
    capacity: 4,
    sizeSqm: 40,
    beds: { double: 1, single: 0, sofa: 1 },
    view: { tr: "Havuz ve dağ manzarası", en: "Pool and mountain view", it: "Vista piscina e montagne", ru: "Вид на бассейн и горы" },
    outdoor: { tr: "Havuza açılan veranda", en: "Veranda onto the pool", it: "Veranda sulla piscina", ru: "Веранда с выходом к бассейну" },
    extras: null,
    shortDesc: {
      tr: "Doğrudan havuza açılan özel verandasıyla suyun hemen kıyısında ferah bir konaklama.",
      en: "A breezy stay right by the water with a private veranda opening directly onto the pool.",
      it: "Un soggiorno arioso a bordo piscina con veranda privata affacciata direttamente sull’acqua.",
      ru: "Просторный номер у самой воды с собственной верандой и прямым выходом к бассейну.",
    },
    story: {
      tr: "Kuzey İtalya'nın iki sakin gölü: adacıklarıyla Iseo ve saray bahçeleriyle Maggiore. Onların adını taşıyan bu oda da suyun hemen kıyısında: doğrudan havuza açılan özel verandasıyla gün, göl kenarındaymış gibi ferah ve ağır akıyor.",
      en: "Two quiet lakes of northern Italy: Iseo with its islets and Maggiore with its palace gardens. The room that bears their names sits right by the water too: with a private veranda opening directly onto the pool, the day flows as breezily and slowly as on a lakeshore.",
      it: "Due laghi tranquilli del Nord Italia: l'Iseo con i suoi isolotti e il Maggiore con i suoi giardini di palazzo. Anche la camera che porta i loro nomi è a un passo dall'acqua: con la veranda privata affacciata direttamente sulla piscina, la giornata scorre ariosa e lenta come in riva al lago.",
      ru: "Два тихих озера Северной Италии: Изео с островками и Маджоре с дворцовыми садами. Номер, названный в их честь, тоже у самой воды: с собственной верандой и прямым выходом к бассейну день течёт легко и неспешно, словно на берегу озера.",
    },
    features: {
      tr: ["Özel veranda", "Doğrudan havuza çıkış"],
      en: ["Private veranda", "Direct pool access"],
      it: ["Veranda privata", "Accesso diretto alla piscina"],
      ru: ["Собственная веранда", "Прямой выход к бассейну"],
    },
    cover: "img/rooms/iseo.jpg",
    images: gallery("iseo", 4),
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "garda",
    slug: "como-garda",
    romanNumeral: "VIII",
    name: "Como & Garda",
    capacity: 4,
    sizeSqm: 55,
    beds: { double: 1, single: 2, sofa: 0 },
    view: { tr: "Havuz ve dağ manzarası", en: "Pool and mountain view", it: "Vista piscina e montagne", ru: "Вид на бассейн и горы" },
    outdoor: { tr: "Havuza açılan veranda", en: "Veranda onto the pool", it: "Veranda sulla piscina", ru: "Веранда с выходом к бассейну" },
    extras: null,
    shortDesc: {
      tr: "Geniş verandası ve havuz başı erişimiyle gün boyu açık havanın tadını çıkaracağınız havuz odası.",
      en: "A poolside room with a spacious veranda and direct pool access to enjoy the outdoors all day.",
      it: "Camera a bordo piscina con ampia veranda e accesso diretto per godersi l’aria aperta tutto il giorno.",
      ru: "Номер у бассейна с просторной верандой и прямым выходом к воде для отдыха на свежем воздухе.",
    },
    story: {
      tr: "Villalarıyla Como ve limon bahçeleriyle Garda; Alpler'in eteğinde Akdeniz'i yaşatan iki göl. Como & Garda odası da dışarıda yaşamak için: geniş verandası ve havuz başı erişimiyle gün boyu açık havanın tadını çıkarırsınız.",
      en: "Como with its villas and Garda with its lemon gardens — two lakes that keep the Mediterranean alive at the foot of the Alps. The Como & Garda room is made for living outdoors: with its spacious veranda and direct pool access, you can enjoy the open air all day long.",
      it: "Il Como delle ville e il Garda delle limonaie: due laghi che portano il Mediterraneo ai piedi delle Alpi. La camera Como & Garda è fatta per vivere all'aperto: con l'ampia veranda e l'accesso diretto alla piscina, si gode l'aria aperta tutto il giorno.",
      ru: "Комо с его виллами и Гарда с лимонными садами — два озера, где Средиземноморье живёт у подножия Альп. Номер «Комо и Гарда» создан для жизни на свежем воздухе: просторная веранда и прямой выход к бассейну — весь день под открытым небом.",
    },
    features: {
      tr: ["Geniş veranda", "Havuz başı erişimi"],
      en: ["Spacious veranda", "Direct pool access"],
      it: ["Ampia veranda", "Accesso diretto alla piscina"],
      ru: ["Просторная веранда", "Прямой выход к бассейну"],
    },
    cover: "img/rooms/garda.jpg",
    images: [...gallery("garda", 1), "img/rooms/garda.jpg"],
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "capri",
    slug: "capri",
    romanNumeral: "IX",
    name: "Capri",
    capacity: 6,
    sizeSqm: 100,
    beds: { double: 1, single: 2, sofa: 1 },
    view: { tr: "Avlu, dağ ve özel bahçe manzarası", en: "Courtyard, mountain and private garden view", it: "Vista sul cortile, sulle montagne e sul giardino privato", ru: "Вид на дворик, горы и собственный сад" },
    outdoor: { tr: "50 m² veranda-salon ve özel bahçe", en: "50 m² veranda lounge and private garden", it: "Veranda-soggiorno di 50 m² e giardino privato", ru: "Веранда-гостиная 50 м² и собственный сад" },
    extras: { tr: "Ayrı mutfak", en: "Separate kitchen", it: "Cucina separata", ru: "Отдельная кухня" },
    shortDesc: {
      tr: "Kendine ait müstakil bahçesi, geniş salonu ve iki yatak odasıyla ev konforunda 2+1 müstakil ev.",
      en: "A detached 2+1 house offering the comfort of home with its own private garden, spacious living room, and two bedrooms.",
      it: "Casa indipendente 2+1 con giardino privato, ampio soggiorno e due camere da letto per sentirsi a casa.",
      ru: "Отдельный дом 2+1 с собственным садом, просторной гостиной и двумя спальнями для домашнего уюта.",
    },
    story: {
      tr: "Napoli Körfezi'nin ortasında, bougainvillea'larla sarılı beyaz evleri ve Faraglioni kayalarıyla Capri; adanın her köşesinden başka bir manzara açılır. Capri evimiz de kendi başına bir dünya: kendine ait müstakil bahçesi, geniş salonu ve iki yatak odasıyla ev konforunda bir 2+1.",
      en: "Capri, in the middle of the Bay of Naples, with its white houses wrapped in bougainvillea and the Faraglioni rocks — every corner of the island opens onto a new view. Our Capri house is a world of its own too: a detached 2+1 with its own private garden, a spacious living room and two bedrooms, as comfortable as home.",
      it: "Capri, al centro del Golfo di Napoli, con le case bianche avvolte dalle bouganville e i Faraglioni: ogni angolo dell'isola si apre su una vista diversa. Così la nostra casa Capri, un mondo a sé: un 2+1 indipendente con giardino privato, ampio soggiorno e due camere da letto, comodo come casa propria.",
      ru: "Капри посреди Неаполитанского залива — белые дома в бугенвиллеях и скалы Фаральони; из каждого уголка острова открывается новый вид. Таков и наш дом «Капри» — отдельный мир: дом 2+1 с собственным садом, просторной гостиной и двумя спальнями — уютно, как дома.",
    },
    features: {
      tr: ["2+1 müstakil ev", "Müstakil özel bahçe", "Geniş salon", "İki yatak odası"],
      en: ["2+1 detached house", "Private garden", "Spacious living room", "Two bedrooms"],
      it: ["Casa indipendente 2+1", "Giardino privato", "Ampio soggiorno", "Due camere da letto"],
      ru: ["Отдельный дом 2+1", "Собственный сад", "Просторная гостиная", "Две спальни"],
    },
    cover: "img/rooms/capri.jpg",
    images: gallery("capri", 1),
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
  {
    id: "elba",
    slug: "elba",
    romanNumeral: "X",
    name: "Elba",
    capacity: 6,
    sizeSqm: 75,
    beds: { double: 1, single: 2, sofa: 1, king: true },
    view: { tr: "Dağ manzarası", en: "Mountain view", it: "Vista montagne", ru: "Вид на горы" },
    outdoor: { tr: "Yok", en: "None", it: "No", ru: "Нет" },
    extras: { tr: "Mutfak", en: "Kitchen", it: "Cucina", ru: "Кухня" },
    shortDesc: {
      tr: "Dağ manzaralı, iki ayrı yaşam alanlı, mutfaklı geniş 1+1 aile süiti.",
      en: "A spacious 1+1 family suite with mountain views, two distinct living areas and a kitchen.",
      it: "Ampia suite familiare 1+1 con vista sulle montagne, due zone giorno separate e cucina.",
      ru: "Просторный семейный люкс 1+1 с видом на горы, двумя отдельными жилыми зонами и кухней.",
    },
    story: {
      tr: "Toskana kıyısının en büyük adası Elba; Napolyon'un sürgün yılları, granit koylar ve aileler için yavaş yaz günleri. Elba süitimiz de birlikte geçen uzun tatiller için: dağlara bakan, iki ayrı yaşam alanıyla kalabalık aileler için geniş bir 1+1 süit.",
      en: "Elba, the largest island off the Tuscan coast — Napoleon's years of exile, granite coves and slow summer days for families. Our Elba suite is made for long holidays together: a spacious 1+1 suite overlooking the mountains, with two separate living areas for larger families.",
      it: "L'Elba, l'isola più grande dell'arcipelago toscano: gli anni dell'esilio di Napoleone, calette di granito e lente giornate estive in famiglia. La nostra suite Elba è pensata per lunghe vacanze insieme: un'ampia suite 1+1 con vista sulle montagne e due zone giorno separate per le famiglie più numerose.",
      ru: "Эльба — крупнейший остров у побережья Тосканы: годы ссылки Наполеона, гранитные бухты и неспешные летние дни для всей семьи. Наш люкс «Эльба» создан для долгого отдыха вместе: просторный люкс 1+1 с видом на горы и двумя отдельными жилыми зонами для больших семей.",
    },
    features: {
      tr: ["1+1 aile süiti", "İki ayrı yaşam alanı", "Dağ manzarası"],
      en: ["1+1 family suite", "Two separate living areas", "Mountain views"],
      it: ["Suite familiare 1+1", "Due zone giorno separate", "Vista montagne"],
      ru: ["Семейный люкс 1+1", "Две отдельные жилые зоны", "Вид на горы"],
    },
    cover: "img/rooms/elba.jpg",
    images: gallery("elba", 2),
    videoUrl: "",
    kuulaEmbedUrl: "",
  },
];
