// Página «VIAJE CÓMODO» (ES / EN / AR), HTML estático y solo texto para Google
// y las IAs. El mismo tour privado de Tony, con coche de puerta a puerta, rutas
// sin cuestas ni escaleras innecesarias y pausas para sentarse.
//
// Reglas (14-11-2026, ~/Documents/Guias/mayores-movilidad/paquete-viaje-comodo.md):
//   · Tono: «cómodo, a vuestro ritmo». NUNCA «discapacidad» ni beneficios para
//     la salud.
//   · SIN PRECIOS (11-12-2026, decisión de Tony): el coche no tiene precio fijo.
//     Tony confirma el precio por WhatsApp según fecha, grupo y ruta. Nunca costes,
//     márgenes ni nombres de proveedores.
//   · Texto halal: sin alcohol.
//
// Uso: node scripts/viaje-comodo.mjs → public/es/viaje-comodo/, public/en/comfortable-tours/, public/ar/comfortable-tours/
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { navHTML, pieHTML, menuCSS } from './menu-estatico.mjs'
import { equipoHTML, equipoCSS } from './equipo-estatico.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { WA_TONY } = await import('../src/v7/contenido.ts')

const BASE = 'https://tonykansaiguide.com'
const LANGS = ['es', 'en', 'ar']
const RUTA = { es: '/es/viaje-comodo/', en: '/en/comfortable-tours/', ar: '/ar/comfortable-tours/' }
const PRECIOS = { es: '/es/precios/', en: '/en/prices/', ar: '/ar/prices/' }
const HOY = new Date().toISOString().slice(0, 10)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const PAQUETES = [
  { id: 'kioto', horas: 8 },
  { id: 'nara', horas: 8 },
  { id: 'osaka', horas: 4 },
]

// Extras opcionales (sin precio: se confirman por WhatsApp).
const EXTRAS = ['rickshaw30', 'rickshaw60', 'silla', 'exo', 'maletas', 'traductor', 'jr']

const T = {
  es: {
    title: 'Viaje cómodo por Kioto, Nara y Osaka: coche privado y guía, a vuestro ritmo | Tony Kansai Guide',
    ceja: 'Tour privado sin prisas · para grupos de hasta 6',
    h1: 'Viaje cómodo por Kioto, Nara y Osaka',
    respuesta: 'Para quien quiere ver lo mejor de Japón sin cansarse: coche privado de puerta a puerta, rutas sin cuestas ni escaleras innecesarias, paradas para sentarse y un guía en español que va a vuestro ritmo. Si os apetece, un rickshaw para subir las calles de Kioto o una silla eléctrica que os llevamos al hotel. Todo explicado de antemano: lo que incluye, lo que no y los posibles extras. Tony os confirma el precio por WhatsApp según la fecha y la ruta.',
    indice: 'Paquetes', porGrupo: 'por grupo de hasta 6', horas: (h) => `${h} h`,
    reservar: 'Pedir este paquete por WhatsApp', msg: (n) => `Hola, Tony. Me interesa el paquete «${n}» de la página de viaje cómodo.`,
    p: {
      kioto: { n: 'Kioto cómodo', d: 'Jornada completa · coche incluido', pasos: [
        'Recogida en vuestro hotel de Kioto u Osaka en un monovolumen amplio.',
        'Kinkaku-ji, el Pabellón Dorado: el coche os deja en la puerta, el camino hasta el pabellón se puede hacer en silla de ruedas y allí prestan sillas sin reserva.',
        'Fushimi Inari: solo las primeras puertas, sin subir la montaña (de 30 a 40 minutos por terreno llano).',
        'Comida sentados con calma (halal o vegetariana si lo pedís).',
        'Kiyomizu-dera: el coche sube hasta arriba, sin la cuesta de diez minutos, y se recorre la parte llana.',
        'Si os apetece, bajada por Sannenzaka y Ninenzaka en rickshaw (extra opcional).',
        'Vuelta al hotel.',
      ] },
      nara: { n: 'Nara y el castillo de Osaka', d: 'Jornada completa · coche incluido', pasos: [
        'Recogida en vuestro hotel de Osaka.',
        'Castillo de Osaka sin cuestas: trenecito por el parque, paseo en barco por el foso y ascensor dentro de la torre.',
        'Nara: el coche llega cerca del Tōdai-ji. Tōdai-ji y los ciervos por la parte llana; el Nigatsudō solo si os encontráis con ganas, porque tiene escaleras.',
        'Vuelta al hotel.',
      ] },
      osaka: { n: 'Osaka tranquila', d: 'Media jornada · taxi incluido', pasos: [
        'Castillo de Osaka con trenecito, barco por el foso y ascensor.',
        'Paseo en barco por el río: unos 40 minutos sentados (billete aparte).',
        'Dotonbori a ritmo tranquilo y vuelta en taxi.',
      ], nota: 'Si alguien va en silla de ruedas, usamos un taxi adaptado; Tony os confirma el precio.' },
    },
    extrasH: 'Extras para cualquier paquete', extrasP: 'Se añaden al paquete solo si los pedís. Os los reservamos nosotros y Tony os confirma el precio.',
    extraCol: 'Extra', precioCol: 'Precio', gratis: 'Gratis (lo pedimos nosotros)',
    x: {
      rickshaw30: ['Rickshaw 30 minutos (2 personas, Arashiyama o Higashiyama)', ''],
      rickshaw60: ['Rickshaw 60 minutos (2 personas)', ''],
      silla: ['Silla de ruedas eléctrica en Kioto, entregada en el hotel', ''],
      exo: ['Exoesqueleto ligero para pasear, 60 minutos en el castillo de Osaka', 'por persona'],
      maletas: ['Envío de maletas al hotel', 'por maleta'],
      traductor: ['Traductor de bolsillo para el día', ''],
      jr: ['Asistencia del personal de JR en las estaciones', ''],
    },
    incH: 'Qué incluye y qué no',
    inc: [
      ['Incluido', 'Guía privado, coche con conductor, gasolina, peajes y parking.'],
      ['No incluido', 'Entradas, comidas y los extras opcionales.'],
      ['Si queréis alargar', 'Se puede ampliar la hora del coche; se paga en efectivo al conductor.'],
    ],
    consulta: 'Precio a confirmar por WhatsApp', actualizado: 'Tony os confirma la ruta y el precio antes de reservar.',
    ctaH: '¿Os apetece un día así?', ctaP: 'Decidme fechas, cuántos sois y qué paquete os gusta, y os contesto con la ruta y el precio.', ctaB: 'Escribir por WhatsApp',
    msgGeneral: 'Hola, Tony. Vengo de la página de viaje cómodo.',
    nav: { etiqueta: 'Secciones', abrir: 'Abrir menú', g1: 'Paquetes', g2: 'Tours', g3: 'Más', cta: 'WhatsApp', tours: [['Todos los precios', PRECIOS.es], ['Rutas por ciudad', '/es/rutas/'], ['Tour de 2 horas en Kioto', '/es/guia-privado-kioto-2-horas/']], mas: [['Página de Tony', '/es/'], ['Ventajas para tu viaje', '/es/ventajas/']] },
    extrasNav: 'Extras', incNav: 'Qué incluye',
    pie: { intro: 'Tony Hanma es guía privado en español, inglés y árabe en Kansai. Precios por grupo; entradas y comidas aparte.', c1: 'Tours', c2: 'Contacto', act: 'Actualizado', mas: 'Ver todo' },
  },
  en: {
    title: 'Comfortable tours of Kyoto, Nara and Osaka: private car and guide, at your own pace | Tony Kansai Guide',
    ceja: 'Unhurried private tour · for groups of up to 6',
    h1: 'Comfortable tours of Kyoto, Nara and Osaka',
    respuesta: 'For anyone who wants to see the best of Japan without wearing themselves out: a private car from door to door, routes without hills or unnecessary stairs, stops to sit down and a guide in English who goes at your pace. If you like, a rickshaw up the streets of Kyoto or an electric wheelchair delivered to your hotel. Everything explained in advance: what is included, what is not and the possible extras. Tony confirms the price on WhatsApp according to the date and route.',
    indice: 'Packages', porGrupo: 'per group of up to 6', horas: (h) => `${h} h`,
    reservar: 'Ask for this package on WhatsApp', msg: (n) => `Hi Tony, I’m interested in the “${n}” package from the comfortable tours page.`,
    p: {
      kioto: { n: 'Comfortable Kyoto', d: 'Full day · car included', pasos: [
        'Pick-up at your hotel in Kyoto or Osaka in a spacious minivan.',
        'Kinkaku-ji, the Golden Pavilion: the car drops you at the gate, the path to the pavilion is wheelchair-friendly and wheelchairs are lent on site without booking.',
        'Fushimi Inari: just the first gates, without climbing the mountain (30 to 40 minutes on flat ground).',
        'A sit-down lunch with no rush (halal or vegetarian on request).',
        'Kiyomizu-dera: the car drives all the way up, skipping the ten-minute slope, and you explore the flat area.',
        'If you like, ride down Sannenzaka and Ninenzaka by rickshaw (optional extra).',
        'Back to your hotel.',
      ] },
      nara: { n: 'Nara and Osaka Castle', d: 'Full day · car included', pasos: [
        'Pick-up at your hotel in Osaka.',
        'Osaka Castle without the slopes: a little road train through the park, a boat ride around the moat and the lift inside the keep.',
        'Nara: the car gets close to Tōdai-ji. Tōdai-ji and the deer along the flat side; Nigatsudō only if you feel like it, as it has stairs.',
        'Back to your hotel.',
      ] },
      osaka: { n: 'Easygoing Osaka', d: 'Half day · taxi included', pasos: [
        'Osaka Castle with the road train, the moat boat and the lift.',
        'A boat ride along the river: about 40 minutes seated (ticket extra).',
        'Dotonbori at a gentle pace, then back by taxi.',
      ], nota: 'If someone uses a wheelchair, we book a wheelchair-accessible taxi; Tony confirms the price.' },
    },
    extrasH: 'Extras for any package', extrasP: 'Added to the package only if you ask for them. We book them for you and Tony confirms the price.',
    extraCol: 'Extra', precioCol: 'Price', gratis: 'Free (we request it for you)',
    x: {
      rickshaw30: ['Rickshaw, 30 minutes (2 people, Arashiyama or Higashiyama)', ''],
      rickshaw60: ['Rickshaw, 60 minutes (2 people)', ''],
      silla: ['Electric wheelchair in Kyoto, delivered to your hotel', ''],
      exo: ['Lightweight walking exoskeleton, 60 minutes at Osaka Castle', 'per person'],
      maletas: ['Luggage forwarding to your hotel', 'per suitcase'],
      traductor: ['Pocket translator for the day', ''],
      jr: ['Assistance from JR station staff', ''],
    },
    incH: 'What is included and what is not',
    inc: [
      ['Included', 'Private guide, car with driver, fuel, tolls and parking.'],
      ['Not included', 'Entrance tickets, meals and the optional extras.'],
      ['Want more time?', 'The car hour can be extended; it is paid in cash to the driver.'],
    ],
    consulta: 'Price confirmed on WhatsApp', actualizado: 'Tony confirms the route and the price before you book.',
    ctaH: 'Does a day like this sound good?', ctaP: 'Tell me your dates, group size and which package you like, and I’ll reply with the route and the price.', ctaB: 'Message on WhatsApp',
    msgGeneral: 'Hi Tony, I’m coming from the comfortable tours page.',
    nav: { etiqueta: 'Sections', abrir: 'Open menu', g1: 'Packages', g2: 'Tours', g3: 'More', cta: 'WhatsApp', tours: [['All prices', PRECIOS.en], ['Routes by city', '/en/routes/'], ['2-hour Kyoto tour', '/en/kyoto-private-guide-2-hours/']], mas: [['Tony’s page', '/en/'], ['Perks for your trip', '/en/perks/']] },
    extrasNav: 'Extras', incNav: 'What’s included',
    pie: { intro: 'Tony Hanma is a private guide in English, Spanish and Arabic in Kansai. Prices per group; tickets and meals extra.', c1: 'Tours', c2: 'Contact', act: 'Updated', mas: 'See all' },
  },
  ar: {
    title: 'رحلة مريحة في كيوتو ونارا وأوساكا: سيارة خاصة ومرشد، على راحتكم | Tony Kansai Guide',
    ceja: 'جولة خاصة بلا استعجال · للمجموعات حتى 6 أشخاص',
    h1: 'رحلة مريحة في كيوتو ونارا وأوساكا',
    respuesta: 'لمن يريد أن يرى أجمل ما في اليابان دون أن يُرهق نفسه: سيارة خاصة من الباب إلى الباب، ومسارات بلا منحدرات ولا درجات لا داعي لها، ووقفات للجلوس، ومرشد يتحدث العربية يمشي على إيقاعكم. وإن رغبتم، عربة ريكشا لصعود شوارع كيوتو أو كرسي متحرك كهربائي نوصله إلى فندقكم. كل شيء موضّح مسبقًا: ما تشمله الجولة وما لا تشمله والإضافات الممكنة. ويؤكّد لكم طوني السعر عبر واتساب بحسب التاريخ والمسار.',
    indice: 'الباقات', porGrupo: 'للمجموعة حتى 6 أشخاص', horas: (h) => `${h} ساعات`,
    reservar: 'اطلب هذه الباقة عبر واتساب', msg: (n) => `مرحبًا طوني، أنا مهتم بباقة «${n}» من صفحة الرحلة المريحة.`,
    p: {
      kioto: { n: 'كيوتو براحة', d: 'يوم كامل · السيارة مشمولة', pasos: [
        'الاستقبال من فندقكم في كيوتو أو أوساكا بسيارة عائلية واسعة.',
        'كينكاكو-جي، الجناح الذهبي: تنزلون من السيارة عند البوابة، والطريق إلى الجناح مناسب للكرسي المتحرك، ويُعيرون الكراسي هناك دون حجز مسبق.',
        'فوشيمي إيناري: البوابات الأولى فقط دون صعود الجبل (30 إلى 40 دقيقة على أرض مستوية).',
        'غداء على مهل وأنتم جالسون (حلال أو نباتي عند الطلب).',
        'كيوميزو-ديرا: تصعد السيارة حتى الأعلى فتتجنّبون المنحدر الذي يستغرق عشر دقائق، ونتجوّل في الجزء المستوي.',
        'وإن رغبتم، النزول عبر سانينزاكا ونينينزاكا بعربة ريكشا (إضافة اختيارية).',
        'العودة إلى الفندق.',
      ] },
      nara: { n: 'نارا وقلعة أوساكا', d: 'يوم كامل · السيارة مشمولة', pasos: [
        'الاستقبال من فندقكم في أوساكا.',
        'قلعة أوساكا بلا منحدرات: قطار صغير داخل الحديقة، وجولة بالقارب حول الخندق، والمصعد داخل البرج.',
        'نارا: تقترب السيارة من معبد تودائي-جي. تودائي-جي والغزلان من الجهة المستوية، ونيغاتسودو فقط إن رغبتم، لأن فيه درجات.',
        'العودة إلى الفندق.',
      ] },
      osaka: { n: 'أوساكا بهدوء', d: 'نصف يوم · سيارة الأجرة مشمولة', pasos: [
        'قلعة أوساكا بالقطار الصغير وقارب الخندق والمصعد.',
        'جولة بالقارب على النهر: نحو 40 دقيقة جلوسًا (التذكرة على حدة).',
        'دوتونبوري على مهل، ثم العودة بسيارة الأجرة.',
      ], nota: 'إن كان أحدكم يستخدم كرسيًا متحركًا، نحجز سيارة أجرة مجهّزة له، ويؤكّد لكم طوني السعر.' },
    },
    extrasH: 'إضافات لأي باقة', extrasP: 'تُضاف إلى الباقة فقط إن طلبتموها، ونحن نحجزها لكم ويؤكّد لكم طوني السعر.',
    extraCol: 'الإضافة', precioCol: 'السعر', gratis: 'مجانًا (نطلبها نحن لكم)',
    x: {
      rickshaw30: ['عربة ريكشا 30 دقيقة (شخصان، أراشيياما أو هيغاشيياما)', ''],
      rickshaw60: ['عربة ريكشا 60 دقيقة (شخصان)', ''],
      silla: ['كرسي متحرك كهربائي في كيوتو، يُسلَّم في الفندق', ''],
      exo: ['هيكل خارجي خفيف للمشي، 60 دقيقة في قلعة أوساكا', 'للشخص'],
      maletas: ['نقل الحقائب إلى الفندق', 'للحقيبة'],
      traductor: ['جهاز ترجمة جيبي لليوم', ''],
      jr: ['مساعدة موظفي JR في المحطات', ''],
    },
    incH: 'ما يشمله السعر وما لا يشمله',
    inc: [
      ['مشمول', 'مرشد خاص، وسيارة مع سائق، والوقود، ورسوم الطرق، والمواقف.'],
      ['غير مشمول', 'تذاكر الدخول والوجبات والإضافات الاختيارية.'],
      ['إن أردتم وقتًا أطول', 'يمكن تمديد ساعات السيارة، ويُدفع ذلك نقدًا للسائق.'],
    ],
    consulta: 'السعر يُؤكَّد عبر واتساب', actualizado: 'يؤكّد لكم طوني المسار والسعر قبل الحجز.',
    ctaH: 'هل يناسبكم يوم كهذا؟', ctaP: 'أخبروني بالتواريخ وعددكم والباقة التي تعجبكم، وأردّ عليكم بالمسار والسعر.', ctaB: 'راسلني على واتساب',
    msgGeneral: 'مرحبًا طوني، جئت من صفحة الرحلة المريحة.',
    nav: { etiqueta: 'الأقسام', abrir: 'افتح القائمة', g1: 'الباقات', g2: 'الجولات', g3: 'المزيد', cta: 'واتساب', tours: [['كل الأسعار', PRECIOS.ar], ['المسارات حسب المدينة', '/ar/routes/'], ['جولة ساعتين في كيوتو', '/ar/kyoto-private-guide-2-hours/']], mas: [['صفحة طوني', '/ar/'], ['مزايا لرحلتك', '/ar/perks/']] },
    extrasNav: 'الإضافات', incNav: 'ما يشمله السعر',
    pie: { intro: 'طوني هانما مرشد خاص بالعربية والإسبانية والإنجليزية في كانساي. الأسعار للمجموعة؛ التذاكر والوجبات على حدة.', c1: 'الجولات', c2: 'التواصل', act: 'آخر تحديث', mas: 'عرض الكل' },
  },
}

// Ninguna palabra prohibida debe colarse en el texto público.
const PROHIBIDO = /discapac|disabilit|disabled|handicap|minusv|إعاق|عاجز|salud|health|صحة|klook|ktic|至欽|hypershell|pocketalk|alcohol|sake|cerveza|beer/i
for (const l of LANGS) {
  for (const p of PAQUETES) if (!T[l].p[p.id]) throw new Error(`viaje-comodo: falta el texto ${l} del paquete «${p.id}»`)
  for (const x of EXTRAS) if (!T[l].x[x]) throw new Error(`viaje-comodo: falta el texto ${l} del extra «${x}»`)
  const todo = JSON.stringify(T[l], (k, v) => (typeof v === 'function' ? v('X', 1) : v))
  const m = todo.match(PROHIBIDO)
  if (m) throw new Error(`viaje-comodo: palabra no permitida en ${l}: «${m[0]}»`)
}

const wa = (msg) => `https://wa.me/${WA_TONY}?text=${encodeURIComponent(msg)}`
const flecha = (lang) => (lang === 'ar' ? '←' : '→')

function pagina(lang) {
  const t = T[lang]
  const rtl = lang === 'ar'
  const url = BASE + RUTA[lang]

  const tarjeta = (p) => {
    const tx = t.p[p.id]
    return `<section class="bloque" id="${p.id}"><div class="kap">
<div class="pq-cab"><div><p class="pq-d">${esc(tx.d)} · <bdi dir="ltr">${esc(t.horas(p.horas))}</bdi></p><h2>${esc(tx.n)}</h2></div>
<div class="tf-p"><span>${esc(t.consulta)}</span></div></div>
<ol class="pq-pasos">${tx.pasos.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
${tx.nota ? `<p class="pq-nota">${esc(tx.nota)}</p>` : ''}
<a class="tf-l" href="${esc(wa(t.msg(tx.n)))}" rel="noopener">${esc(t.reservar)} <span aria-hidden="true">${flecha(lang)}</span></a>
</div></section>`
  }


  const tony = { '@id': `${BASE}/#tony` }
  const desc = t.respuesta.slice(0, 300)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${BASE}/#tony`, name: 'Tony Hanma', url: `${BASE}/${lang}/`, knowsLanguage: ['es', 'en', 'ar'] },
      { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: t.title, description: desc, inLanguage: lang, dateModified: HOY, about: tony, mainEntity: { '@id': `${url}#paquetes` } },
      {
        '@type': 'ItemList', '@id': `${url}#paquetes`, name: t.h1, description: desc,
        itemListElement: PAQUETES.map((p, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: {
            '@type': 'TouristTrip', '@id': `${url}#${p.id}`, name: t.p[p.id].n, description: `${t.p[p.id].d}. ${t.p[p.id].pasos.join(' ')}`,
            url: `${url}#${p.id}`, inLanguage: lang, provider: tony,
          },
        })),
      },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: t.h1, item: url }] },
    ],
  }

  const fuentes = rtl
    ? 'family=IBM+Plex+Sans+Arabic:wght@400;500;600;700'
    : ''
  const idiomas = LANGS.filter((l) => l !== lang).map((l) => ({ t: l === 'ar' ? 'العربية' : l === 'es' ? 'Español' : 'English', h: RUTA[l], hreflang: l, lang: l }))

  return `<!doctype html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}" data-estatica="viaje-comodo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#f3eee4">
<link rel="canonical" href="${url}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${BASE}${RUTA[l]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${BASE}${RUTA.en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
${fuentes ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fuentes}&display=swap">` : ''}
<style>${CSS}${menuCSS}${equipoCSS}</style>
</head>
<body>
<a class="saltar" href="#${PAQUETES[0].id}">${esc(t.indice)}</a>
<header class="top"><div class="kap"><a class="marca" href="/${lang}/"><img src="/logo-sello-96.webp" width="28" height="28" alt="" style="border-radius:4px;vertical-align:middle;margin-inline-end:8px">Tony Kansai Guide</a>
${navHTML({ etiqueta: t.nav.etiqueta, abrir: t.nav.abrir, grupos: [
  { t: t.nav.g1, enlaces: [...PAQUETES.map((p) => [esc(t.p[p.id].n), `#${p.id}`]), [esc(t.extrasNav), '#extras'], [esc(t.incNav), '#incluye']] },
  { t: t.nav.g2, enlaces: t.nav.tours.map(([n, h]) => [esc(n), h]) },
  { t: t.nav.g3, enlaces: [...t.nav.mas.map(([n, h]) => [esc(n), h]), ...idiomas] },
], cta: { t: t.nav.cta, h: wa(t.msgGeneral) } })}</div></header>
<main>
<section class="heroe"><div class="kap">
<p class="ceja">${esc(t.ceja)}</p>
<h1>${esc(t.h1)}</h1>
<p class="respuesta">${esc(t.respuesta)}</p>
<ul class="resumen" aria-label="${esc(t.indice)}">${PAQUETES.map((p) => `<li><a href="#${p.id}"><span>${esc(t.p[p.id].n)} · <bdi dir="ltr">${esc(t.horas(p.horas))}</bdi></span><b aria-hidden="true">${flecha(lang)}</b></a></li>`).join('')}</ul>
</div></section>

<section class="regla" id="incluye" aria-label="${esc(t.incH)}"><div class="kap regla-k">
${t.inc.map(([h, p]) => `<div><h2>${esc(h)}</h2><p>${esc(p)}</p></div>`).join('')}
</div></section>

<nav class="indice" aria-label="${esc(t.indice)}"><div class="kap"><ul>${PAQUETES.map((p) => `<li><a href="#${p.id}">${esc(t.p[p.id].n)}</a></li>`).join('')}<li><a href="#extras">${esc(t.extrasNav)}</a></li></ul></div></nav>

${PAQUETES.map(tarjeta).join('\n')}

<section class="bloque bloque-claro" id="extras"><div class="kap estrecho">
<h2>${esc(t.extrasH)}</h2><p class="sub">${esc(t.extrasP)}</p>
<ul class="ex-l">${EXTRAS.map((x) => `<li>${esc(t.x[x][0])}${t.x[x][1] ? ` <small>(${esc(t.x[x][1])})</small>` : ''}</li>`).join('')}</ul>
<p class="nota">${esc(t.actualizado)}</p>
</div></section>

<section class="cierre"><div class="kap">
<h2>${esc(t.ctaH)}</h2><p>${esc(t.ctaP)}</p>
<a class="btn" href="${esc(wa(t.msgGeneral))}" rel="noopener">${esc(t.ctaB)} <span aria-hidden="true">${flecha(lang)}</span></a>
</div></section>
</main>
<footer>${pieHTML({ mas: t.pie.mas,
  intro: `<p>${esc(t.pie.intro)}</p>`,
  columnas: [
    { t: t.pie.c1, enlaces: t.nav.tours.map(([n, h]) => [esc(n), h]) },
    { t: t.nav.g3, enlaces: t.nav.mas.map(([n, h]) => [esc(n), h]) },
    { t: t.pie.c2, fija: true, html: `<p>WhatsApp: <a href="${esc(wa(t.msgGeneral))}"><bdi dir="ltr">+34 665 777 507</bdi></a></p><p><a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a></p>` },
  ],
  equipo: equipoHTML({ lang, actual: 'tony' }),
  fin: `<span>© Tony Kansai Guide</span><span>${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi></span>`,
})}</footer>
</body>
</html>
`
}

// Mismo papel y tinta que precios y destinos, solo texto.
const CSS = `
@font-face{font-family:'TK Sans';src:url(/v7/letra/tk-sans-latin.woff2) format('woff2');font-weight:400 800;font-stretch:100% 112%;font-display:swap}
:root{--papel:#f3eee4;--papel2:#ebe4d6;--tarjeta:#fbf8f2;--tinta:#1d1b18;--gris:#5c574f;--linea:rgba(29,27,24,.14);--acento:#b8381f;--acento-t:#fff;
--mn-tarjeta:#fbf8f2;--mn-texto:#1d1b18;--mn-linea:rgba(29,27,24,.18);--mn-suave:#ebe4d6;--mn-acento:#b8381f;
--sans:'TK Sans',system-ui,-apple-system,'Segoe UI',sans-serif;--serif:'TK Sans',system-ui,sans-serif;--r:14px}
html[dir=rtl]{--sans:'IBM Plex Sans Arabic',system-ui,sans-serif;--serif:'IBM Plex Sans Arabic',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--papel);color:var(--tinta);font:400 16px/1.6 var(--sans);overflow-x:hidden}
a{color:inherit;text-underline-offset:3px}
h1,h2,h3{font-family:var(--serif);font-weight:700;font-stretch:112%;line-height:1.12;margin:0;text-wrap:balance;letter-spacing:-.02em}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:0;line-height:1.35;font-weight:700}
p{margin:0}
[dir=ltr]{unicode-bidi:isolate}
bdi,.tf-p b,.resumen b{font-variant-numeric:tabular-nums}
.kap{max-width:1120px;margin:0 auto;padding:0 16px}
@media (min-width:720px){.kap{padding:0 28px}}
.saltar{position:absolute;top:8px;inset-inline-start:16px;z-index:100;background:var(--tarjeta);padding:8px 12px;border-radius:8px;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}.saltar:focus{clip-path:none;width:auto;height:auto}
:focus-visible{outline:2px solid var(--acento);outline-offset:2px}
.top{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--papel) 92%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--linea)}
.top .kap{display:flex;align-items:center;gap:12px;min-height:60px}
.marca{font:600 17px/1 var(--sans);text-decoration:none;white-space:nowrap;display:flex;gap:8px;align-items:center}
.marca span{color:var(--acento)}
@media (max-width:420px){.marca{font-size:15px}}
.heroe{padding:28px 0 36px}
@media (min-width:960px){.heroe{padding:56px 0 64px}}
.ceja{font:600 12px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--acento);margin-bottom:12px}
html[dir=rtl] .ceja{letter-spacing:0;font-size:14px}
h1{font-size:clamp(34px,7.4vw,64px)}
.respuesta{margin-top:16px;font-size:17px;line-height:1.65;color:var(--gris);max-width:68ch}
.resumen{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
@media (min-width:720px){.resumen{grid-template-columns:repeat(3,minmax(0,1fr))}}
.resumen a{display:flex;flex-direction:column;justify-content:space-between;gap:6px;height:100%;padding:12px 14px;border:1px solid var(--linea);border-radius:12px;background:var(--tarjeta);text-decoration:none;transition:border-color .2s}
.resumen a:hover{border-color:var(--tinta)}
.resumen span{font-size:13px;color:var(--gris);line-height:1.3}
.resumen b{font-size:20px;font-weight:600;letter-spacing:-.01em}
.regla{background:var(--tinta);color:var(--papel)}
.regla-k{display:grid;gap:0;padding-top:4px;padding-bottom:4px}
@media (min-width:720px){.regla-k{grid-template-columns:repeat(3,1fr)}}
.regla-k>div{padding:20px 0}
.regla-k>div+div{border-top:1px solid rgba(243,238,228,.2)}
@media (min-width:720px){.regla-k>div{padding:28px 0}.regla-k>div+div{border-top:0;border-inline-start:1px solid rgba(243,238,228,.2);padding-inline-start:28px}}
.regla h2{font-size:clamp(20px,2.8vw,26px);margin-bottom:6px;color:#f0a48f}
.regla p{color:rgba(243,238,228,.82);max-width:46ch}
.indice{position:sticky;top:60px;z-index:40;background:var(--papel);border-bottom:1px solid var(--linea)}
.indice ul{list-style:none;margin:0;padding:10px 0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.indice ul::-webkit-scrollbar{display:none}
.indice a{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--linea);text-decoration:none;font-size:14px;white-space:nowrap;background:var(--tarjeta)}
.indice a:hover{border-color:var(--tinta)}
.bloque{padding:44px 0;scroll-margin-top:112px}
@media (min-width:720px){.bloque{padding:64px 0}}
.bloque+.bloque:not(.bloque-claro){border-top:1px solid var(--linea)}
.bloque-claro{background:var(--papel2)}
.bloque>.kap>h2,.pq-cab h2{font-size:clamp(28px,5vw,44px)}
.sub{color:var(--gris);margin:10px 0 24px;max-width:68ch;font-size:16.5px}
.estrecho{max-width:820px}
.pq-cab{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;align-items:end;padding-bottom:16px;border-bottom:2px solid var(--tinta)}
.pq-d{font-weight:600;font-size:14px;color:var(--acento);margin-bottom:6px}
.pq-pasos{margin:20px 0 0;padding-inline-start:22px;max-width:72ch}
.pq-pasos li{padding:6px 0;color:var(--tinta)}
.pq-pasos li::marker{color:var(--acento);font-weight:600}
.pq-nota{margin-top:14px;padding:12px 14px;border-inline-start:3px solid var(--acento);background:var(--tarjeta);border-radius:8px;max-width:72ch}
.tf-l{display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-weight:600;font-size:15px;min-height:44px;color:var(--acento)}
.tf-p{text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.tf-p b{font-family:var(--sans);font-size:clamp(26px,4.4vw,38px);font-weight:600;letter-spacing:-.02em;line-height:1;white-space:nowrap}
.tf-p span{font-size:13px;color:var(--gris)}
@media (max-width:519px){.pq-cab{grid-template-columns:1fr}.tf-p{text-align:start;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:4px 0}}
.ex{width:100%;border-collapse:collapse;border-top:2px solid var(--tinta)}
.ex th{text-align:start;font-size:13px;color:var(--gris);font-weight:600;padding:10px 0;border-bottom:1px solid var(--linea)}
.ex th:last-child,.ex td:last-child{text-align:end;white-space:nowrap;padding-inline-start:16px}
.ex td{padding:14px 0;border-bottom:1px solid var(--linea);vertical-align:top}
.ex td:last-child{font-weight:600}
.ex small{display:block;font-weight:400;font-size:13px;color:var(--gris)}
@media (max-width:519px){.ex td:last-child{white-space:normal}}
.nota{margin-top:20px!important;font-size:14px;color:var(--gris)}
.cierre{padding:64px 0;background:var(--tinta);color:var(--papel);text-align:center}
.cierre h2{font-size:clamp(28px,5vw,44px)}
.cierre p{color:rgba(243,238,228,.8);margin:10px auto 24px;max-width:48ch}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;background:var(--acento);color:var(--acento-t);font-weight:600;font-size:17px;text-decoration:none;transition:transform .15s}
.btn:active{transform:scale(.97)}
footer{background:var(--papel2);padding-top:48px;color:var(--tinta)}
`.replace(/\s*\n\s*/g, '')

for (const lang of LANGS) {
  const dir = join(root, 'public', RUTA[lang])
  mkdirSync(dir, { recursive: true })
  const html = pagina(lang)
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`viaje-comodo: ${RUTA[lang]} (${Math.round(html.length / 1024)} KB)`)
}
console.log("viaje-comodo: ES, EN y AR generadas, sin precios")
