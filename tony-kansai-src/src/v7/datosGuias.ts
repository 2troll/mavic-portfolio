import { RUTAS_ACOMPANANTE, precioTrayecto, yenAcompanante } from './acompanante'
// Textos de las guías prácticas de transporte (GuiaTransporte.tsx): «Cómo ir de
// Osaka a Kioto» y «Del aeropuerto de Kansai a Osaka y Kioto». Van aparte
// para que la app y las cabeceras SEO conozcan las rutas sin cargar la página.
//
// Regla de contenido: nada que no sea verdad. Los tiempos son aproximados y
// salen de los horarios oficiales; las tarifas NO se ponen porque cambian y no
// todas se han podido comprobar en una página oficial: se remite a la estación
// o a la web de cada compañía.
//
// Fuentes comprobadas el 2026-10-08:
// - JR Special Rapid (新快速) Osaka → Kioto, ~30 min (horario oficial JR West):
//   https://timetable.jr-odekake.net/line-timetable/2834
// - Shinkansen Kioto ↔ Shin-Osaka, 13-14 min entre salida y llegada (JR West):
//   https://timetable.jr-odekake.net/station-timetable/2815002001
// - Hankyu, Limited Express Osaka-umeda 10:00 → Kyoto-kawaramachi 10:43, para en Karasuma:
//   https://www.hankyu.co.jp/en/station/html/HK-01_ky_2_w.html
// - Keihan, Limited Express Yodoyabashi 12:00 → Gion-shijō 12:48, coche Premium [P];
//   los locales paran en Fushimi-Inari (horario de días laborables, cambio del 24-8-2026):
//   https://www.keihan.co.jp/traffic/time-fare/pdf/time01-1.pdf
//   https://www.keihan.co.jp/travel/en/trains/premium-car/
// - JR Pass: Nozomi/Mizuho solo con un billete especial aparte:
//   https://japanrailpass.net/en/about_jrp.html
// - Tarjetas IC (ICOCA, Suica…) en Hankyu, Keihan y JR West:
//   https://www.westjr.co.jp/global/en/howto/icoca/area/
//   https://www.hankyu.co.jp/en/station_guide/faq.html
//   https://www.keihan.co.jp/travel/en/trains/purchasing-tickets/
// - Shinkansen con tarjeta IC solo registrándola en smartEX y reservando:
//   https://smart-ex.jp/entraining/iccard/
// - JR Special Rapid «A-Seat» (coche reservado con suplemento):
//   https://faq.jr-odekake.net/faq_detail.html?id=10198
//
// Guía del aeropuerto (KIX), fuentes comprobadas el 2026-10-08:
// - JR Haruka 14 (diario): Kansai-Airport 10:16 → Tennoji 10:48 → Osaka 11:01 →
//   Shin-Osaka 11:06 → Kyoto 11:34 (horario oficial JR West):
//   https://timetable.jr-odekake.net/station-timetable/3162069001
//   https://timetable.jr-odekake.net/train-timetable/257171?date=20261008
// - JR Kansai Airport Rapid (関空快速) 4136M: Kansai-Airport 10:02 → Tennoji 10:55 →
//   Osaka 11:13, sigue por la línea circular (JR West):
//   https://timetable.jr-odekake.net/train-timetable/36771?date=20261008
// - Haruka y demás limited express piden un billete adicional (asiento reservado o no):
//   https://www.westjr.co.jp/travel-information/en/train-usage-guide/howto/basics/
// - Nankai: Rapi:t «fastest 34 mins.», Airport Express «about 45 mins.» a Namba:
//   https://www.nankai.co.jp/en_railway/access-fromkix
// - Rapi:t: billete de limited express aparte; asientos Regular y Super Seat:
//   https://www.nankai.co.jp/en_railway/traffic/express/rapit.html
//   https://www.nankai.co.jp/en_railway/traffic/exticket.html
// - ICOCA vale en Nankai (zona PiTaPa) y en JR West: misma página de zonas IC de arriba.
// - Airport Limousine Bus (KATE), desde la Terminal 1: Namba (OCAT) aprox. 50 min,
//   Osaka Sta. (Hankyu Sanban Gai) aprox. 60 min, sin reserva (por orden de llegada);
//   Kyoto Sta. Hachijo-guchi aprox. 1 h 25 - 1 h 30:
//   https://www.kate.co.jp/en/timetable/detail/OC
//   https://www.kate.co.jp/en/timetable/detail/um
//   https://www.kate.co.jp/en/timetable/detail/KY
// - No se ponen tarifas (cambian) ni si el JR Pass cubre el Haruka (no consta en
//   japanrailpass.net); kansai-airport.or.jp bloquea la lectura automática (403).

export type GuiaId = 'g-es' | 'g-en' | 'a-es' | 'a-en'
// Las guías de un mismo grupo son traducciones entre sí (hreflang y selector de idioma).
export type GrupoGuia = 'osaka-kioto' | 'aeropuerto'

export const PRECIO_GUIA = { medio: 38000, completo: 58000 }

interface Opcion { kanji: string; nombre: string; trayecto: string; tiempo: string; para: string; enlace?: { texto: string; url: string } }
export interface PaginaGuia {
  lang: 'es' | 'en'; ruta: string; inicio: string; grupo: GrupoGuia
  // Foto de portada (clave de creditosZonas.json) y su nombre para los créditos.
  // og: imagen para compartir; las de /v8/zonas/ solo existen en WebP.
  foto: { clave: string; lugar: string }; og: string
  seo: { titulo: string; descripcion: string }
  antetitulo: string; titulo: string; sub: string; cta: string
  opcionesTitulo: string; opcionesIntro: string; opciones: Opcion[]
  etiquetas: { trayecto: string; tiempo: string; para: string }
  consejosTitulo: string; consejos: string[]
  tour: { titulo: string; texto: string }
  /** Meet & Ride: acompañante del aeropuerto (o de la otra ciudad) al hotel; página estática. */
  acompanante?: { titulo: string; texto: string; enlace: string; ruta: string }
  preciosTitulo: string; medio: string; completo: string; porGrupo: string
  notas: string[]
  faqTitulo: string; faq: { p: string; r: string }[]
  final: { titulo: string; texto: string; boton: string }
  altFoto: string; saludo: string; volver: string
}

export const GUIAS_TRANSPORTE: Record<GuiaId, PaginaGuia> = {
  'g-es': {
    lang: 'es', ruta: '/es/osaka-kioto/', inicio: '/es/', grupo: 'osaka-kioto',
    foto: { clave: 'kioto-fushimi', lugar: 'Fushimi Inari' }, og: '/v8/og/kyoto.jpg',
    seo: {
      titulo: 'Cómo ir de Osaka a Kioto en tren: tiempo, precio y el más barato | Tony Kansai Guide',
      descripcion: 'JR, Hankyu, Keihan o shinkansen: de dónde sale cada tren, cuánto tarda y cuál te conviene según adónde vayas en Kioto. Guía práctica de un guía local.',
    },
    antetitulo: 'Guía práctica · Osaka → Kioto',
    titulo: 'Cómo ir de Osaka a Kioto',
    sub: 'Hay cuatro trenes buenos y ninguno es «el mejor» para todo el mundo: depende de dónde duermas en Osaka y de adónde quieras llegar en Kioto. Aquí tienes cada uno, con tiempos aproximados.',
    cta: 'Pregúntame por WhatsApp',
    opcionesTitulo: 'Las cuatro opciones',
    opcionesIntro: 'Los tiempos son aproximados y salen de los horarios oficiales de cada compañía. Las tarifas cambian, así que consulta la actual en la estación o en la web de la compañía.',
    etiquetas: { trayecto: 'Trayecto', tiempo: 'Tiempo y precio', para: 'Te conviene si…' },
    opciones: [
      {
        kanji: 'JR 新快速', nombre: 'JR Special Rapid (shinkaisoku)',
        trayecto: 'Estación de Osaka (Umeda) → Estación de Kioto. Para también en Shin-Osaka.',
        tiempo: 'Unos 30 minutos. Unos 580 ¥ por adulto.',
        para: 'Vas a la estación de Kioto o a Fushimi Inari (desde Kioto, la línea JR Nara te deja en la estación de Inari). Lo cubre el JR Pass. Algunos trenes llevan un coche «A-Seat» con asiento reservado y suplemento.',
      },
      {
        kanji: '阪急京都線', nombre: 'Hankyu, línea de Kioto',
        trayecto: 'Osaka-umeda → Kyoto-kawaramachi, pasando por Karasuma.',
        tiempo: 'Unos 45 minutos en Limited Express. Unos 410 ¥ por adulto: el más barato de los cuatro.',
        para: 'Duermes cerca de Umeda y vas al centro de Kioto: Kawaramachi, Shijō y el mercado de Nishiki. Gion está a un paseo cruzando el río Kamo. No lo cubre el JR Pass.',
      },
      {
        kanji: '京阪本線', nombre: 'Keihan, línea principal',
        trayecto: 'Yodoyabashi o Kitahama → Gion-shijō, y sigue hasta Sanjō y Demachiyanagi.',
        tiempo: 'Unos 50 minutos en Limited Express. Unos 490 ¥ por adulto.',
        para: 'Quieres llegar directo a Gion y Higashiyama. Los trenes locales paran en Fushimi-Inari. El Limited Express tiene un coche Premium con asiento reservado y suplemento. No lo cubre el JR Pass.',
      },
      {
        kanji: '新幹線', nombre: 'Shinkansen',
        trayecto: 'Shin-Osaka → Estación de Kioto.',
        tiempo: 'Unos 15 minutos. Unos 1.450 ¥ por adulto sin reserva de asiento.',
        para: 'Tu hotel está en Shin-Osaka o tienes JR Pass (los Hikari y Kodama entran; los Nozomi piden un billete especial aparte). Desde Umeda no suele compensar: el Special Rapid tarda poco más y no hay que cambiar de tren.',
      },
    ],
    consejosTitulo: 'Consejos',
    consejos: [
      'Con una tarjeta IC (ICOCA, Suica…) pasas el torniquete en JR, Hankyu y Keihan sin comprar billete. El shinkansen es aparte: necesitas billete, o reservar en smartEX con la tarjeta registrada.',
      'Evita la hora punta de los días laborables, más o menos de 7:30 a 9:00: los trenes van llenos y viajar con maleta es incómodo.',
      'Si quieres ir sentado seguro, mira el coche Premium de Keihan, el «A-Seat» de JR o un asiento reservado en el shinkansen. Todos llevan suplemento.',
      'Antes de elegir tren, piensa dónde está tu hotel: muchas veces el mejor tren es el que sale más cerca.',
    ],
    acompanante: {
      titulo: '¿Cambias de hotel con todas las maletas?',
      texto: `Con Meet & Ride, una persona del equipo te recoge en el vestíbulo de tu hotel de Osaka y va contigo en tren hasta la recepción del hotel de Kioto (o al revés): andén, transbordos y ascensores resueltos. ${yenAcompanante(precioTrayecto('MR-03'), 'es')} por grupo de 1 a 6 personas, billetes aparte.`,
      enlace: 'Ver el servicio de acompañante', ruta: RUTAS_ACOMPANANTE.es,
    },
    tour: {
      titulo: 'O te recojo en el hotel y vamos juntos',
      texto: 'Si prefieres no pensar en trenes, te recojo en el vestíbulo de tu hotel en Osaka y vamos a Kioto juntos. Soy Tony, guía privado: solo tu grupo, a tu ritmo.',
    },
    preciosTitulo: 'Precio por grupo, hasta 6 personas',
    medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo',
    notas: [
      'Trenes, entradas y comidas no están incluidos: se pagan en el momento y yo te digo cómo.',
      'Se paga en efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte).',
      'Cancelación sin coste hasta 72 horas antes.',
    ],
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Cuál es la forma más rápida de ir de Osaka a Kioto?', r: 'Desde Shin-Osaka, el shinkansen: unos 15 minutos hasta la estación de Kioto. Desde la estación de Osaka (Umeda), el JR Special Rapid: unos 30 minutos.' },
      { p: '¿Qué tren me deja más cerca de Gion?', r: 'El Keihan llega a Gion-shijō en unos 50 minutos desde Yodoyabashi. El Hankyu llega a Kyoto-kawaramachi en unos 45 minutos desde Osaka-umeda, y desde allí Gion está a un paseo cruzando el río.' },
      { p: '¿El JR Pass cubre el trayecto?', r: 'Sí en el JR Special Rapid y en los shinkansen Hikari y Kodama; los Nozomi piden un billete especial aparte. Hankyu y Keihan no entran en el JR Pass.' },
      { p: '¿Puedo usar ICOCA o Suica?', r: 'Sí en JR, Hankyu y Keihan. Para el shinkansen necesitas un billete o reservar en smartEX con la tarjeta registrada.' },
      { p: '¿Cuánto cuesta el tren de Osaka a Kioto? ¿Cuál es el más barato?', r: 'Precios orientativos de noviembre de 2026 por adulto: Hankyu de Osaka-umeda a Kyoto-kawaramachi, unos 410 ¥; Keihan de Yodoyabashi a Gion-shijō, unos 490 ¥ (Keihan subió sus tarifas en octubre de 2025); JR de Osaka a Kioto, unos 580 ¥. El shinkansen cuesta bastante más. Ninguno de los tres trenes normales cobra suplemento por el limited express. Comprueba la tarifa en la estación, que cambia.' },
      { p: '¿Qué distancia hay de Osaka a Kioto?', r: 'Unos 43 km por la vía de JR, entre la estación de Osaka y la de Kioto. En tren se tarda entre 15 minutos (shinkansen) y unos 50 (Keihan); se puede ir y volver en el día sin problema.' },
    ],
    final: { titulo: '¿Vamos juntos a Kioto?', texto: 'Dime tus fechas, dónde está tu hotel y cuántas personas vienen. Te contesto yo, Tony, normalmente el mismo día.', boton: 'Escríbeme por WhatsApp' },
    altFoto: 'Camino de torii y farol en Fushimi Inari, Kioto',
    saludo: 'Hola Tony, he leído tu guía para ir de Osaka a Kioto y me interesa ir contigo. Fechas: ',
    volver: 'Volver a la página principal',
  },
  'g-en': {
    lang: 'en', ruta: '/en/osaka-to-kyoto/', inicio: '/en/', grupo: 'osaka-kioto',
    foto: { clave: 'kioto-fushimi', lugar: 'Fushimi Inari' }, og: '/v8/og/kyoto.jpg',
    seo: {
      titulo: 'How to Get from Osaka to Kyoto by Train: Time, Fares & Cheapest Option | Tony Kansai Guide',
      descripcion: 'JR, Hankyu, Keihan or shinkansen: where each train leaves from, how long it takes and which suits where you\'re going in Kyoto. A local guide\'s guide.',
    },
    antetitulo: 'Practical guide · Osaka → Kyoto',
    titulo: 'How to get from Osaka to Kyoto',
    sub: 'There are four good trains and none is "the best" for everyone: it depends on where you stay in Osaka and where you want to be in Kyoto. Here is each one, with approximate times.',
    cta: 'Ask me on WhatsApp',
    opcionesTitulo: 'The four options',
    opcionesIntro: 'Times are approximate and taken from each operator\'s official timetables. Fares change, so check the current fare at the station or on the operator\'s site.',
    etiquetas: { trayecto: 'Route', tiempo: 'Time and fare', para: 'Best if…' },
    opciones: [
      {
        kanji: 'JR 新快速', nombre: 'JR Special Rapid',
        trayecto: 'Osaka Station (Umeda) → Kyoto Station. Also stops at Shin-Osaka.',
        tiempo: 'About 30 minutes. About ¥580 per adult.',
        para: 'You\'re heading to Kyoto Station or Fushimi Inari (from Kyoto, the JR Nara Line takes you to Inari Station). Covered by the JR Pass. Some trains have an "A-Seat" carriage with reserved seats for a supplement.',
      },
      {
        kanji: '阪急京都線', nombre: 'Hankyu Kyoto Line',
        trayecto: 'Osaka-umeda → Kyoto-kawaramachi, via Karasuma.',
        tiempo: 'About 45 minutes by Limited Express. About ¥410 per adult: the cheapest of the four.',
        para: 'You\'re staying near Umeda and going to central Kyoto: Kawaramachi, Shijō and Nishiki Market. Gion is a short walk across the Kamo river. Not covered by the JR Pass.',
      },
      {
        kanji: '京阪本線', nombre: 'Keihan Main Line',
        trayecto: 'Yodoyabashi or Kitahama → Gion-shijō, continuing to Sanjō and Demachiyanagi.',
        tiempo: 'About 50 minutes by Limited Express. About ¥490 per adult.',
        para: 'You want to arrive right in Gion and Higashiyama. Local trains stop at Fushimi-Inari. The Limited Express has a Premium Car with reserved seats for a supplement. Not covered by the JR Pass.',
      },
      {
        kanji: '新幹線', nombre: 'Shinkansen',
        trayecto: 'Shin-Osaka → Kyoto Station.',
        tiempo: 'About 15 minutes. About ¥1,450 per adult for a non-reserved seat.',
        para: 'Your hotel is at Shin-Osaka or you have a JR Pass (Hikari and Kodama are included; Nozomi needs a separate special ticket). From Umeda it rarely pays off: the Special Rapid takes only a little longer with no change of train.',
      },
    ],
    consejosTitulo: 'Tips',
    consejos: [
      'With an IC card (ICOCA, Suica…) you tap through the gates on JR, Hankyu and Keihan without buying a ticket. The shinkansen is separate: you need a ticket, or a smartEX booking with your registered card.',
      'Avoid weekday rush hour, roughly 7:30 to 9:00: trains are packed and travelling with luggage is hard work.',
      'If you want a guaranteed seat, look at Keihan\'s Premium Car, JR\'s "A-Seat" or a reserved seat on the shinkansen. All cost extra.',
      'Before choosing a train, think about where your hotel is: often the best train is simply the one that leaves closest.',
    ],
    acompanante: {
      titulo: 'Changing hotels with all your bags?',
      texto: `With Meet & Ride, a member of the team meets you in your Osaka hotel lobby and rides the train with you to the front desk of your Kyoto hotel (or the other way): platform, transfers and elevators sorted. ${yenAcompanante(precioTrayecto('MR-03'), 'en')} per group of 1 to 6 people, tickets separate.`,
      enlace: 'See the escort service', ruta: RUTAS_ACOMPANANTE.en,
    },
    tour: {
      titulo: 'Or I pick you up at your hotel and we go together',
      texto: 'If you\'d rather not think about trains, I meet you in your hotel lobby in Osaka and we go to Kyoto together. I\'m Tony, a private guide: just your group, at your pace.',
    },
    preciosTitulo: 'Price per group, up to 6 people',
    medio: 'Half day · 4 hours', completo: 'Full day · 8 hours', porGrupo: 'per group',
    notas: [
      'Trains, admissions and meals aren\'t included: you pay as we go and I show you how.',
      'Pay in cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
      'Free cancellation up to 72 hours before.',
    ],
    faqTitulo: 'Frequently asked questions',
    faq: [
      { p: 'What is the fastest way from Osaka to Kyoto?', r: 'From Shin-Osaka, the shinkansen: about 15 minutes to Kyoto Station. From Osaka Station (Umeda), the JR Special Rapid: about 30 minutes.' },
      { p: 'Which train gets me closest to Gion?', r: 'Keihan reaches Gion-shijō in about 50 minutes from Yodoyabashi. Hankyu reaches Kyoto-kawaramachi in about 45 minutes from Osaka-umeda, and Gion is a short walk across the river from there.' },
      { p: 'Does the JR Pass cover the trip?', r: 'Yes on the JR Special Rapid and on Hikari and Kodama shinkansen; Nozomi needs a separate special ticket. Hankyu and Keihan are not covered by the JR Pass.' },
      { p: 'Can I use ICOCA or Suica?', r: 'Yes on JR, Hankyu and Keihan. For the shinkansen you need a ticket, or a smartEX booking with your registered card.' },
      { p: 'How much is the train from Osaka to Kyoto, and which is cheapest?', r: 'Approximate adult fares as of November 2026: Hankyu from Osaka-umeda to Kyoto-kawaramachi, about ¥410; Keihan from Yodoyabashi to Gion-shijō, about ¥490 (Keihan raised its fares in October 2025); JR from Osaka to Kyoto, about ¥580. The shinkansen costs considerably more. None of the three regular lines charges a limited express supplement. Check the fare at the station, as it changes.' },
      { p: 'How far is Osaka from Kyoto?', r: 'About 43 km along the JR line between Osaka Station and Kyoto Station. By train it takes from 15 minutes (shinkansen) to about 50 (Keihan), so a day trip is easy.' },
    ],
    final: { titulo: 'Shall we go to Kyoto together?', texto: 'Tell me your dates, where your hotel is and how many you are. I reply myself, usually the same day.', boton: 'Message me on WhatsApp' },
    altFoto: 'Torii path with a lantern at Fushimi Inari, Kyoto',
    saludo: 'Hi Tony, I read your Osaka to Kyoto guide and I\'d like to go with you. Dates: ',
    volver: 'Back to the main page',
  },
  'a-es': {
    lang: 'es', ruta: '/es/aeropuerto-kansai/', inicio: '/es/', grupo: 'aeropuerto',
    foto: { clave: 'osaka-dotonbori', lugar: 'Dōtonbori' }, og: '/v8/og/osaka.jpg',
    seo: {
      titulo: 'Aeropuerto de Kansai (KIX) a Osaka y Kioto | Tony Kansai Guide',
      descripcion: 'Haruka, Kansai Airport Rapid, Nankai o limusina: cuánto tarda cada uno desde KIX y cuál te conviene según tu hotel en Osaka o Kioto. Guía de un guía local.',
    },
    antetitulo: 'Guía práctica · Aeropuerto de Kansai (KIX) → Osaka y Kioto',
    titulo: 'Del aeropuerto de Kansai a Osaka y Kioto',
    sub: 'Acabas de aterrizar en KIX y hay varias formas de llegar al hotel. La mejor depende de dónde duermas: Namba, Umeda, Shin-Osaka o Kioto. Aquí tienes cada una, con tiempos aproximados.',
    cta: 'Pregúntame por WhatsApp',
    opcionesTitulo: 'Las seis opciones',
    opcionesIntro: 'Los tiempos son aproximados y salen de los horarios oficiales de cada compañía. Las tarifas cambian, así que consulta la actual en la estación, en el mostrador del autobús o en la web de la compañía.',
    etiquetas: { trayecto: 'Trayecto', tiempo: 'Tiempo', para: 'Te conviene si…' },
    opciones: [
      {
        kanji: 'JR はるか', nombre: 'JR Limited Express «Haruka»',
        trayecto: 'Kansai-Airport → Tennoji → Osaka → Shin-Osaka → Estación de Kioto, sin cambiar de tren.',
        tiempo: 'Unos 30 minutos a Tennoji, 45 a Osaka, 50 a Shin-Osaka y 80 a Kioto.',
        para: 'Duermes en Kioto, en Shin-Osaka o cerca de la estación de Osaka (Umeda). Es un limited express: además del billete normal necesitas un billete de limited express, con asiento reservado o no reservado.',
      },
      {
        kanji: 'JR 関空快速', nombre: 'JR Kansai Airport Rapid',
        trayecto: 'Kansai-Airport → Tennoji y, por la línea circular de Osaka, hasta la estación de Osaka.',
        tiempo: 'Unos 55 minutos a Tennoji y unos 70 a Osaka.',
        para: 'Duermes cerca de Tennoji o de una estación de la línea circular y no te importa tardar algo más. Es un tren rápido normal: no hace falta billete de limited express.',
      },
      {
        kanji: '南海 ラピート', nombre: 'Nankai Limited Express «rapi:t»',
        trayecto: 'Kansai-Airport → Nankai Namba.',
        tiempo: 'Desde unos 34 minutos.',
        para: 'Duermes en Namba, Shinsaibashi o Dōtonbori. Necesitas un billete de limited express además del normal; hay asientos Regular y Super Seat.',
      },
      {
        kanji: '南海 空港急行', nombre: 'Nankai Airport Express',
        trayecto: 'Kansai-Airport → Nankai Namba.',
        tiempo: 'Unos 45 minutos.',
        para: 'Vas a Namba y prefieres no pagar el billete de limited express: tarda unos diez minutos más que el rapi:t.',
      },
      {
        kanji: 'リムジンバス', nombre: 'Airport Limousine Bus',
        trayecto: 'Desde la Terminal 1 a Namba (OCAT), a la estación de Osaka (Umeda) y a la estación de Kioto (salida Hachijō), entre otros destinos.',
        tiempo: 'Unos 50 minutos a Namba, unos 60 a Osaka y entre 1 h 25 y 1 h 30 a Kioto, según el tráfico.',
        para: 'Llevas mucho equipaje y prefieres no subir y bajar escaleras con maletas. A Osaka no hace falta reservar: se sube por orden de llegada.',
      },
      {
        kanji: 'ヘリシャトル', nombre: 'Helicóptero a Kioto · Airport Heli Shuttle',
        trayecto: 'Terminal 1 de KIX ⇄ helipuerto JPD Kyoto, en Fushimi (sur de Kioto). Solo va a Kioto, no a Osaka. Desde el helipuerto sigues en taxi: unos 20 minutos a la estación de Kioto y unos 30 al centro.',
        tiempo: 'Unos 25 minutos de vuelo.',
        para: 'Quieres llegar rápido y ver la bahía de Osaka desde el aire. Desde 20.000 ¥ por persona y trayecto en vuelo compartido (precio consultado en diciembre de 2026). Suele hacer falta un mínimo de 4 pasajeros y depende del tiempo: si no sale por lluvia o viento, te devuelven el dinero. En cabina, una maleta de 55×40×25 cm por persona; las grandes no suben, pero de KIX a Kioto te las pueden llevar al hotel pagando aparte. Lo opera Space Aviation y se reserva y se paga directamente en su web.',
        enlace: { texto: 'Ver horarios y reservar en la web oficial', url: 'https://www.heli-shuttle.com/en' },
      },
    ],
    consejosTitulo: 'Consejos',
    consejos: [
      'Con una tarjeta IC (ICOCA, Suica…) pagas el billete normal en JR y en Nankai pasando por el torniquete. El Haruka y el rapi:t piden además un billete de limited express.',
      'Elige según tu hotel, no según el tren: Namba y Shinsaibashi están en la línea Nankai; Umeda, Shin-Osaka y Kioto, en la del Haruka.',
      'Si llegas con maletas grandes, evita la hora punta de los días laborables por la mañana en los trenes rápidos, que también usan quienes van a trabajar.',
      'Para volver al aeropuerto en autobús desde Kioto hay que reservar plaza. Consulta los horarios y la reserva en la web de Airport Limousine Bus.',
    ],
    tour: {
      titulo: 'Y al día siguiente, te recojo en el hotel y vamos juntos',
      texto: 'Cuando ya te hayas instalado, te recojo en el vestíbulo de tu hotel en Osaka o Kioto y salimos a ver la ciudad. Soy Tony, guía privado: solo tu grupo, a tu ritmo.',
    },
    acompanante: {
      titulo: '¿Prefieres que alguien te espere en llegadas?',
      texto: `Con Meet & Ride, una persona del equipo te espera en el aeropuerto con tu nombre, saca contigo los billetes y va a tu lado en tren hasta la recepción del hotel. No es un coche: vamos en transporte público. Hasta un hotel de Osaka, ${yenAcompanante(precioTrayecto('MR-04'), 'es')} por grupo de 1 a 6 personas; hasta Kioto, Nara o Kobe, ${yenAcompanante(precioTrayecto('MR-05'), 'es')}.`,
      enlace: 'Ver el servicio de acompañante', ruta: RUTAS_ACOMPANANTE.es,
    },
    preciosTitulo: 'Precio por grupo, hasta 6 personas',
    medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo',
    notas: [
      'Trenes, entradas y comidas no están incluidos: se pagan en el momento y yo te digo cómo.',
      'Se paga en efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte).',
      'Cancelación sin coste hasta 72 horas antes.',
    ],
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Cuál es la forma más rápida de ir del aeropuerto de Kansai a Namba?', r: 'El Nankai rapi:t, desde unos 34 minutos hasta Nankai Namba. Necesitas un billete de limited express además del normal. El Nankai Airport Express hace el mismo trayecto en unos 45 minutos sin ese suplemento.' },
      { p: '¿Cómo voy del aeropuerto de Kansai a Kioto sin cambiar de transporte?', r: 'En el JR Haruka, unos 80 minutos hasta la estación de Kioto, o en el Airport Limousine Bus, entre 1 h 25 y 1 h 30 hasta la salida Hachijō de la estación de Kioto, según el tráfico.' },
      { p: '¿Hay helicóptero del aeropuerto de Kansai a Kioto?', r: 'Sí. El Airport Heli Shuttle, de Space Aviation, vuela entre KIX y el helipuerto JPD Kyoto en unos 25 minutos, desde 20.000 ¥ por persona y trayecto en vuelo compartido. Suele necesitar 4 pasajeros, puede cancelarse por el tiempo y deja en Fushimi, a unos 20 minutos en taxi de la estación de Kioto.' },
      { p: '¿Puedo usar ICOCA o Suica desde el aeropuerto?', r: 'Sí, para el billete normal en JR y en Nankai. Para el Haruka y el rapi:t necesitas además un billete de limited express.' },
      { p: '¿Me recoges en el aeropuerto?', r: `Sí, con el servicio Meet & Ride: una persona del equipo te espera en llegadas con tu nombre y va contigo en tren hasta el hotel, desde ${yenAcompanante(precioTrayecto('MR-04'), 'es')} por grupo hasta Osaka. No es un traslado en coche: vamos en transporte público. El día del tour te recojo en el vestíbulo del hotel.` },
    ],
    final: { titulo: '¿Vemos Osaka o Kioto juntos?', texto: 'Dime cuándo llegas, dónde está tu hotel y cuántas personas vienen. Te contesto yo, Tony, normalmente el mismo día.', boton: 'Escríbeme por WhatsApp' },
    altFoto: 'Canal de Dōtonbori con sus carteles luminosos, Osaka',
    saludo: 'Hola Tony, he leído tu guía del aeropuerto de Kansai y me interesa un tour contigo. Llego el día: ',
    volver: 'Volver a la página principal',
  },
  'a-en': {
    lang: 'en', ruta: '/en/kansai-airport/', inicio: '/en/', grupo: 'aeropuerto',
    foto: { clave: 'osaka-dotonbori', lugar: 'Dōtonbori' }, og: '/v8/og/osaka.jpg',
    seo: {
      titulo: 'Kansai Airport (KIX) to Osaka and Kyoto | Tony Kansai Guide',
      descripcion: 'Haruka, Kansai Airport Rapid, Nankai or limousine bus: how long each takes from KIX and which suits your hotel in Osaka or Kyoto. A local guide\'s guide.',
    },
    antetitulo: 'Practical guide · Kansai Airport (KIX) → Osaka and Kyoto',
    titulo: 'From Kansai Airport to Osaka and Kyoto',
    sub: 'You\'ve just landed at KIX and there are several ways to reach your hotel. The best one depends on where you stay: Namba, Umeda, Shin-Osaka or Kyoto. Here is each one, with approximate times.',
    cta: 'Ask me on WhatsApp',
    opcionesTitulo: 'The six options',
    opcionesIntro: 'Times are approximate and taken from each operator\'s official timetables. Fares change, so check the current fare at the station, at the bus counter or on the operator\'s site.',
    etiquetas: { trayecto: 'Route', tiempo: 'Time', para: 'Best if…' },
    opciones: [
      {
        kanji: 'JR はるか', nombre: 'JR Limited Express "Haruka"',
        trayecto: 'Kansai-Airport → Tennoji → Osaka → Shin-Osaka → Kyoto Station, no change of train.',
        tiempo: 'About 30 minutes to Tennoji, 45 to Osaka, 50 to Shin-Osaka and 80 to Kyoto.',
        para: 'You\'re staying in Kyoto, at Shin-Osaka or near Osaka Station (Umeda). It\'s a limited express: on top of the basic fare you need a limited express ticket, reserved or non-reserved.',
      },
      {
        kanji: 'JR 関空快速', nombre: 'JR Kansai Airport Rapid',
        trayecto: 'Kansai-Airport → Tennoji and on around the Osaka Loop Line to Osaka Station.',
        tiempo: 'About 55 minutes to Tennoji and about 70 to Osaka.',
        para: 'You\'re staying near Tennoji or a Loop Line station and don\'t mind a slower ride. It\'s an ordinary rapid train: no limited express ticket needed.',
      },
      {
        kanji: '南海 ラピート', nombre: 'Nankai Limited Express "rapi:t"',
        trayecto: 'Kansai-Airport → Nankai Namba.',
        tiempo: 'From about 34 minutes.',
        para: 'You\'re staying in Namba, Shinsaibashi or Dōtonbori. You need a limited express ticket on top of the basic fare; there are Regular and Super Seats.',
      },
      {
        kanji: '南海 空港急行', nombre: 'Nankai Airport Express',
        trayecto: 'Kansai-Airport → Nankai Namba.',
        tiempo: 'About 45 minutes.',
        para: 'You\'re heading to Namba and would rather skip the limited express ticket: it takes about ten minutes longer than the rapi:t.',
      },
      {
        kanji: 'リムジンバス', nombre: 'Airport Limousine Bus',
        trayecto: 'From Terminal 1 to Namba (OCAT), Osaka Station (Umeda) and Kyoto Station (Hachijō exit), among other stops.',
        tiempo: 'About 50 minutes to Namba, about 60 to Osaka and 1 h 25 to 1 h 30 to Kyoto, depending on traffic.',
        para: 'You have lots of luggage and would rather not haul suitcases up and down stairs. To Osaka no booking is needed: first come, first served.',
      },
      {
        kanji: 'ヘリシャトル', nombre: 'Helicopter to Kyoto · Airport Heli Shuttle',
        trayecto: 'KIX Terminal 1 ⇄ JPD Kyoto Heliport in Fushimi (south Kyoto). It only serves Kyoto, not Osaka. From the heliport you continue by taxi: about 20 minutes to Kyoto Station and about 30 to the centre.',
        tiempo: 'About 25 minutes in the air.',
        para: 'You want to get there fast and see Osaka Bay from above. From ¥20,000 per person one way on a shared flight (price checked in December 2026). It normally needs at least 4 passengers and depends on the weather: if it is cancelled for rain or wind, you get your money back. On board, one 55×40×25 cm case per person; large suitcases cannot fly, but from KIX to Kyoto they can be delivered to your hotel for an extra fee. It is run by Space Aviation, and you book and pay directly on their site.',
        enlace: { texto: 'See times and book on the official site', url: 'https://www.heli-shuttle.com/en' },
      },
    ],
    consejosTitulo: 'Tips',
    consejos: [
      'With an IC card (ICOCA, Suica…) you pay the basic fare on JR and Nankai by tapping through the gates. Haruka and rapi:t also need a limited express ticket.',
      'Choose by hotel, not by train: Namba and Shinsaibashi are on the Nankai line; Umeda, Shin-Osaka and Kyoto are on the Haruka route.',
      'If you arrive with big suitcases, avoid weekday morning rush hour on the rapid trains, which commuters use too.',
      'To go back to the airport by bus from Kyoto you need to book a seat. Check times and booking on the Airport Limousine Bus website.',
    ],
    tour: {
      titulo: 'And the next day, I pick you up at your hotel and we go together',
      texto: 'Once you\'ve settled in, I meet you in your hotel lobby in Osaka or Kyoto and we head out to see the city. I\'m Tony, a private guide: just your group, at your pace.',
    },
    acompanante: {
      titulo: 'Would you rather have someone waiting at arrivals?',
      texto: `With Meet & Ride, a member of the team waits at the airport holding your name, gets the tickets with you and rides the train by your side to the hotel front desk. It is not a car: we travel on public transport. To an Osaka hotel, ${yenAcompanante(precioTrayecto('MR-04'), 'en')} per group of 1 to 6 people; to Kyoto, Nara or Kobe, ${yenAcompanante(precioTrayecto('MR-05'), 'en')}.`,
      enlace: 'See the escort service', ruta: RUTAS_ACOMPANANTE.en,
    },
    preciosTitulo: 'Price per group, up to 6 people',
    medio: 'Half day · 4 hours', completo: 'Full day · 8 hours', porGrupo: 'per group',
    notas: [
      'Trains, admissions and meals aren\'t included: you pay as we go and I show you how.',
      'Pay in cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
      'Free cancellation up to 72 hours before.',
    ],
    faqTitulo: 'Frequently asked questions',
    faq: [
      { p: 'What is the fastest way from Kansai Airport to Namba?', r: 'The Nankai rapi:t, from about 34 minutes to Nankai Namba. You need a limited express ticket on top of the basic fare. The Nankai Airport Express makes the same trip in about 45 minutes without that extra ticket.' },
      { p: 'How do I get from Kansai Airport to Kyoto without changing?', r: 'On the JR Haruka, about 80 minutes to Kyoto Station, or on the Airport Limousine Bus, 1 h 25 to 1 h 30 to Kyoto Station\'s Hachijō exit, depending on traffic.' },
      { p: 'Is there a helicopter from Kansai Airport to Kyoto?', r: 'Yes. The Airport Heli Shuttle, run by Space Aviation, flies between KIX and JPD Kyoto Heliport in about 25 minutes, from ¥20,000 per person one way on a shared flight. It normally needs 4 passengers, can be cancelled for weather and lands in Fushimi, about 20 minutes by taxi from Kyoto Station.' },
      { p: 'Can I use ICOCA or Suica from the airport?', r: 'Yes, for the basic fare on JR and Nankai. Haruka and rapi:t also need a limited express ticket.' },
      { p: 'Do you pick us up at the airport?', r: `Yes, with the Meet & Ride service: a member of the team waits at arrivals holding your name and rides the train with you to the hotel, from ${yenAcompanante(precioTrayecto('MR-04'), 'en')} per group to Osaka. It is not a car transfer: we travel on public transport. On the day of the tour I meet you in your hotel lobby.` },
    ],
    final: { titulo: 'Shall we see Osaka or Kyoto together?', texto: 'Tell me when you arrive, where your hotel is and how many you are. I reply myself, usually the same day.', boton: 'Message me on WhatsApp' },
    altFoto: 'Dōtonbori canal with its neon signs, Osaka',
    saludo: 'Hi Tony, I read your Kansai Airport guide and I\'d like a tour with you. I arrive on: ',
    volver: 'Back to the main page',
  },
}

export const RUTAS_GUIA: Record<string, GuiaId> = {
  '/es/osaka-kioto': 'g-es', '/en/osaka-to-kyoto': 'g-en',
  '/es/aeropuerto-kansai': 'a-es', '/en/kansai-airport': 'a-en',
}
// Traducciones de una guía (ella incluida): para hreflang y el selector de idioma.
export const hermanasGuia = (grupo: GrupoGuia) => Object.entries(GUIAS_TRANSPORTE).filter(([, g]) => g.grupo === grupo) as [GuiaId, PaginaGuia][]
export const SEO_GUIA = Object.fromEntries(Object.values(GUIAS_TRANSPORTE).map((p) => [p.ruta, { ...p.seo, lang: p.lang }]))
