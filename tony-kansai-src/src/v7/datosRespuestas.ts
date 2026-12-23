// Páginas de respuesta (PaginaRespuesta.tsx): cada una contesta UNA pregunta
// que la gente hace a Google o a una IA («¿cuánto cuesta un guía privado en
// Kioto?», «¿dónde rezar en Kansai?», «¿dónde comer halal?»). Van aparte, como
// datosGuias.ts, para que la app, las cabeceras estáticas y el sitemap conozcan
// las rutas sin cargar la página.
//
// Por qué así: las IAs leen solo el texto visible y citan frases con cifras,
// fecha y fuente. Por eso la respuesta va en la primera frase, la tabla lleva
// la fecha en que se miraron los precios y cada dato ajeno tiene su enlace.
//
// Regla de contenido: nada que no se haya comprobado. Lo que no se pudo
// verificar en una fuente (dirección de la mezquita de Kioto, estación más
// cercana a cada mezquita, nombres de restaurantes halal de Osaka) NO se pone.
// Sobre Tony solo lo que ya dice la web: precios por grupo, idiomas, recogida
// en el hotel, pago y cancelación. Nunca «licensed» (ver FAQ de la licencia).
//
// Fuentes comprobadas el 2026-10-14:
// - Civitatis, «Tour privado por el Kioto imperial»: 8 h, desde 400 US$, guía en
//   español, recogida a pie en el hotel; aparte transporte (940 ¥/pers.) y
//   entradas (1.200 ¥/pers.); cancelación gratis hasta 7 días antes:
//   https://www.civitatis.com/es/kioto/tour-privado-kioto-imperial/
// - GoWithGuide, guías de Kioto: tours privados de 8 h por grupo de 351 a 632 US$
//   (también hay de 6 h desde 221 US$); casi todos en inglés:
//   https://www.gowithguide.com/japan/kyoto
// - ToursByLocals, tours privados de Kioto de 8 h en transporte público: de 353 a
//   516 US$ en total según el guía, grupos de 1-7 a 1-10 personas:
//   https://www.toursbylocals.com/tours/japan/kyoto/city-highlights-tours
// - Licencia: desde el 4-1-2018 cualquiera puede guiar cobrando; solo el título
//   全国通訳案内士 (y nombres parecidos) está reservado (JNTO):
//   https://www.jnto.go.jp/projects/visitor-support/interpreter-guide-exams/
// - Mezquita de Kobe: 2-25-14 Nakayamate-dori, Chuo-ku, Kobe; «la más antigua de
//   Japón» (web oficial); inaugurada en 1935 (Wikipedia y Arab News Japan):
//   https://www.kobemosque.com · https://en.wikipedia.org/wiki/Kobe_Mosque
// - Osaka Ibaraki Mosque: 4-6-13 Toyokawa, Ibaraki; tel. 072-643-7420; oración
//   del viernes cada semana (hora: preguntar a la mezquita). Web oficial:
//   http://osakamosque.org
// - Mezquita de Kioto (Kyoto Muslim Association): cerca del Palacio Imperial,
//   tel. +81-75-231-3499, oficina de martes a sábado de 12:00 a 18:00, cinco
//   oraciones, viernes y Eid; espacios de oración en el castillo de Nijō, el
//   Museo Internacional del Manga, el Kyoto Handicraft Center y el Kyoto
//   International Community House (web oficial de turismo de Kioto):
//   https://kyoto.travel/en/muslim/
//   https://kyoto.travel/en/muslim/free-spaces-for-muslims-to-perform-prayers/
// - Comida halal en Kioto: categorías Halal / Muslim Friendly / Muslim Welcome /
//   Pork-Free, supervisadas por la KMA y el Kyoto Council for Sharia and Halal
//   Affairs; en la lista, con menú halal: «Halal A5 Wagyu Yakiniku Sudaku Kyoto»
//   y «Kobe Beef Gion Sudaku Teppan»:
//   https://kyoto.travel/en/muslim/finding-halal-food/
// - Aeropuerto de Kansai: salas de oración separadas por sexo y con lugar para
//   las abluciones (Halal Media Japan; la ubicación exacta no se pone porque la
//   fuente es antigua y la web del aeropuerto no deja leerse automáticamente):
//   https://halalmedia.jp/en/archives/5343/prayer-rooms-at-kansai-international-airport/

import { PRECIO_GUIA } from './datosGuias'
import { yenLocal, NOTA_RESTO } from './formato'
import { NUEVAS_RESPUESTAS } from './datosRespuestasNuevas'
import { RESPUESTA_NINOS } from './datosRespuestasNinos'

export type RespuestaId = 'coste-es' | 'coste-en' | 'mezquitas-ar' | 'halal-ar' | 'halal-en'
  | 'kansai-es' | 'privado-es' | 'arabe-es' | 'kansai-en' | 'arabe-en' | 'arabe-ar' | 'mezquitas-en'
  | 'corto-es' | 'corto-en' | 'corto-ar' | 'bici-es' | 'bici-en' | 'bici-ar' | 'familia-en' | 'familia-es' | 'bebes-es' | 'verano-es' | 'movilidad-es' | 'recogida-en'
  | 'nara-en' | 'nara-es' | 'hiroshima-es' | 'hiroshima-ar' | 'koyasan-en' | 'kobe-en'
// Las de un mismo grupo son traducciones entre sí (hreflang y selector de idioma).
export type GrupoRespuesta = 'coste' | 'mezquitas' | 'halal' | 'kansai' | 'privado' | 'arabe' | 'corto' | 'bici' | 'familia' | 'bebes' | 'verano' | 'movilidad' | 'recogida' | 'naradia' | 'hiroshimadia' | 'koyasan' | 'kobedia'
export type LangRespuesta = 'es' | 'en' | 'ar'

/** Fecha de la última revisión: la ven el visitante, el JSON-LD y el sitemap. */
export const REVISADO = '2026-10-14'

export interface Tabla { cabecera: string[]; filas: string[][]; nota: string }
/** Reseña real de reviews.json citada dentro de una respuesta. `traducida`: el original está en español. */
export interface Opinion { texto: string; nombre: string; lugar: string; traducida?: boolean }
export interface Seccion { titulo: string; parrafos?: string[]; lista?: string[]; tabla?: Tabla; opiniones?: Opinion[]; cierre?: string }
export interface PaginaRespuesta {
  lang: LangRespuesta; ruta: string; inicio: string; grupo: GrupoRespuesta
  // Foto de portada (clave de creditosZonas.json) y su nombre para los créditos.
  foto: { clave: string; lugar: string }; og: string
  seo: { titulo: string; descripcion: string }
  antetitulo: string; titulo: string
  /** La respuesta directa, en la primera frase: es lo que copia una IA. */
  respuesta: string
  actualizado: string
  cta: string
  secciones: Seccion[]
  /** `lejos`: excursión larga (Hiroshima, Kōyasan…). En vez de las tarjetas de
   *  medio día y día completo con pago, una sola «desde 70.000» y WhatsApp,
   *  porque el precio se cierra según la ruta (21-11-2026). */
  precios: { titulo: string; texto: string; medio: string; completo: string; porGrupo: string; notas: string[]; lejos?: { nombre: string; desde: string; boton: string } }
  faqTitulo: string; faq: { p: string; r: string }[]
  fuentesTitulo: string; fuentes: { texto: string; url: string }[]
  final: { titulo: string; texto: string; boton: string }
  altFoto: string; saludo: string; volver: string
}

const yenEs = (n: number) => yenLocal(n, 'es')
const yenEn = (n: number) => yenLocal(n, 'en')
// Precio por persona con el grupo lleno (6): la cuenta que hace quien compara.
const porPersona = (n: number) => Math.round(n / 6 / 100) * 100

const FUENTES_PRECIOS = [
  { texto: 'Civitatis: Tour privado por el Kioto imperial', url: 'https://www.civitatis.com/es/kioto/tour-privado-kioto-imperial/' },
  { texto: 'GoWithGuide: Kyoto private tour guides', url: 'https://www.gowithguide.com/japan/kyoto' },
  { texto: 'ToursByLocals: Kyoto private tours', url: 'https://www.toursbylocals.com/tours/japan/kyoto/city-highlights-tours' },
  { texto: 'JNTO: 通訳案内士制度 (guide-interpreter system)', url: 'https://www.jnto.go.jp/projects/visitor-support/interpreter-guide-exams/' },
]
const FUENTES_MEZQUITAS = [
  { texto: 'Kobe Muslim Mosque (الموقع الرسمي)', url: 'https://www.kobemosque.com' },
  { texto: 'Kobe Mosque — Wikipedia', url: 'https://en.wikipedia.org/wiki/Kobe_Mosque' },
  { texto: 'Osaka Ibaraki Mosque (الموقع الرسمي)', url: 'http://osakamosque.org' },
  { texto: 'Muslim Friendly Kyoto — kyoto.travel', url: 'https://kyoto.travel/en/muslim/' },
  { texto: 'أماكن الصلاة المجانية في كيوتو — kyoto.travel', url: 'https://kyoto.travel/en/muslim/free-spaces-for-muslims-to-perform-prayers/' },
  { texto: 'مصليات مطار كانساي — Halal Media Japan', url: 'https://halalmedia.jp/en/archives/5343/prayer-rooms-at-kansai-international-airport/' },
]
const FUENTES_HALAL = [
  { texto: 'الطعام الحلال في كيوتو — kyoto.travel', url: 'https://kyoto.travel/en/muslim/finding-halal-food/' },
  { texto: 'Muslim Friendly Kyoto — kyoto.travel', url: 'https://kyoto.travel/en/muslim/' },
  { texto: 'Osaka Ibaraki Mosque', url: 'http://osakamosque.org' },
]

const M = PRECIO_GUIA

export const PAGINAS_RESPUESTA: Record<RespuestaId, PaginaRespuesta> = {
  'coste-es': {
    lang: 'es', ruta: '/es/guia-privado-espanol-kioto/', inicio: '/es/', grupo: 'coste',
    foto: { clave: 'kioto-kiyomizu', lugar: 'Kiyomizu-dera' }, og: '/v8/og/kyoto.jpg',
    seo: {
      titulo: 'Guía privado en español en Kioto: precio y si merece la pena | Tony Kansai Guide',
      descripcion: `Cuánto cuesta un guía privado en Kioto en 2026: Civitatis, GoWithGuide y ToursByLocals frente a Tony (${yenEs(M.medio)} medio día, ${yenEs(M.completo)} día completo, por grupo)${NOTA_RESTO.es}.`,
    },
    antetitulo: 'Kioto · Precios revisados en oct. 2026',
    titulo: '¿Cuánto cuesta un guía privado en español en Kioto?',
    respuesta: `En octubre de 2026, un día completo (8 horas) con guía privado en Kioto cuesta entre unos 350 y 630 US$ por grupo en las plataformas grandes; Civitatis lo ofrece en español desde 400 US$. Con Tony, guía en español que vive en Osaka, cuesta ${yenEs(M.medio)} el medio día (4 horas) y ${yenEs(M.completo)} el día completo, por grupo de hasta 6 personas y sin intermediarios${NOTA_RESTO.es}.`,
    actualizado: 'Actualizado: oct. 2026',
    cta: 'Pregúntame por WhatsApp',
    secciones: [
      {
        titulo: 'Comparativa de precios (oct. 2026)',
        tabla: {
          cabecera: ['Opción', 'Duración y precio', 'Grupo', 'Idioma', 'Cancelación'],
          filas: [
            ['Tony Kansai Guide (directo)', `4 h: ${yenEs(M.medio)} · 8 h: ${yenEs(M.completo)}${NOTA_RESTO.es}`, 'Por grupo, hasta 6 personas', 'Español, inglés y árabe', 'Gratis hasta 72 h antes'],
            ['Civitatis · Tour privado por el Kioto imperial', '8 h: desde 400 US$', 'Privado', 'Español', 'Gratis hasta 7 días antes'],
            ['GoWithGuide · tours privados de 8 h', '351-632 US$', 'Por grupo', 'Sobre todo inglés', 'Según el guía'],
            ['ToursByLocals · tours privados de 8 h', '353-516 US$', 'Total para 1-7 o 1-10 personas, según el guía', 'Sobre todo inglés', 'Según el guía'],
          ],
          nota: 'Precios orientativos, mirados en cada web el 14-10-2026; pueden cambiar según la fecha y el número de personas. En todos los casos, trenes, entradas y comidas van aparte.',
        },
      },
      {
        titulo: '¿Merece la pena un guía privado en Kioto?',
        lista: [
          `Sí, en grupo de 3 o más: con el grupo lleno de 6, el día completo sale a unos ${yenEs(porPersona(M.completo))} por persona.`,
          'Sí, si es tu primera vez en Japón, vas con niños o mayores, o no quieres perder la mañana descifrando trenes y colas: el guía elige el orden para llegar antes que la gente a Fushimi Inari o Kiyomizu.',
          'Sí, si quieres entender lo que ves en tu idioma, preguntar sin vergüenza y comer donde come la gente de aquí.',
          'Quizá no, si viajas solo con poco presupuesto: ir por tu cuenta con una buena guía o un free tour cubre lo básico.',
        ],
      },
      {
        titulo: 'Plataforma o guía directo',
        parrafos: [
          'Las plataformas te dan un catálogo grande y un pago a través de ellas, y se quedan una comisión. Reservando directo hablas con el guía antes de pagar nada, ajustas el recorrido con él y el precio es el del guía.',
          'Con Tony puedes pagar en efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte).',
        ],
      },
    ],
    precios: {
      titulo: 'Precio de Tony, por grupo',
      texto: 'Te recojo en el vestíbulo de tu hotel en Osaka, Kioto o Nara. Solo tu grupo, a tu ritmo.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'Trenes, entradas y comidas no están incluidos: se pagan en el momento y yo te digo cómo.',
        'Se paga en efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte).',
        'Cancelación sin coste hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Cuánto cuesta un guía privado en español en Kioto?', r: `En las plataformas, un día de 8 horas va de unos 350 a 630 US$ por grupo (oct. 2026). Con Tony, ${yenEs(M.medio)} medio día y ${yenEs(M.completo)} día completo, por grupo de hasta 6 personas${NOTA_RESTO.es}.` },
      { p: '¿El precio es por persona o por grupo?', r: 'Por grupo. El mismo precio para 1 que para 6 personas.' },
      { p: '¿Y si somos más de 6?', r: 'Acompaño grupos de hasta 14 personas. Dime el número de personas y te digo el precio.' },
      { p: '¿Qué no está incluido?', r: 'Trenes, entradas y comidas. Se pagan en el momento; te digo antes cuánto llevar.' },
      { p: '¿Me recoges en el hotel?', r: 'Sí, en el vestíbulo de tu hotel en Osaka, Kioto o Nara.' },
      { p: '¿Cómo se paga y hasta cuándo puedo cancelar?', r: 'En efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). Cancelación gratis hasta 72 horas antes.' },
      { p: '¿Un guía en Japón necesita licencia?', r: 'No. Desde el 4 de enero de 2018 cualquier persona puede guiar cobrando; solo el título oficial 全国通訳案内士 (guía-intérprete nacional) está reservado a quien aprueba su examen (JNTO).' },
    ],
    fuentesTitulo: 'Fuentes',
    fuentes: FUENTES_PRECIOS,
    final: { titulo: '¿Te cuadra?', texto: 'Dime fechas, número de personas y qué te apetece ver, y te contesto con un plan y el precio cerrado.', boton: 'Escribir a Tony' },
    altFoto: 'El templo Kiyomizu-dera, en Kioto', saludo: 'Hola Tony, he visto la página de precios de guía en Kioto y quería preguntarte por un tour.',
    volver: '← Volver a la página de Tony',
  },

  'coste-en': {
    lang: 'en', ruta: '/en/kyoto-private-guide-cost/', inicio: '/en/', grupo: 'coste',
    foto: { clave: 'kioto-kiyomizu', lugar: 'Kiyomizu-dera' }, og: '/v8/og/kyoto.jpg',
    seo: {
      titulo: 'How Much Does a Private Guide in Kyoto Cost? (2026) | Tony Kansai Guide',
      descripcion: `Kyoto private guide prices in Oct 2026: GoWithGuide, ToursByLocals and Civitatis compared with booking direct (${yenEn(M.medio)} half day, ${yenEn(M.completo)} full day, per group)${NOTA_RESTO.en}.`,
    },
    antetitulo: 'Kyoto · Prices checked Oct 2026',
    titulo: 'How much does a private guide in Kyoto cost?',
    respuesta: `In October 2026, a full day (8 hours) with a private guide in Kyoto costs roughly US$350-630 per group on the big platforms (GoWithGuide, ToursByLocals). Booking Tony directly costs ${yenEn(M.medio)} for a half day (4 hours) and ${yenEn(M.completo)} for a full day, per group of up to 6, with no middleman${NOTA_RESTO.en}.`,
    actualizado: 'Updated: Oct 2026',
    cta: 'Ask me on WhatsApp',
    secciones: [
      {
        titulo: 'Price comparison (Oct 2026)',
        tabla: {
          cabecera: ['Option', 'Length and price', 'Group', 'Language', 'Cancellation'],
          filas: [
            ['Tony Kansai Guide (direct)', `4 h: ${yenEn(M.medio)} · 8 h: ${yenEn(M.completo)}${NOTA_RESTO.en}`, 'Per group, up to 6', 'English, Spanish, Arabic', 'Free up to 72 h before'],
            ['GoWithGuide · 8-hour private tours', 'US$351-632', 'Per group', 'Mostly English', 'Depends on the guide'],
            ['ToursByLocals · 8-hour private tours', 'US$353-516', 'Total for 1-7 or 1-10 people, by guide', 'Mostly English', 'Depends on the guide'],
            ['Civitatis · Private Imperial Kyoto tour', '8 h: from US$400', 'Private', 'Spanish', 'Free up to 7 days before'],
          ],
          nota: 'Indicative prices, checked on each site on 14 Oct 2026; they change with date and group size. In every case, trains, entry fees and meals are extra.',
        },
      },
      {
        titulo: 'Is a private guide in Kyoto worth it?',
        lista: [
          `Yes, if there are 3 or more of you: with a full group of 6, the full day works out at about ${yenEn(porPersona(M.completo))} per person.`,
          'Yes, if it is your first time in Japan, you travel with kids or older parents, or you would rather not spend the morning working out trains and queues: a guide picks the order that beats the crowds at Fushimi Inari or Kiyomizu.',
          'Yes, if you want the stories behind what you see and to eat where locals eat.',
          'Maybe not, if you travel solo on a tight budget: going on your own with a good guidebook, or a free walking tour, covers the basics.',
        ],
      },
      {
        titulo: 'Platform or direct?',
        parrafos: [
          'Platforms give you a big catalogue and payment through them, and they take a commission. Booking direct, you talk to the guide before paying anything, shape the day together and pay the guide\'s own price.',
          'With Tony you can pay cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
        ],
      },
    ],
    precios: {
      titulo: 'Tony\'s price, per group',
      texto: 'I meet you in your hotel lobby in Osaka, Kyoto or Nara. Just your group, at your pace.',
      medio: 'Half day · 4 hours', completo: 'Full day · 8 hours', porGrupo: 'per group, up to 6 people',
      notas: [
        'Trains, entry fees and meals are not included: you pay them on the spot and I tell you how.',
        'Pay cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
        'Free cancellation up to 72 hours before.',
      ],
    },
    faqTitulo: 'Frequently asked questions',
    faq: [
      { p: 'How much does a private guide in Kyoto cost?', r: `On the platforms, an 8-hour day runs from about US$350 to US$630 per group (Oct 2026). With Tony, ${yenEn(M.medio)} for a half day and ${yenEn(M.completo)} for a full day, per group of up to 6${NOTA_RESTO.en}.` },
      { p: 'Is the price per person or per group?', r: 'Per group. The same price for 1 or 6 people.' },
      { p: 'What if we are more than 6?', r: 'I guide groups of up to 14. Tell me how many you are and I\'ll send you the price.' },
      { p: 'What is not included?', r: 'Trains, entry fees and meals. You pay them on the spot; I tell you beforehand how much cash to bring.' },
      { p: 'Do you pick us up at the hotel?', r: 'Yes, in your hotel lobby in Osaka, Kyoto or Nara.' },
      { p: 'How do I pay, and until when can I cancel?', r: 'Cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise. Free cancellation up to 72 hours before.' },
      { p: 'Do tour guides in Japan need a license?', r: 'No. Since 4 January 2018 anyone may guide for pay in Japan; only the official title 全国通訳案内士 (National Guide Interpreter) is reserved for those who pass its exam (JNTO).' },
    ],
    fuentesTitulo: 'Sources',
    fuentes: FUENTES_PRECIOS,
    final: { titulo: 'Sounds good?', texto: 'Send me your dates, how many you are and what you\'d like to see, and I\'ll reply with a plan and a fixed price.', boton: 'Message Tony' },
    altFoto: 'Kiyomizu-dera temple in Kyoto', saludo: 'Hi Tony, I saw your page about Kyoto guide prices and I\'d like to ask about a tour.',
    volver: '← Back to Tony\'s page',
  },

  'mezquitas-ar': {
    lang: 'ar', ruta: '/ar/mosques-kansai/', inicio: '/ar/', grupo: 'mezquitas',
    foto: { clave: 'kobe-mezquita', lugar: 'مسجد كوبي' }, og: '/v8/og/kobe.jpg',
    seo: {
      titulo: 'المساجد وأماكن الصلاة في كانساي: كوبي وأوساكا وكيوتو | Tony Kansai Guide',
      descripcion: 'أين تصلي في كيوتو وأوساكا وكوبي: مسجد كوبي أقدم مسجد في اليابان، ومسجد أوساكا إيباراكي، ومسجد كيوتو، ومصليات في معالم كيوتو. مع مرشد مسلم يتكلم العربية.',
    },
    antetitulo: 'كانساي · معلومات محدّثة في أكتوبر ٢٠٢٦',
    titulo: 'أين نصلي في كانساي؟ المساجد وأماكن الصلاة',
    respuesta: 'في كانساي ثلاثة مساجد رئيسية: مسجد كوبي، أقدم مسجد في اليابان (افتُتح عام ١٩٣٥)، ومسجد أوساكا في مدينة إيباراكي شمال أوساكا، ومسجد كيوتو قرب القصر الإمبراطوري. وفي كيوتو مصليات مجانية في أماكن سياحية مثل قلعة نيجو. أنا طوني، مرشد مسلم أتكلم العربية، وأضع وقفات الصلاة في مسار الجولة من البداية.',
    actualizado: 'آخر تحديث: أكتوبر ٢٠٢٦',
    cta: 'اسألني عبر واتساب',
    secciones: [
      {
        titulo: 'المساجد',
        lista: [
          'مسجد كوبي (Kobe Muslim Mosque): أقدم مسجد في اليابان، افتُتح عام ١٩٣٥ وصمد في الحرب وفي زلزال ١٩٩٥. العنوان: 2-25-14 Nakayamate-dori, Chuo-ku, Kobe. نجعله جزءاً من يوم في كوبي مع الميناء وحي كيتانو.',
          'مسجد أوساكا إيباراكي (Osaka Ibaraki Mosque): في مدينة إيباراكي شمال أوساكا. العنوان: 4-6-13 Toyokawa, Ibaraki-shi, Osaka. الهاتف: 072-643-7420. تُقام فيه صلاة الجمعة كل أسبوع؛ اسألوا المسجد عن وقتها.',
          'مسجد كيوتو والمركز الثقافي الإسلامي: تديره جمعية كيوتو الإسلامية (KMA)، قرب القصر الإمبراطوري. تُقام فيه الصلوات الخمس والجمعة والعيدان، والزوار مرحَّب بهم. المكتب مفتوح من الثلاثاء إلى السبت من ١٢:٠٠ إلى ١٨:٠٠، ومغلق يوم الأحد. الهاتف: ‎+81-75-231-3499.',
        ],
      },
      {
        titulo: 'مصليات في كيوتو',
        parrafos: ['حسب موقع السياحة الرسمي لمدينة كيوتو، توجد أماكن مجانية للصلاة في عدة معالم، منها:'],
        lista: [
          'قلعة نيجو (Nijo-jo Castle)',
          'متحف كيوتو الدولي للمانغا (Kyoto International Manga Museum)',
          'مركز كيوتو للحِرف (Kyoto Handicraft Center)',
          'دار كيوتو الدولية للمجتمع (Kyoto International Community House)',
        ],
      },
      {
        titulo: 'في مطار كانساي',
        parrafos: ['في مطار كانساي الدولي مصليات منفصلة للرجال والنساء، مع مكان للوضوء. تأكدوا من موقعها عند الوصول من لوحات الإرشاد في المطار.'],
      },
      {
        titulo: 'نصائح قبل الزيارة',
        lista: [
          'في المسجد: لباس ساتر للرجال والنساء، وغطاء الرأس للنساء.',
          'مسجد كيوتو ليس بجانب محطة كيوتو، بل في شمال وسط المدينة؛ إن كانت الجولة في كيوتو أرتّب المسار بحيث نمرّ به أو بأحد المصليات وقت الصلاة.',
          'يوم الجمعة: أخبروني عند الحجز، فأبني اليوم حول صلاة الجمعة.',
        ],
      },
    ],
    precios: {
      titulo: 'جولة خاصة بالعربية، والسعر للمجموعة',
      texto: 'ألتقيكم في بهو فندقكم في أوساكا أو كيوتو أو نارا أو كوبي. الجولة لعائلتكم وحدها، وبالإيقاع الذي يناسبكم.',
      medio: 'نصف يوم · ٤ ساعات', completo: 'يوم كامل · ٨ ساعات', porGrupo: 'للمجموعة، حتى ٦ أشخاص',
      notas: [
        'القطارات وتذاكر الدخول والطعام غير مشمولة، وتُدفع في مكانها.',
        'الدفع نقداً بالين يوم الجولة؛ وعبر Wise فقط ما يلزم حجزه مسبقاً (تذاكر، مواصلات).',
        'الإلغاء مجاني حتى ٧٢ ساعة قبل الجولة.',
      ],
    },
    faqTitulo: 'أسئلة شائعة',
    faq: [
      { p: 'هل يمكن أن تكون المرشدة امرأة مسلمة؟', r: 'نعم. للمجموعات النسائية والعائلات المسلمة نعمل مع أربع مرشدات مسلمات يعشن في أوساكا وكيوتو، ومنهن من تتحدث العربية: tonykansaiguide.com/ar/murshida-muslima-yaban/' },
      { p: 'أين أصلي في كيوتو؟', r: 'في مسجد كيوتو قرب القصر الإمبراطوري، أو في المصليات المجانية في معالم مثل قلعة نيجو ومتحف كيوتو الدولي للمانغا.' },
      { p: 'ما أقرب مسجد من محطة كيوتو؟', r: 'مسجد كيوتو في شمال وسط المدينة قرب القصر الإمبراطوري، لا بجانب المحطة. في الجولة أرتّب المسار ليمرّ به أو بأحد المصليات وقت الصلاة.' },
      { p: 'هل يمكن زيارة مسجد كوبي؟', r: 'نعم. مسجد كوبي أقدم مسجد في اليابان (١٩٣٥)، في 2-25-14 Nakayamate-dori. نزوره مع الميناء وحي كيتانو، ونصلي فيه إن وافق وقت الصلاة.' },
      { p: 'أين مسجد أوساكا؟', r: 'مسجد أوساكا إيباراكي في 4-6-13 Toyokawa بمدينة إيباراكي، شمال أوساكا. تُقام فيه صلاة الجمعة كل أسبوع.' },
      { p: 'هل في مطار كانساي مصلى؟', r: 'نعم، مصليات منفصلة للرجال والنساء مع مكان للوضوء.' },
      { p: 'هل المرشد مسلم ويتكلم العربية؟', r: 'نعم. أنا طوني، مسلم وأتكلم العربية والإسبانية والإنجليزية، وأضع أوقات الصلاة في المسار من البداية.' },
      { p: 'وفي طوكيو؟', r: 'في طوكيو وحول جبل فوجي وناغانو وشيزوكا يرشدكم إيهاب من الفريق نفسه، وهو تونسي مسلم يتكلم العربية: سيارة خاصة مع سائق، طعام حلال، وأوقات الصلاة. صفحته: tonykansaiguide.com/ar/tokyo/fakhira/' },
    ],
    fuentesTitulo: 'المصادر',
    fuentes: FUENTES_MEZQUITAS,
    final: { titulo: 'نرتّب يومكم مع أوقات الصلاة؟', texto: 'أخبرني بالتاريخ وعددكم وما تحبون رؤيته، وأرسل لكم مساراً وسعراً ثابتاً للمجموعة.', boton: 'راسل طوني' },
    altFoto: 'مسجد كوبي، أقدم مسجد في اليابان', saludo: 'السلام عليكم طوني، رأيت صفحة المساجد في كانساي وأريد أن أسأل عن جولة.',
    volver: '← العودة إلى صفحة طوني',
  },

  'mezquitas-en': {
    lang: 'en', ruta: '/en/mosques-kansai/', inicio: '/en/', grupo: 'mezquitas',
    foto: { clave: 'kobe-mezquita', lugar: 'Kobe Mosque' }, og: '/v8/og/kobe.jpg',
    seo: {
      titulo: 'Mosques and Prayer Rooms in Kansai: Kobe, Osaka and Kyoto | Tony Kansai Guide',
      descripcion: 'Where to pray in Kyoto, Osaka and Kobe: Kobe Mosque (Japan\'s oldest), Osaka Ibaraki Mosque, Kyoto Mosque and free prayer spaces at Kyoto sights. With a Muslim private guide.',
    },
    antetitulo: 'Kansai · checked October 2026',
    titulo: 'Where to pray in Kansai: mosques and prayer rooms',
    respuesta: 'Kansai has three main mosques: Kobe Mosque, the oldest in Japan (opened in 1935); Osaka Ibaraki Mosque, in Ibaraki city north of Osaka; and Kyoto Mosque, near the Imperial Palace. Kyoto also has free prayer spaces at sights such as Nijō Castle. I\'m Tony, a Muslim private guide, and I plan prayer stops into the route from the start.',
    actualizado: 'Last checked: October 2026',
    cta: 'Ask me on WhatsApp',
    secciones: [
      {
        titulo: 'The mosques',
        lista: [
          'Kobe Muslim Mosque: the oldest mosque in Japan, opened in 1935; it survived the war and the 1995 earthquake. Address: 2-25-14 Nakayamate-dori, Chuo-ku, Kobe. It fits well into a day in Kobe with the harbour and the Kitano district.',
          'Osaka Ibaraki Mosque: in Ibaraki city, north of Osaka. Address: 4-6-13 Toyokawa, Ibaraki-shi, Osaka. Phone: 072-643-7420. Friday prayer is held every week; ask the mosque for the time.',
          'Kyoto Mosque and Islamic Cultural Center: run by the Kyoto Muslim Association (KMA), near the Imperial Palace. The five daily prayers, Friday prayer and both Eids are held there, and visitors are welcome. The office is open Tuesday to Saturday, 12:00 to 18:00, closed on Sunday. Phone: +81-75-231-3499.',
        ],
      },
      {
        titulo: 'Prayer spaces in Kyoto',
        parrafos: ['According to Kyoto\'s official tourism site, there are free spaces to pray at several sights, including:'],
        lista: [
          'Nijō Castle (Nijo-jo)',
          'Kyoto International Manga Museum',
          'Kyoto Handicraft Center',
          'Kyoto International Community House',
        ],
      },
      {
        titulo: 'At Kansai Airport',
        parrafos: ['Kansai International Airport has separate prayer rooms for men and women, with a place for ablutions. Check where they are on the airport signs when you arrive.'],
      },
      {
        titulo: 'Tips before you go',
        lista: [
          'At the mosque: modest clothing for men and women, and a headscarf for women.',
          'Kyoto Mosque is not next to Kyoto Station but in the north of the city centre; on a Kyoto tour I plan the route so we pass it, or one of the prayer spaces, at prayer time.',
          'Friday: tell me when you book and I will build the day around Friday prayer.',
        ],
      },
    ],
    precios: {
      titulo: 'Private tour, price per group',
      texto: 'I meet you in your hotel lobby in Osaka, Kyoto, Nara or Kobe. Just your group, at your pace. I speak English, Arabic and Spanish.',
      medio: 'Half day · 4 hours', completo: 'Full day · 8 hours', porGrupo: 'per group, up to 6 people',
      notas: [
        'Trains, admissions and meals aren\'t included: you pay as we go.',
        'Pay in yen in cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
        'Free cancellation up to 72 hours before.',
      ],
    },
    faqTitulo: 'Frequently asked questions',
    faq: [
      { p: 'Can we have a female Muslim guide?', r: 'Yes. For women-only groups and Muslim families we work with four Muslim women guides who live in Osaka and Kyoto. They speak English, Arabic, Indonesian and French: tonykansaiguide.com/en/muslim-female-guide-japan/' },
      { p: 'Where can I pray in Kyoto?', r: 'At Kyoto Mosque near the Imperial Palace, or at the free prayer spaces in sights such as Nijō Castle and the Kyoto International Manga Museum.' },
      { p: 'What is the closest mosque to Kyoto Station?', r: 'Kyoto Mosque is in the north of the city centre near the Imperial Palace, not next to the station. On a tour I plan the route to pass it, or a prayer space, at prayer time.' },
      { p: 'Can I visit Kobe Mosque?', r: 'Yes. Kobe Mosque is the oldest mosque in Japan (1935), at 2-25-14 Nakayamate-dori. We can visit it with the harbour and Kitano, and pray there if it is prayer time.' },
      { p: 'Where is the mosque in Osaka?', r: 'Osaka Ibaraki Mosque is at 4-6-13 Toyokawa, Ibaraki city, north of Osaka. Friday prayer is held every week.' },
      { p: 'Is there a prayer room at Kansai Airport?', r: 'Yes, separate prayer rooms for men and women with a place for ablutions.' },
      { p: 'Is the guide Muslim?', r: 'Yes. I\'m Tony, a Muslim guide; I speak English, Arabic and Spanish and plan prayer times into the route from the start.' },
    ],
    fuentesTitulo: 'Sources',
    fuentes: FUENTES_MEZQUITAS.map((f) => ({ ...f, texto: f.texto.replace('(الموقع الرسمي)', '(official site)').replace('مصليات مطار كانساي', 'Prayer rooms at Kansai Airport').replace('أماكن الصلاة المجانية في كيوتو', 'Free prayer spaces in Kyoto') })),
    final: { titulo: 'Shall I plan your day around prayer times?', texto: 'Tell me your dates, how many you are and what you\'d like to see, and I\'ll send you a route and a fixed price for the group.', boton: 'Message Tony' },
    altFoto: 'Kobe Mosque, the oldest mosque in Japan', saludo: 'Hi Tony, I read your page about mosques in Kansai and I\'d like to ask about a tour.',
    volver: '← Back to Tony\'s page',
  },
  'halal-ar': {
    lang: 'ar', ruta: '/ar/halal-kyoto-osaka/', inicio: '/ar/', grupo: 'halal',
    foto: { clave: 'osaka-dotonbori', lugar: 'دوتونبوري، أوساكا' }, og: '/v8/og/osaka.jpg',
    seo: {
      titulo: 'الطعام الحلال في كيوتو وأوساكا: كيف تختار المطعم | Tony Kansai Guide',
      descripcion: 'دليل الطعام الحلال في كيوتو وأوساكا: معنى «حلال» و«Muslim Friendly» في قوائم كيوتو الرسمية، وواغيو حلال، وما تسأل عنه في المطعم. مع مرشد مسلم يتكلم العربية.',
    },
    antetitulo: 'كيوتو وأوساكا · معلومات محدّثة في أكتوبر ٢٠٢٦',
    titulo: 'الطعام الحلال في كيوتو وأوساكا',
    respuesta: 'نعم، تجد طعاماً حلالاً في كيوتو وأوساكا، حتى الواغيو. في كيوتو تراجع جمعية كيوتو الإسلامية ومجلس كيوتو للشريعة والحلال المطاعم المدرجة في قائمة المدينة الرسمية، وتصنّفها في أربع درجات. وفي نامبا وشينسايباشي بأوساكا مطاعم حاصلة على شهادة حلال. أنا طوني، مرشد مسلم، وأختار مطعم الغداء معكم قبل يوم الجولة.',
    actualizado: 'آخر تحديث: أكتوبر ٢٠٢٦',
    cta: 'اسألني عبر واتساب',
    secciones: [
      {
        titulo: 'ماذا تعني التصنيفات في كيوتو؟',
        parrafos: ['هذه درجات قائمة «Muslim Friendly Kyoto» الرسمية:'],
        lista: [
          'Halal: مطعم أو مقهى كل طعامه حلال.',
          'Muslim Friendly: عنده قائمة حلال خاصة بشعار حلال، لكن قائمته العادية فيها أطباق غير حلال.',
          'Muslim Welcome: لا لحم خنزير ولا مشتقاته ولا نكهات كحولية في المكان كله، لكن بلا قائمة حلال خاصة.',
          'Pork-Free: بلا خنزير وبلا لحوم، وقد تُستعمل نكهات كحولية في الطبخ.',
        ],
      },
      {
        titulo: 'واغيو حلال',
        parrafos: ['في قائمة كيوتو الرسمية مطاعم لحم بقري ياباني بقائمة حلال، منها «Halal A5 Wagyu Yakiniku Sudaku Kyoto» و«Kobe Beef Gion Sudaku Teppan» في حي غيون. القوائم تتغير، فأتأكد من المطعم قبل يومكم وتحجزونه أنتم.'],
      },
      {
        titulo: 'ما تسأل عنه في المطعم الياباني',
        lista: [
          'كثير من الصلصات اليابانية فيها «ميرين» أو ساكي للطبخ، وهما من الكحول، حتى في أطباق تبدو بسيطة. اسألوا عنها أو اختاروا مطعماً حلالاً.',
          'مرق الرامن التقليدي «تونكوتسو» من عظم الخنزير؛ اطلبوا رامن حلال أو رامن الدجاج من مطعم موثوق.',
          'شعار الحلال على الباب لا يكفي وحده: اسألوا هل القائمة كلها حلال أم جزء منها.',
        ],
      },
      {
        titulo: 'في أوساكا',
        parrafos: ['في نامبا وشينسايباشي وحولهما مطاعم حاصلة على شهادة حلال، ومنها ما فيه مكان للصلاة. أختار المطعم حسب مسار اليوم وعددكم، وأضع وقت الغداء والصلاة في المسار من البداية.'],
      },
    ],
    precios: {
      titulo: 'جولة خاصة بالعربية، والسعر للمجموعة',
      texto: 'ألتقيكم في بهو فندقكم في أوساكا أو كيوتو أو نارا أو كوبي. الجولة لعائلتكم وحدها، وبالإيقاع الذي يناسبكم.',
      medio: 'نصف يوم · ٤ ساعات', completo: 'يوم كامل · ٨ ساعات', porGrupo: 'للمجموعة، حتى ٦ أشخاص',
      notas: [
        'القطارات وتذاكر الدخول والطعام غير مشمولة، وتُدفع في مكانها.',
        'الدفع نقداً بالين يوم الجولة؛ وعبر Wise فقط ما يلزم حجزه مسبقاً (تذاكر، مواصلات).',
        'الإلغاء مجاني حتى ٧٢ ساعة قبل الجولة.',
      ],
    },
    faqTitulo: 'أسئلة شائعة',
    faq: [
      { p: 'هل يمكن أن تكون المرشدة امرأة مسلمة؟', r: 'نعم. للمجموعات النسائية والعائلات المسلمة نعمل مع أربع مرشدات مسلمات يعشن في أوساكا وكيوتو، ومنهن من تتحدث العربية: tonykansaiguide.com/ar/murshida-muslima-yaban/' },
      { p: 'هل يوجد طعام حلال في كيوتو؟', r: 'نعم. في قائمة «Muslim Friendly Kyoto» الرسمية مطاعم حلال ومطاعم بقائمة حلال، تراجعها جمعية كيوتو الإسلامية ومجلس كيوتو للشريعة والحلال.' },
      { p: 'هل يوجد واغيو حلال؟', r: 'نعم. في كيوتو مطاعم واغيو بقائمة حلال، منها «Halal A5 Wagyu Yakiniku Sudaku Kyoto» و«Kobe Beef Gion Sudaku Teppan». أتأكد منها قبل يومكم وتحجزونها أنتم.' },
      { p: 'أين آكل حلالاً في أوساكا؟', r: 'في نامبا وشينسايباشي مطاعم حاصلة على شهادة حلال. أختار لكم واحداً على طريق الجولة.' },
      { p: 'ما الفرق بين Halal وMuslim Friendly؟', r: 'Halal: كل الطعام حلال. Muslim Friendly: قائمة حلال خاصة، والقائمة العادية فيها غير الحلال.' },
      { p: 'هل المرشد مسلم؟', r: 'نعم. أنا طوني، مسلم وأتكلم العربية، وأعرف المطاعم الحلال الموثوقة في أوساكا وكيوتو. أخبروني عند الحجز لا في يوم الجولة.' },
      { p: 'وماذا لو كنا أكثر من ستة؟', r: 'الأسعار الثابتة لمجموعات حتى ستة أشخاص، وأرافق مجموعات أكبر حتى ١٤ شخصاً. أخبرني بعددكم وأرسل لك السعر.' },
    ],
    fuentesTitulo: 'المصادر',
    fuentes: FUENTES_HALAL,
    final: { titulo: 'نخطط ليومكم مع غداء حلال؟', texto: 'أخبرني بالتاريخ وعددكم وما تحبون رؤيته، وأرسل لكم مساراً وسعراً ثابتاً للمجموعة.', boton: 'راسل طوني' },
    altFoto: 'شارع دوتونبوري في أوساكا', saludo: 'السلام عليكم طوني، رأيت صفحة الطعام الحلال وأريد أن أسأل عن جولة.',
    volver: '← العودة إلى صفحة طوني',
  },
  // 21-11-2026: la misma página en inglés. Quien busca «halal private guide Kyoto
  // Osaka» suele escribir en inglés (Malasia, Indonesia, Singapur, Reino Unido),
  // y solo existía en árabe. Mismos datos que halal-ar, sin añadir nada nuevo.
  'halal-en': {
    lang: 'en', ruta: '/en/halal-kyoto-osaka/', inicio: '/en/', grupo: 'halal',
    foto: { clave: 'osaka-dotonbori', lugar: 'Dōtonbori, Osaka' }, og: '/v8/og/osaka.jpg',
    seo: {
      titulo: 'Halal Food in Kyoto and Osaka, with a Muslim Private Guide | Tony Kansai Guide',
      descripcion: 'Halal food in Kyoto and Osaka: what Halal, Muslim Friendly and Muslim Welcome mean in Kyoto’s official list, halal wagyu, and what to ask at a Japanese restaurant. With a Muslim private guide.',
    },
    antetitulo: 'Kyoto & Osaka · checked October 2026',
    titulo: 'Halal food in Kyoto and Osaka, with a Muslim guide',
    respuesta: 'Yes, you can eat halal in Kyoto and Osaka, wagyu included. In Kyoto, the restaurants on the city’s official list are reviewed by the Kyoto Muslim Association and the Kyoto Council for Shariah and Halal, and rated in four levels. In Namba and Shinsaibashi, Osaka, there are halal-certified restaurants. I’m Tony, a Muslim private guide who speaks English and Arabic, and I choose the lunch stop with you before the day of the tour.',
    actualizado: 'Last checked: October 2026',
    cta: 'Ask me on WhatsApp',
    secciones: [
      {
        titulo: 'What the labels mean in Kyoto',
        parrafos: ['These are the levels of the official “Muslim Friendly Kyoto” list:'],
        lista: [
          'Halal: a restaurant or café where all the food is halal.',
          'Muslim Friendly: it has a separate halal menu with a halal logo, but its regular menu includes non-halal dishes.',
          'Muslim Welcome: no pork, pork products or alcohol-based seasonings anywhere in the restaurant, but no separate halal menu.',
          'Pork-Free: no pork and no meat; alcohol-based seasonings may still be used in the cooking.',
        ],
      },
      {
        titulo: 'Halal wagyu',
        parrafos: ['Kyoto’s official list includes Japanese beef restaurants with a halal menu, such as “Halal A5 Wagyu Yakiniku Sudaku Kyoto” and “Kobe Beef Gion Sudaku Teppan” in Gion. Lists change, so I check with the restaurant before your day and you book it yourselves.'],
      },
      {
        titulo: 'What to ask at a Japanese restaurant',
        lista: [
          'Many Japanese sauces contain mirin or cooking sake, which are alcohol, even in dishes that look simple. Ask about them, or choose a halal restaurant.',
          'Traditional tonkotsu ramen broth is made from pork bones; order halal ramen or chicken ramen from a restaurant you can trust.',
          'A halal sign on the door is not enough on its own: ask whether the whole menu is halal or only part of it.',
        ],
      },
      {
        titulo: 'In Osaka',
        parrafos: ['In and around Namba and Shinsaibashi there are halal-certified restaurants, some with a place to pray. I choose the restaurant to fit the day’s route and your group, and put lunch and prayer times into the route from the start. Mosques and prayer rooms in Kansai: see the mosques page.'],
      },
    ],
    precios: {
      titulo: 'Private tour in English or Arabic, price per group',
      texto: 'I meet you in your hotel lobby in Osaka, Kyoto, Nara or Kobe. Just your family, at your pace.',
      medio: 'Half day · 4 hours', completo: 'Full day · 8 hours', porGrupo: 'per group, up to 6 people',
      notas: [
        'Trains, admissions and meals aren’t included: you pay as we go.',
        'Pay in yen in cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
        'Free cancellation up to 72 hours before.',
      ],
    },
    faqTitulo: 'Frequently asked questions',
    faq: [
      { p: 'Can we have a female Muslim guide?', r: 'Yes. For women-only groups and Muslim families we work with four Muslim women guides who live in Osaka and Kyoto. They speak English, Arabic, Indonesian and French: tonykansaiguide.com/en/muslim-female-guide-japan/' },
      { p: 'Is there halal food in Kyoto?', r: 'Yes. The official “Muslim Friendly Kyoto” list has halal restaurants and restaurants with a halal menu, reviewed by the Kyoto Muslim Association and the Kyoto Council for Shariah and Halal.' },
      { p: 'Is there halal wagyu?', r: 'Yes. Kyoto has wagyu restaurants with a halal menu, such as “Halal A5 Wagyu Yakiniku Sudaku Kyoto” and “Kobe Beef Gion Sudaku Teppan”. I check them before your day and you book them yourselves.' },
      { p: 'Where can I eat halal in Osaka?', r: 'In Namba and Shinsaibashi there are halal-certified restaurants. I pick one on the route of your tour.' },
      { p: 'What is the difference between Halal and Muslim Friendly?', r: 'Halal: all the food is halal. Muslim Friendly: a separate halal menu, while the regular menu includes non-halal dishes.' },
      { p: 'Is the guide Muslim?', r: 'Yes. I’m Tony, a Muslim guide who speaks English, Arabic and Spanish, and I know the trusted halal restaurants in Osaka and Kyoto. Tell me when you book, not on the day.' },
      { p: 'What if there are more than six of us?', r: 'Fixed prices are for groups of up to six, and I guide larger groups of up to 14. Tell me how many you are and I will send you the price.' },
    ],
    fuentesTitulo: 'Sources',
    fuentes: FUENTES_HALAL.map((f) => ({ ...f, texto: f.texto.replace('الطعام الحلال في كيوتو', 'Finding halal food in Kyoto') })),
    final: { titulo: 'Shall I plan your day with a halal lunch?', texto: 'Tell me the date, how many you are and what you’d like to see, and I’ll send you a route and a fixed price for the group.', boton: 'Message Tony' },
    altFoto: 'Dōtonbori street in Osaka', saludo: 'Assalamu alaikum Tony, I read your page about halal food in Kyoto and Osaka and I’d like to ask about a tour.',
    volver: '← Back to Tony’s page',
  },
  // ── Páginas de oct. 2026 (auditoría SEO): cada una responde a una búsqueda
  // distinta y enlaza a la página de ciudad o de rutas que ya existe. Solo datos
  // que ya publica la web: precios por grupo, idiomas, recogida, pago,
  // cancelación e itinerarios de datosItinerarios.ts. Sin precios ajenos nuevos.
  'kansai-es': {
    lang: 'es', ruta: '/es/guia-espanol-kansai/', inicio: '/es/', grupo: 'kansai',
    foto: { clave: 'kioto-fushimi', lugar: 'Fushimi Inari' }, og: '/v8/og/es.jpg',
    seo: {
      titulo: 'Guía en español en Kansai: servicios, precios y destinos | Tony Kansai Guide',
      descripcion: `Guía privado en español en Kansai (Osaka, Kioto, Nara, Kobe, Himeji): qué incluye, precios por grupo (${yenEs(M.medio)} / ${yenEs(M.completo)}), recogida en el hotel y cómo se reserva${NOTA_RESTO.es}.`,
    },
    antetitulo: 'Kansai · Servicios y precios',
    titulo: 'Guía en español en Kansai: servicios, precios y destinos',
    respuesta: `Tony es guía privado en español, inglés y árabe, vive en Osaka y acompaña a grupos por Osaka, Kioto, Nara, Kobe y Himeji. El precio es por grupo de hasta 6 personas: ${yenEs(M.medio)} el medio día (4 horas) y ${yenEs(M.completo)} el día completo (8 horas)${NOTA_RESTO.es}. Recoge en el hotel, no es una agencia y no vende billetes ni entradas.`,
    actualizado: 'Actualizado: oct. 2026',
    cta: 'Pregúntame por WhatsApp',
    secciones: [
      {
        titulo: 'Destinos y tiempo desde Osaka',
        tabla: {
          cabecera: ['Destino', 'Desde Osaka', 'Lo esencial'],
          filas: [
            ['Osaka', 'Desde tu hotel', 'Castillo, Kuromon, Shinsekai, Dōtonbori'],
            ['Kioto', '≈ 45 min en tren', 'Fushimi Inari, Kiyomizu-dera, Gion, Kinkaku-ji'],
            ['Nara', '≈ 40 min en tren', 'Ciervos, Tōdai-ji, Kasuga Taisha'],
            ['Kobe', '≈ 25 min en tren', 'Mezquita de 1935, Kitano, puerto de Meriken'],
            ['Himeji', '≈ 1 h en tren rápido', 'Castillo original de 1609, jardín Kōko-en'],
          ],
          nota: 'Tiempos aproximados de tren. Fuera de Kansai (Hiroshima, Tokio, Fuji) también hay rutas; ver la página de rutas.',
        },
      },
      {
        titulo: 'Qué incluye el servicio',
        lista: [
          'Guía privado solo para tu grupo, en español.',
          'Recogida y despedida en el vestíbulo de tu hotel.',
          'Plan a medida antes del viaje por WhatsApp: el orden del día, dónde comer y cuánto llevar.',
          'Ayuda con los trenes, la tarjeta IC y los restaurantes (también halal, vegetariano o sin cerdo).',
        ],
      },
      {
        titulo: 'Qué no incluye',
        lista: [
          'Trenes, entradas y comidas: se pagan en el momento.',
          'Billetes, hoteles o paquetes: Tony es guía, no agencia.',
        ],
      },
      {
        titulo: 'Cómo se reserva',
        parrafos: [
          'Escribes por WhatsApp con fechas, número de personas y qué os apetece. Tony contesta con un plan y el precio cerrado del grupo.',
          'Se paga en efectivo en yenes el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). La cancelación es gratis hasta 72 horas antes.',
        ],
      },
    ],
    precios: {
      titulo: 'Precio de Tony, por grupo',
      texto: 'Te recojo en el vestíbulo de tu hotel en Osaka, Kioto o Nara. Solo tu grupo, a tu ritmo.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'Grupos de más de 6, hasta 14 personas: precio a consultar.',
        'Se paga en efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte).',
        'Cancelación sin coste hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Hay guías en español en Kansai?', r: 'Sí. Tony es guía privado en español y vive en Osaka; acompaña a grupos por Osaka, Kioto, Nara, Kobe y Himeji.' },
      { p: '¿Cuánto cuesta?', r: `${yenEs(M.medio)} medio día y ${yenEs(M.completo)} día completo, por grupo de hasta 6 personas${NOTA_RESTO.es}.` },
      { p: '¿Qué idiomas habla Tony?', r: 'Español, inglés y árabe.' },
      { p: '¿Eres una agencia?', r: 'No. Tony es guía privado y trata directo contigo. No vende billetes, hoteles ni entradas.' },
      { p: '¿Cuántas personas como máximo?', r: 'El precio fijo es para grupos de hasta 6. Ha acompañado grupos de hasta 14 personas: pregunta el precio.' },
    ],
    fuentesTitulo: 'Páginas de cada destino',
    fuentes: [
      { texto: 'Osaka', url: 'https://tonykansaiguide.com/es/osaka/' },
      { texto: 'Kioto', url: 'https://tonykansaiguide.com/es/kyoto/' },
      { texto: 'Nara', url: 'https://tonykansaiguide.com/es/nara/' },
      { texto: 'Kobe', url: 'https://tonykansaiguide.com/es/kobe/' },
      { texto: 'Himeji', url: 'https://tonykansaiguide.com/es/himeji/' },
      { texto: 'El día hora a hora', url: 'https://tonykansaiguide.com/es/rutas/' },
    ],
    final: { titulo: '¿Organizamos tus días en Kansai?', texto: 'Dime fechas, cuántos sois y qué ciudades queréis ver, y te contesto con un plan y el precio cerrado.', boton: 'Escribir a Tony' },
    altFoto: 'Los torii rojos de Fushimi Inari, en Kioto', saludo: 'Hola Tony, he visto la página de guía en español en Kansai y quería preguntarte por un tour.',
    volver: '← Volver a la página de Tony',
  },

  'privado-es': {
    lang: 'es', ruta: '/es/tour-privado-o-en-grupo-japon/', inicio: '/es/', grupo: 'privado',
    foto: { clave: 'kioto-gion', lugar: 'Gion' }, og: '/v8/og/kyoto.jpg',
    seo: {
      titulo: 'Tour privado o excursión en grupo en Japón: diferencias | Tony Kansai Guide',
      descripcion: 'Diferencias entre un tour privado y una excursión en grupo en Kioto, Osaka y Nara: precio por persona, ritmo, idioma, recogida y cuándo compensa cada uno.',
    },
    antetitulo: 'Japón · Cómo elegir',
    titulo: '¿Tour privado o excursión en grupo en Japón?',
    respuesta: `Una excursión en grupo es más barata si viajas solo o en pareja, pero tiene horario fijo y gente que no conoces. Un tour privado es solo para tu grupo, va a tu ritmo y empieza en tu hotel; con Tony cuesta ${yenEs(M.completo)} el día completo por grupo de hasta 6, unos ${yenEs(porPersona(M.completo))} por persona con el grupo lleno${NOTA_RESTO.es}.`,
    actualizado: 'Actualizado: oct. 2026',
    cta: 'Pregúntame por WhatsApp',
    secciones: [
      {
        titulo: 'Diferencias',
        tabla: {
          cabecera: ['', 'Excursión en grupo', 'Tour privado'],
          filas: [
            ['Precio', 'Por persona', 'Por grupo: compensa a partir de 3-4 personas'],
            ['Ritmo y orden', 'Fijos, iguales para todos', 'A tu ritmo; el orden se cambia sobre la marcha'],
            ['Punto de encuentro', 'Un punto de salida fijo', 'El vestíbulo de tu hotel'],
            ['Preguntas', 'Las que dé tiempo', 'Todas: el guía es solo para vosotros'],
            ['Comida', 'Menú o parada fija', 'Donde queráis; halal, vegetariano o sin cerdo si hace falta'],
            ['Niños y mayores', 'Hay que seguir al grupo', 'Pausas cuando hagan falta'],
          ],
          nota: 'Comparación general; cada excursión en grupo tiene sus condiciones.',
        },
      },
      {
        titulo: 'Cuándo compensa cada uno',
        lista: [
          'Excursión en grupo: viajas solo o en pareja, con presupuesto ajustado, y te basta con lo esencial.',
          'Tour privado: sois 3 o más, vais con niños o personas mayores, es vuestra primera vez en Japón, o queréis comer y ver cosas que no salen en las excursiones.',
          'Por tu cuenta: tienes tiempo, te manejas con el transporte y no te importan las colas ni el idioma.',
        ],
      },
    ],
    precios: {
      titulo: 'Precio del tour privado con Tony',
      texto: 'Te recojo en el vestíbulo de tu hotel en Osaka, Kioto o Nara. Solo tu grupo, a tu ritmo.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'Trenes, entradas y comidas no están incluidos.',
        'Se paga en efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte).',
        'Cancelación sin coste hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Qué es más barato, un tour privado o en grupo?', r: 'Para 1-2 personas, la excursión en grupo. A partir de 3-4, el tour privado por grupo suele salir parecido por persona y es solo para vosotros.' },
      { p: '¿El tour privado incluye las entradas?', r: 'Con Tony no: trenes, entradas y comidas se pagan en el momento. Así pagas solo lo que usas.' },
      { p: '¿Se puede cambiar el plan durante el tour privado?', r: 'Sí. El orden y las paradas se ajustan sobre la marcha: si llueve, si los niños se cansan o si algo os gusta más.' },
    ],
    fuentesTitulo: 'Más información',
    fuentes: [
      { texto: 'Guía privado en español en Kioto: precio y comparativa con plataformas', url: 'https://tonykansaiguide.com/es/kyoto/' },
      { texto: 'Guía en español en Kansai: servicios y precios', url: 'https://tonykansaiguide.com/es/guia-espanol-kansai/' },
    ],
    final: { titulo: '¿Lo hablamos?', texto: 'Dime fechas y cuántos sois, y te digo cuánto saldría por persona.', boton: 'Escribir a Tony' },
    altFoto: 'Calle de Gion, en Kioto', saludo: 'Hola Tony, he visto la página de tour privado o en grupo y quería preguntarte por un tour.',
    volver: '← Volver a la página de Tony',
  },

  'arabe-es': {
    lang: 'es', ruta: '/es/guia-espanol-arabe-japon/', inicio: '/es/', grupo: 'arabe',
    foto: { clave: 'kobe-mezquita', lugar: 'Mezquita de Kobe' }, og: '/v8/og/kobe.jpg',
    seo: {
      titulo: 'Guía en español y árabe en Japón (Kansai) | Tony Kansai Guide',
      descripcion: `Tony guía en español y en árabe en Osaka, Kioto, Nara y Kobe: ideal para familias que hablan los dos idiomas, con comida halal y horarios de oración en el plan. ${yenEs(M.completo)} el día, por grupo${NOTA_RESTO.es}.`,
    },
    antetitulo: 'Kansai · Español y árabe',
    titulo: 'Guía en español y árabe en Japón',
    respuesta: `Tony guía en español y en árabe (y en inglés) por Osaka, Kioto, Nara y Kobe. Es musulmán, así que la comida halal y los horarios de oración van en el plan desde el principio. El tour es privado y cuesta ${yenEs(M.medio)} el medio día y ${yenEs(M.completo)} el día completo, por grupo de hasta 6 personas${NOTA_RESTO.es}.`,
    actualizado: 'Actualizado: oct. 2026',
    cta: 'Pregúntame por WhatsApp',
    secciones: [
      {
        titulo: 'Para quién es',
        lista: [
          'Familias en las que unos hablan español y otros árabe: el guía cambia de idioma según con quién hable.',
          'Viajeros musulmanes de España o Latinoamérica que quieren comer halal y rezar sin perder el día.',
          'Grupos que vienen del Golfo o del Magreb con familiares hispanohablantes.',
        ],
      },
      {
        titulo: 'Halal y oración en la ruta',
        parrafos: [
          'Elijo restaurantes con certificado halal en el camino (en Namba, en Osaka, y cerca de Gion, en Kioto) y dejo el hueco para rezar.',
          'En Kobe se visita la mezquita más antigua de Japón, de 1935, fuera de las horas de oración. En Kioto hay espacios de oración gratuitos en el castillo de Nijō y en otros puntos señalados por la web oficial de turismo.',
        ],
      },
    ],
    precios: {
      titulo: 'Precio de Tony, por grupo',
      texto: 'Te recojo en el vestíbulo de tu hotel en Osaka, Kioto, Nara o Kobe. Solo tu grupo, a tu ritmo.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'Trenes, entradas y comidas no están incluidos.',
        'Se paga en efectivo el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte).',
        'Cancelación sin coste hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Puede ser una guía mujer y musulmana?', r: 'Sí. Para grupos de mujeres y familias musulmanas trabajamos con cuatro guías musulmanas que viven en Osaka y Kioto. Hablan inglés, árabe, francés e indonesio: tonykansaiguide.com/es/guia-musulmana-japon/' },
      { p: '¿Hay un guía en Japón que hable español y árabe?', r: 'Sí. Tony guía en español, árabe e inglés en Osaka, Kioto, Nara y Kobe.' },
      { p: '¿Y en Tokio?', r: 'En Tokio, alrededor del Fuji, Nagano y Shizuoka guía Iheb, del mismo equipo: tunecino musulmán, en árabe, francés e inglés, con coche privado, comida halal y horas de oración.' },
      { p: '¿Se puede comer halal durante el tour?', r: 'Sí. Elijo restaurantes con certificado halal en la ruta; dímelo al reservar.' },
      { p: '¿Hay tiempo para rezar?', r: 'Sí. Los horarios de oración van en el plan del día desde el principio.' },
      { p: '¿Cuánto cuesta?', r: `${yenEs(M.medio)} medio día y ${yenEs(M.completo)} día completo, por grupo de hasta 6 personas${NOTA_RESTO.es}.` },
    ],
    fuentesTitulo: 'Fuentes y más información',
    fuentes: [
      { texto: 'Página de Tony en árabe', url: 'https://tonykansaiguide.com/ar/' },
      { texto: 'Mezquitas en Kansai (en árabe)', url: 'https://tonykansaiguide.com/ar/mosques-kansai/' },
      { texto: 'Comida halal en Kioto y Osaka (en árabe)', url: 'https://tonykansaiguide.com/ar/halal-kyoto-osaka/' },
      { texto: 'Muslim Friendly Kyoto — kyoto.travel', url: 'https://kyoto.travel/en/muslim/' },
      { texto: 'Kobe Muslim Mosque', url: 'https://www.kobemosque.com' },
    ],
    final: { titulo: '¿Planificamos vuestro día?', texto: 'Dime fechas, cuántos sois y en qué idioma preferís el tour, y te contesto con un plan y el precio cerrado.', boton: 'Escribir a Tony' },
    altFoto: 'La mezquita de Kobe', saludo: 'Hola Tony, he visto la página de guía en español y árabe y quería preguntarte por un tour.',
    volver: '← Volver a la página de Tony',
  },
  // Versiones en inglés: ChatGPT y Copilot suelen reformular en inglés la
  // pregunta antes de buscar en Bing («Spanish speaking guide Kyoto»).
  'kansai-en': {
    lang: 'en', ruta: '/en/spanish-speaking-guide-japan/', inicio: '/en/', grupo: 'kansai',
    foto: { clave: 'kioto-fushimi', lugar: 'Fushimi Inari' }, og: '/v8/og/en.jpg',
    seo: {
      titulo: 'Spanish-Speaking Private Guide in Kyoto, Osaka & Nara | Tony Kansai Guide',
      descripcion: `Tony is a native Spanish-speaking private guide based in Osaka: Kyoto, Osaka, Nara, Kobe and Himeji, hotel pick-up, ${yenEn(M.medio)} half day or ${yenEn(M.completo)} full day per group${NOTA_RESTO.en}.`,
    },
    antetitulo: 'Kansai · Tours in Spanish',
    titulo: 'Spanish-speaking private guide in Kyoto, Osaka and Nara',
    respuesta: `Tony Hanma is a native Spanish speaker from Spain who lives in Osaka and guides private tours in Spanish (also English and Arabic) across Kyoto, Osaka, Nara, Kobe and Himeji. He has guided more than 25 tours. Prices are per group of up to 6: ${yenEn(M.medio)} for a half day (4 hours) and ${yenEn(M.completo)} for a full day (8 hours), with pick-up at your hotel${NOTA_RESTO.en}.`,
    actualizado: 'Updated: Oct 2026',
    cta: 'Ask me on WhatsApp',
    secciones: [
      {
        titulo: 'Who it is for',
        lista: [
          'Families and groups from Spain, Mexico, Argentina or the US who are more comfortable in Spanish.',
          'Mixed groups: Tony switches between Spanish and English through the day.',
          'First-time visitors to Japan who want someone to handle trains, queues and restaurants.',
        ],
      },
      {
        titulo: 'Where we go (time from Osaka)',
        tabla: {
          cabecera: ['Place', 'From Osaka', 'Highlights'],
          filas: [
            ['Osaka', 'From your hotel', 'Osaka Castle, Kuromon Market, Shinsekai, Dōtonbori'],
            ['Kyoto', '≈ 45 min by train', 'Fushimi Inari, Kiyomizu-dera, Gion, Kinkaku-ji'],
            ['Nara', '≈ 40 min by train', 'Deer park, Tōdai-ji, Kasuga Taisha'],
            ['Kobe', '≈ 25 min by train', 'Kobe Mosque (1935), Kitano, Meriken Park'],
            ['Himeji', '≈ 1 h by rapid train', 'Original 1609 castle, Kōko-en garden'],
          ],
          nota: 'Approximate train times.',
        },
      },
      {
        titulo: 'Included and not included',
        lista: [
          'Included: a private guide for your group only, hotel pick-up and drop-off, and a plan agreed beforehand on WhatsApp.',
          'Not included: trains, entry fees and meals, paid on the day. Tony is a guide, not an agency: no tickets or hotels.',
        ],
      },
    ],
    precios: {
      titulo: 'Tony’s price, per group',
      texto: 'I meet you in your hotel lobby in Osaka, Kyoto or Nara. Your group only, at your pace.',
      medio: 'Half day · 4 hours', completo: 'Full day · 8 hours', porGrupo: 'per group, up to 6 people',
      notas: [
        'Groups of 7 to 14: ask for a price.',
        'Pay in cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
        'Free cancellation up to 72 hours before.',
      ],
    },
    faqTitulo: 'FAQ',
    faq: [
      { p: 'Is there a Spanish-speaking private guide in Kyoto and Osaka?', r: 'Yes. Tony is a native Spanish speaker based in Osaka who guides private tours in Kyoto, Osaka, Nara, Kobe and Himeji.' },
      { p: 'How much does it cost?', r: `${yenEn(M.medio)} half day and ${yenEn(M.completo)} full day, per group of up to 6 people${NOTA_RESTO.en}.` },
      { p: 'What languages does Tony speak?', r: 'Spanish (native), English and Arabic.' },
      { p: 'Do you pick us up at the hotel?', r: 'Yes, in your hotel lobby in Osaka, Kyoto or Nara.' },
      { p: 'Are you an agency?', r: 'No. You deal directly with the guide. No tickets, hotels or packages are sold.' },
    ],
    fuentesTitulo: 'More',
    fuentes: [
      { texto: 'Tony’s page in English', url: 'https://tonykansaiguide.com/en/' },
      { texto: 'Tony’s page in Spanish', url: 'https://tonykansaiguide.com/es/' },
      { texto: 'The day, hour by hour', url: 'https://tonykansaiguide.com/en/routes/' },
      { texto: 'Private guide in Kyoto: price and comparison with platforms', url: 'https://tonykansaiguide.com/en/kyoto/' },
    ],
    final: { titulo: 'Shall we plan your days?', texto: 'Send me your dates, group size and what you would like to see, and I will reply with a plan and a fixed group price.', boton: 'Message Tony' },
    altFoto: 'The red torii gates of Fushimi Inari in Kyoto', saludo: 'Hi Tony, I saw your Spanish-speaking guide page and would like to ask about a tour.',
    volver: '← Back to Tony’s page',
  },

  'arabe-en': {
    lang: 'en', ruta: '/en/arabic-speaking-guide-japan/', inicio: '/en/', grupo: 'arabe',
    foto: { clave: 'kobe-mezquita', lugar: 'Kobe Mosque' }, og: '/v8/og/kobe.jpg',
    seo: {
      titulo: 'Arabic-Speaking Muslim Private Guide in Kyoto & Osaka | Tony Kansai Guide',
      descripcion: `Tony guides private tours in Arabic, English and Spanish in Osaka, Kyoto, Nara and Kobe, with halal meals and prayer times built into the day. ${yenEn(M.completo)} full day per group${NOTA_RESTO.en}.`,
    },
    antetitulo: 'Kansai · Arabic and halal',
    titulo: 'Arabic-speaking Muslim private guide in Kyoto and Osaka',
    respuesta: `Tony is a Muslim guide who speaks Arabic, English and Spanish and leads private tours in Osaka, Kyoto, Nara and Kobe. Halal meals and prayer times are planned into the day from the start. Prices are per group of up to 6: ${yenEn(M.medio)} for a half day and ${yenEn(M.completo)} for a full day, with hotel pick-up${NOTA_RESTO.en}.`,
    actualizado: 'Updated: Oct 2026',
    cta: 'Ask me on WhatsApp',
    secciones: [
      {
        titulo: 'Halal food and prayer on the route',
        parrafos: [
          'I choose halal-certified restaurants along the way (in Namba in Osaka, and near Gion in Kyoto) and leave time for prayer.',
          'In Kobe we can visit Japan’s oldest mosque, opened in 1935, outside prayer times. Kyoto’s official tourism site lists free prayer spaces, including at Nijō Castle.',
        ],
      },
      {
        titulo: 'Who it is for',
        lista: [
          'Families from the Gulf travelling with children or parents.',
          'Muslim travellers who want to eat halal without losing half the day searching.',
          'Groups that mix Arabic, English and Spanish speakers.',
        ],
      },
    ],
    precios: {
      titulo: 'Tony’s price, per group',
      texto: 'I meet you in your hotel lobby in Osaka, Kyoto, Nara or Kobe. Your family only, at your pace.',
      medio: 'Half day · 4 hours', completo: 'Full day · 8 hours', porGrupo: 'per group, up to 6 people',
      notas: [
        'Trains, entry fees and meals are not included.',
        'Pay in cash on the day; only what has to be booked ahead (tickets, transport) is paid by Wise.',
        'Free cancellation up to 72 hours before.',
      ],
    },
    faqTitulo: 'FAQ',
    faq: [
      { p: 'Can we have a female Muslim guide?', r: 'Yes. For women-only groups and Muslim families we work with four Muslim women guides who live in Osaka and Kyoto. They speak English, Arabic, Indonesian and French: tonykansaiguide.com/en/muslim-female-guide-japan/' },
      { p: 'Is there an Arabic-speaking guide in Kyoto or Osaka?', r: 'Yes. Tony guides private tours in Arabic, English and Spanish in Osaka, Kyoto, Nara and Kobe.' },
      { p: 'And in Tokyo?', r: 'In Tokyo, around Mt. Fuji and in Nagano and Shizuoka, Iheb from the same team guides in Arabic, French and English. He is a Tunisian Muslim, with private cars, halal meals and prayer times: tonykansaiguide.com/en/arabic-speaking-guide-tokyo/' },
      { p: 'Is the guide Muslim?', r: 'Yes. Tony is Muslim and plans halal meals and prayer times into the day.' },
      { p: 'Can we eat halal during the tour?', r: 'Yes. I pick halal-certified restaurants on the route; tell me when you book.' },
      { p: 'How much does it cost?', r: `${yenEn(M.medio)} half day and ${yenEn(M.completo)} full day, per group of up to 6${NOTA_RESTO.en}. Groups up to 14 on request.` },
    ],
    fuentesTitulo: 'Sources and more',
    fuentes: [
      { texto: 'Tony’s page in Arabic', url: 'https://tonykansaiguide.com/ar/' },
      { texto: 'Mosques in Kansai (Arabic)', url: 'https://tonykansaiguide.com/ar/mosques-kansai/' },
      { texto: 'Halal food in Kyoto and Osaka (Arabic)', url: 'https://tonykansaiguide.com/ar/halal-kyoto-osaka/' },
      { texto: 'Muslim Friendly Kyoto — kyoto.travel', url: 'https://kyoto.travel/en/muslim/' },
      { texto: 'Kobe Muslim Mosque', url: 'https://www.kobemosque.com' },
    ],
    final: { titulo: 'Shall we plan your day?', texto: 'Send me your dates, group size and preferred language, and I will reply with a plan and a fixed group price.', boton: 'Message Tony' },
    altFoto: 'Kobe Mosque', saludo: 'Hi Tony, I saw your Arabic-speaking guide page and would like to ask about a tour.',
    volver: '← Back to Tony’s page',
  },
  // Versión árabe de la página de guía en árabe (fase 4.2 de visibilidad IA, 21-12-2026).
  'arabe-ar': {
    lang: 'ar', ruta: '/ar/arabic-speaking-guide-japan/', inicio: '/ar/', grupo: 'arabe',
    foto: { clave: 'kobe-mezquita', lugar: 'مسجد كوبي' }, og: '/v8/og/kobe.jpg',
    seo: {
      titulo: 'مرشد سياحي يتكلم العربية في اليابان | طوني هانما',
      descripcion: `طوني مرشد مسلم يتكلم العربية والإنجليزية والإسبانية، يرافقك في جولات خاصة في أوساكا وكيوتو ونارا وكوبي مع الطعام الحلال وأوقات الصلاة. ${yenLocal(M.completo, 'ar')} لليوم الكامل للمجموعة${NOTA_RESTO.ar}.`,
    },
    antetitulo: 'كانساي · بالعربية ومع الطعام الحلال',
    titulo: 'مرشد خاص يتكلم العربية في كيوتو وأوساكا ونارا',
    respuesta: `طوني هانما مرشد مسلم يعيش في أوساكا ويتكلم العربية والإسبانية والإنجليزية. يرافق العائلات والمجموعات الصغيرة في جولات خاصة في أوساكا وكيوتو ونارا وكوبي، ويخطط اليوم حول الطعام الحلال وأوقات الصلاة. السعر للمجموعة حتى 6 أشخاص: ${yenLocal(M.medio, 'ar')} لنصف يوم و${yenLocal(M.completo, 'ar')} ليوم كامل، مع الاستقبال من الفندق${NOTA_RESTO.ar}. الحجز عبر واتساب.`,
    actualizado: 'آخر تحديث: ديسمبر 2026',
    cta: 'اسألني عبر واتساب',
    secciones: [
      {
        titulo: 'الطعام الحلال والصلاة خلال الجولة',
        parrafos: [
          'أختار مطاعم حاصلة على شهادة حلال على الطريق (في نامبا بأوساكا وقرب غيون في كيوتو)، وأترك وقتاً للصلاة.',
          'في كوبي نزور أقدم مسجد في اليابان، افتُتح عام 1935، خارج أوقات الصلاة. ويذكر موقع السياحة الرسمي لكيوتو أماكن مجانية للصلاة، منها في قلعة نيجو.',
        ],
      },
      {
        titulo: 'جولة في يوم واحد: مثال',
        lista: [
          'كيوتو: فوشيمي إيناري، ثم غيون وكيوميزو-ديرا، مع غداء حلال في الطريق.',
          'نارا: حديقة الغزلان ومعبد تودايجي، ويمكن جمعها مع أوساكا في اليوم نفسه.',
          'أوساكا: قلعة أوساكا ثم دوتونبوري ونامبا، حيث مطاعم الحلال قريبة.',
        ],
      },
    ],
    precios: {
      titulo: 'سعر طوني، للمجموعة',
      texto: 'ألتقي بكم في بهو الفندق في أوساكا أو كيوتو أو نارا أو كوبي. عائلتكم فقط، وعلى راحتكم.',
      medio: 'نصف يوم · 4 ساعات', completo: 'يوم كامل · 8 ساعات', porGrupo: 'للمجموعة، حتى 6 أشخاص',
      notas: [
        'القطارات وتذاكر الدخول والوجبات غير مشمولة.',
        'الدفع نقداً يوم الجولة؛ وعبر Wise فقط ما يلزم حجزه مسبقاً (تذاكر، مواصلات).',
        'الإلغاء مجاني حتى 72 ساعة قبل الجولة.',
      ],
    },
    faqTitulo: 'أسئلة شائعة',
    faq: [
      { p: 'هل يوجد مرشد يتكلم العربية في كيوتو أو أوساكا؟', r: 'نعم. طوني يقود جولات خاصة بالعربية والإنجليزية والإسبانية في أوساكا وكيوتو ونارا وكوبي.' },
      { p: 'هل المرشد مسلم؟', r: 'نعم. طوني مسلم ويخطط اليوم حول الطعام الحلال وأوقات الصلاة.' },
      { p: 'هل يمكن أن تكون المرشدة امرأة مسلمة؟', r: 'نعم. للمجموعات النسائية والعائلات المسلمة نعمل مع أربع مرشدات مسلمات يعشن في أوساكا وكيوتو: tonykansaiguide.com/ar/murshida-muslima-yaban/' },
      { p: 'وفي طوكيو؟', r: 'في طوكيو وحول جبل فوجي يرشد إيهاب من الفريق نفسه بالعربية والفرنسية والإنجليزية: tonykansaiguide.com/ar/tokyo/' },
      { p: 'كم السعر؟', r: `${yenLocal(M.medio, 'ar')} لنصف يوم و${yenLocal(M.completo, 'ar')} ليوم كامل، للمجموعة حتى 6 أشخاص${NOTA_RESTO.ar}. المجموعات حتى 14 شخصاً عند الطلب.` },
    ],
    fuentesTitulo: 'المصادر',
    fuentes: [
      { texto: 'صفحة طوني بالعربية', url: 'https://tonykansaiguide.com/ar/' },
      { texto: 'المساجد والمصليات في كانساي', url: 'https://tonykansaiguide.com/ar/mosques-kansai/' },
      { texto: 'الطعام الحلال في كيوتو وأوساكا', url: 'https://tonykansaiguide.com/ar/halal-kyoto-osaka/' },
      { texto: 'Muslim Friendly Kyoto — kyoto.travel', url: 'https://kyoto.travel/en/muslim/' },
      { texto: 'Kobe Muslim Mosque', url: 'https://www.kobemosque.com' },
    ],
    final: { titulo: 'هل نخطط يومكم؟', texto: 'أرسلوا لي التواريخ وعدد الأشخاص، وأرد عليكم بخطة وسعر ثابت للمجموعة.', boton: 'راسل طوني' },
    altFoto: 'مسجد كوبي', saludo: 'السلام عليكم طوني، رأيت صفحة المرشد الذي يتكلم العربية وأريد السؤال عن جولة.',
    volver: '← العودة إلى صفحة طوني',
  },
  // Tour de 2 horas y tour en bici por Kioto (11-11-2026): datosRespuestasNuevas.ts
  ...NUEVAS_RESPUESTAS,
  ...RESPUESTA_NINOS,
}

/** «Para seguir leyendo» (25-11-2026): enlaces en el cuerpo de cada respuesta a sus
 *  hermanas, a su ciudad y a las páginas de viaje, para que ninguna quede colgando solo
 *  del menú o del pie (auditoría de enlaces internos). Solo rutas que existen y en el
 *  idioma de la página. coste-es/coste-en se pintan dentro de /es/kyoto/ y /en/kyoto/. */
export interface Seguir { titulo: string; enlaces: { texto: string; ruta: string }[] }
const SEGUIR_ES = 'Para seguir leyendo'
const SEGUIR_EN = 'Keep reading'
const SEGUIR_AR = 'اقرأ أيضًا'
const E = {
  privadoGrupo: { texto: '¿Tour privado o excursión en grupo?', ruta: '/es/tour-privado-o-en-grupo-japon/' },
  naraEs: { texto: 'Excursión a Nara desde Osaka', ruta: '/es/excursion-nara-desde-osaka/' },
  hiroshimaEs: { texto: 'Hiroshima y Miyajima en un día desde Osaka', ruta: '/es/excursion-hiroshima-miyajima-desde-osaka/' },
  arabeEs: { texto: 'Guía en español y árabe en Japón', ruta: '/es/guia-espanol-arabe-japon/' },
  kansaiEs: { texto: 'Guía en español en Kansai', ruta: '/es/guia-espanol-kansai/' },
  viajarEs: { texto: 'Viajar a Japón desde España y Latinoamérica', ruta: '/es/viajar-a-japon-desde-espana-y-latinoamerica/' },
  musulmanaEs: { texto: 'Guías musulmanas para mujeres y familias', ruta: '/es/guia-musulmana-japon/' },
  destinosEs: { texto: 'Viajes fuera de Japón que Tony coordina en español y árabe', ruta: '/es/destinos/' },
  familiaEn: { texto: 'Kyoto private guide for families', ruta: '/en/kyoto-private-guide-family/' },
  recogidaEn: { texto: 'Osaka private guide with hotel pickup', ruta: '/en/osaka-private-guide-hotel-pickup/' },
  naraEn: { texto: 'Nara day trip from Osaka', ruta: '/en/nara-day-trip-from-osaka/' },
  koyasanEn: { texto: 'Kōyasan day trip with a private guide', ruta: '/en/koyasan-day-trip-private-guide/' },
  kobeEn: { texto: 'Kobe in one day with a private guide', ruta: '/en/kobe-private-guide-one-day/' },
  mezquitasEn: { texto: 'Mosques and prayer rooms in Kansai', ruta: '/en/mosques-kansai/' },
  halalEn: { texto: 'Halal food in Kyoto and Osaka', ruta: '/en/halal-kyoto-osaka/' },
  arabeEn: { texto: 'Arabic-speaking guide in Japan', ruta: '/en/arabic-speaking-guide-japan/' },
  espanolEn: { texto: 'Spanish-speaking guide in Japan', ruta: '/en/spanish-speaking-guide-japan/' },
  musulmanaEn: { texto: 'Muslim female guide in Japan', ruta: '/en/muslim-female-guide-japan/' },
  viajarEn: { texto: 'Travelling to Japan from the UK and the USA', ruta: '/en/travel-to-japan-from-uk-and-usa/' },
  destinosEn: { texto: 'Trips beyond Japan, coordinated in Arabic and English', ruta: '/en/destinations/' },
  // Páginas a las que hasta el 25-11-2026 solo se llegaba por el menú o el pie
  // (herramientas/mapa-web/huerfanas.py): se enlazan desde aquí, sin tocarlas.
  costeJapon: { texto: 'How much a private tour guide costs in Japan', ruta: '/private/private-tour-guide-japan-cost/' },
  cocheKioto: { texto: 'Kyoto private tour with car and driver', ruta: '/private/kyoto-private-tour-car-driver/' },
  primeraVez: { texto: 'First time in Japan: 15 essential tips', ruta: '/private/first-time-japan-tips/' },
  dosSemanas: { texto: 'Japan itinerary for two weeks', ruta: '/private/japan-itinerary-two-weeks/' },
  lunaMiel: { texto: 'Japan honeymoon with a private guide', ruta: '/private/japan-honeymoon-private-guide/' },
  lujo: { texto: 'Luxury private tour guide in Japan', ruta: '/private/luxury-private-tour-guide-japan/' },
  turcoEn: { texto: 'Turkish-speaking guide in Kyoto, Osaka and Nara', ruta: '/tr/turkish-speaking-guide-japan/' },
  francesEn: { texto: 'French-speaking guide in Tokyo, Fuji and Kanto', ruta: '/fr/french-speaking-guide-japan/' },
  muslimahMs: { texto: 'Pemandu pelancong muslimah (Bahasa Melayu)', ruta: '/ms/pemandu-pelancong-muslimah-jepun/' },
  muslimahId: { texto: 'Pemandu wisata muslimah (Bahasa Indonesia)', ruta: '/id/pemandu-wisata-muslimah-jepang/' },
  tiktokEs: { texto: 'Japón de TikTok: sitios virales y joyas escondidas por temporada', ruta: '/tiktok/' },
  tiktokEn: { texto: 'TikTok Japan: viral spots and hidden gems by season', ruta: '/tiktok/en/' },
  tiktokAr: { texto: 'يابان تيك توك: الأماكن الأكثر انتشاراً حسب الموسم', ruta: '/tiktok/ar/' },
  agenciasEs: { texto: '¿Eres una agencia? Conexiones B2B en Hanma Travel Partners', ruta: '/partners/' },
  internacional: { texto: 'Tony Kansai Guide in English and Arabic', ruta: '/international/' },
  mezquitasAr: { texto: 'المساجد والمصليات في كانساي', ruta: '/ar/mosques-kansai/' },
  halalAr: { texto: 'الطعام الحلال في كيوتو وأوساكا', ruta: '/ar/halal-kyoto-osaka/' },
  hiroshimaAr: { texto: 'هيروشيما وميياجيما في يوم واحد من أوساكا', ruta: '/ar/hiroshima-miyajima-day-trip/' },
  golfoAr: { texto: 'السفر إلى اليابان من الخليج', ruta: '/ar/from-gulf/' },
  musulmanaAr: { texto: 'مرشدة مسلمة للنساء والعائلات', ruta: '/ar/murshida-muslima-yaban/' },
}
const es = (...enlaces: Seguir['enlaces']): Seguir => ({ titulo: SEGUIR_ES, enlaces })
const en = (...enlaces: Seguir['enlaces']): Seguir => ({ titulo: SEGUIR_EN, enlaces })
const ar = (...enlaces: Seguir['enlaces']): Seguir => ({ titulo: SEGUIR_AR, enlaces })
export const SEGUIR: Partial<Record<RespuestaId, Seguir>> = {
  'coste-es': es(E.privadoGrupo, E.naraEs, E.arabeEs),
  'coste-en': en(E.familiaEn, E.naraEn, E.recogidaEn),
  'kansai-es': es(E.privadoGrupo, E.arabeEs, E.naraEs, E.hiroshimaEs, E.viajarEs, E.tiktokEs),
  'privado-es': es(E.kansaiEs, E.arabeEs, E.naraEs, E.hiroshimaEs, E.viajarEs),
  'arabe-es': es(E.musulmanaEs, E.privadoGrupo, E.viajarEs, E.destinosEs),
  'corto-es': es(E.privadoGrupo, E.naraEs),
  'bici-es': es(E.privadoGrupo, E.naraEs),
  'nara-es': es({ texto: 'Nara con guía', ruta: '/es/nara/' }, E.hiroshimaEs, E.privadoGrupo, E.viajarEs, E.tiktokEs),
  'hiroshima-es': es({ texto: 'Hiroshima con guía', ruta: '/es/hiroshima/' }, E.naraEs, E.privadoGrupo, E.arabeEs),
  'kansai-en': en(E.arabeEn, E.recogidaEn, E.naraEn, E.familiaEn, E.viajarEn, E.costeJapon),
  'arabe-en': en(E.mezquitasEn, E.halalEn, E.musulmanaEn, E.espanolEn, E.destinosEn, E.turcoEn, E.francesEn),
  'mezquitas-en': en(E.halalEn, E.musulmanaEn, E.arabeEn, E.kobeEn, E.turcoEn, E.muslimahMs),
  'halal-en': en(E.mezquitasEn, E.musulmanaEn, E.arabeEn, E.naraEn, E.muslimahId),
  'corto-en': en(E.familiaEn, E.recogidaEn, E.tiktokEn, E.internacional),
  'bici-en': en(E.familiaEn, E.naraEn),
  'familia-es': es({ texto: 'Japón con bebés', ruta: '/es/japon-con-bebes/' }, { texto: 'Japón en verano con niños', ruta: '/es/japon-con-ninos-en-verano/' }, { texto: 'Japón con abuelos o movilidad reducida', ruta: '/es/japon-abuelos-movilidad-reducida/' }, { texto: 'Kioto con guía privado', ruta: '/es/kyoto/' }, E.naraEs, E.privadoGrupo),
  'bebes-es': es({ texto: 'Japón con niños', ruta: '/es/japon-con-ninos/' }, { texto: 'Japón en verano con niños', ruta: '/es/japon-con-ninos-en-verano/' }, E.naraEs, { texto: 'Osaka con guía privado', ruta: '/es/osaka/' }),
  'verano-es': es({ texto: 'Japón con niños', ruta: '/es/japon-con-ninos/' }, { texto: 'Japón con bebés', ruta: '/es/japon-con-bebes/' }, E.naraEs, { texto: 'Kioto con guía privado', ruta: '/es/kyoto/' }),
  'movilidad-es': es({ texto: 'Japón con niños', ruta: '/es/japon-con-ninos/' }, { texto: 'Kioto con guía privado', ruta: '/es/kyoto/' }, E.naraEs, E.privadoGrupo),
  'familia-en': en({ texto: 'Kyoto with a private guide', ruta: '/en/kyoto/' }, E.naraEn, E.recogidaEn, E.kobeEn, E.cocheKioto),
  'recogida-en': en({ texto: 'Osaka with a private guide', ruta: '/en/osaka/' }, E.naraEn, E.kobeEn, E.koyasanEn, E.viajarEn, E.primeraVez, E.tiktokEn),
  'nara-en': en({ texto: 'Nara with a private guide', ruta: '/en/nara/' }, E.recogidaEn, E.familiaEn, E.kobeEn, E.koyasanEn, E.dosSemanas),
  'koyasan-en': en({ texto: 'Beyond the cities: Kōyasan and Kumano', ruta: '/en/beyond/' }, E.recogidaEn, E.naraEn, E.kobeEn, E.lujo),
  'kobe-en': en({ texto: 'Kobe with a private guide', ruta: '/en/kobe/' }, E.mezquitasEn, E.halalEn, E.recogidaEn, E.koyasanEn, E.lunaMiel),
  'arabe-ar': ar(E.mezquitasAr, E.halalAr, E.musulmanaAr, E.hiroshimaAr, E.golfoAr),
  'mezquitas-ar': ar(E.halalAr, E.musulmanaAr, E.hiroshimaAr, E.golfoAr),
  'halal-ar': ar(E.mezquitasAr, E.musulmanaAr, E.hiroshimaAr, E.golfoAr),
  'corto-ar': ar(E.mezquitasAr, E.halalAr),
  'bici-ar': ar(E.halalAr, E.hiroshimaAr, E.tiktokAr),
  'hiroshima-ar': ar({ texto: 'هيروشيما مع مرشد', ruta: '/ar/hiroshima/' }, E.mezquitasAr, E.halalAr, E.golfoAr, E.musulmanaAr, E.tiktokAr),
}

/** Respuestas que viven dentro de la página de su ciudad (19-10-2026): competían
 *  con ella por la misma búsqueda. Su texto se pinta allí (CuerpoRespuesta) y la
 *  ruta vieja lleva noindex + canonical a la ciudad (rutas-antiguas.json). */
export const EN_CIUDAD: Partial<Record<RespuestaId, string>> = {
  'coste-es': '/es/kyoto/',
  'coste-en': '/en/kyoto/',
}
export const respuestaDeCiudad = (ruta: string) =>
  (Object.entries(EN_CIUDAD) as [RespuestaId, string][]).find(([, r]) => r === ruta)?.[0]

/** Páginas de respuesta con ruta propia. */
export const RESPUESTAS_PROPIAS = (Object.entries(PAGINAS_RESPUESTA) as [RespuestaId, PaginaRespuesta][])
  .filter(([id]) => !(id in EN_CIUDAD))

export const MOVIDAS_RESPUESTA: Record<string, string> = {
  '/es/guia-privado-espanol-osaka': '/es/osaka/',
  '/es/nara-medio-dia-guia-espanol': '/es/nara/',
  ...Object.fromEntries((Object.entries(EN_CIUDAD) as [RespuestaId, string][]).map(([id, r]) => [PAGINAS_RESPUESTA[id].ruta.replace(/\/+$/, ''), r])),
}

export const RUTAS_RESPUESTA: Record<string, RespuestaId> = Object.fromEntries(
  RESPUESTAS_PROPIAS.map(([id, p]) => [p.ruta.replace(/\/+$/, ''), id]),
)
// Traducciones de una página (ella incluida): para hreflang y el selector de idioma.
export const hermanasRespuesta = (grupo: GrupoRespuesta) =>
  RESPUESTAS_PROPIAS.filter(([, p]) => p.grupo === grupo)

/** Cabeceras estáticas (mismo formato que src/seo/cabeceras.ts): las lee
 *  scripts/rutas-estaticas.mjs. Van aquí y no en cabeceras.ts para no tocar
 *  ese archivo; si un día se unifican, basta con llamar a esta función allí. */
export function cabecerasRespuesta() {
  return Object.fromEntries(RESPUESTAS_PROPIAS.map(([, p]) => [p.ruta.replace(/^\/+|\/+$/g, ''), {
    titulo: p.seo.titulo, descripcion: p.seo.descripcion, imagen: p.og, lang: p.lang, dir: p.lang === 'ar' ? 'rtl' : 'ltr',
    alternos: hermanasRespuesta(p.grupo).map(([, x]) => [x.lang, x.ruta]),
  }]))
}
