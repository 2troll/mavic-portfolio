import { DETALLE, type LangDet } from './datosVentajasDetalle'

// Descripción (meta) de cada ficha de ventajas. Bing marcó 83 páginas el 28-12-2026,
// casi todas fichas, porque usaban la frase suelta de la lista («Patinetes compartidos
// por Osaka y Kioto»). Orden: la escrita a mano (A_MANO), la frase de la lista si ya
// es larga, y si no la introducción de la propia ficha cortada en un punto. Todo sale
// de datos que se leen en la ficha. Sin precios ni descuentos, que cambian.
const MINIMO = 100
const MAXIMO = 175
const PRECIO = /[¥€$]|\d\s?%|円/

const A_MANO: Record<string, Partial<Record<LangDet, string>>> = {
  flytographer: {
    es: 'Flytographer te pone en contacto con fotógrafos locales de Kioto y Osaka para una sesión durante el viaje: toda la familia sale en las fotos y nadie se queda detrás de la cámara.',
    en: 'Flytographer connects you with local photographers in Kyoto and Osaka for a session during your trip, so the whole family is in the photos and nobody stays behind the camera.',
    ar: 'يصلك Flytographer بمصورين محليين في كيوتو وأوساكا لجلسة تصوير خلال الرحلة، فتظهر العائلة كلها في الصور ولا يبقى أحد خلف الكاميرا.',
  },
  camellia: {
    ar: 'Camellia حفل شاي هادئ في كيوتو يناسب العائلات، وله بيتان: Garden بجانب معبد ريوآنجي، وFlower في شارع نينينزاكا. الدخول بالحجز المسبق فقط.',
  },
  maikoyate: {
    es: 'MAIKOYA organiza ceremonias del té en Kioto, en grupo o privadas, con explicación en inglés. Pruebas matcha y dulces japoneses mientras te explican cada gesto.',
    en: 'MAIKOYA runs tea ceremonies in Kyoto, shared or private, explained in English. You taste matcha and Japanese sweets while each gesture is explained to you.',
    ru: 'MAIKOYA проводит чайные церемонии в Киото, групповые и частные, с объяснением на английском. Вы пробуете матча и японские сладости, а вам объясняют каждый жест.',
    ar: 'تنظم MAIKOYA حفلات شاي في كيوتو، جماعية أو خاصة، مع شرح بالإنجليزية. تتذوقون الماتشا والحلويات اليابانية مع شرح كل حركة.',
  },
  osakacookingbase: {
    ru: 'Урок домашней японской кухни в Осаке, рядом со святилищем Тэммангу: окономияки, рамэн или гёдза вместе с Юкой, в группе до 8 человек, а потом общий обед.',
    ar: 'درس طبخ ياباني منزلي في أوساكا بجانب معبد تينمانغو: أوكونومياكي أو رامن أو غيوزا مع يوكا، في مجموعات حتى 8 أشخاص، ثم تأكلون معًا ما حضّرتموه.',
  },
  airalo: {
    es: 'Airalo vende eSIM de datos para Japón: la instalas en el móvil antes de viajar y al aterrizar en Kansai tienes internet para mapas, traductor y trenes, sin buscar tienda.',
    en: 'Airalo sells data eSIMs for Japan: install one on your phone before you travel and you land in Kansai with data for maps, translation and trains, with no shop to find.',
    ru: 'Airalo продаёт eSIM с интернетом для Японии: ставите её на телефон до поездки, и по прилёте в Кансай сразу работают карты, переводчик и расписание поездов.',
    ar: 'تبيع Airalo شرائح eSIM للإنترنت في اليابان: تثبّتها على هاتفك قبل السفر، فتعمل الخرائط والترجمة ومواعيد القطارات فور وصولك إلى كانساي دون البحث عن متجر.',
  },
  yesim: {
    es: 'Yesim es una app de eSIM con planes para Japón por días o por gigas. Compras los datos y los activas en el móvil sin cambiar la tarjeta SIM; útil si visitas varios países.',
    en: 'Yesim is an eSIM app with Japan plans by days or by gigabytes. Buy the data and switch it on without changing your SIM card; handy if you are visiting several countries.',
    ru: 'Yesim — приложение eSIM с тарифами для Японии по дням или по гигабайтам. Покупаете интернет и включаете его, не меняя SIM-карту; удобно, если едете в несколько стран.',
    ar: 'Yesim تطبيق eSIM بباقات لليابان بالأيام أو بالغيغابايت. تشتري الإنترنت وتفعّله على هاتفك دون تغيير شريحتك، وهو مفيد إن كنت تزور عدة دول.',
  },
  klook: {
    es: 'Klook vende entradas, excursiones y pases de tren. En Kansai sirve para Universal Studios Japan, el acuario Kaiyukan, el Shinkansen y los traslados desde el aeropuerto.',
    en: 'Klook sells tickets, day trips and rail passes. In Kansai it covers Universal Studios Japan, the Kaiyukan aquarium, Shinkansen tickets and airport transfers.',
    ru: 'Klook продаёт билеты, экскурсии и железнодорожные проездные. В Кансае это Universal Studios Japan, океанариум Кайюкан, билеты на синкансэн и трансферы из аэропорта.',
    ar: 'تبيع Klook التذاكر والرحلات وبطاقات القطار. في كانساي تشمل يونيفرسال ستوديوز اليابان وأكواريوم كايوكان وتذاكر الشينكانسن والنقل من المطار.',
  },
  gyg: {
    es: 'GetYourGuide reúne actividades y excursiones de grupo. En Kansai hay clases de cocina, ceremonias del té y salidas a Nara o Kioto, con opiniones de otros viajeros.',
    en: 'GetYourGuide brings together activities and group tours. In Kansai you will find cooking classes, tea ceremonies and trips to Nara or Kyoto, with reviews from other travellers.',
    ru: 'GetYourGuide собирает занятия и групповые экскурсии. В Кансае это кулинарные классы, чайные церемонии и поездки в Нару и Киото, с отзывами других путешественников.',
    ar: 'تجمع GetYourGuide الأنشطة والجولات الجماعية. في كانساي تجد دروس طبخ وحفلات شاي ورحلات إلى نارا وكيوتو، مع آراء مسافرين آخرين.',
  },
  kkday: {
    es: 'KKday es una plataforma taiwanesa de excursiones y entradas. Desde Osaka ofrece salidas de un día a Nara, Kobe o Amanohashidate, alquiler de kimono y pases de tren.',
    en: 'KKday is a Taiwanese platform for day trips and tickets. From Osaka it offers day trips to Nara, Kobe or Amanohashidate, kimono rental and rail passes.',
    ru: 'KKday — тайваньская платформа экскурсий и билетов. Из Осаки есть однодневные поездки в Нару, Кобе и Аманохасидате, прокат кимоно и железнодорожные проездные.',
    ar: 'KKday منصة تايوانية للرحلات والتذاكر. من أوساكا تقدّم رحلات ليوم واحد إلى نارا وكوبي وأمانوهاشيداتي، وتأجير الكيمونو وبطاقات القطار.',
  },
  trip: {
    es: 'Trip.com junta hoteles, vuelos y trenes en una sola app. En Japón sirve para reservar alojamiento en Osaka o Kioto y comprar billetes de Shinkansen que llegan al móvil.',
    en: 'Trip.com puts hotels, flights and trains in one app. In Japan you can book a place to stay in Osaka or Kyoto and buy Shinkansen tickets that arrive on your phone.',
    ru: 'Trip.com объединяет отели, авиабилеты и поезда в одном приложении. В Японии можно забронировать жильё в Осаке или Киото и купить билеты на синкансэн прямо в телефоне.',
    ar: 'يجمع Trip.com الفنادق والطيران والقطارات في تطبيق واحد. في اليابان تحجز به إقامتك في أوساكا أو كيوتو وتشتري تذاكر الشينكانسن التي تصل إلى هاتفك.',
  },
  booking: {
    es: 'Booking.com tiene hoteles en todas las zonas útiles de Kansai: Namba, Umeda o junto a la estación de Kioto. Muchas tarifas se pagan en el hotel y se cancelan gratis.',
    en: 'Booking.com has hotels in every useful area of Kansai: Namba, Umeda or next to Kyoto Station. Many rates are paid at the hotel and can be cancelled free of charge.',
    ru: 'На Booking.com есть отели во всех удобных районах Кансая: Намба, Умэда или рядом с вокзалом Киото. За многие брони можно заплатить в отеле, и отменить их можно бесплатно.',
    ar: 'في Booking.com فنادق في كل المناطق المفيدة في كانساي: نامبا وأوميدا أو بجانب محطة كيوتو. يمكن دفع تكلفة كثير من الحجوزات في الفندق وإلغاؤها مجانًا.',
  },
  welcome: {
    es: 'Welcome Pickups es un traslado privado que reservas antes del viaje: un conductor te espera en el aeropuerto de Kansai con un cartel con tu nombre y te lleva al hotel.',
    en: 'Welcome Pickups is a private transfer you book before your trip: a driver waits for you at Kansai Airport with a sign with your name and takes you straight to your hotel.',
    ru: 'Welcome Pickups — частный трансфер, который бронируют до поездки: водитель встречает вас в аэропорту Кансай с табличкой с вашим именем и везёт прямо в отель.',
    ar: 'Welcome Pickups خدمة نقل خاص تحجزها قبل السفر: ينتظرك سائق في مطار كانساي ومعه لافتة باسمك، ثم يوصلك مباشرة إلى الفندق.',
  },
  hello: {
    es: 'HELLO CYCLING es una red de bicis eléctricas compartidas con cientos de estaciones en Kansai. En Kioto, donde el bus va lleno, va muy bien para ir de un templo a otro.',
    en: 'HELLO CYCLING is a shared e-bike network with hundreds of stations across Kansai. In Kyoto, where buses are packed, it is a pleasant way to get from temple to temple.',
  },
  wise: {
    es: 'Wise es una cuenta con tarjeta para pagar en yenes al cambio real y con comisiones claras. En Japón la usas en tiendas, restaurantes, taxis y cajeros de 7-Eleven.',
    en: 'Wise is an account with a card to pay in yen at the real exchange rate, with clear fees. In Japan you can use it in shops, restaurants, taxis and 7-Eleven ATMs.',
    ru: 'Wise — счёт с картой для оплаты в иенах по реальному курсу и с понятными комиссиями. В Японии ею платят в магазинах, ресторанах и такси, есть снятие в 7-Eleven.',
    ar: 'Wise حساب مع بطاقة للدفع بالين بسعر الصرف الحقيقي ورسوم واضحة. في اليابان تستخدمها في المتاجر والمطاعم وسيارات الأجرة وصرافات 7-Eleven.',
  },
  traductor: {
    es: 'El traductor de Google lee con la cámara cartas, carteles y etiquetas en japonés. En Kansai muchos carteles y menús solo están en japonés, y ahí es donde te salva.',
    en: 'Google Translate reads Japanese menus, signs and labels through your camera. In Kansai many of them are only in Japanese, and that is where it saves you.',
  },
  uber: {
    en: 'In Osaka and Kyoto, Uber has no private cars: it books regular licensed taxis. If you already use Uber at home, the app, the language and the payment stay the same.',
  },
  tiqets: {
    ar: 'تبيع Tiqets تذاكر رسمية لمتاحف ومعالم أوساكا وكيوتو. تشتري من هاتفك، ويصلك رمز QR فورًا، وتدخل دون المرور بشباك التذاكر.',
  },
  snapkyoto: {
    ar: 'مات مصوّر محترف يعيش في كيوتو ويصوّر فيها وفي أوساكا ونارا وطوكيو: جلسة تصوير للعائلة أو للزوجين خلال الرحلة، وتظهرون فيها جميعًا معًا.',
  },
  airhelp: {
    ar: 'يساعدك AirHelp على المطالبة بالتعويض المستحق عن رحلة تأخرت أو أُلغيت، أو فاتتك بسببها رحلة الربط. ومع AirHelp+ يتولّون الأمر دون أخذ عمولة.',
  },
  intui: {
    ar: 'يحجز intui.travel نقلًا خاصًا من مطار كانساي أو بين المدن: سيارة أو فان أو حافلة صغيرة للمجموعات، ومن الباب إلى الباب حتى فندقك.',
  },
  iati: {
    ar: 'IATI شركة تأمين سفر إسبانية: تختار الوجهة والتواريخ ونوع التأمين وتدفع عبر الإنترنت، وتصلك الوثيقة بالبريد ومعها رقم هاتف المساعدة.',
  },
}

export function descripcionFicha(clave: string, lang: LangDet, que: string): string {
  const propia = A_MANO[clave]?.[lang]
  if (propia) return propia
  if (que.length >= MINIMO) return que
  const frases = (DETALLE[clave]?.[lang]?.intro ?? '').split(/(?<=[.!?؟])\s+/).filter((f) => f && !PRECIO.test(f))
  let texto = ''
  for (const f of frases) {
    if (texto.length + 1 + f.length > MAXIMO) break
    texto = texto ? `${texto} ${f}` : f
  }
  if (texto.length >= MINIMO) return texto
  const conQue = `${que} ${texto}`.trim()
  return conQue.length <= MAXIMO ? conQue : que
}
