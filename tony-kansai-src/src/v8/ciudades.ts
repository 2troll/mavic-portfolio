// Páginas de ciudad (v8): una por ciudad, para ver más que leer. Cada zona
// lleva una sola línea por idioma; la foto y el movimiento hacen el resto.
// Fotos de zona: public/v8/zonas/{id}.webp (créditos en creditosZonas.json).

import { PRECIO_1H, PRECIO_CORTO } from '../v7/datosRespuestasNuevas'
import { META, PRECIO, ETIQUETAS } from '../v7/datosRutas'
import { TEMPORADAS_PRECIO, TEMPORADAS_RU, precioTemporada } from '../v7/preciosTemporada'
import { yenLocal } from '../v7/formato'
import type { RutaId, Tramo } from '../v7/datosRutas'
import type { ItinId } from '../v7/datosItinerarios'

export type Lengua = 'es' | 'en' | 'ar' | 'ru'
export type CiudadId = 'osaka' | 'kyoto' | 'nara' | 'kobe' | 'himeji' | 'hiroshima' | 'beyond'
type T = Record<Lengua, string>

export interface Zona { id: string; kanji: string; nombre: T; linea: T; tour?: string }
export interface Ciudad {
  id: CiudadId; kanji: string; nombre: T; lema: T
  diorama?: RutaId; itinerario?: ItinId; montes: string[]; guias: ('tony' | 'larion')[]
  zonas: Zona[]
  /** Foto de la portada de su página, si no es la primera zona. La primera zona
   *  sigue siendo la imagen del JSON-LD (seoTours.ts), así que no se reordena:
   *  en Kioto era Fushimi Inari, y los torii rojos son justo el «Japón barato»
   *  que Antonio pide sacar de la portada (rediseño 21-11-2026). */
  portada?: string
}

const t = (es: string, en: string, ar: string, ru: string): T => ({ es, en, ar, ru })

export const CIUDADES: Record<CiudadId, Ciudad> = {
  osaka: {
    // portada: el castillo blanco de día (Antonio: Dōtonbori de noche, con neones, es «para otakus»).
    id: 'osaka', kanji: '大阪', diorama: 'osaka', itinerario: 'osaka', guias: ['tony', 'larion'], portada: 'osaka-castillo',
    nombre: t('Osaka', 'Osaka', 'أوساكا', 'Осака'),
    lema: t('La cocina de Japón. Aquí vivo.', 'Japan\'s kitchen. I live here.', 'مطبخ اليابان، وهنا أعيش.', 'Кухня Японии: рынки, неон и уличная еда.'),
    montes: ['minoh-falls', 'mt-ikoma', 'mt-kongo', 'hoshi-no-buranko', 'sky-house-daito'],
    zonas: [
      { id: 'osaka-castillo', kanji: '大阪城', nombre: t('Castillo de Osaka', 'Osaka Castle', 'قلعة أوساكا', 'Осакский замок'), linea: t('Fosos gigantes y el parque de los cerezos.', 'Giant moats and a park full of cherry trees.', 'خنادق عملاقة وحديقة أشجار الكرز.', 'Гигантские рвы и парк сакуры.') },
      { id: 'osaka-dotonbori', kanji: '道頓堀', nombre: t('Dōtonbori', 'Dōtonbori', 'دوتونبوري', 'Дотонбори'), linea: t('Neones, canal y takoyaki recién hechos.', 'Neon, canal and fresh takoyaki.', 'أضواء النيون والقناة وتاكوياكي طازج.', 'Неон, канал и горячие такояки.'), tour: 'osaka-food' },
      { id: 'osaka-kuromon', kanji: '黒門市場', nombre: t('Mercado de Kuromon', 'Kuromon Market', 'سوق كورومون', 'Рынок Куромон'), linea: t('Se come de pie, puesto a puesto.', 'You eat standing up, stall by stall.', 'نأكل واقفين من كشك إلى كشك.', 'Едим стоя, от прилавка к прилавку.'), tour: 'osaka-food' },
      { id: 'osaka-shinsekai', kanji: '新世界', nombre: t('Shinsekai', 'Shinsekai', 'شينسيكاي', 'Синсэкай'), linea: t('La Osaka retro bajo la torre Tsūtenkaku.', 'Retro Osaka under Tsūtenkaku Tower.', 'أوساكا القديمة تحت برج تسوتينكاكو.', 'Ретро-Осака под башней Цутэнкаку.'), tour: 'osaka-food' },
      { id: 'osaka-umeda', kanji: '梅田', nombre: t('Umeda Sky', 'Umeda Sky', 'أوميدا سكاي', 'Умэда Скай'), linea: t('La ciudad entera a tus pies al atardecer.', 'The whole city at your feet at sunset.', 'المدينة كلها تحت قدميك عند الغروب.', 'Весь город у ваших ног на закате.') },
      { id: 'osaka-minoh', kanji: '箕面', nombre: t('Minoh', 'Minoh', 'مينو', 'Мино'), linea: t('Bosque, cascada y tempura de hoja de arce.', 'Forest, waterfall and maple-leaf tempura.', 'غابة وشلال وتمبورا أوراق القيقب.', 'Лес, водопад и темпура из кленовых листьев.') },
      { id: 'osaka-sumiyoshi', kanji: '住吉大社', nombre: t('Sumiyoshi Taisha', 'Sumiyoshi Taisha', 'سوميوشي تايشا', 'Сумиёси Тайся'), linea: t('El puente rojo más empinado de Osaka.', 'Osaka\'s steepest red bridge.', 'أشدّ جسور أوساكا الحمراء انحداراً.', 'Самый крутой красный мост Осаки.') },
      { id: 'osaka-nakanoshima', kanji: '中之島', nombre: t('Nakanoshima', 'Nakanoshima', 'ناكانوشيما', 'Наканосима'), linea: t('Una isla entre dos ríos, de ladrillo y rosas.', 'An island between two rivers, with brick buildings and roses.', 'جزيرة بين نهرين، بمبانٍ من الطوب وحدائق ورود.', 'Остров между двух рек: кирпич и розы.') },
    ],
  },
  kyoto: {
    id: 'kyoto', kanji: '京都', diorama: 'kioto', itinerario: 'kioto', guias: ['tony', 'larion'], portada: 'kioto-kiyomizu',
    nombre: t('Kioto', 'Kyoto', 'كيوتو', 'Киото'),
    lema: t('Mil años de capital, a 30 minutos.', 'A thousand-year capital, 30 minutes away.', 'عاصمة ألف عام على بُعد ٣٠ دقيقة.', 'Тысячелетняя столица в 30 минутах.'),
    montes: ['fushimi-inari', 'mt-hiei', 'mt-atago', 'mt-daimonji'],
    zonas: [
      { id: 'kioto-fushimi', kanji: '伏見稲荷', nombre: t('Fushimi Inari', 'Fushimi Inari', 'فوشيمي إيناري', 'Фусими Инари'), linea: t('Miles de torii rojos montaña arriba.', 'Thousands of red torii up the mountain.', 'آلاف بوابات توري الحمراء صعوداً.', 'Тысячи красных тории вверх по горе.'), tour: 'hidden-kyoto' },
      { id: 'kioto-kiyomizu', kanji: '清水寺', nombre: t('Kiyomizu-dera', 'Kiyomizu-dera', 'كيوميزو-ديرا', 'Киёмидзу-дэра'), linea: t('Un escenario de madera sin un solo clavo.', 'A wooden stage without a single nail.', 'منصة خشبية بلا مسمار واحد.', 'Деревянная сцена без единого гвоздя.') },
      { id: 'kioto-gion', kanji: '祇園', nombre: t('Gion', 'Gion', 'غيون', 'Гион'), linea: t('Casas de té y calles de piedra al anochecer.', 'Teahouses and stone lanes at dusk.', 'بيوت الشاي وأزقة حجرية عند الغروب.', 'Чайные домики и каменные улочки в сумерках.'), tour: 'hidden-kyoto' },
      { id: 'kioto-arashiyama', kanji: '嵐山', nombre: t('Arashiyama', 'Arashiyama', 'أراشيياما', 'Арасияма'), linea: t('El bosque de bambú y el río Katsura.', 'The bamboo grove and the Katsura River.', 'غابة الخيزران ونهر كاتسورا.', 'Бамбуковая роща и река Кацура.'), tour: 'arashiyama-sagano' },
      { id: 'kioto-kinkakuji', kanji: '金閣寺', nombre: t('Pabellón Dorado', 'Golden Pavilion', 'الجناح الذهبي', 'Золотой павильон'), linea: t('Oro sobre el agua del estanque.', 'Gold reflected in the pond.', 'ذهب ينعكس على ماء البركة.', 'Золото в отражении пруда.') },
      { id: 'kioto-uji', kanji: '宇治', nombre: t('Uji', 'Uji', 'أوجي', 'Удзи'), linea: t('El mejor matcha y el templo del fénix.', 'The finest matcha and the Phoenix Hall.', 'أجود الماتشا وقاعة العنقاء.', 'Лучшая матча и Павильон феникса.'), tour: 'uji-matcha' },
      { id: 'kioto-ginkakuji', kanji: '哲学の道', nombre: t('Camino del Filósofo', 'Philosopher\'s Path', 'درب الفيلسوف', 'Тропа философа'), linea: t('Un canal entre cerezos hasta el Pabellón de Plata.', 'A canal under cherry trees to the Silver Pavilion.', 'قناة تحت أشجار الكرز حتى الجناح الفضي.', 'Канал под сакурой до Серебряного павильона.') },
      { id: 'kioto-nishiki', kanji: '錦市場', nombre: t('Mercado de Nishiki', 'Nishiki Market', 'سوق نيشيكي', 'Рынок Нисики'), linea: t('Cuatrocientos años de cocina de Kioto.', 'Four hundred years of Kyoto cooking.', 'أربعمئة عام من مطبخ كيوتو.', 'Четыреста лет киотской кухни.') },
    ],
  },
  nara: {
    id: 'nara', kanji: '奈良', diorama: 'nara', itinerario: 'nara', guias: ['tony', 'larion'],
    nombre: t('Nara', 'Nara', 'نارا', 'Нара'),
    lema: t('Ciervos sueltos y el Gran Buda.', 'Free-roaming deer and the Great Buddha.', 'غزلان طليقة وتمثال بوذا الكبير.', 'Свободные олени и Большой Будда.'),
    montes: ['mt-wakakusa', 'mt-yoshino', 'mt-kasagi'],
    zonas: [
      { id: 'nara-parque', kanji: '奈良公園', nombre: t('Parque de Nara', 'Nara Park', 'حديقة نارا', 'Парк Нара'), linea: t('Más de mil ciervos que te saludan.', 'Over a thousand deer that bow to you.', 'أكثر من ألف غزال ينحني لك.', 'Больше тысячи оленей, которые кланяются.'), tour: 'nara-sacred' },
      { id: 'nara-todaiji', kanji: '東大寺', nombre: t('Tōdai-ji', 'Tōdai-ji', 'توداي-جي', 'Тодай-дзи'), linea: t('Un Buda de 15 metros bajo un techo de madera.', 'A 15-metre Buddha under a wooden roof.', 'تمثال بارتفاع ١٥ متراً تحت سقف خشبي.', '15-метровый Будда под деревянной крышей.'), tour: 'nara-sacred' },
      { id: 'nara-kasuga', kanji: '春日大社', nombre: t('Kasuga Taisha', 'Kasuga Taisha', 'كاسوغا تايشا', 'Касуга Тайся'), linea: t('Mil faroles de piedra cubiertos de musgo.', 'A thousand moss-covered stone lanterns.', 'ألف فانوس حجري تكسوها الطحالب.', 'Тысяча каменных фонарей во мху.'), tour: 'nara-sacred' },
      { id: 'nara-naramachi', kanji: 'ならまち', nombre: t('Naramachi', 'Naramachi', 'ناراماتشي', 'Нарамати'), linea: t('Casas de comerciantes de hace siglos.', 'Centuries-old merchant houses.', 'بيوت تجار عمرها قرون.', 'Купеческие дома возрастом в века.') },
      { id: 'nara-yoshino', kanji: '吉野山', nombre: t('Yoshino', 'Yoshino', 'يوشينو', 'Ёсино'), linea: t('Treinta mil cerezos en una montaña.', 'Thirty thousand cherry trees on one mountain.', 'ثلاثون ألف شجرة كرز على جبل واحد.', 'Тридцать тысяч сакур на одной горе.') },
    ],
  },
  kobe: {
    id: 'kobe', kanji: '神戸', diorama: 'kobe', itinerario: 'kobe', guias: ['tony'],
    nombre: t('Kobe', 'Kobe', 'كوبي', 'Кобе'),
    lema: t('Puerto, montaña y la mezquita más antigua.', 'Harbour, mountains and Japan\'s oldest mosque.', 'ميناء وجبل وأقدم مسجد في اليابان.', 'Порт, горы и старейшая мечеть Японии.'),
    montes: ['mt-rokko', 'mt-maya', 'nunobiki-falls'],
    zonas: [
      { id: 'kobe-mezquita', kanji: '神戸モスク', nombre: t('Mezquita de Kobe', 'Kobe Mosque', 'مسجد كوبي', 'Мечеть Кобе'), linea: t('1935. Sobrevivió a la guerra y al terremoto.', '1935. It survived the war and the earthquake.', '١٩٣٥. صمد في الحرب والزلزال.', '1935 год. Пережила войну и землетрясение.'), tour: 'kobe-refined' },
      { id: 'kobe-kitano', kanji: '北野', nombre: t('Kitano', 'Kitano', 'كيتانو', 'Китано'), linea: t('Las casas de los comerciantes europeos.', 'The European merchants\' houses.', 'بيوت التجار الأوروبيين.', 'Дома европейских купцов.'), tour: 'kobe-refined' },
      { id: 'kobe-harbor', kanji: '神戸港', nombre: t('El puerto', 'The harbour', 'الميناء', 'Порт'), linea: t('La torre roja encendida sobre el mar.', 'The red tower lit up over the sea.', 'البرج الأحمر المضاء فوق البحر.', 'Красная башня в огнях над морем.'), tour: 'kobe-refined' },
      { id: 'kobe-nankinmachi', kanji: '南京町', nombre: t('Nankinmachi', 'Nankinmachi', 'نانكينماتشي', 'Нанкинмати'), linea: t('Barrio chino para comer andando.', 'Chinatown street food, eaten on the move.', 'الحي الصيني، والأكل أثناء المشي.', 'Чайнатаун: едим на ходу.') },
      { id: 'kobe-nunobiki', kanji: '布引の滝', nombre: t('Cascada Nunobiki', 'Nunobiki Falls', 'شلال نونوبيكي', 'Водопад Нунобики'), linea: t('Una cascada a diez minutos del tren bala.', 'A waterfall ten minutes from the bullet train.', 'شلال على بُعد عشر دقائق من القطار السريع.', 'Водопад в десяти минутах от синкансэна.') },
      { id: 'kobe-arima', kanji: '有馬温泉', nombre: t('Arima Onsen', 'Arima Onsen', 'أريما أونسن', 'Арима Онсэн'), linea: t('Aguas termales de oro y plata.', 'Gold and silver hot springs.', 'ينابيع حارة ذهبية وفضية.', 'Золотые и серебряные источники.') },
      { id: 'kobe-rokko', kanji: '六甲山', nombre: t('Monte Rokko', 'Mount Rokko', 'جبل روكّو', 'Гора Рокко'), linea: t('La bahía entera iluminada de noche.', 'The whole bay lit up at night.', 'الخليج كله مضاء ليلاً.', 'Весь залив в огнях ночью.') },
    ],
  },
  himeji: {
    id: 'himeji', kanji: '姫路', diorama: 'himeji', itinerario: 'himeji', guias: ['tony', 'larion'],
    nombre: t('Himeji', 'Himeji', 'هيميجي', 'Химэдзи'),
    lema: t('El castillo blanco, intacto desde 1609.', 'The white castle, intact since 1609.', 'القلعة البيضاء، كما هي منذ ١٦٠٩.', 'Белый замок, нетронутый с 1609 года.'),
    montes: [],
    zonas: [
      { id: 'himeji-castillo', kanji: '姫路城', nombre: t('Castillo de Himeji', 'Himeji Castle', 'قلعة هيميجي', 'Замок Химэдзи'), linea: t('Seis pisos de madera original, por dentro.', 'Six floors of original wood, inside.', 'ستة طوابق من الخشب الأصلي من الداخل.', 'Шесть этажей подлинного дерева внутри.') },
      { id: 'himeji-kokoen', kanji: '好古園', nombre: t('Jardín Kōko-en', 'Kōko-en Garden', 'حديقة كوكو-إن', 'Сад Кокоэн'), linea: t('Nueve jardines y estanques de carpas.', 'Nine gardens and carp ponds.', 'تسع حدائق وبرك أسماك الكوي.', 'Девять садов и пруды с карпами.') },
      { id: 'himeji-engyoji', kanji: '圓教寺', nombre: t('Engyō-ji', 'Engyō-ji', 'إنغيو-جي', 'Энгё-дзи'), linea: t('El monasterio de «El último samurái».', 'The monastery from "The Last Samurai".', 'دير فيلم «الساموراي الأخير».', 'Монастырь из «Последнего самурая».') },
    ],
  },
  hiroshima: {
    // portada: Miyajima desde el monte Misen (mar y verde). Abría con la Cúpula de la
    // Bomba y en los mosaicos salía el torii rojo; zonas[0] sigue siendo la imagen del JSON-LD.
    id: 'hiroshima', kanji: '広島', diorama: 'miyajima', itinerario: 'hiroshima', guias: ['tony', 'larion'], portada: 'hiroshima-misen',
    nombre: t('Hiroshima y Miyajima', 'Hiroshima & Miyajima', 'هيروشيما وميياجيما', 'Хиросима и Миядзима'),
    lema: t('La ciudad de la paz y el torii en el mar.', 'The city of peace and the torii in the sea.', 'مدينة السلام والتوري في البحر.', 'Город мира и тории в море.'),
    montes: [],
    zonas: [
      { id: 'hiroshima-cupula', kanji: '原爆ドーム', nombre: t('Cúpula de la Bomba', 'Atomic Bomb Dome', 'قبة القنبلة الذرية', 'Атомный купол'), linea: t('El edificio que eligió quedarse en pie.', 'The building left standing, on purpose.', 'المبنى الذي أُبقي قائماً عن قصد.', 'Здание, оставленное стоять намеренно.') },
      { id: 'hiroshima-miyajima', kanji: '厳島', nombre: t('Miyajima', 'Miyajima', 'ميياجيما', 'Миядзима'), linea: t('Con marea alta, el torii flota.', 'At high tide the torii floats.', 'مع المدّ تطفو بوابة التوري.', 'В прилив тории словно плывёт по воде.') },
      { id: 'hiroshima-misen', kanji: '弥山', nombre: t('Monte Misen', 'Mount Misen', 'جبل ميسن', 'Гора Мисэн'), linea: t('El mar interior de Seto desde arriba.', 'The Seto Inland Sea from above.', 'بحر سيتو الداخلي من الأعلى.', 'Внутреннее море Сэто сверху.') },
    ],
  },
  beyond: {
    // portada: Amanohashidate (cielo y mar) en vez de la pagoda roja de Kumano en los mosaicos.
    id: 'beyond', kanji: '遠出', guias: ['tony'], portada: 'lejos-amanohashidate',
    nombre: t('Más lejos', 'Further afield', 'أبعد من ذلك', 'Дальше'),
    lema: t('Un día entero para lo que pocos ven.', 'A full day for what few people see.', 'يوم كامل لما يراه القليلون.', 'Целый день для того, что видят немногие.'),
    montes: ['mt-kongo', 'fukuchiyama-tunnels', 'zato-valley'],
    zonas: [
      { id: 'lejos-koyasan', kanji: '高野山', nombre: t('Kōyasan', 'Kōyasan', 'كوياسان', 'Коясан'), linea: t('Un bosque de cedros y mil años de calma.', 'A cedar forest and a thousand years of quiet.', 'غابة أرز وألف عام من السكينة.', 'Кедровый лес и тысяча лет тишины.'), tour: 'koyasan' },
      { id: 'lejos-kumano', kanji: '熊野古道', nombre: t('Kumano Kodo', 'Kumano Kodo', 'كومانو كودو', 'Кумано Кодо'), linea: t('El camino antiguo hasta la cascada de Nachi.', 'The ancient trail to Nachi Falls.', 'الدرب القديم حتى شلال ناتشي.', 'Древняя тропа к водопаду Нати.'), tour: 'kumano-kodo' },
      { id: 'lejos-amanohashidate', kanji: '天橋立', nombre: t('Amanohashidate', 'Amanohashidate', 'أمانوهاشيداتي', 'Аманохасидатэ'), linea: t('Un puente de pinos sobre el mar.', 'A bridge of pines across the sea.', 'جسر من الصنوبر فوق البحر.', 'Мост из сосен через море.'), tour: 'amanohashidate-ine' },
      { id: 'lejos-ine', kanji: '伊根', nombre: t('Ine', 'Ine', 'إينه', 'Инэ'), linea: t('Casas de pescadores que flotan.', 'Fishermen\'s houses that float.', 'بيوت صيادين تطفو على الماء.', 'Рыбацкие дома на воде.'), tour: 'amanohashidate-ine' },
      { id: 'lejos-hikone', kanji: '彦根城', nombre: t('Castillo de Hikone', 'Hikone Castle', 'قلعة هيكونه', 'Замок Хиконэ'), linea: t('Uno de los doce castillos originales.', 'One of Japan\'s twelve original castles.', 'واحدة من القلاع الأصلية الاثنتي عشرة.', 'Один из двенадцати подлинных замков.'), tour: 'biwa-hikone' },
      { id: 'lejos-biwa', kanji: '琵琶湖', nombre: t('Lago Biwa', 'Lake Biwa', 'بحيرة بيوا', 'Озеро Бива'), linea: t('Un torii dentro del lago más grande de Japón.', 'A torii in Japan\'s largest lake.', 'بوابة توري في أكبر بحيرة في اليابان.', 'Тории в крупнейшем озере Японии.'), tour: 'biwa-hikone' },
    ],
  },
}

/** Qué ciudades enseña cada guía y en qué orden. */
export const CIUDADES_TONY: CiudadId[] = ['osaka', 'kyoto', 'nara', 'kobe', 'himeji', 'hiroshima', 'beyond']
export const CIUDADES_LARION: CiudadId[] = ['hiroshima', 'kyoto', 'nara', 'osaka', 'himeji']

/** Viñetas manga (public/v8/manga/{guia}-{ciudad}.webp). Vacío desde el 7-10:
 *  después de aprobarlas dijo que el manga «no me gusta para nada» y que le
 *  hacía mayor; las ciudades ya usan tinta sacada de fotos reales. */
export const MANGA_APROBADO: string[] = []

/** Figuras manga recortadas (public/v8/figuras/{guia}-{ciudad}.webp) que se
 *  plantan de pie dentro de las fotos de las zonas. Se añaden según se generan. */
// Hiroshima no lleva figura: la pista empieza en la Cúpula de la Bomba y un
// personaje manga sonriendo delante de un memorial no toca.
// Vacío hasta tener las figuras nuevas (Gemini, con su foto de referencia).
export const FIGURAS: string[] = []

// ── SEO de las ciudades (A09/A10, análisis de IA de octubre de 2026) ──────
// La gente (y los asistentes de IA) buscan «guía privado en español en Kioto»,
// «Private guide in Kyoto», «مرشد سياحي يتكلم عربي في كيوتو» o «русский гид в
// Киото», y miran el precio. El lema es para la portada, no para Google: aquí
// va lo que se busca, con el precio sacado de los mismos tramos que las tarjetas.

/** «en Kioto», «в Хиросиме и на Миядзиме»: el ruso declina y no vale el nombre tal cual.
 *  «Más lejos» no es una búsqueda: se nombran sus sitios. */
const EN_LUGAR: Record<CiudadId, T> = {
  osaka: t('en Osaka', 'in Osaka', 'في أوساكا', 'в Осаке'),
  kyoto: t('en Kioto', 'in Kyoto', 'في كيوتو', 'в Киото'),
  nara: t('en Nara', 'in Nara', 'في نارا', 'в Наре'),
  kobe: t('en Kobe', 'in Kobe', 'في كوبي', 'в Кобе'),
  himeji: t('en Himeji', 'in Himeji', 'في هيميجي', 'в Химэдзи'),
  hiroshima: t('en Hiroshima y Miyajima', 'in Hiroshima & Miyajima', 'في هيروشيما وميياجيما', 'в Хиросиме и на Миядзиме'),
  beyond: t('en Kōyasan y Kumano', 'in Kōyasan & Kumano', 'في كوياسان وكومانو', 'на Коясане и в Кумано'),
}

/** Tramos que se ofrecen en cada ciudad (igual que tramos() de Mosaico, que no
 *  se importa aquí para no hacer un círculo ciudades ⇄ Mosaico). */
export function tramosCiudad(id: CiudadId): Tramo[] {
  const ruta = CIUDADES[id].diorama
  return [...new Set(ruta ? META[ruta].tramos : (['lejos'] as Tramo[]))]
}

/** Visita corta, solo en Kioto y solo con Tony (7-11-2026: la pregunta «guía en
 *  Kioto 1 o 2 horas» la ganaban webs con precio por hora). Se queda en Kioto,
 *  sin recogida en Osaka. Precio por grupo: 1 h 20.000, 2 h 25.000 (21-11-2026),
 *  los mismos números que la página de 2 horas (datosRespuestasNuevas). */
export const VISITA_CORTA = PRECIO_1H
const conVisitaCorta = (id: CiudadId, guia: 'tony' | 'larion' = 'tony') => id === 'kyoto' && guia === 'tony'

/** Precio más bajo de la ciudad, por grupo. */
export function precioDesde(id: CiudadId, guia: 'tony' | 'larion' = 'tony'): number {
  const base = Math.min(...tramosCiudad(id).map((x) => PRECIO[x]))
  return conVisitaCorta(id, guia) ? Math.min(base, VISITA_CORTA) : base
}

/** Línea de precio de la portada. Quien llega desde ChatGPT lo hace al móvil y
 *  se va en ~15 s sin bajar (Clarity, 30 días hasta el 21-11-2026): el precio
 *  tiene que estar en la primera pantalla, no en la ficha de más abajo. */
export function precioPortada(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion' = 'tony'): string {
  // El yen delante, como en la portada y las respuestas («¥20.000»): antes la
  // ciudad decía «20.000 ¥» y la portada «¥38.000». yenes() se queda para el
  // título y la descripción de Google, que no cambian.
  const p = lang === 'ru' ? yenes(precioDesde(id, guia), lang) : '¥' + precioDesde(id, guia).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'es' ? '.' : ',')
  void p
  // 9-12-2026 (Tony): nada de «Desde ¥38.000» en grande: el precio cambia con la
  // temporada y el cliente tiene que ver primero la temporada de su fecha.
  return {
    es: 'Precio por grupo, no por persona, según la temporada de tu fecha (sakura, otoño, invierno o resto del año)',
    en: 'Price per group, not per person, depending on the season of your date (cherry blossom, autumn, winter or rest of the year)',
    ar: 'السعر للمجموعة لا للشخص، حسب موسم تاريخ جولتكم (الساكورا أو الخريف أو الشتاء أو باقي السنة)',
    ru: 'Цена за группу, а не с человека, зависит от сезона вашей даты (сакура, осень, зима или остальное время года)',
  }[lang]
}

/** Mismo formato de yenes que las tarjetas del mosaico. */
function yenes(n: number, lang: Lengua): string {
  const f = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'es-ES').format(n)
  return lang === 'ru' ? `${f} ¥` : lang === 'ar' ? `${f} ين` : lang === 'en' ? `¥${f}` : `${f} ¥`
}

/** Números con las cifras de cada idioma (el árabe de la web usa ٤، ٦…). */
const num = (n: number, lang: Lengua) => (lang === 'ar' ? new Intl.NumberFormat('ar-EG').format(n) : String(n))

/** En mitad de una frase, «Castillo de Osaka» se escribe «castillo de Osaka» y
 *  «Гора Мисэн», «гора Мисэн»: la palabra genérica va en minúscula. */
const GENERICAS: Partial<Record<Lengua, string[]>> = {
  es: ['Castillo', 'Mercado', 'Monte', 'Cascada', 'Lago', 'Jardín', 'Parque', 'Mezquita', 'El'],
  en: ['The'],
  ru: ['Гора', 'Замок', 'Рынок', 'Парк', 'Сад', 'Водопад', 'Озеро', 'Мечеть'],
}
function enFrase(nombre: string, lang: Lengua): string {
  const [primera] = nombre.split(' ')
  return GENERICAS[lang]?.includes(primera) ? primera.toLowerCase() + nombre.slice(primera.length) : nombre
}

/** «a, b y c» en cada idioma. */
function lista(cosas: string[], lang: Lengua): string {
  const y = { es: ' y ', en: ' and ', ar: ' و', ru: ' и ' }[lang]
  return cosas.length < 2 ? cosas.join('') : `${cosas.slice(0, -1).join(lang === 'ar' ? '، ' : ', ')}${y}${cosas[cosas.length - 1]}`
}

/** Mayúscula al empezar frase (para el árabe no cambia nada). */
const mayus = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const zonasEnFrase = (id: CiudadId, lang: Lengua, n: number) => lista(CIUDADES[id].zonas.slice(0, n).map((z) => enFrase(z.nombre[lang], lang)), lang)

/** Título para Google: la búsqueda exacta y el precio desde. */
export function tituloSeo(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion'): string {
  const donde = EN_LUGAR[id][lang]
  const desde = yenes(precioDesde(id, guia), lang)
  const t: Record<Lengua, string> = {
    es: `Guía privado en español ${donde}, desde ${desde}`,
    en: guia === 'larion' ? `Private guide ${donde} (Russian, English), from ${desde}` : `Private guide ${donde}, from ${desde}`,
    ar: `مرشد سياحي يتكلم العربية ${donde}، من ${desde}`,
    ru: `Русскоязычный гид ${donde} — Ларион, от ${desde}`,
  }
  return `${t[lang]} | Tony Kansai Guide`
}

/** Encabezado de la página: lo mismo que se busca, sin el precio. */
export function h1Ciudad(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion'): string {
  const donde = EN_LUGAR[id][lang]
  return {
    es: `Guía privado ${donde} en español`,
    en: guia === 'larion' ? `Private guide ${donde}, in Russian or English` : `Private guide ${donde}`,
    ar: `مرشد خاص ${donde} بالعربية`,
    ru: `Гид ${donde} на русском`,
  }[lang]
}

/** Descripción (~155 caracteres): quién, idioma, qué se ve, recogida, grupo y precio.
 *  En «tú»: la página en español la leen a la vez España y Latinoamérica. */
export function descripcionSeo(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion'): string {
  // Tres zonas si cabe; si pasa de lo que enseña Google, dos.
  const larga = descripcionCon(id, lang, guia, 3)
  return larga.length <= 158 ? larga : descripcionCon(id, lang, guia, 2)
}

function descripcionCon(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion', n: number): string {
  const donde = EN_LUGAR[id][lang]
  const zonas = zonasEnFrase(id, lang, n)
  const desde = yenes(precioDesde(id, guia), lang)
  if (guia === 'larion') {
    return lang === 'ru'
      ? `Русскоязычный гид ${donde}: ${zonas}. Ларион встретит вас в лобби отеля. Только ваша группа (до 6 человек), от ${desde} за группу.`
      : `Private guide ${donde} in Russian or English: ${zonas}. Larion meets you at your hotel. Up to 6 people, from ${desde} per group.`
  }
  return {
    es: `Guía privado en español ${donde}: ${zonas}. Tony te recoge en el hotel, solo tu grupo (hasta 6), desde ${desde} por grupo.`,
    en: `Private guide ${donde}: ${zonas}. Tony picks you up at your hotel, just your group (up to 6), from ${desde} per group.`,
    ar: `مرشد سياحي يتكلم العربية ${donde}: ${zonas}. يستقبلكم طوني في الفندق، لمجموعتكم وحدها (حتى ${num(6, 'ar')} أشخاص)، من ${desde} للمجموعة.`,
    ru: `Гид ${donde}: ${zonas}.`,
  }[lang]
}

export interface PreguntaCiudad { q: string; a: string }

/** 6 preguntas frecuentes por ciudad (para la sección visible y el FAQPage).
 *  Solo datos que ya están en la web: precios y horas de los tramos, grupo de
 *  hasta 6 al precio estándar (Tony organiza hasta 14), recogida en el hotel,
 *  pago y cancelación de contenido.ts. Nada de años, licencias ni nº de tours. */
export function faqCiudad(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion'): PreguntaCiudad[] {
  const donde = EN_LUGAR[id][lang]
  const tr = tramosCiudad(id)
  const zonas = zonasEnFrase(id, lang, 5)
  const y = (x: Tramo) => yenes(PRECIO[x], lang)
  const n = (k: number) => num(k, lang)

  // Cada precio con su temporada (Fase 2 IA, 21-12-2026): las IA citaban 38.000 / 58.000 ¥
  // como si valiera todo el año. Las cifras salen de TEMPORADAS_PRECIO, nunca escritas a mano.
  const porTemporada = (tramos: Tramo[]) => {
    const nom = (tt: (typeof TEMPORADAS_PRECIO)[number]) => (lang === 'ru' ? TEMPORADAS_RU[tt.id] : { nombre: tt.nombre[lang], fechas: tt.fechas[lang] })
    const cifras = (tt: (typeof TEMPORADAS_PRECIO)[number]) => tramos.map((x) => yenes(precioTemporada(PRECIO[x], tt.recargo, tt.fijo), lang)).join(' / ')
    const normal = TEMPORADAS_PRECIO.find((tt) => tt.id === 'normal')!
    const otras = TEMPORADAS_PRECIO.filter((tt) => tt.id !== 'normal').map((tt) => `${nom(tt).nombre.split(' · ')[0].toLowerCase()} (${nom(tt).fechas}): ${cifras(tt)}`)
    const sep = lang === 'ar' ? '؛ ' : '; '
    return {
      es: ` Es la tarifa del resto del año (${nom(normal).fechas}). Por temporada: ${otras.join(sep)}.`,
      en: ` That is the rest-of-year rate (${nom(normal).fechas}). By season: ${otras.join(sep)}.`,
      ar: ` هذا سعر باقي السنة (${nom(normal).fechas}). حسب الموسم: ${otras.join(sep)}.`,
      ru: ` Это цена на остальное время года (${nom(normal).fechas}). По сезонам: ${otras.join(sep)}.`,
    }[lang]
  }
  const tramosPrecio: Tramo[] = tr.includes('lejos') ? ['lejos'] : (['medio', 'completo'] as Tramo[]).filter((x) => tr.includes(x))

  // Precio: medio día y día completo, o «desde» en los viajes largos.
  const precio: Record<Lengua, string> = {
    es: tr.includes('lejos')
      ? `Desde ${y('lejos')} por grupo, el día entero; te paso un precio cerrado según la ruta. Es por grupo de hasta 6 personas, no por persona. Trenes, entradas y comidas aparte.`
      : `${mayus([tr.includes('medio') && `Medio día (4 horas): ${y('medio')}`, tr.includes('completo') && `día completo (8 horas): ${y('completo')}`].filter(Boolean).join('; '))}. Es el precio por grupo de hasta 6 personas, no por persona. Trenes, entradas y comidas aparte.`,
    en: tr.includes('lejos')
      ? `From ${y('lejos')} per group for the full day; I send you a fixed price for your route. That is per group of up to 6, not per person. Trains, tickets and meals are extra.`
      : `${mayus([tr.includes('medio') && `Half day (4 hours): ${y('medio')}`, tr.includes('completo') && `full day (8 hours): ${y('completo')}`].filter(Boolean).join('; '))}. That is per group of up to 6, not per person. Trains, tickets and meals are extra.`,
    ar: tr.includes('lejos')
      ? `من ${y('lejos')} للمجموعة لليوم كاملاً، وأرسل لك سعراً ثابتاً حسب المسار. السعر للمجموعة حتى ${n(6)} أشخاص لا للفرد، والقطارات والتذاكر والطعام على حسابكم.`
      : `${[tr.includes('medio') && `نصف يوم (${n(4)} ساعات): ${y('medio')}`, tr.includes('completo') && `يوم كامل (${n(8)} ساعات): ${y('completo')}`].filter(Boolean).join('، ')}. السعر للمجموعة حتى ${n(6)} أشخاص لا للفرد، والقطارات والتذاكر والطعام على حسابكم.`,
    ru: tr.includes('lejos')
      ? `От ${y('lejos')} за группу на целый день; точную цену назову под ваш маршрут. Это цена за группу до 6 человек, а не с человека. Поезда, входные билеты и еда оплачиваются отдельно.`
      : `${mayus([tr.includes('medio') && `Полдня (4 часа): ${y('medio')}`, tr.includes('completo') && `целый день (8 часов): ${y('completo')}`].filter(Boolean).join('; '))}. Это цена за группу до 6 человек, а не с человека. Поезда, входные билеты и еда оплачиваются отдельно.`,
  }
  precio[lang] += porTemporada(tramosPrecio)

  // Kioto con Tony: la visita corta va delante, así sale en la ficha y en la 1.ª pregunta.
  if (conVisitaCorta(id, guia)) {
    const c = yenes(VISITA_CORTA, lang)
    const c2 = yenes(PRECIO_CORTO, lang)
    precio.es = `Visita corta: 1 hora ${c}, 2 horas ${c2}; ${precio.es.charAt(0).toLowerCase()}${precio.es.slice(1)}`
    precio.en = `Short visit: 1 hour ${c}, 2 hours ${c2}; ${precio.en.charAt(0).toLowerCase()}${precio.en.slice(1)}`
    precio.ar = `زيارة قصيرة: ساعة واحدة ${c}، ساعتان ${c2}، ${precio.ar}`
  }

  if (guia === 'larion') {
    if (lang === 'ru') return [
      { q: `Сколько стоит частный гид ${donde}?`, a: precio.ru },
      { q: 'Вы встречаете в отеле?', a: 'Да. Встречаю вас в лобби отеля, и дальше едем вместе.' },
      { q: `Что посмотрим ${donde}?`, a: `${mayus(zonas)}. Маршрут подстрою под вас: скажите, что хотите увидеть.` },
      { q: 'А если нас больше шести?', a: 'Цены рассчитаны на группу до 6 человек. Если вас больше, напишите мне, и я расскажу, как это организовать.' },
      { q: 'А если планы изменятся?', a: 'Напишите мне. Отмена более чем за 72 часа бесплатна, а если задержали рейс — найдём другой день.' },
    ]
    return [
      { q: `How much is a private guide ${donde}?`, a: precio.en },
      { q: 'Do you meet us at the hotel?', a: 'Yes. Larion meets you in your hotel lobby and you set off together.' },
      { q: `What will we see ${donde}?`, a: `${mayus(zonas)}. The route is adapted to you: tell Larion what you would like to see.` },
      { q: 'What if there are more than 6 of us?', a: 'Prices are for groups of up to 6. If you are more, message Larion and he will tell you how to organise it.' },
      { q: 'What if my plans change?', a: 'Message Larion. Cancelling more than 72 hours ahead costs nothing, and if your flight is delayed he finds you another day.' },
    ]
  }

  // Recogida y pago ya van en la ficha de arriba (fichaCiudad): repetirlos aquí
  // hacía que las ciudades se parecieran entre sí más de la mitad del texto.
  const tony: Record<Lengua, PreguntaCiudad[]> = {
    es: [
      { q: `¿Cuánto cuesta un guía privado en español ${donde}?`, a: precio.es },
      { q: `¿Qué vemos ${donde}?`, a: `${mayus(zonas)}. El recorrido lo ajusto a ti: dime qué quieres ver.` },
      { q: '¿Y si somos más de 6?', a: 'Los precios son para grupos de hasta 6 personas. Hasta 14 también se puede: escríbeme y te digo cómo lo organizamos.' },
      { q: '¿Podemos ir con niños o con personas mayores?', a: 'Claro. Adapto el ritmo y el recorrido; algunos templos tienen muchas escaleras y te propongo alternativas.' },
    ],
    en: [
      { q: `How much is a private guide ${donde}?`, a: precio.en },
      { q: `What will we see ${donde}?`, a: `${mayus(zonas)}. I adapt the route to you: tell me what you would like to see.` },
      { q: 'What if there are more than 6 of us?', a: 'Prices are for groups of up to 6. Groups of up to 14 are possible too: message me and I will tell you how we organise it.' },
      { q: 'Can we bring children or older relatives?', a: 'Of course. I adapt the pace and the route; some temples have a lot of steps and I suggest alternatives.' },
    ],
    ar: [
      { q: `كم سعر المرشد الخاص الذي يتكلم العربية ${donde}؟`, a: precio.ar },
      { q: `ماذا نزور ${donde}؟`, a: `${zonas}. وأرتّب المسار على ذوقكم: أخبروني بما تحبون رؤيته.` },
      { q: 'هل يوجد طعام حلال ووقت للصلاة؟', a: 'نعم. أنا مسلم وأعرف الأماكن الحلال الموثوقة، وأضع وقفات الصلاة في المسار من البداية. أخبرني عند الحجز.' },
      { q: 'وماذا لو كنا أكثر من ستة؟', a: `الأسعار لمجموعات حتى ${n(6)} أشخاص، ويمكن أن تصل المجموعة إلى ${n(14)} شخصاً: راسلني وأخبرك كيف ننظّم الأمر.` },
    ],
    ru: [],
  }
  const preguntas = tony[lang].length ? tony[lang] : tony.en
  if (!conVisitaCorta(id, guia)) return preguntas
  const c = yenes(VISITA_CORTA, lang)
  const c2 = yenes(PRECIO_CORTO, lang)
  const corta: PreguntaCiudad = {
    es: { q: '¿Haces visitas cortas de 1 o 2 horas en Kioto?', a: `Sí. 1 hora cuesta ${c} y 2 horas ${c2}, por grupo de hasta 6: por ejemplo Fushimi Inari temprano, Kiyomizu-dera y Gion, o Arashiyama. Quedamos en tu hotel de Kioto o en la estación más cercana al sitio. Entradas y trenes aparte.` },
    en: { q: 'Do you do short 1-2 hour visits in Kyoto?', a: `Yes. One hour is ${c} and two hours ${c2}, per group of up to 6: for example Fushimi Inari early, Kiyomizu-dera and Gion, or Arashiyama. We meet at your Kyoto hotel or at the station nearest the site. Tickets and trains are extra.` },
    ar: { q: 'هل تقدّم زيارات قصيرة لساعة أو ساعتين في كيوتو؟', a: `نعم. الساعة الواحدة بسعر ${c} والساعتان بسعر ${c2} للمجموعة حتى ${n(6)} أشخاص، مثل فوشيمي إيناري في الصباح الباكر، أو كيوميزو-ديرا وغيون، أو أراشيياما. نلتقي في فندقكم في كيوتو أو في أقرب محطة إلى المكان. التذاكر والقطارات على حسابكم.` },
    ru: { q: '', a: '' },
  }[lang]
  return corta.q ? [preguntas[0], corta, ...preguntas.slice(1)] : preguntas
}

/** Ficha rápida de la ciudad, justo debajo de la portada: quien busca (y la IA
 *  que le contesta) tiene aquí, sin bajar, qué es, cuánto cuesta y cómo se
 *  reserva. Antes el precio salía después de la galería y la maqueta 3D. */
export function introCiudad(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion'): string {
  const donde = EN_LUGAR[id][lang]
  if (guia === 'larion') return lang === 'ru'
    ? `Ларион проводит частные экскурсии ${donde} на русском или английском: только ваша группа, встреча в лобби отеля.`
    : `Larion runs private tours ${donde} in Russian or English: just your group, with hotel lobby pick-up.`
  return {
    // Voz de empresa (Antonio, 21-11-2026): antes «Tony es un guía español que vive en
    // Osaka… Reservas hablando con él, sin agencia». Solo es texto visible: no va en
    // el JSON-LD (seoTours.ts) ni en el título o la descripción.
    es: `Tony Kansai Guide organiza tours privados ${donde} solo para tu grupo, con recogida en tu hotel y guía en español. Reservas directamente con nosotros por WhatsApp.`,
    en: `Tony Kansai Guide runs private tours ${donde} for your group only, with hotel pick-up, in English, Spanish or Arabic. You book directly with us on WhatsApp.`,
    ar: `تنظّم Tony Kansai Guide جولات خاصة ${donde} لمجموعتك فقط، مع الاستقبال من الفندق، بالعربية أو الإسبانية أو الإنجليزية. تحجزون معنا مباشرة عبر واتساب.`,
    ru: `Tony runs private tours ${donde} in English, Spanish or Arabic.`,
  }[lang]
}

export function fichaCiudad(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion'): PreguntaCiudad[] {
  // Sólo la primera frase del precio (la cifra); la explicación entera está en
  // la pregunta frecuente, y repetirla en cada ciudad era texto duplicado.
  const entera = faqCiudad(id, lang, guia)[0].a
  // Sin techo a la vista (Antonio: «nunca limitar»): el «hasta 6» sigue en las
  // preguntas del JSON-LD (faqLd), que es lo que leen Google y las IAs.
  const POR_GRUPO: Record<Lengua, string> = { es: 'por grupo, no por persona', en: 'per group, not per person', ar: 'للمجموعة، لا للشخص الواحد', ru: 'за группу, а не с человека' }
  const corta = sinTecho(entera.split('. ')[0], lang)
  const precio = /grupo|group|المجموعة|групп/.test(corta) ? `${corta}.` : `${corta}${lang === 'ar' ? '،' : ','} ${POR_GRUPO[lang]}.`
  // Precio por temporada, la temporada delante (9-12-2026): antes salía solo la tarifa normal.
  const trs = tramosCiudad(id)
  const tm: Tramo = trs.includes('completo') ? 'completo' : trs[0]
  const nomT = (t: (typeof TEMPORADAS_PRECIO)[number]) => (lang === 'ru' ? TEMPORADAS_RU[t.id] : { nombre: t.nombre[lang], fechas: t.fechas[lang] })
  const sep = lang === 'ar' ? '، ' : ' · '
  const filas = TEMPORADAS_PRECIO.map((t) => `${t.emoji} ${nomT(t).nombre} (${nomT(t).fechas}): ${yenLocal(precioTemporada(PRECIO[tm], t.recargo, t.fijo), lang)}`).join(sep)
  const cola: Record<Lengua, string> = {
    es: `${ETIQUETAS.es.nombres[tm].toLowerCase()}, por grupo, no por persona.`,
    en: `${ETIQUETAS.en.nombres[tm].toLowerCase()}, per group, not per person.`,
    ar: `${ETIQUETAS.ar.nombres[tm]}، للمجموعة لا للشخص.`,
    ru: `${ETIQUETAS.ru.nombres[tm].toLowerCase()}, за группу, а не с человека.`,
  }
  const precioTemp = `${filas}${lang === 'ar' ? '، ' : '; '}${cola[lang]}`
  void precio
  const zonas = zonasEnFrase(id, lang, 4)
  if (guia === 'larion') return lang === 'ru' ? [
    { q: 'Цена', a: precioTemp },
    { q: 'Что увидим', a: `${mayus(zonas)}.` },
    { q: 'Языки', a: 'Русский и английский.' },
    { q: 'Оплата', a: 'Наличными в иенах в день экскурсии. Отмена более чем за 72 часа бесплатна.' },
  ] : [
    { q: 'Price', a: precioTemp },
    { q: 'What you see', a: `${mayus(zonas)}.` },
    { q: 'Languages', a: 'Russian and English.' },
    { q: 'Payment', a: 'Cash in yen on the day. Free cancellation up to 72 hours before.' },
  ]
  const tony: Record<'es' | 'en' | 'ar', PreguntaCiudad[]> = {
    es: [
      { q: 'Precio', a: precioTemp },
      { q: 'Incluye', a: 'Recogida en el vestíbulo de tu hotel, ruta a tu medida, ayuda con trenes y tarjeta IC, y dónde comer (también halal y vegetariano).' },
      { q: 'Qué se ve', a: `${mayus(zonas)}.` },
      { q: 'Idiomas', a: 'Español (nativo), inglés y árabe.' },
      { q: 'Pago', a: 'En efectivo, en yenes, el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). Cancelación gratis hasta 72 horas antes.' },
    ],
    en: [
      { q: 'Price', a: precioTemp },
      { q: 'Included', a: 'Hotel lobby pick-up, a route planned around you, help with trains and IC cards, and where to eat (halal and vegetarian too).' },
      { q: 'What you see', a: `${mayus(zonas)}.` },
      { q: 'Languages', a: 'English, Spanish (native) and Arabic.' },
      { q: 'Payment', a: 'Cash in yen on the day; only what has to be booked ahead (tickets, transport) is paid by Wise. Free cancellation up to 72 hours before.' },
    ],
    ar: [
      { q: 'السعر', a: precioTemp },
      { q: 'يشمل', a: 'الاستقبال من بهو الفندق، ومساراً على ذوقكم، والمساعدة في القطارات وبطاقة IC، وأماكن الطعام الحلال.' },
      { q: 'ماذا نزور', a: `${zonas}.` },
      { q: 'اللغات', a: 'العربية والإسبانية والإنجليزية.' },
      { q: 'الدفع', a: 'نقداً بالين في يوم الجولة؛ وعبر Wise فقط ما يلزم حجزه مسبقاً (تذاكر، مواصلات). الإلغاء مجاني حتى ٧٢ ساعة قبل الجولة.' },
    ],
  }
  return lang === 'ru' ? tony.en : tony[lang]
}

/** Lo visible de las preguntas, sin techos ni primera persona (Antonio, 21-11-2026:
 *  «nunca limitar ni cerrar puertas» y tono de empresa). Solo para la página: el
 *  FAQPage (faqLd) conserva el texto de siempre, que es el que citan las IAs y el
 *  que compara la prueba de SEO antes de publicar. */
const TECHOS: [RegExp, string][] = [
  [/ por grupo de hasta 6 personas, no por persona/g, ' por grupo, no por persona'],
  [/ por grupo de hasta 6 personas/g, ' por grupo'],
  [/ por grupo de hasta 6/g, ' por grupo'],
  [/ per group of up to 6, not per person/g, ' per group, not per person'],
  [/ per group of up to 6/g, ' per group'],
  [/ за группу до 6 человек, а не с человека/g, ' за группу, а не с человека'],
  [/ за группу до 6 человек/g, ' за группу'],
  [/للمجموعة حتى ٦ أشخاص/g, 'للمجموعة'],
  [/te paso un precio cerrado/g, 'te pasamos un precio cerrado'],
  [/I send you a fixed price/g, 'we send you a fixed price'],
  [/escríbeme y te digo/g, 'escríbenos y te decimos'],
  [/message me and I will tell you/g, 'message us and we will tell you'],
]
export function sinTecho(texto: string, _lang: Lengua): string {
  return TECHOS.reduce((t, [re, por]) => t.replace(re, por), texto).replace(/\s+([،,.])/g, '$1')
}
const GRANDE: Partial<Record<Lengua, PreguntaCiudad>> = {
  es: { q: '¿Y si somos un grupo grande?', a: 'También. El precio es por grupo, no por persona: escríbenos con cuántos sois y te decimos cómo lo organizamos.' },
  en: { q: 'What if we are a large group?', a: 'That works too. The price is per group, not per person: message us with your numbers and we will tell you how we organise it.' },
  ar: { q: 'وماذا لو كنا مجموعة كبيرة؟', a: 'لا مشكلة. السعر للمجموعة لا للفرد: راسلونا بعددكم ونخبركم كيف ننظّم الأمر.' },
}
/** Preguntas tal como se ven en la página (las del JSON-LD, sin techos). */
export function faqCiudadVisible(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion'): PreguntaCiudad[] {
  const base = faqCiudad(id, lang, guia).map((f) =>
    guia === 'tony' && /más de 6|more than 6|أكثر من ستة/.test(f.q) && GRANDE[lang] ? GRANDE[lang]! : { q: f.q, a: sinTecho(f.a, lang) })
  if (guia !== 'tony') return base
  const extra = [...(['osaka', 'kyoto', 'nara', 'kobe'].includes(id) ? [INVIERNO_VISIBLE] : []), ...(FAQ_EXTRA_VISIBLE[id] ?? [])].map((x) => ({ q: x.q[lang], a: x.a[lang] }))
  return [...base, ...extra]
}

/** Preguntas que solo se ven en la página (20-12-2026), no en el FAQPage: datos
 *  comprobados (himejicastle.jp, gltjp.com, mt-shosha.info) y precios de llms.txt. */
type PreguntaT = { q: T; a: T }
const INVIERNO_VISIBLE: PreguntaT = {
  q: t('¿Cuánto cuesta el guía en invierno?', 'How much is the guide in winter?', 'كم سعر المرشد في الشتاء؟', 'Сколько стоит гид зимой?'),
  a: t('En invierno (13 de diciembre – 28 de febrero), el medio día cuesta 39.999 ¥ y el día completo 59.999 ¥, por grupo de hasta 6 personas, no por persona. En sakura (1 de marzo – 30 de abril) son 43.000 / 65.000 ¥; en otoño (15 de octubre – 12 de diciembre), 42.000 / 62.000 ¥; el resto del año (1 de mayo – 14 de octubre), 38.000 / 58.000 ¥.',
    'In winter (13 December – 28 February), a half day costs ¥39,999 and a full day ¥59,999, per group of up to 6 people, not per person. In cherry blossom season (1 March – 30 April) it is ¥43,000 / ¥65,000; in autumn (15 October – 12 December), ¥42,000 / ¥62,000; the rest of the year (1 May – 14 October), ¥38,000 / ¥58,000.',
    'في الشتاء (من 13 ديسمبر إلى 28 فبراير): نصف يوم 39,999 ين ويوم كامل 59,999 ين، لكل مجموعة حتى 6 أشخاص، لا للشخص. في موسم الساكورا (1 مارس – 30 أبريل): 43,000 / 65,000 ين؛ في الخريف (15 أكتوبر – 12 ديسمبر): 42,000 / 62,000 ين؛ وباقي السنة (1 مايو – 14 أكتوبر): 38,000 / 58,000 ين.',
    'Зимой (13 декабря – 28 февраля): полдня 39 999 ¥ и целый день 59 999 ¥ за группу до 6 человек, а не с человека. Сакура (1 марта – 30 апреля): 43 000 / 65 000 ¥; осень (15 октября – 12 декабря): 42 000 / 62 000 ¥; остальное время (1 мая – 14 октября): 38 000 / 58 000 ¥.'),
}
const FAQ_EXTRA_VISIBLE: Partial<Record<CiudadId, PreguntaT[]>> = {
  kobe: [
    { q: t('¿Cómo se va de Osaka a Kobe?', 'How do you get from Osaka to Kobe?', 'كيف نذهب من أوساكا إلى كوبي؟', 'Как доехать из Осаки в Кобе?'),
      a: t('En tren JR Special Rapid desde la estación de Osaka a Sannomiya: unos 21 minutos y 420 ¥. Hankyu y Hanshin salen de Umeda por 330 ¥.',
        'By JR Special Rapid from Osaka Station to Sannomiya: about 21 minutes and ¥420. Hankyu and Hanshin leave from Umeda for ¥330.',
        'بقطار JR Special Rapid من محطة أوساكا إلى سانّوميا: نحو ٢١ دقيقة و٤٢٠ يناً. قطارات هانكيو وهانشين من أوميدا بـ٣٣٠ يناً.',
        'Поездом JR Special Rapid от станции Осака до Санномии: около 21 минуты и 420 иен. Hankyu и Hanshin идут из Умэды за 330 иен.') },
    { q: t('¿Se puede visitar la mezquita de Kobe?', 'Can you visit Kobe Mosque?', 'هل يمكن زيارة مسجد كوبي؟', 'Можно ли посетить мечеть Кобе?'),
      a: t('Sí, fuera de las horas de oración y con brazos y piernas cubiertos; las mujeres con pañuelo. Es la primera mezquita de Japón, abierta en 1935.',
        'Yes, outside prayer times and with arms and legs covered; women wear a headscarf. It is Japan\'s first mosque, opened in 1935.',
        'نعم، خارج أوقات الصلاة وبلباس يغطي الذراعين والساقين، والنساء بحجاب. إنه أول مسجد في اليابان، افتُتح عام ١٩٣٥.',
        'Да, вне времени намаза, в одежде, закрывающей руки и ноги; женщины в платке. Это первая мечеть Японии, открыта в 1935 году.') },
  ],
  himeji: [
    { q: t('¿Cuánto cuesta la entrada al castillo de Himeji?', 'How much is Himeji Castle admission?', 'كم سعر دخول قلعة هيميجي؟', 'Сколько стоит вход в замок Химэдзи?'),
      a: t('Desde el 1 de marzo de 2026, 2.500 ¥ para mayores de 18 que no viven en Himeji; los menores de 18 entran gratis. Con el jardín Kōko-en, 2.600 ¥. La entrada no va incluida en el precio del guía.',
        'Since 1 March 2026, ¥2,500 for anyone 18 or over who does not live in Himeji; under-18s go free. With Kōko-en Garden, ¥2,600. Admission is not included in the guide\'s price.',
        'منذ ١ مارس ٢٠٢٦: ٢٥٠٠ ين لمن عمره ١٨ فأكثر ولا يسكن في هيميجي، ومن هم دون ١٨ مجاناً. مع حديقة كوكو-إن ٢٦٠٠ ين. التذكرة غير مشمولة في سعر المرشد.',
        'С 1 марта 2026 года 2500 иен для всех от 18 лет, кто не живёт в Химэдзи; до 18 лет бесплатно. С садом Кокоэн 2600 иен. Билет не входит в цену гида.') },
    { q: t('¿Cuánto se tarda de Osaka a Himeji?', 'How long from Osaka to Himeji?', 'كم تستغرق الرحلة من أوساكا إلى هيميجي؟', 'Сколько ехать из Осаки в Химэдзи?'),
      a: t('En tren bala desde Shin-Osaka, entre 23 y 30 minutos; en el JR Special Rapid desde la estación de Osaka, alrededor de una hora y bastante más barato.',
        'By bullet train from Shin-Osaka, 23 to 30 minutes; by JR Special Rapid from Osaka Station, about an hour and much cheaper.',
        'بالقطار السريع من شين-أوساكا بين ٢٣ و٣٠ دقيقة، وبقطار JR Special Rapid من محطة أوساكا نحو ساعة وبسعر أقل بكثير.',
        'На синкансэне от Син-Осаки 23–30 минут; на JR Special Rapid от станции Осака около часа и намного дешевле.') },
  ],
}

/** FAQPage para Google y los asistentes: las mismas preguntas que se ven en la página. */
export function faqLd(id: CiudadId, lang: Lengua, guia: 'tony' | 'larion') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faqCiudadVisible(id, lang, guia).map((p) => ({ '@type': 'Question', name: p.q, acceptedAnswer: { '@type': 'Answer', text: p.a } })),
  }
}
