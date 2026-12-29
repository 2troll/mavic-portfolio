// Página de PRECIOS de Tony (ES / EN / AR), HTML estático para Google y las IAs.
// Todas las tarifas del guía y todo lo que se puede hacer (rutas por ciudad,
// montaña, planes, experiencias de socios y descuentos de viaje) en una sola página.
//
// Regla de Tony (8-11-2026): NUNCA mezclar el precio del guía con las experiencias
// («la gente cree que el precio incluye las cosas»). Al guía se le paga solo el
// guiado; entradas, trenes, comidas y experiencias se pagan aparte. Las
// experiencias de socios no llevan cifra: «al precio del socio».
//
// Ninguna cifra se escribe aquí: todas salen de los datos de la web.
//   · medio día / día completo / excursión lejana → src/v7/contenido.ts (PAGINAS.*.precios)
//   · tour de 2 h en Kioto → src/v7/datosRespuestasNuevas.ts (PRECIO_CORTO)
//   · senderismo → src/lib/data.ts (HIKING_ROUTES, las 8 rutas de src/v7/datosMontana.ts)
//   · rutas por ciudad → src/v7/datosRutas.ts (TEXTOS, META, PRECIO)
//   · invierno 2026-27 → PRECIO_INVIERNO de src/v7/datosTemporadas.ts (cifras) + src/v7/datosInvierno.ts (formato; también lo usa la portada)
//   · planes → src/v7/datosPlanes.ts · experiencias y descuentos → src/v7/datosVentajas.ts
//
// Uso: node scripts/precios.mjs → public/es/precios/, public/en/prices/, public/ar/prices/
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { navHTML, pieHTML, menuCSS } from './menu-estatico.mjs'
import { equipoHTML, equipoCSS } from './equipo-estatico.mjs'
import { LOGO_SAKURA } from './logo-sakura.mjs'
import { cabeceraEsHTML, cabeceraEsCSS } from './cabecera-es.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
import { cabeceraEnHTML, cabeceraEnCSS } from './cabecera-en.mjs'
import { pieEnHTML, pieEnCSS } from './pie-en.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { PAGINAS, CREDITOS, PAGAR, WA_TONY } = await import('../src/v7/contenido.ts')
const { TEXTOS, META, PRECIO: PRECIO_RUTA, RUTAS_TONY } = await import('../src/v7/datosRutas.ts')
const { HIKING_ROUTES } = await import('../src/lib/data.ts')
const { MONTES, KANJI, CIMA } = await import('../src/v7/datosMontana.ts')
const { PLANES, KIT_LLEGADA } = await import('../src/v7/datosPlanes.ts')
const { APPS, CIUDADES, RUTA_VENTAJAS, cuponDe } = await import('../src/v7/datosVentajas.ts')
const { yenLocal } = await import('../src/v7/formato.ts')
const { TEMPORADAS_PRECIO, TXT_TEMPORADAS, filaTemporada, proximaVentana } = await import('../src/v7/preciosTemporada.ts')
const { toursInvierno, CLAVES_PRECIO_INVIERNO, TXT_INVIERNO, RUTA_INVIERNO, yenesDesde, variosPrecios, horasTexto } = await import('../src/v7/datosInvierno.ts')

// Invierno: datosTemporadas.ts importa sin extensión (Node no puede cargarlo), así
// que PRECIO_INVIERNO se lee de su texto. Única fuente de las cifras de invierno.
const fuenteTemp = readFileSync(join(root, 'src/v7/datosTemporadas.ts'), 'utf8')
const mInv = fuenteTemp.match(/export const PRECIO_INVIERNO = \{([^}]*)\}/)
if (!mInv) throw new Error('precios: no encuentro PRECIO_INVIERNO en src/v7/datosTemporadas.ts')
const PRECIO_INVIERNO = Object.fromEntries([...mInv[1].matchAll(/(\w+)\s*:\s*(\d+)/g)].map(([, k, v]) => [k, Number(v)]))
for (const k of CLAVES_PRECIO_INVIERNO) {
  if (!Number.isInteger(PRECIO_INVIERNO[k])) throw new Error(`precios: falta «${k}» en PRECIO_INVIERNO (datosTemporadas.ts); datosInvierno.ts lo necesita`)
}
const TOURS_INVIERNO = toursInvierno(PRECIO_INVIERNO)

// datosRespuestasNuevas.ts importa sin extensión (Vite sí, Node no): se lee la cifra del fichero.
const fuenteCorto = readFileSync(join(root, 'src/v7/datosRespuestasNuevas.ts'), 'utf8')
const mCorto = fuenteCorto.match(/export const PRECIO_CORTO = (\d+)/)
if (!mCorto) throw new Error('precios: no encuentro PRECIO_CORTO en src/v7/datosRespuestasNuevas.ts')
const PRECIO_CORTO = Number(mCorto[1])

const BASE = 'https://tonykansaiguide.com'
const LANGS = ['es', 'en', 'ar']
const RUTA = { es: '/es/precios/', en: '/en/prices/', ar: '/ar/prices/' }
const HOY = new Date().toISOString().slice(0, 10)
const DIC = { es: JSON.parse(readFileSync(join(root, 'public/i18n/es.json'), 'utf8')), ar: JSON.parse(readFileSync(join(root, 'public/i18n/ar.json'), 'utf8')) }
const tc = (s, lang) => (lang === 'en' ? s : DIC[lang][s] ?? s)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const yen = (n, lang) => `<bdi dir="ltr">${yenLocal(n, lang)}</bdi>`

// Precio según la temporada (preciosTemporada.ts, Tony 25-11-2026; sakura fijo 45/70/85 mil ¥ desde el 30-11-2026),
// otoño +15 %, invierno +10 %. Tabla real en el HTML para buscadores e IAs.
function temporadasHTML(lang) {
  const t = TXT_TEMPORADAS[lang]
  const filas = TEMPORADAS_PRECIO.map((x) => {
    const f = filaTemporada(PRECIO_RUTA, x)
    return `<tr class="tp-${x.id}"><th scope="row"><span aria-hidden="true">${x.emoji}</span> ${esc(x.nombre[lang])}<small>${esc(x.fechas[lang])}</small></th><td data-l="${esc(t.medio)}">${yen(f.medio, lang)}</td><td data-l="${esc(t.completo)}">${yen(f.completo, lang)}</td><td data-l="${esc(t.lejos)}">${yen(f.lejos, lang)}</td></tr>`
  }).join('')
  return `<div class="temporadas" id="temporadas"><h3>${esc(t.titulo)}</h3><div class="temporadas-tabla"><table><thead><tr><th scope="col">${esc(t.temporada)}</th><th scope="col">${esc(t.medio)}</th><th scope="col">${esc(t.completo)}</th><th scope="col">${esc(t.lejos)}</th></tr></thead><tbody>${filas}</tbody></table></div><p class="temporadas-nota">${esc(t.nota)}</p><p class="temporadas-nota">${esc(t.condiciones)}</p></div>`
}

// Tarifas base de la página de Tony (contenido.ts): [medio, completo, lejos].
function tarifas(lang) {
  const pl = PAGINAS[lang].precios.planes
  if (pl.length !== 3) throw new Error(`precios: contenido.ts (${lang}) ya no tiene 3 tarifas; revisa este script`)
  return { medio: pl[0], completo: pl[1], lejos: pl[2] }
}
for (const l of LANGS) {
  const t = tarifas(l)
  if (t.medio.yenes !== PRECIO_RUTA.medio || t.completo.yenes !== PRECIO_RUTA.completo || t.lejos.yenes !== PRECIO_RUTA.lejos) {
    throw new Error(`precios: contenido.ts y datosRutas.ts no coinciden (${l}); arregla la fuente antes de publicar`)
  }
}

// Invierno: cifras enteras, ids únicos y nunca por debajo de la tarifa normal de
// su duración (desde 8 h → día completo; menos → medio día). Si no cuadra, se para.
{
  const ids = new Set()
  for (const t of TOURS_INVIERNO) {
    if (ids.has(t.id)) throw new Error(`precios: tour de invierno repetido «${t.id}» en datosInvierno.ts`)
    ids.add(t.id)
    if (!t.opciones.length) throw new Error(`precios: el tour de invierno «${t.id}» no tiene precio`)
    for (const o of t.opciones) {
      const h = Number(String(o.horas).match(/\d+/)?.[0])
      if (!Number.isInteger(o.yenes) || o.yenes <= 0 || !h) throw new Error(`precios: precio u horas no válidos en el tour de invierno «${t.id}»`)
      const base = h >= 8 ? PRECIO_RUTA.completo : PRECIO_RUTA.medio
      if (o.yenes < base) throw new Error(`precios: «${t.id}» (${o.horas}, ¥${o.yenes}) cuesta menos que la tarifa normal (¥${base}); revisa datosInvierno.ts`)
    }
    for (const l of LANGS) if (!t.nombre[l] || !t.fechas[l]) throw new Error(`precios: falta el texto (${l}) del tour de invierno «${t.id}»`)
  }
}

// Montaña: las 8 rutas de la página de montaña, con su precio de data.ts.
const MONTES_DATOS = MONTES.map((id) => {
  const r = HIKING_ROUTES.find((x) => x.id === id)
  if (!r) throw new Error(`precios: la ruta de montaña «${id}» no está en HIKING_ROUTES`)
  const yenes = Number(String(r.price).replace(/[^0-9]/g, ''))
  return { id, r, yenes }
})
const PRECIOS_MONTE = [...new Set(MONTES_DATOS.map((m) => m.yenes).filter((n) => n > 0))]
const MONTE_MIN = Math.min(...PRECIOS_MONTE)
const MONTE_UNICO = PRECIOS_MONTE.length === 1

// Experiencias de socios (sin precio: se pagan aparte al socio).
const ORDEN_CIUDAD = ['kioto', 'osaka', 'nara', 'kumano']
const EXPERIENCIAS = APPS.filter((a) => a.cat === 'experiencias')
  .sort((a, b) => (ORDEN_CIUDAD.indexOf(a.ciudad) + 1 || 99) - (ORDEN_CIUDAD.indexOf(b.ciudad) + 1 || 99))
const POR_CLAVE = new Map(APPS.map((a) => [a.clave, a]))
const app = (k) => {
  const a = POR_CLAVE.get(k)
  if (!a) throw new Error(`precios: el socio «${k}» no existe en datosVentajas.ts`)
  return a
}
const marca = (a) => a.nombre.replace(/\s*\(.*\)\s*$/, '')
/** Mismo criterio que datosPlanes.ts: el descuento solo sale si el código está vigente. */
const dto = (a) => (a.descuento && cuponDe(a) ? (a.descuento.startsWith('−') ? a.descuento : `−${a.descuento}`) : '')

// Fotos de las rutas por ciudad (créditos de contenido.ts: CC BY / BY-SA obligan a citarlos).
// Por nombre y no por posición: al añadir un crédito a la lista se cruzaban los autores.
const FOTO_RUTA = { kioto: 'Kioto: Fushimi Inari', osaka: 'Osaka: castillo', nara: 'Nara: ciervos', kobe: 'Kobe: puerto', himeji: 'Himeji: castillo' }

const T = {
  es: {
    title: 'Precios del guía privado en Kioto, Osaka y Nara (2026) | Tony Kansai Guide',
    ceja: 'Precios 2026 · por grupo',
    h1: 'Lo que cuesta un día con Tony',
    respuesta: (p) => `Tony cobra por grupo, no por persona. Tarifa del resto del año (1 de mayo – 14 de octubre), que cambia en sakura, otoño e invierno (tabla de abajo). Precios actualizados: diciembre de 2026. En la ciudad (hasta 6 personas): 2 horas en Kioto ${p.corto}, medio día (4 h) ${p.medio} y día completo (8 h) ${p.completo}; excursión lejana desde ${p.lejos}. Senderismo guiado: ${p.monte} por grupo. Ese precio es solo el guiado: entradas, trenes, comidas y experiencias se pagan aparte, directamente.`,
    pagaT: 'Al guía le pagas', paga: 'Solo el guiado: la tarifa de su tour, por grupo.',
    aparteT: 'Aparte, directamente', aparte: 'Entradas, trenes, autobuses, comidas y experiencias (kimono, té, talleres). Los pagas tú en el momento o al socio; yo te digo cómo.',
    indice: 'En esta página', secs: { tarifas: 'Tarifas', invierno: 'Invierno', incluye: 'Qué incluye', ciudades: 'Ciudades', montana: 'Montaña', planes: 'Planes', experiencias: 'Experiencias', preguntas: 'Preguntas' },
    tarifasH: 'Tarifas del guía', tarifasP: 'Precio cerrado por grupo, no por persona: el mismo para 1 que para 6.',
    porGrupo: 'por grupo', desde: 'desde', porPersona: (y) => `Siendo 4: ${y} por persona`,
    filas: {
      corto: { n: 'Tour corto en Kioto', d: '2 horas · hasta 6 personas', u: 'Un barrio o un templo con calma, o el primer paseo al llegar.', enlace: ['Ver el tour de 2 horas', '/es/guia-privado-kioto-2-horas/'] },
      medio: { u: 'Dos o tres sitios importantes de una ciudad.' },
      completo: { u: 'Kioto entero, o Kioto y Nara en un día.' },
      lejos: { d: 'Día completo fuera de las ciudades', enlace: ['Hiroshima y Miyajima en un día', '/es/excursion-hiroshima-miyajima-desde-osaka/'] },
      monte: { n: 'Senderismo guiado', d: 'Un día de montaña · por grupo', u: 'Ocho rutas cerca de Kioto, Osaka y Kobe: Atago, Hiei, Rokko, Kongo…', enlace: ['Ver las rutas de montaña', '/es/montana/'] },
    },
    notasH: 'Otros casos',
    notas: [
      { t: 'Kioto en bici', d: 'Las mismas tarifas de medio día o día completo. La bici se alquila aparte.', enlace: ['Tour en bici por Kioto', '/es/tour-privado-bici-kioto/'] },
      { t: 'Otoño en Kioto', d: 'Del 15 de octubre al 12 de diciembre se aplica la tarifa de otoño de la tabla de arriba.', enlaceOtono: true },
      { t: 'Varios días', d: 'El mismo guía todo el viaje. Dime cuántos días tienes y qué quieres ver, y te paso un precio cerrado por todo.' },
      { t: 'Más de 6 personas', d: 'Escríbeme y te digo cómo lo organizamos: un segundo guía o un suplemento.' },
      { t: '¿Privado o en grupo?', d: 'Qué cambia en precio por persona, ritmo, idioma y recogida.', enlace: ['Tour privado o excursión en grupo', '/es/tour-privado-o-en-grupo-japon/'] },
      { t: 'Fuera de Japón', d: 'Bosnia, Turquía, los Balcanes y Sri Lanka, con un operador local con licencia y Tony coordinando en tu idioma.', enlace: ['Nuevos destinos', '/es/destinos/'] },
      { t: 'Viaje completo en familia o en grupo', d: 'Hoteles, ryokan, transporte y guías por todo Japón, en español: lo organiza Antonio, con presupuesto a medida.', enlace: ['Viajes en familia y grupo', '/familias/'] },
    ],
    pagoT: 'Cómo se paga',
    incluyeH: 'Qué entra en el precio del guía', siT: 'Incluido', noT: 'No incluido: se paga aparte',
    ciudadesH: 'Qué se hace en cada ciudad', ciudadesP: 'Rutas de partida desde Osaka; el día se ajusta a vosotros. El precio es el del guía, por grupo.', verRutas: ['Ver las rutas hora a hora', '/es/rutas/'],
    foto: 'Foto',
    montanaH: 'Montaña cerca de Kioto y Osaka', montanaP: 'Un día de senderismo con guía, por grupo. Trenes, autobuses y comida, aparte.', altitud: 'Altitud', dificultad: 'Dificultad',
    planesH: 'Planes de guía', planesP: 'Formas de usar el día con el guía. Se cobran como su tour (2 h, medio día o día completo); las experiencias que aparecen se pagan aparte.',
    planPrecio: 'Tarifa del guía', extrasT: 'Extras que coordinamos · se pagan aparte', halal: 'Apto para familias musulmanas',
    expH: 'Experiencias con nuestros socios', expP: 'Kimono, té, talleres, fotos y compras. No entran en el precio del guía: se pagan aparte, al socio y a su precio. Si quieres, te las reservo y vamos juntos.',
    expPrecio: 'Al precio del socio · se paga aparte', ficha: 'Ver ficha', sinCiudad: 'Kansai', conTony: 'Ventaja viniendo con Tony',
    kitH: 'Descuentos para el viaje', kitP: 'Internet y consigna de maletas. Aparte del guía.', todas: ['Ver todas las ventajas y códigos', '/es/ventajas/'],
    faqH: 'Preguntas',
    faq: (p) => [
      ['¿El precio es por persona?', `No, por grupo: el mismo para 1 que para 6 personas. Medio día ${p.medioT}, día completo ${p.completoT} y 2 horas en Kioto ${p.cortoT}.`],
      ['¿El precio del guía incluye entradas, trenes o comidas?', 'No. Al guía le pagas solo el guiado. Entradas, trenes, autobuses, comidas y experiencias se pagan aparte, en el momento o al socio.'],
      ['¿Cuánto cuesta un guía de montaña cerca de Kioto u Osaka?', `${p.monteT} por grupo por un día de senderismo guiado (Atago, Hiei, Rokko, Kongo y otras). Transporte y comida aparte.`],
      ['¿Cuánto cuestan el kimono o la ceremonia del té?', 'Lo que cobre cada socio en su web: se paga aparte, directamente a ellos. Con algunos tienes descuento si vienes conmigo.'],
      ['¿Cómo se paga?', null],
    ],
    ctaH: 'Dime fechas y cuántos sois', ctaP: 'Te contesto con la ruta y el precio cerrado del guía.', ctaB: 'Escribir por WhatsApp',
    msg: 'Hola, Tony. Vengo de la página de precios.',
    nav: { etiqueta: 'Secciones', abrir: 'Abrir menú', g1: 'Precios', g2: 'Tours', g3: 'Más', cta: 'WhatsApp', tours: [['Tour de 2 horas en Kioto', '/es/guia-privado-kioto-2-horas/'], ['Tour en bici por Kioto', '/es/tour-privado-bici-kioto/'], ['Rutas por ciudad', '/es/rutas/'], ['Montaña', '/es/montana/']], mas: [['Página de Tony', '/es/'], ['Ventajas para tu viaje', '/es/ventajas/'], ['Herramientas gratis para Kansai', '/es/herramientas/'], ['¿Te compensa un guía? Calculadora', '/es/calculadora-guia/'], ['Nuevos destinos fuera de Japón', '/es/destinos/']] },
    pie: { intro: 'Tony Hanma es guía privado en español, inglés y árabe en Kansai. Precios por grupo; entradas, trenes y comidas aparte.', c1: 'Tours', c2: 'Contacto', act: 'Actualizado', mas: 'Ver todo' },
    inicio: 'Tony Kansai Guide',
  },
  en: {
    title: 'Private guide prices in Kyoto, Osaka & Nara (2026) | Tony Kansai Guide',
    ceja: '2026 prices · per group',
    h1: 'What a day with Tony costs',
    respuesta: (p) => `Tony charges per group, not per person. Rest-of-year rate (1 May – 14 October), which changes in cherry blossom, autumn and winter (table below). Prices updated: December 2026. City tours (up to 6 people): 2 hours in Kyoto ${p.corto}, half day (4 h) ${p.medio} and full day (8 h) ${p.completo}; long day trips from ${p.lejos}. Guided hiking: ${p.monte} per group. That price is the guiding only: tickets, trains, meals and experiences are paid separately, directly.`,
    pagaT: 'You pay the guide', paga: 'Only for the guiding: the tour rate, per group.',
    aparteT: 'Separately, directly', aparte: 'Tickets, trains, buses, meals and experiences (kimono, tea, workshops). You pay them on the spot or to the partner; I show you how.',
    indice: 'On this page', secs: { tarifas: 'Rates', invierno: 'Winter', incluye: 'What’s included', ciudades: 'Cities', montana: 'Hiking', planes: 'Plans', experiencias: 'Experiences', preguntas: 'Questions' },
    tarifasH: 'Guide rates', tarifasP: 'One fixed price per group, not per person: the same for 1 as for 6.',
    porGrupo: 'per group', desde: 'from', porPersona: (y) => `For 4 people: ${y} each`,
    filas: {
      corto: { n: 'Short tour in Kyoto', d: '2 hours · up to 6 people', u: 'One district or temple, or a first walk when you arrive.', enlace: ['See the 2-hour tour', '/en/kyoto-private-guide-2-hours/'] },
      medio: { u: 'Two or three of a city’s main sights.' },
      completo: { u: 'All of Kyoto, or Kyoto and Nara in one day.' },
      lejos: { d: 'A full day beyond the cities', enlace: ['Kōyasan day trip', '/en/koyasan-day-trip-private-guide/'] },
      monte: { n: 'Guided hiking', d: 'A mountain day · per group', u: 'Eight trails near Kyoto, Osaka and Kobe: Atago, Hiei, Rokko, Kongo…', enlace: ['See the hiking routes', '/en/hiking/'] },
    },
    notasH: 'Other cases',
    notas: [
      { t: 'Kyoto by bike', d: 'Same half-day or full-day rates. Bikes are rented separately.', enlace: ['Kyoto private bike tour', '/en/kyoto-private-bike-tour/'] },
      { t: 'Autumn in Kyoto', d: 'From 15 October to 12 December the autumn rate in the table above applies.', enlaceOtono: true },
      { t: 'Several days', d: 'The same guide for the whole trip. Tell me how many days you have and what you’d like to see, and I’ll send one fixed price for everything.' },
      { t: 'More than 6 people', d: 'Message me and I’ll tell you how we organise it: a second guide or a supplement.' },
      { t: 'Beyond Japan', d: 'Bosnia, Türkiye, the Balkans and Sri Lanka, run by a licensed local operator and coordinated by Tony in your language.', enlace: ['New destinations', '/en/destinations/'] },
    ],
    pagoT: 'How to pay',
    incluyeH: 'What the guide fee covers', siT: 'Included', noT: 'Not included: paid separately',
    ciudadesH: 'What you can do in each city', ciudadesP: 'Starting points from Osaka; we adjust the day to you. The price is the guide fee, per group.', verRutas: ['See the routes hour by hour', '/en/routes/'],
    foto: 'Photo',
    montanaH: 'Hiking near Kyoto and Osaka', montanaP: 'A guided hiking day, per group. Trains, buses and food are extra.', altitud: 'Altitude', dificultad: 'Difficulty',
    planesH: 'Guide plans', planesP: 'Ways to spend the day with your guide. They are charged as the tour (2 h, half day or full day); the experiences listed are paid separately.',
    planPrecio: 'Guide rate', extrasT: 'Extras we arrange · paid separately', halal: 'Muslim-family friendly',
    expH: 'Experiences with our partners', expP: 'Kimono, tea, workshops, photos and shopping. Not part of the guide fee: paid separately, to the partner, at their price. If you like, I book them and we go together.',
    expPrecio: 'At the partner’s price · paid separately', ficha: 'Details', sinCiudad: 'Kansai', conTony: 'Perk when you come with Tony',
    kitH: 'Discounts for your trip', kitP: 'Mobile data and luggage storage. Separate from the guide.', todas: ['See all perks and codes', '/en/perks/'],
    faqH: 'Questions',
    faq: (p) => [
      ['Is the price per person?', `No, per group: the same for 1 as for 6 people. Half day ${p.medioT}, full day ${p.completoT} and 2 hours in Kyoto ${p.cortoT}.`],
      ['Does the guide fee include tickets, trains or meals?', 'No. You pay the guide only for the guiding. Tickets, trains, buses, meals and experiences are paid separately, on the spot or to the partner.'],
      ['How much is a hiking guide near Kyoto or Osaka?', `${p.monteT} per group for a guided hiking day (Atago, Hiei, Rokko, Kongo and more). Transport and food extra.`],
      ['How much do kimono or the tea ceremony cost?', 'Whatever each partner charges on their website: paid separately, directly to them. Some give you a discount when you come with me.'],
      ['How do I pay?', null],
    ],
    ctaH: 'Tell me your dates and group size', ctaP: 'I reply with a route and one fixed guide price.', ctaB: 'Message on WhatsApp',
    msg: 'Hi Tony, I’m coming from the prices page.',
    nav: { etiqueta: 'Sections', abrir: 'Open menu', g1: 'Prices', g2: 'Tours', g3: 'More', cta: 'WhatsApp', tours: [['2-hour Kyoto tour', '/en/kyoto-private-guide-2-hours/'], ['Kyoto bike tour', '/en/kyoto-private-bike-tour/'], ['Routes by city', '/en/routes/'], ['Hiking', '/en/hiking/']], mas: [['Tony’s page', '/en/'], ['Perks for your trip', '/en/perks/'], ['Free Kansai travel tools', '/en/tools/'], ['Is a guide worth it? Calculator', '/en/private-guide-calculator/'], ['New destinations beyond Japan', '/en/destinations/']] },
    pie: { intro: 'Tony Hanma is a private guide in English, Spanish and Arabic in Kansai. Prices per group; tickets, trains and meals extra.', c1: 'Tours', c2: 'Contact', act: 'Updated', mas: 'See all' },
    inicio: 'Tony Kansai Guide',
  },
  ar: {
    title: 'أسعار المرشد الخاص في كيوتو وأوساكا ونارا (2026) | Tony Kansai Guide',
    ceja: 'أسعار 2026 · للمجموعة',
    h1: 'كم يكلّف يوم مع طوني',
    respuesta: (p) => `يحسب طوني السعر للمجموعة لا للشخص. هذا سعر باقي السنة (من 1 مايو إلى 14 أكتوبر)، ويتغير في موسم الساكورا والخريف والشتاء (الجدول أدناه). آخر تحديث للأسعار: ديسمبر 2026. جولات المدينة (حتى 6 أشخاص): ساعتان في كيوتو ${p.corto}، ونصف يوم (4 ساعات) ${p.medio}، ويوم كامل (8 ساعات) ${p.completo}؛ والرحلات البعيدة ابتداءً من ${p.lejos}. المشي الجبلي مع مرشد: ${p.monte} للمجموعة. هذا السعر للإرشاد فقط: تذاكر الدخول والقطارات والوجبات والتجارب تُدفع على حدة، مباشرةً.`,
    pagaT: 'تدفع للمرشد', paga: 'مقابل الإرشاد فقط: سعر الجولة للمجموعة.',
    aparteT: 'على حدة، مباشرةً', aparte: 'تذاكر الدخول والقطارات والحافلات والوجبات والتجارب (الكيمونو والشاي والورش). تدفعونها بأنفسكم في حينها أو للشريك، وأنا أدلّكم على الطريقة.',
    indice: 'في هذه الصفحة', secs: { tarifas: 'الأسعار', invierno: 'الشتاء', incluye: 'ما يشمله', ciudades: 'المدن', montana: 'الجبال', planes: 'الخطط', experiencias: 'التجارب', preguntas: 'أسئلة' },
    tarifasH: 'أسعار المرشد', tarifasP: 'سعر ثابت للمجموعة لا للشخص: السعر نفسه لشخص واحد أو لستة.',
    porGrupo: 'للمجموعة', desde: 'ابتداءً من', porPersona: (y) => `لأربعة أشخاص: ${y} للشخص`,
    filas: {
      corto: { n: 'جولة قصيرة في كيوتو', d: 'ساعتان · حتى 6 أشخاص', u: 'حي واحد أو معبد واحد بهدوء، أو أول جولة عند الوصول.', enlace: ['جولة الساعتين', '/ar/kyoto-private-guide-2-hours/'] },
      medio: { u: 'مكانان أو ثلاثة من أهم معالم المدينة.' },
      completo: { u: 'كيوتو كاملة، أو كيوتو ونارا في يوم واحد.' },
      lejos: { d: 'يوم كامل خارج المدن', enlace: ['هيروشيما وميياجيما في يوم', '/ar/hiroshima-miyajima-day-trip/'] },
      monte: { n: 'مشي جبلي مع مرشد', d: 'يوم في الجبل · للمجموعة', u: 'ثمانية مسارات قرب كيوتو وأوساكا وكوبي: أتاغو، هيي، روكو، كونغو…', enlace: ['مسارات الجبال', '/ar/hiking/'] },
    },
    notasH: 'حالات أخرى',
    notas: [
      { t: 'كيوتو بالدراجة', d: 'الأسعار نفسها لنصف اليوم أو اليوم الكامل. الدراجات تُستأجر على حدة.', enlace: ['جولة الدراجة في كيوتو', '/ar/kyoto-private-bike-tour/'] },
      { t: 'الخريف في كيوتو', d: 'من 15 أكتوبر إلى 12 ديسمبر يُطبَّق سعر الخريف المذكور في الجدول أعلاه.', enlaceOtono: true },
      { t: 'عدة أيام', d: 'المرشد نفسه طوال الرحلة. أخبرني بعدد الأيام وما تريدون رؤيته، وأرسل لكم سعرًا ثابتًا للرحلة كلها.' },
      { t: 'أكثر من 6 أشخاص', d: 'راسلني وأخبرك كيف ننظّمها: مرشد ثانٍ أو مبلغ إضافي.' },
      { t: 'خارج اليابان', d: 'البوسنة وتركيا والبلقان وسريلانكا، مع مشغّل محلي مرخّص وتنسيق طوني بلغتكم.', enlace: ['وجهات جديدة', '/ar/destinations/'] },
    ],
    pagoT: 'طريقة الدفع',
    incluyeH: 'ما يشمله سعر المرشد', siT: 'مشمول', noT: 'غير مشمول: يُدفع على حدة',
    ciudadesH: 'ماذا نفعل في كل مدينة', ciudadesP: 'نقاط انطلاق من أوساكا، ونرتّب اليوم على مقاسكم. السعر هو سعر المرشد للمجموعة.', verRutas: ['المسارات ساعة بساعة', '/ar/routes/'],
    foto: 'صورة',
    montanaH: 'الجبال قرب كيوتو وأوساكا', montanaP: 'يوم مشي جبلي مع مرشد، للمجموعة. القطارات والحافلات والطعام على حدة.', altitud: 'الارتفاع', dificultad: 'الصعوبة',
    planesH: 'خطط المرشد', planesP: 'طرق لقضاء اليوم مع المرشد. تُحسب بسعر الجولة (ساعتان أو نصف يوم أو يوم كامل)، والتجارب المذكورة تُدفع على حدة.',
    planPrecio: 'سعر المرشد', extrasT: 'إضافات ننسّقها · تُدفع على حدة', halal: 'مناسب للعائلات المسلمة',
    expH: 'تجارب مع شركائنا', expP: 'الكيمونو والشاي والورش والتصوير والتسوّق. ليست ضمن سعر المرشد: تُدفع على حدة للشريك وبسعره. وإن أردتم أحجزها لكم ونذهب معًا.',
    expPrecio: 'بسعر الشريك · يُدفع على حدة', ficha: 'التفاصيل', sinCiudad: 'كانساي', conTony: 'ميزة عند القدوم مع طوني',
    kitH: 'خصومات لرحلتك', kitP: 'الإنترنت وحفظ الحقائب. منفصلة عن المرشد.', todas: ['كل المزايا والرموز', '/ar/perks/'],
    faqH: 'أسئلة',
    faq: (p) => [
      ['هل السعر للشخص؟', `لا، للمجموعة: السعر نفسه لشخص واحد أو لستة. نصف يوم ${p.medioT}، ويوم كامل ${p.completoT}، وساعتان في كيوتو ${p.cortoT}.`],
      ['هل يشمل سعر المرشد التذاكر أو القطارات أو الوجبات؟', 'لا. تدفع للمرشد مقابل الإرشاد فقط. تذاكر الدخول والقطارات والحافلات والوجبات والتجارب تُدفع على حدة، في حينها أو للشريك.'],
      ['كم يكلّف مرشد المشي الجبلي قرب كيوتو أو أوساكا؟', `${p.monteT} للمجموعة ليوم مشي جبلي مع مرشد (أتاغو وهيي وروكو وكونغو وغيرها). المواصلات والطعام على حدة.`],
      ['كم يكلّف الكيمونو أو حفل الشاي؟', 'ما يطلبه كل شريك في موقعه: يُدفع على حدة ومباشرةً له. بعضهم يمنحكم خصمًا إن جئتم معي.'],
      ['كيف أدفع؟', null],
    ],
    ctaH: 'أخبرني بالتواريخ وعددكم', ctaP: 'أردّ عليكم بالمسار وبسعر ثابت للمرشد.', ctaB: 'راسلني على واتساب',
    msg: 'مرحبًا طوني، جئت من صفحة الأسعار.',
    nav: { etiqueta: 'الأقسام', abrir: 'افتح القائمة', g1: 'الأسعار', g2: 'الجولات', g3: 'المزيد', cta: 'واتساب', tours: [['جولة ساعتين في كيوتو', '/ar/kyoto-private-guide-2-hours/'], ['جولة الدراجة في كيوتو', '/ar/kyoto-private-bike-tour/'], ['المسارات حسب المدينة', '/ar/routes/'], ['الجبال', '/ar/hiking/']], mas: [['صفحة طوني', '/ar/'], ['مزايا لرحلتك', '/ar/perks/'], ['أدوات مجانية لكانساي', '/ar/tools/'], ['هل يستحق المرشد؟ حاسبة', '/ar/private-guide-calculator/'], ['وجهات جديدة خارج اليابان', '/ar/destinations/']] },
    pie: { intro: 'طوني هانما مرشد خاص بالعربية والإسبانية والإنجليزية في كانساي. الأسعار للمجموعة؛ التذاكر والقطارات والوجبات على حدة.', c1: 'الجولات', c2: 'التواصل', act: 'آخر تحديث', mas: 'عرض الكل' },
    inicio: 'Tony Kansai Guide',
  },
}

const flecha = (lang) => (lang === 'ar' ? '←' : '→')
const wa = (msg) => `https://wa.me/${WA_TONY}?text=${encodeURIComponent(msg)}`

// 21-11-2026 (rediseño de Antonio): lo VISIBLE sin techos de grupo («hasta 6
// personas») — «nunca limitar ni cerrar puertas». Los datos, la meta description y
// el JSON-LD (FAQPage, ofertas) siguen igual: los comprueba la prueba de SEO.
// Mismas reglas que src/v7/vozEmpresa.ts.
const TECHOS = [
  [/ \(hasta 6 personas\)/g, ''], [/ · hasta 6 personas/g, ''], [/ de hasta 6 personas/g, ''], [/ de hasta 6\b(?!\s*(?:h\b|horas?))/g, ''], [/,? hasta 6 personas/g, ''],
  [/ \(up to 6 people\)/g, ''], [/ · up to 6 people/g, ''], [/ for up to 6 people/g, ' per group'], [/ of up to 6 people/g, ''], [/ of up to 6\b(?!\s*(?:h\b|hours?))/g, ''], [/,? up to 6 people/g, ''],
  [/ \(حتى [٦6] أشخاص\)/g, ''], [/ · حتى [٦6] أشخاص/g, ''], [/،? ?حتى [٦6] أشخاص/g, ''],
]
TECHOS.push(
  [/^Más de 6 personas$/, 'Grupos grandes'], [/^More than 6 people$/, 'Large groups'], [/^أكثر من 6 أشخاص$/, 'مجموعات كبيرة'],
  [/^Escríbeme y te digo cómo lo organizamos/, 'Escríbenos y te decimos cómo lo organizamos'],
  [/^Message me and I’ll tell you how we organise it/, 'Message us and we will tell you how we organise it'],
  [/^راسلني وأخبرك كيف ننظّمها/, 'راسلونا ونخبركم كيف ننظّمها'],
)
const vis = (s) => TECHOS.reduce((t, [re, por]) => t.replace(re, por), s).replace(/ {2,}/g, ' ').replace(/ ([,.;:،])/g, '$1')
/** La frase de arriba sin la excursión lejana: Antonio pide no poner en la primera
 *  pantalla precios de excursiones lejanas que confunden. Sigue en la tabla de tarifas. */
const sinLejos = (s) => s.replace(/; excursión lejana desde .*?(?=\. )/, '').replace(/; long day trips from .*?(?=\. )/, '').replace(/؛ والرحلات البعيدة ابتداءً من .*?(?=\. )/, '')
/** Bloques largos plegados (siguen en el HTML para Google y las IAs). */
// Foto de arriba: la misma de la portada (Himeji con cerezos), no los torii rojos de Fushimi.
const FOTO_HEROE = CREDITOS.find((c) => c.foto === 'Himeji: castillo con cerezos')
if (!FOTO_HEROE) throw new Error('precios: falta el crédito «Himeji: castillo con cerezos» en CREDITOS (contenido.ts)')
const VER_DETALLE = { es: 'Ver el detalle', en: 'See the details', ar: 'عرض التفاصيل' }
const plegado = (lang, html) => `<details class="plegado"><summary>${VER_DETALLE[lang]}</summary>${html}</details>`

function filasTarifas(lang) {
  const t = T[lang]
  const b = tarifas(lang)
  const f = t.filas
  return [
    { id: 'corto', n: f.corto.n, d: f.corto.d, u: f.corto.u, yenes: PRECIO_CORTO, enlace: f.corto.enlace, grupo6: true },
    { id: 'medio', n: b.medio.nombre, d: b.medio.detalle.replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)), u: f.medio.u, yenes: b.medio.yenes, grupo6: true },
    { id: 'completo', n: b.completo.nombre, d: b.completo.detalle.replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)), u: f.completo.u, yenes: b.completo.yenes, grupo6: true, destacada: true },
    { id: 'lejos', n: b.lejos.nombre, d: f.lejos.d, u: b.lejos.detalle, yenes: b.lejos.yenes, desde: true, enlace: f.lejos.enlace },
    { id: 'monte', n: f.monte.n, d: f.monte.d, u: f.monte.u, yenes: MONTE_MIN, desde: !MONTE_UNICO, enlace: f.monte.enlace },
  ]
}

function pagina(lang) {
  const t = T[lang]
  const P = PAGINAS[lang]
  const rtl = lang === 'ar'
  const url = BASE + RUTA[lang]
  const filas = filasTarifas(lang)
  const precioTxt = { corto: yen(PRECIO_CORTO, lang), medio: yen(tarifas(lang).medio.yenes, lang), completo: yen(tarifas(lang).completo.yenes, lang), lejos: yen(tarifas(lang).lejos.yenes, lang), monte: yen(MONTE_MIN, lang) }
  const plano = { cortoT: yenLocal(PRECIO_CORTO, lang), medioT: yenLocal(tarifas(lang).medio.yenes, lang), completoT: yenLocal(tarifas(lang).completo.yenes, lang), monteT: yenLocal(MONTE_MIN, lang) }
  const pagoTexto = [...P.precios.notas, PAGAR[lang].nota].join(' ')
  const faq = t.faq(plano).map(([q, a]) => [q, a ?? pagoTexto])
  const otono = P.precios.temporada?.enlace
  const desc = t.respuesta({ corto: plano.cortoT, medio: plano.medioT, completo: plano.completoT, lejos: yenLocal(tarifas(lang).lejos.yenes, lang), monte: plano.monteT }).slice(0, 300)

  // ── Tarifas ────────────────────────────────────────────────────────────
  const tarifasHTML = `<ol class="tf">${filas.map((f) => `<li class="tf-f${f.destacada ? ' tf-dest' : ''}" id="tarifa-${f.id}">
<div class="tf-q"><h3>${esc(f.n)}</h3><p class="tf-d">${esc(vis(f.d))}</p><p class="tf-u">${esc(f.u)}</p>${f.enlace ? `<a class="tf-l" href="${f.enlace[1]}">${esc(f.enlace[0])} <span aria-hidden="true">${flecha(lang)}</span></a>` : ''}</div>
<div class="tf-p">${f.desde ? `<small>${esc(t.desde)}</small>` : ''}<b>${yen(f.yenes, lang)}</b><span>${esc(t.porGrupo)}</span>${f.grupo6 ? `<em>${t.porPersona(yen(f.yenes / 4, lang))}</em>` : ''}</div>
</li>`).join('')}</ol>`

  const notasHTML = `<div class="nt"><h3>${esc(t.notasH)}</h3><dl>${t.notas.map((n) => {
    const enl = n.enlaceOtono ? (otono ? [otono.texto, otono.ruta] : null) : n.enlace
    return `<div><dt>${esc(vis(n.t))}</dt><dd>${esc(vis(n.d))}${enl ? ` <a href="${enl[1]}">${esc(enl[0])} <span aria-hidden="true">${flecha(lang)}</span></a>` : ''}</dd></div>`
  }).join('')}<div><dt>${esc(t.pagoT)}</dt><dd>${esc(pagoTexto)}</dd></div></dl></div>`

  // ── Invierno 2026-27 (datosInvierno.ts) ────────────────────────────────
  const ti = TXT_INVIERNO[lang]
  const invTxt = { es: { op: 'Opciones' }, en: { op: 'Options' }, ar: { op: 'الخيارات' } }[lang]
  const horasTxt = (h) => horasTexto(h, lang)
  const inviernoHTML = `<ol class="tf inv">${TOURS_INVIERNO.map((tour) => {
    const varias = tour.opciones.length > 1
    const ops = varias ? `<ul class="inv-op" aria-label="${esc(invTxt.op)}">${tour.opciones.map((o) => `<li><span>${esc([o.cuando[lang], horasTxt(o.horas)].filter(Boolean).join(' · '))}</span><b>${yen(o.yenes, lang)}</b></li>`).join('')}</ul>` : ''
    return `<li class="tf-f" id="invierno-${tour.id}">
<div class="tf-q"><h3>${esc(tour.nombre[lang])}</h3><p class="tf-d">${esc(varias ? tour.fechas[lang] : `${horasTxt(tour.opciones[0].horas)} · ${tour.fechas[lang]}`)}</p>${ops}</div>
<div class="tf-p">${variosPrecios(tour) ? `<small>${esc(ti.desde)}</small>` : ''}<b>${yen(yenesDesde(tour), lang)}</b><span>${esc(ti.porGrupo)}</span></div>
</li>`
  }).join('')}</ol>
<p class="inv-nota">${esc(ti.nota)}</p>
<p class="mas"><a href="${RUTA_INVIERNO[lang]}">${esc(ti.enlace)} <span aria-hidden="true">${flecha(lang)}</span></a></p>`

  // ── Qué incluye ────────────────────────────────────────────────────────
  const incluyeHTML = `<div class="inc"><div class="inc-si"><h3>${esc(t.siT)}</h3><ul>${P.como.si.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
<div class="inc-no"><h3>${esc(t.noT)}</h3><ul>${P.como.no.map((i) => `<li>${esc(i)}</li>`).join('')}<li>${esc(t.aparte)}</li></ul></div></div>`

  // ── Ciudades ───────────────────────────────────────────────────────────
  const nombresTramo = { medio: tarifas(lang).medio.nombre, completo: tarifas(lang).completo.nombre, lejos: tarifas(lang).lejos.nombre }
  const ciudadesHTML = `<ul class="cd">${RUTAS_TONY.map((id) => {
    const tx = TEXTOS[lang][id]
    const meta = META[id]
    const cr = CREDITOS.find((c) => c.foto === FOTO_RUTA[id])
    if (!tx || !meta || !cr) throw new Error(`precios: faltan datos de la ruta «${id}» (${lang})`)
    const opciones = tx.opciones.map((o, i) => {
      const tramo = meta.tramos[i]
      if (!tramo) throw new Error(`precios: la ruta «${id}» tiene más opciones que tramos en META`)
      return `<li><div><b>${esc(nombresTramo[tramo] ?? o.nombre)}</b><span>${esc(o.texto)}</span></div><i>${yen(PRECIO_RUTA[tramo], lang)}</i></li>`
    }).join('')
    return `<li class="cd-c"><figure><img src="/v7/fotos/${id}-600.webp" alt="${esc(tx.titulo)}" width="600" height="400" loading="lazy" decoding="async"><figcaption>${esc(t.foto)}: <a href="${cr.url}" rel="noopener">${esc(cr.autor)}</a>, ${esc(cr.licencia)}</figcaption></figure>
<div class="cd-t"><h3>${esc(tx.titulo)}</h3><p class="cd-desde">${esc(tx.desde)}</p><p>${esc(tx.texto)}</p><ul class="cd-o">${opciones}</ul></div></li>`
  }).join('')}</ul><p class="mas"><a href="${t.verRutas[1]}">${esc(t.verRutas[0])} <span aria-hidden="true">${flecha(lang)}</span></a></p>`

  // ── Montaña ────────────────────────────────────────────────────────────
  const montanaHTML = `<ul class="mt">${MONTES_DATOS.map(({ id, r, yenes }) => `<li><span class="mt-k" lang="ja">${KANJI[id]}</span><div class="mt-t"><h3>${esc(tc(r.title, lang))}</h3><p>${esc(tc(r.subtitle, lang))}</p><p class="mt-m">${esc(t.altitud)} <bdi dir="ltr">${CIMA[id].m.toLocaleString(lang === 'es' ? 'es-ES' : 'en-US')} m</bdi> · ${esc(t.dificultad)}: ${esc(tc(r.grade, lang))}</p></div><div class="mt-p">${yenes > 0 ? `<b>${yen(yenes, lang)}</b><span>${esc(t.porGrupo)}</span>` : ''}</div></li>`).join('')}</ul><p class="mas"><a href="${t.filas.monte.enlace[1]}">${esc(t.filas.monte.enlace[0])} <span aria-hidden="true">${flecha(lang)}</span></a></p>`

  // ── Planes ─────────────────────────────────────────────────────────────
  const planesHTML = `<ul class="pn">${PLANES.map((p) => {
    const tp = p.t[lang]
    const extras = p.extras.map(app)
    return `<li id="plan-${p.id}"><h3>${esc(tp.nombre)}</h3><p>${esc(tp.gancho)}</p><ul class="pn-r">${tp.puntos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
${p.musulman ? `<p class="sello">${esc(t.halal)}</p>` : ''}
<p class="pn-p"><span>${esc(t.planPrecio)}</span> <bdi dir="ltr">2 h</bdi> ${precioTxt.corto} · <bdi dir="ltr">4 h</bdi> ${precioTxt.medio} · <bdi dir="ltr">8 h</bdi> ${precioTxt.completo}</p>
${extras.length ? `<div class="pn-x"><p>${esc(t.extrasT)}</p><div>${extras.map((a) => `<span><bdi dir="ltr">${esc(marca(a))}</bdi>${dto(a) ? ` <b dir="ltr">${esc(dto(a))}</b>` : ''}</span>`).join('')}</div></div>` : ''}</li>`
  }).join('')}</ul>`

  // ── Experiencias ───────────────────────────────────────────────────────
  const expHTML = `<ul class="ex">${EXPERIENCIAS.map((a) => {
    const tx = a.t[lang]
    const ciudad = a.ciudad ? CIUDADES[a.ciudad][lang] : t.sinCiudad
    return `<li><p class="ex-c">${esc(ciudad)}${a.musulman ? ` · <span class="ex-m">${esc(t.halal)}</span>` : ''}</p><h3><bdi dir="ltr">${esc(marca(a))}</bdi></h3><p>${esc(tx.que)}</p>
<p class="ex-p"><span>${esc(t.expPrecio)}</span>${dto(a) ? ` <b dir="ltr">${esc(dto(a))}</b>` : ''}</p><a href="${RUTA_VENTAJAS[lang]}${a.clave}/">${esc(t.ficha)} <span aria-hidden="true">${flecha(lang)}</span></a></li>`
  }).join('')}</ul>`

  const kit = KIT_LLEGADA.map(app).filter((a) => dto(a))
  const kitHTML = `<div class="kit"><div><h3>${esc(t.kitH)}</h3><p>${esc(t.kitP)}</p></div><ul>${kit.map((a) => `<li><bdi dir="ltr">${esc(a.nombre)}</bdi> <b dir="ltr">${esc(dto(a))}</b></li>`).join('')}</ul><a href="${t.todas[1]}#codigos">${esc(t.todas[0])} <span aria-hidden="true">${flecha(lang)}</span></a></div>`

  // ── JSON-LD ────────────────────────────────────────────────────────────
  const tony = { '@id': `${BASE}/#tony` }
  const ofertaGuia = (f) => ({
    '@type': 'Offer',
    '@id': `${url}#tarifa-${f.id}`,
    name: f.n,
    description: `${f.d}. ${f.u} ${t.paga} ${t.aparteT}: ${t.aparte}`,
    url: `${url}#tarifa-${f.id}`,
    price: f.yenes,
    priceCurrency: 'JPY',
    ...(f.desde ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: f.yenes, priceCurrency: 'JPY' } } : {}),
    ...(f.grupo6 ? { eligibleQuantity: { '@type': 'QuantitativeValue', maxValue: 6, unitText: 'people per group' } } : {}),
    availability: 'https://schema.org/InStock',
    offeredBy: tony,
    itemOffered: { '@type': 'Service', serviceType: 'Private tour guide', name: f.n, provider: tony, areaServed: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji'] },
  })
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${BASE}/#tony`, name: 'Tony Hanma', url: `${BASE}/${lang}/`, jobTitle: 'Private tour guide in Kansai', knowsLanguage: ['es', 'en', 'ar'] },
      { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: t.title, description: desc, inLanguage: lang, dateModified: HOY, about: tony, mainEntity: { '@id': `${url}#tarifas` } },
      {
        '@type': 'OfferCatalog', '@id': `${url}#tarifas`, name: t.tarifasH, description: `${t.tarifasP} ${t.paga} ${t.aparteT}: ${t.aparte}`,
        itemListElement: [
          ...filas.map(ofertaGuia),
          // Precio de cada temporada con su próxima ventana de fechas (validFrom/validThrough),
          // para que buscadores e IAs no den solo la tarifa base.
          ...TEMPORADAS_PRECIO.filter((x) => (x.recargo > 0 || x.fijo) && x.md).flatMap((x) => {
            const v = proximaVentana(x.md, HOY)
            const f = filaTemporada(PRECIO_RUTA, x)
            const tt = TXT_TEMPORADAS[lang]
            return [['medio', tt.medio], ['completo', tt.completo], ['lejos', tt.lejos]].map(([k, n]) => ({
              '@type': 'Offer', '@id': `${url}#temporada-${x.id}-${k}`, name: `${n} · ${x.nombre[lang]} (${x.fechas[lang]})`,
              description: `${tt.nota}`, url: `${url}#temporadas`, price: f[k], priceCurrency: 'JPY',
              validFrom: v.desde, validThrough: v.hasta,
              priceSpecification: { '@type': 'UnitPriceSpecification', price: f[k], priceCurrency: 'JPY', ...(k === 'lejos' ? { minPrice: f[k] } : {}), unitText: 'per group of up to 6 people', validFrom: v.desde, validThrough: v.hasta },
              eligibleQuantity: { '@type': 'QuantitativeValue', maxValue: 6, unitText: 'people per group' },
              availability: 'https://schema.org/InStock', offeredBy: tony,
              itemOffered: { '@type': 'Service', serviceType: 'Private tour guide', name: n, provider: tony, areaServed: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji'] },
            }))
          }),
          ...RUTAS_TONY.flatMap((id) => TEXTOS[lang][id].opciones.map((o, i) => ({
            '@type': 'Offer', name: `${TEXTOS[lang][id].titulo} · ${nombresTramo[META[id].tramos[i]] ?? o.nombre}`, description: o.texto,
            price: PRECIO_RUTA[META[id].tramos[i]], priceCurrency: 'JPY', url: `${url}#ciudades`, offeredBy: tony,
            itemOffered: { '@type': 'TouristTrip', name: `${TEXTOS[lang][id].titulo}: ${o.nombre}`, description: o.texto, provider: tony },
          }))),
          ...TOURS_INVIERNO.flatMap((tour) => tour.opciones.map((o) => ({
            '@type': 'Offer', name: [tour.nombre[lang], o.cuando[lang]].filter(Boolean).join(' · '), description: `${o.horas} · ${tour.fechas[lang]}. ${ti.nota}`,
            price: o.yenes, priceCurrency: 'JPY', url: `${url}#invierno`, offeredBy: tony,
            itemOffered: { '@type': 'TouristTrip', name: tour.nombre[lang], description: tour.fechas[lang], provider: tony },
          }))),
          ...MONTES_DATOS.filter((m) => m.yenes > 0).map(({ id, r, yenes }) => ({
            '@type': 'Offer', name: `${t.filas.monte.n}: ${tc(r.title, lang)} (${KANJI[id]})`, price: yenes, priceCurrency: 'JPY', url: `${url}#montana`, offeredBy: tony,
            itemOffered: { '@type': 'TouristTrip', name: tc(r.title, lang), description: tc(r.subtitle, lang), provider: tony },
          })),
        ],
      },
      {
        '@type': 'ItemList', '@id': `${url}#experiencias`, name: t.expH, description: t.expP,
        itemListElement: EXPERIENCIAS.map((a, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'TouristAttraction', name: marca(a), description: `${a.t[lang].que} ${t.expPrecio}.`, url: `${BASE}${RUTA_VENTAJAS[lang]}${a.clave}/`, isAccessibleForFree: false },
        })),
      },
      {
        '@type': 'ItemList', '@id': `${url}#planes`, name: t.planesH, description: t.planesP,
        itemListElement: PLANES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', serviceType: 'Private tour guide', name: p.t[lang].nombre, description: `${p.t[lang].gancho} ${p.t[lang].puntos.join('. ')}.`, provider: tony } })),
      },
      { '@type': 'FAQPage', '@id': `${url}#preguntas`, inLanguage: lang, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: t.nav.g1, item: url }] },
    ],
  }

  const secciones = Object.entries(t.secs)
  const fuentes = rtl
    ? 'family=IBM+Plex+Sans+Arabic:wght@400;500;600;700'
    : 'family=Geist:wght@400;500;600;700&family=Monoton&family=Tilt+Neon&family=Zen+Old+Mincho:wght@500'

  return `<!doctype html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}" data-estatica="precios">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="${lang === 'es' ? '#ffffff' : '#fdfcfa'}">
<link rel="canonical" href="${url}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${BASE}${RUTA[l]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${BASE}${RUTA.en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${BASE}/v8/og/kyoto.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fuentes}&display=swap">
<link rel="preload" as="image" href="/v7/fotos/portada-900.webp" imagesrcset="/v7/fotos/portada-600.webp 600w, /v7/fotos/portada-900.webp 900w" imagesizes="(min-width:960px) 44vw, 100vw">
<style>${lang === 'es' ? CSS_ES : CSS}${menuCSS}${equipoCSS}${lang === 'es' ? cabeceraEsCSS + pieEsCSS : lang === 'en' ? cabeceraEnCSS + pieEnCSS : ''}${AMBIENTE_NEON}</style>
</head>
<body>
<a class="saltar" href="#tarifas">${esc(t.secs.tarifas)}</a>
${lang === 'es' ? cabeceraEsHTML({ actual: RUTA.es, enPagina: secciones.map(([id, n]) => [n, `#${id}`]), idiomas: LANGS.filter((l) => l !== 'es').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'English' })) })  : lang === 'en' ? cabeceraEnHTML({ actual: RUTA.en, enPagina: secciones.map(([id, n]) => [n, `#${id}`]), ramasPagina: [{ titulo: t.nav.g2, enlaces: t.nav.tours }, { titulo: t.nav.g3, enlaces: t.nav.mas }], idiomas: LANGS.filter((l) => l !== 'en').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'Español' })) }): `<header class="top"><div class="kap"><a class="marca" href="/${lang}/">${LOGO_SAKURA} Tony Kansai Guide</a>
${navHTML({ etiqueta: t.nav.etiqueta, abrir: t.nav.abrir, grupos: [
  { t: t.nav.g1, enlaces: secciones.map(([id, n]) => [esc(n), `#${id}`]) },
  { t: t.nav.g2, enlaces: t.nav.tours.map(([n, h]) => [esc(n), h]) },
  { t: t.nav.g3, enlaces: [...t.nav.mas.map(([n, h]) => [esc(n), h]), ...LANGS.filter((l) => l !== lang).map((l) => ({ t: l === 'ar' ? 'العربية' : l === 'es' ? 'Español' : 'English', h: RUTA[l], hreflang: l, lang: l }))] },
], cta: { t: t.nav.cta, h: wa(t.msg) } })}</div></header>`}
<main>
<section class="heroe"><div class="kap heroe-k">
<div class="heroe-t">
<p class="ceja">${esc(t.ceja)}</p>
<h1>${esc(t.h1)}</h1>
<p class="respuesta">${vis(sinLejos(t.respuesta(precioTxt)))}</p>
<ul class="resumen" aria-label="${esc(t.tarifasH)}">${filas.filter((f) => f.id !== 'lejos').map((f) => `<li><a href="#tarifa-${f.id}"><span>${esc(f.n)}</span><b>${f.desde ? `<small>${esc(t.desde)}</small> ` : ''}${yen(f.yenes, lang)}</b></a></li>`).join('')}</ul>
</div>
<figure class="heroe-f"><img src="/v7/fotos/portada-900.webp" srcset="/v7/fotos/portada-600.webp 600w, /v7/fotos/portada-900.webp 900w" sizes="(min-width:960px) 44vw, 100vw" alt="${esc(FOTO_HEROE.tr?.[lang] ?? FOTO_HEROE.foto)}" width="900" height="600" fetchpriority="high"><figcaption>${esc(t.foto)}: <a href="${FOTO_HEROE.url}" rel="noopener">${esc(FOTO_HEROE.autor)}</a>, ${esc(FOTO_HEROE.licencia)}</figcaption></figure>
</div></section>

<section class="regla" aria-label="${esc(t.pagaT)} / ${esc(t.aparteT)}"><div class="kap regla-k">
<div><h2>${esc(t.pagaT)}</h2><p>${esc(t.paga)}</p></div>
<div><h2>${esc(t.aparteT)}</h2><p>${esc(t.aparte)}</p></div>
</div></section>

<nav class="indice" aria-label="${esc(t.indice)}"><div class="kap"><ul>${secciones.map(([id, n]) => `<li><a href="#${id}">${esc(n)}</a></li>`).join('')}</ul></div></nav>

<section class="bloque" id="tarifas"><div class="kap">
<h2>${esc(t.tarifasH)}</h2><p class="sub">${esc(t.tarifasP)}</p>
${tarifasHTML}
${temporadasHTML(lang)}
${notasHTML}
</div></section>

<section class="bloque bloque-inv" id="invierno"><div class="kap">
<h2>${esc(ti.titulo)}</h2><p class="sub">${esc(ti.entradilla)}</p>
${inviernoHTML}
</div></section>

<section class="bloque bloque-claro" id="incluye"><div class="kap">
<h2>${esc(t.incluyeH)}</h2>
${incluyeHTML}
</div></section>

<section class="bloque" id="ciudades"><div class="kap">
<h2>${esc(t.ciudadesH)}</h2><p class="sub">${esc(t.ciudadesP)}</p>
${plegado(lang, ciudadesHTML)}
</div></section>

<section class="bloque bloque-claro" id="montana"><div class="kap">
<h2>${esc(t.montanaH)}</h2><p class="sub">${esc(t.montanaP)}</p>
${plegado(lang, montanaHTML)}
</div></section>

<section class="bloque" id="planes"><div class="kap">
<h2>${esc(t.planesH)}</h2><p class="sub">${esc(t.planesP)}</p>
${plegado(lang, planesHTML)}
</div></section>

<section class="bloque bloque-claro" id="experiencias"><div class="kap">
<h2>${esc(t.expH)}</h2><p class="sub">${esc(t.expP)}</p>
<p class="mas"><a href="${t.todas[1]}">${esc(t.todas[0])} <span aria-hidden="true">${flecha(lang)}</span></a></p>
${plegado(lang, expHTML + kitHTML)}
</div></section>

<section class="bloque" id="preguntas"><div class="kap estrecho">
<h2>${esc(t.faqH)}</h2>
${faq.map(([q, a]) => `<details><summary>${esc(vis(q))}</summary><p>${esc(vis(a))}</p></details>`).join('')}
</div></section>

<section class="cierre"><div class="kap">
<h2>${esc(t.ctaH)}</h2><p>${esc(t.ctaP)}</p>
<a class="btn" href="${wa(t.msg)}" rel="noopener">${esc(t.ctaB)} <span aria-hidden="true">${flecha(lang)}</span></a>
</div></section>
</main>
${lang === 'es' ? pieEsHTML({ idiomas: LANGS.filter((l) => l !== 'es').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'English' })), extra: `${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi>`, equipo: equipoHTML({ lang, actual: 'tony' }) }) : lang === 'en' ? pieEnHTML({ idiomas: LANGS.filter((l) => l !== 'en').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'Español' })), extra: `${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi>`, equipo: equipoHTML({ lang, actual: 'tony' }) }) : `<footer>${pieHTML({ mas: t.pie.mas,
  intro: `<p>${esc(t.pie.intro)}</p>`,
  columnas: [
    { t: t.pie.c1, enlaces: t.nav.tours.map(([n, h]) => [esc(n), h]) },
    { t: t.nav.g3, enlaces: t.nav.mas.map(([n, h]) => [esc(n), h]) },
    { t: t.pie.c2, fija: true, html: `<p>WhatsApp: <a href="${wa(t.msg)}"><bdi dir="ltr">+34 665 777 507</bdi></a></p><p><a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a></p>` },
  ],
  equipo: equipoHTML({ lang, actual: 'tony' }),
  fin: `<span>© Tony Kansai Guide</span><span>${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi></span>`,
})}</footer>`}
${lang === 'es' ? '<script src="/caida.js" defer></script>\n' : ''}<script src="/js/pestanas.js" defer data-tras=".heroe" data-siempre=".regla,.cierre" data-etiquetas="${esc(JSON.stringify(t.secs))}"></script>
</body>
</html>
`
}

// Estilo sereno (21-11-2026, como la portada): washi, tinta índigo, titulares en
// Zen Old Mincho y el verde solo para la acción (antes papel crema y bermellón de
// torii, que Antonio llama «Japón barato»). Precios en cifras tabulares.
// 24-11-2026: la paleta «sakura empolvado» solo va en español; EN/AR siguen con la hoja de siempre.
// Ambiente «tubos de neón» (Tony, 6-12-2026: voto 7/10 «TONY KANSAI de tubos de neón», «precios»):
// noche, rosa neón y la fuente Monoton en un letrero decorativo. El letrero va en CSS (::before),
// así el texto de la página no cambia. Solo aspecto.
const AMBIENTE_NEON = `
:root{--papel:#0e0b12;--papel2:#16111b;--tarjeta:#1b1520;--tinta:#f6e9f0;--gris:#bcaeb8;--linea:rgba(246,233,240,.13);--acento:#ff6fae;--acento-t:#14080f;
--mn-tarjeta:#1b1520;--mn-texto:#f6e9f0;--mn-linea:rgba(246,233,240,.14);--mn-suave:#241a2a;--mn-acento:#ff6fae;color-scheme:dark}
body{background:var(--papel);color:var(--tinta)}
html[lang=es] section.eq:not([class*="eq--"]){--eq-fondo:#16111b;--eq-tenue:#bcaeb8;--eq-acento:#ff6fae}
.heroe-t::before{display:block;margin:0 0 18px;font:400 clamp(44px,7vw,92px)/1 Monoton,var(--sans);color:#ffd1e6;text-shadow:0 0 6px #ff6fae,0 0 18px #ff3d8b,0 0 42px #ff3d8b;animation:neon-parpadeo 6s infinite}
html[lang=es] .heroe-t::before{content:'PRECIOS'}html[lang=en] .heroe-t::before{content:'PRICES'}
h1{text-shadow:0 0 24px rgba(255,111,174,.25)}
.resumen b,.tarifa .precio,.precio b{color:#ffd1e6;text-shadow:0 0 10px rgba(255,61,139,.55)}
html .cab-es.cab-es{--ce-barra:rgba(14,11,18,.97);--ce-panel:#1b1520;--ce-banda:#16111b;--ce-tinta:#f6e9f0;--ce-tenue:#bcaeb8;--ce-vino:#ff9cc8;--ce-velo:#241a2a;--ce-activo:#2c1f33;--ce-verde:#ff6fae;--ce-verde-hondo:#ff8fbd;--ce-linea:rgba(246,233,240,.13)}
html .pie-es.pie-es{--pe-banda:#0a080d;--pe-tinta:#f6e9f0;--pe-tenue:#bcaeb8;--pe-vino:#ff9cc8;--pe-verde:#ff6fae;--pe-linea:rgba(246,233,240,.14)}
html .temporadas-tabla,html .temporadas-tabla tr{background:var(--tarjeta)!important;box-shadow:0 0 0 1px var(--linea)!important}
html .temporadas-tabla thead th{background:#241a2a;color:var(--gris)}
html .temporadas-tabla tr.tp-sakura{background:linear-gradient(90deg,#3a1d2c,transparent)!important}
body,body *:not(svg):not(svg *){font-family:'Tilt Neon',Geist,system-ui,sans-serif}
html[dir=rtl] body,html[dir=rtl] body *:not(svg):not(svg *){font-family:'IBM Plex Sans Arabic',system-ui,sans-serif}
h1,h2,h3{font-family:'Tilt Neon',Geist,sans-serif!important;font-weight:400!important;color:#ffe3f0!important;text-shadow:0 0 6px rgba(255,111,174,.8),0 0 20px rgba(255,61,139,.45)}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{font-family:'IBM Plex Sans Arabic',sans-serif!important}
.heroe-t::before,html .heroe-t::before{font-family:Monoton,var(--sans)!important}
main section+section{border-top:1px solid rgba(255,111,174,.35);box-shadow:0 -1px 14px rgba(255,61,139,.25)}
main :is(article,details,li[class],.regla-k>div,.tarifa,.temporadas-tabla,figure){border-radius:16px;box-shadow:0 0 0 1px rgba(255,111,174,.55),0 0 18px rgba(255,61,139,.18)!important}
main a.btn,main .btn,.cab-es a[class*=cta],.wa{background:transparent!important;color:#ffe3f0!important;border:2px solid #ff6fae!important;border-radius:999px!important;box-shadow:0 0 10px #ff3d8b,inset 0 0 10px rgba(255,61,139,.5)!important;text-shadow:0 0 6px #ff6fae}
main img{filter:saturate(.9) contrast(1.05) drop-shadow(0 0 18px rgba(255,61,139,.35))}
html .temporadas-tabla th small,html .temporadas-nota,html .temporadas-tabla td small{color:#d9c8d2!important}
html .pie-es .pie-es-nuevo{background:#ff6fae!important;color:#14080f!important}
html section.eq,html section.eq:not([class*="eq--"]){--eq-fondo:#16111b!important;--eq-texto:#f6e9f0!important;--eq-tenue:#bcaeb8!important;--eq-acento:#ff6fae!important;--eq-linea:rgba(246,233,240,.14)!important;color:#f6e9f0}
html section.eq strong,html section.eq summary{color:#f6e9f0!important}
#caida,#caida-boton{display:none!important}
/* Revisión 7-12: el borde de neón se pintaba en cajas que no tenían relleno lateral (texto pegado al
   tubo, «por grupo» cortado), y también en el plegable que ya envuelve otras tarjetas (caja dentro de caja). */
main :is(.regla-k>div,.tf-f){padding:20px 18px!important}
@media (min-width:720px){main :is(.regla-k>div,.tf-f){padding:24px 26px!important}main .regla-k>div+div{border:0!important}}
main .regla-k{padding-block:18px}
main .tf{border-top:0;display:grid;gap:14px}main .tf-f{border-bottom:0}
main .tf-dest::before{inset-inline-start:0;inset-block:18px;border-radius:0 3px 3px 0}
main #preguntas details{padding:2px 18px;margin-top:10px;border:0}
main #preguntas details>p{padding:0 0 16px}
main .regla-k{gap:12px}
/* La tabla de temporadas solo tenía hoja en español: en EN/AR salía sin formato y apretada. */
.temporadas{margin:28px 0 8px}.temporadas h3{margin:0 0 12px;font-size:1.3rem}
.temporadas-tabla{overflow-x:auto;-webkit-overflow-scrolling:touch}
.temporadas-tabla table{width:100%;min-width:560px;border-collapse:collapse;font-size:.95rem}
.temporadas-tabla th,.temporadas-tabla td{padding:14px 16px;text-align:start;border-bottom:1px solid var(--linea);vertical-align:middle}
.temporadas-tabla thead th{font-size:.82rem;font-weight:600}
.temporadas-tabla tbody th small{display:block;margin-top:2px;font-weight:400;font-size:.82rem}
.temporadas-tabla td{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}
.temporadas-tabla tr:last-child th,.temporadas-tabla tr:last-child td{border-bottom:0}
.temporadas-tabla tr.tp-sakura td{color:#ff9cc8}
.temporadas-nota{margin:10px 2px 0;font-size:.9rem}
@media (max-width:640px){html .temporadas-tabla{overflow:visible;background:none!important;box-shadow:none!important;border-radius:0}
.temporadas-tabla table,.temporadas-tabla tbody,.temporadas-tabla tr{display:block;min-width:0}.temporadas-tabla thead{display:none}
html .temporadas-tabla tr{display:grid;grid-template-columns:repeat(3,1fr);margin-bottom:10px;border-radius:16px;box-shadow:0 0 0 1px rgba(255,111,174,.45)!important;overflow:hidden}
.temporadas-tabla tbody th{grid-column:1/-1;padding:14px 14px 6px;border:0}
.temporadas-tabla td{align-self:end;padding:6px 14px 14px;border:0;font-size:1rem;white-space:normal}
.temporadas-tabla td::before{content:attr(data-l);display:block;font-size:.75rem;font-weight:500;color:#d9c8d2;margin-bottom:2px}}
html .cab-en.cab-en{--cn-barra:rgba(14,11,18,.97);--cn-panel:#1b1520;--cn-banda:#16111b;--cn-tinta:#f6e9f0;--cn-tenue:#bcaeb8;--cn-ai:#ff6fae;--cn-ai-hondo:#ff8fbd;--cn-oro:#ff6fae;--cn-oro-tinta:#ff9cc8;--cn-linea:rgba(246,233,240,.13);--logo-flor:#ff9cc8}
html .pie-en.pie-en{--pn-banda:#0a080d;--pn-tinta:#f6e9f0;--pn-tenue:#bcaeb8;--pn-rosa:#ff9cc8;--pn-vino:#ff9cc8;--pn-verde:#ff6fae;--pn-linea:rgba(246,233,240,.14);--logo-flor:#ff9cc8;border-top-color:#ff6fae}
.top .marca>span[aria-hidden]{display:none}
footer details li,.pie-en details li{overflow-wrap:anywhere}
main .cierre{background:var(--papel2)!important;color:var(--tinta)}main .cierre p{color:var(--gris)!important}
main details.plegado{border-radius:0!important;box-shadow:none!important;border-block:1px solid rgba(255,111,174,.35)}
main details.plegado>summary{color:#ffe3f0}
main details.plegado>summary::after{border-color:#ff9cc8}
main figure{overflow:hidden}main figure figcaption{margin:0;padding:7px 12px 9px;font-size:12px;color:#d9c8d2}
main figure img{border-radius:0!important;filter:saturate(.95)}
main .cd-c figure{box-shadow:none!important;border-radius:12px}
.resumen{grid-template-columns:repeat(2,minmax(0,1fr))!important}.resumen li{grid-column:auto!important}
.resumen a{border-color:rgba(255,111,174,.35)}
/* ── Menú único y créditos (public/js/pestanas.js, 7-12): variables del tema neón ── */
:root{--m-fondo:#0e0b12;--m-superficie:#16111b;--m-tinta:#f6e9f0;--m-tenue:#c9bac4;--m-acento:#ff6fae;--m-acento-tinta:#14080f;--m-linea:rgba(255,111,174,.28);--m-letra:'Tilt Neon',Geist,system-ui,sans-serif;--m-letra-titulo:'Tilt Neon',Geist,system-ui,sans-serif}
html[dir=rtl]{--m-letra:'IBM Plex Sans Arabic',system-ui,sans-serif;--m-letra-titulo:'IBM Plex Sans Arabic',system-ui,sans-serif}
html .mu-fondo-barra{background:rgba(14,11,18,.97);border-bottom:1px solid rgba(255,111,174,.45);box-shadow:0 6px 18px rgba(255,61,139,.16)}
/* Dos botones, dos papeles: el «Menú» de la cabecera lleva a otras páginas; el de la barra es el índice
   de esta página (más el contacto y los enlaces del pie). Se rotula «En esta página» para no confundirlos. */
html .mu-abrir{gap:0;font-size:0!important;background:transparent;color:#ffe3f0;border:2px solid #ff6fae;box-shadow:0 0 10px rgba(255,61,139,.55),inset 0 0 8px rgba(255,61,139,.3);text-shadow:0 0 6px #ff6fae}
html .mu-abrir::after{content:'En esta página';margin-inline-start:10px;font:400 16px/1 var(--m-letra)}
html[lang=en] .mu-abrir::after{content:'On this page'}html[lang=ar] .mu-abrir::after{content:'في هذه الصفحة'}
html .mu-abrir:hover{background:#ff6fae;color:#14080f;text-shadow:none}
html .mu-donde b{color:#f6e9f0}html .mu-donde b small{opacity:1;color:#ff9cc8}
html .mu-panel{border-inline-start:1px solid rgba(255,111,174,.45);box-shadow:0 0 40px rgba(255,61,139,.22)}
html .mu-panel h2,html .mu-grupo>h2{color:var(--m-tenue)!important;text-shadow:none!important;font:600 13px/1.3 var(--m-letra)!important;letter-spacing:.14em}
html[dir=rtl] .mu-grupo>h2{letter-spacing:0;font-size:14px!important}
html .mu-cab strong{color:#ffe3f0;text-shadow:0 0 8px rgba(255,111,174,.7)}
html .mu-lista a span{opacity:1;color:#ff9cc8}html .mu-lista a[aria-current=true] span{color:#14080f}
html .mu-contacto a{box-shadow:0 0 12px rgba(255,61,139,.5)}
/* Un solo menú: fuera las listas de partes que repetían el índice (cabecera ES/EN/AR y la franja de la página). */
main nav.indice,.cab-es details.cab-es-rama:not([class*="cab-es-rama-"]),.cab-en details.cab-en-rama:not([class*="cab-en-rama-"]),.top .mn-g:first-child{display:none!important}
/* Créditos de película: el papel en rosa neón y espaciado, los nombres en grande; la marca al final como letrero. */
footer.creditos{display:flex!important;flex-direction:column;align-items:stretch;padding:96px 20px 80px!important;background:#0a080d!important;border-top:1px solid rgba(255,111,174,.4)!important;box-shadow:0 -1px 18px rgba(255,61,139,.22)}
footer.creditos :is(.pie-es-in,.pie-en-in,.mn-pie,.pie-es-cols,.pie-en-cols,.pie-es-base,.pie-en-base){display:contents!important}
footer.creditos :is(.pie-es-primeros,.pie-en-primeros){order:1}
footer.creditos :is(.pie-es-col,.pie-en-col){order:2}
footer.creditos .mn-cols{order:2;padding:0!important}
footer.creditos section.eq{order:3}
footer.creditos :is(.pie-es-idiomas,.pie-en-idiomas,.pie-es-legal,.pie-en-legal){order:4}
footer.creditos :is(.pie-es-creditos,.pie-en-creditos){order:5}
footer.creditos :is(.pie-es-extra,.pie-en-extra,.pie-es-copy,.pie-en-copy){order:6}
footer.creditos :is(.pie-es-cabeza,.pie-en-cabeza,.mn-fin){order:7}
footer.creditos :is(summary,h2,h3,h4){margin:56px auto 14px!important;color:#ff9cc8!important;opacity:1!important;font:600 13px/1.4 'Tilt Neon',Geist,sans-serif!important;letter-spacing:.3em!important;text-shadow:0 0 8px rgba(255,61,139,.55)}
html[dir=rtl] footer.creditos :is(summary,h2,h3,h4){font:700 15px/1.5 'IBM Plex Sans Arabic',sans-serif!important;letter-spacing:0!important}
footer.creditos a{color:#f6e9f0!important;min-height:44px;display:inline-flex!important;align-items:center;justify-content:center;font-size:clamp(17px,1.7vw,21px)!important}
footer.creditos a:hover,footer.creditos a:focus-visible{color:#ffd1e6!important;text-shadow:0 0 10px #ff6fae}
footer.creditos li{padding:0!important}
footer.creditos :is(.pie-es-primeros,.pie-en-primeros,.pie-es-idiomas,.pie-en-idiomas,.pie-es-legal,.pie-en-legal){display:flex!important;flex-wrap:wrap;justify-content:center;gap:0 26px;max-width:720px;margin:28px auto 0!important}
footer.creditos :is(.pie-es-legal,.pie-en-legal) a{font-size:16px!important;color:#c9bac4!important}
/* «Ver todo (N)»: el resto de la lista sigue debajo, más pequeño y en filas, como el reparto secundario. */
footer.creditos :is(.pie-es-mas,.pie-en-mas)>summary{display:none!important}
footer.creditos :is(.pie-es-mas,.pie-en-mas)>ul{display:flex!important;flex-wrap:wrap;justify-content:center;gap:0 22px;max-width:720px!important;margin-top:6px!important}
footer.creditos :is(.pie-es-mas,.pie-en-mas) a{font-size:16px!important;color:#d9c8d2!important}
footer.creditos :is(.pie-es-nuevo,.pie-en-nuevo){margin-inline-start:8px;padding:2px 8px;border-radius:999px;font-size:12px;vertical-align:middle}
/* Créditos de las fotos: plegados, pero se pueden abrir (ratón y teclado). */
footer.creditos :is(.pie-es-creditos,.pie-en-creditos)>summary{pointer-events:auto!important;cursor:pointer!important;min-height:44px;display:flex!important;align-items:center;justify-content:center;width:max-content;max-width:100%;margin-top:48px!important;padding:0 18px;border:1px solid rgba(255,111,174,.4);border-radius:999px;letter-spacing:.2em!important}
footer.creditos :is(.pie-es-creditos,.pie-en-creditos) li{font-size:14px;line-height:1.5;color:#c9bac4;padding:4px 0!important}
footer.creditos :is(.pie-es-creditos,.pie-en-creditos) a{min-height:0;display:inline!important;font-size:14px!important;text-decoration:underline!important}
footer.creditos :is(.pie-es-extra,.pie-en-extra,.pie-es-copy,.pie-en-copy){display:block;text-align:center!important;margin:10px 0 0!important;font-size:14px;color:#c9bac4}
footer.creditos :is(.pie-es-extra,.pie-en-extra){margin-top:40px!important}
footer.creditos summary:not(:is(.pie-es-creditos,.pie-en-creditos)>summary)::after,footer.creditos summary::before{display:none!important}
footer.creditos :is(.pie-es-primeros,.pie-en-primeros) a{font:400 21px/1.3 'Tilt Neon',Geist,sans-serif!important}
/* Nuestros guías: el reparto. El enlace en grande y el nombre debajo, en rosa. */
footer.creditos section.eq{background:none!important;padding:0!important;border:0!important;box-shadow:none!important}
footer.creditos .eq-marca{display:none!important}
html footer.creditos section.eq summary{color:#ff9cc8!important;text-align:center!important;justify-content:center}
footer.creditos .eq-guias li{display:flex!important;flex-direction:column;align-items:center;margin-bottom:14px!important}
footer.creditos .eq-guias li a{min-height:40px}
footer.creditos .eq-quien{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#ff9cc8!important}
footer.creditos .eq-guias li a[aria-current]{color:#ffd1e6!important}
/* Título de cierre: el nombre de la web como letrero de neón. */
footer.creditos :is(.pie-es-cabeza,.pie-en-cabeza){margin-top:80px!important;padding-top:64px;border-top:1px solid rgba(255,111,174,.3)}
footer.creditos .v7-logo{display:flex;justify-content:center}
footer.creditos .v7-logo svg{display:none!important}
footer.creditos :is(.pie-es-cabeza,.pie-en-cabeza,.pie-es-marca,.pie-en-marca,.v7-logo){max-width:none!important;width:auto}
footer.creditos .v7-logo-texto{display:block!important;text-align:center}
footer.creditos .v7-logo-texto,footer.creditos .mn-fin>span:first-child{display:block;font:400 clamp(30px,6vw,60px)/1.15 Monoton,'Tilt Neon',sans-serif!important;letter-spacing:.02em!important;color:#ffd1e6!important;text-shadow:0 0 6px #ff6fae,0 0 18px #ff3d8b,0 0 40px #ff3d8b;text-transform:none!important;border:0!important;padding:0!important;text-decoration:none!important}
footer.creditos :is(.v7-logo-texto,.v7-logo,.pie-es-marca,.pie-en-marca)::after{display:none!important}
footer.creditos :is(.pie-es-marca,.pie-en-marca,.v7-logo,.v7-logo-texto){border:0!important;box-shadow:none!important;text-decoration:none!important;background:none!important}
html[dir=rtl] footer.creditos .mn-fin>span:first-child{font:600 clamp(26px,4.4vw,42px)/1.2 'IBM Plex Sans Arabic',system-ui,sans-serif!important}
header.top{z-index:70}
footer.creditos .v7-logo-guia{display:inline!important;margin:0!important;font:inherit!important;color:inherit!important;letter-spacing:inherit!important;text-transform:none!important}
footer.creditos :is(.pie-es-lema,.pie-en-lema){margin-top:22px!important;font-size:17px!important;color:#e7d9e1}
/* 29-12-2026: pie corto también aquí; las ramas, en un solo desplegable cerrado. */
html footer.creditos :is(.pie-es-todo,.pie-en-todo){order:1;width:100%;margin:0 auto!important;text-align:center}
html footer.creditos :is(.pie-es-todo,.pie-en-todo)>summary{justify-content:center;margin:0 auto!important}
html footer.creditos{padding:44px 20px 28px!important}
html footer.creditos :is(.pie-es-cabeza,.pie-en-cabeza,.mn-pie>:first-child){margin-top:20px!important}
html footer.creditos :is(.pie-es-primeros,.pie-en-primeros,.pie-es-base,.pie-en-base,.eq){margin-top:12px!important}
footer.creditos :is(.pie-es-contacto,.pie-en-contacto){display:flex;flex-wrap:wrap;justify-content:center;gap:4px 24px;margin-top:14px!important}
footer.creditos :is(.pie-es-contacto,.pie-en-contacto) svg{display:inline-block;margin-inline-end:8px}
/* Árabe: el pie es otro (columnas mn-); misma idea. */
footer.creditos .mn-intro p{font-size:17px!important;color:#e7d9e1}
footer.creditos :is(.mn-intro,.mn-intro p,.mn-col,.mn-col summary,.mn-col ul,.mn-col li,.mn-col p){text-align:center!important}
footer.creditos .mn-cols p{font-size:17px!important}
footer.creditos .mn-fin{margin-top:80px!important;padding-top:64px!important;border-top:1px solid rgba(255,111,174,.3);display:flex!important;flex-direction:column;align-items:center;gap:14px;max-width:none!important}
footer.creditos .mn-fin>span:first-child{direction:ltr}
footer.creditos .mn-fin>span+span{font-size:14px;color:#c9bac4}
@media (max-width:600px){footer.creditos{padding:72px 16px 64px!important}footer.creditos :is(summary,h2,h3,h4){margin-top:44px!important}}
@keyframes neon-parpadeo{0%,18%,22%,62%,64%,100%{opacity:1}20%,63%{opacity:.55}}
@media (prefers-reduced-motion:reduce){.heroe-t::before{animation:none}}
`
const CSS_ES = `html[lang=es] section.eq:not([class*="eq--"]){--eq-fondo:#ffffff;--eq-tenue:#515b67;--eq-acento:#2d684c}

:root{--papel:#ffffff;--papel2:#f1f4f6;--tarjeta:#ffffff;--tinta:#1e2a36;--gris:#515b67;--linea:rgba(30,42,54,.12);--acento:#2d684c;--acento-t:#fff;
--mn-tarjeta:#ffffff;--mn-texto:#1e2a36;--mn-linea:rgba(30,42,54,.14);--mn-suave:#ffffff;--mn-acento:#2d684c;
--sans:'Geist',system-ui,-apple-system,'Segoe UI',sans-serif;--serif:'Zen Old Mincho','Hiragino Mincho ProN','Yu Mincho',Georgia,serif;--r:14px}
html[dir=rtl]{--sans:'IBM Plex Sans Arabic',system-ui,sans-serif;--serif:'IBM Plex Sans Arabic',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--papel);color:var(--tinta);font:400 16px/1.6 var(--sans);overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-underline-offset:3px}
h1,h2,h3{font-family:var(--serif);font-weight:600;line-height:1.12;margin:0;text-wrap:balance;letter-spacing:-.01em}
h1,h2{font-weight:500}
details.plegado{margin-top:18px;border-block:1px solid var(--linea)}
details.plegado>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:52px;font-weight:600}
details.plegado>summary::-webkit-details-marker{display:none}
details.plegado>summary::after{content:'';flex:none;width:8px;height:8px;border:solid var(--gris);border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg)}
details.plegado[open]>summary::after{transform:translateY(1px) rotate(-135deg)}
details.plegado[open]{padding-bottom:18px}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:0;line-height:1.35;font-weight:700}
p{margin:0}
[dir=ltr]{unicode-bidi:isolate}
bdi,.tf-p b,.resumen b,.mt-p b,.cd-o i{font-variant-numeric:tabular-nums}
.kap{max-width:1120px;margin:0 auto;padding:0 16px}
@media (min-width:720px){.kap{padding:0 28px}}
.saltar{position:absolute;top:8px;inset-inline-start:16px;z-index:100;background:var(--tarjeta);padding:8px 12px;border-radius:8px;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}.saltar:focus{clip-path:none;width:auto;height:auto}
:focus-visible{outline:2px solid var(--acento);outline-offset:2px}
/* Cabecera */
.top{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--tarjeta) 94%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--linea)}
.top .kap{display:flex;align-items:center;gap:12px;min-height:60px}
.marca{font:600 17px/1 var(--sans);text-decoration:none;white-space:nowrap;display:flex;gap:8px;align-items:center}
.marca span{color:var(--acento)}
@media (max-width:420px){.marca{font-size:15px}}
/* Portada */
.heroe{padding:28px 0 36px}
.heroe-k{display:grid;gap:24px}
@media (min-width:960px){.heroe{padding:56px 0 64px}.heroe-k{grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}}
.ceja{font:600 12px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--acento);margin-bottom:12px}
html[dir=rtl] .ceja{letter-spacing:0;font-size:14px}
h1{font-size:clamp(34px,7.4vw,64px)}
.respuesta{margin-top:16px;font-size:17px;line-height:1.65;color:var(--gris);max-width:62ch}
.respuesta bdi{color:var(--tinta);font-weight:600}
.resumen{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
@media (max-width:559px){.resumen li:last-child:nth-child(odd){grid-column:1/-1}}@media (min-width:560px){.resumen{grid-template-columns:repeat(6,minmax(0,1fr))}.resumen li{grid-column:span 2}.resumen li:nth-child(n+4){grid-column:span 3}}
.resumen a{display:flex;flex-direction:column;gap:4px;height:100%;padding:12px 14px;border:1px solid var(--linea);border-radius:12px;background:var(--tarjeta);text-decoration:none;transition:border-color .2s}
.resumen a:hover{border-color:var(--tinta)}
.resumen span{font-size:13px;color:var(--gris);line-height:1.3}
.resumen b{font-size:21px;font-weight:600;letter-spacing:-.01em}
.resumen small{font-size:12px;font-weight:500;color:var(--gris)}
.heroe-f{margin:0}
.heroe-f img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:var(--r)}
figcaption{font-size:11px;color:var(--gris);margin-top:6px}
figcaption a{color:inherit}
/* La regla de oro: guía aparte de todo lo demás */
.regla{background:var(--mn-suave);color:var(--tinta)}
.regla-k{display:grid;gap:0;padding-top:4px;padding-bottom:4px}
@media (min-width:720px){.regla-k{grid-template-columns:1fr 1fr}}
.regla-k>div{padding:22px 0}
.regla-k>div+div{border-top:1px solid var(--linea)}
@media (min-width:720px){.regla-k>div{padding:30px 0}.regla-k>div+div{border-top:0;border-inline-start:1px solid var(--linea);padding-inline-start:32px}}
.regla h2{font-size:clamp(22px,3.2vw,30px);margin-bottom:6px}
.regla-k>div:first-child h2{color:var(--acento)}
.regla p{color:var(--gris);max-width:52ch}
/* Precio según la temporada */
.temporadas { margin: 28px 0 8px; }
.temporadas h3 { margin: 0 0 12px; font-size: 1.3rem; }
.temporadas-tabla { overflow-x: auto; border-radius: 18px; background: #fff; box-shadow: 0 0 0 1px rgba(30,42,54,.1); -webkit-overflow-scrolling: touch; }
.temporadas-tabla table { width: 100%; min-width: 560px; border-collapse: collapse; font-size: .95rem; }
.temporadas-tabla th, .temporadas-tabla td { padding: 14px 16px; text-align: start; border-bottom: 1px solid rgba(30,42,54,.1); vertical-align: middle; }
.temporadas-tabla thead th { background: #f1f4f6; font-size: .78rem; font-weight: 600; color: #515b67; }
.temporadas-tabla tbody th small { display: block; margin-top: 2px; font-weight: 400; font-size: .8rem; color: #515b67; }
.temporadas-tabla td { font-variant-numeric: tabular-nums; font-weight: 600; white-space: nowrap; }
.temporadas-tabla tr:last-child th, .temporadas-tabla tr:last-child td { border-bottom: 0; }
.temporadas-tabla tr.tp-sakura { background: linear-gradient(90deg, #fdeef3, transparent); }
.temporadas-tabla tr.tp-sakura td { color: #9d4569; }
.temporadas-nota { margin: 10px 2px 0; font-size: .88rem; color: #515b67; }
@media (max-width: 640px) {
  .temporadas-tabla { overflow: visible; background: none; box-shadow: none; }
  .temporadas-tabla table, .temporadas-tabla tbody, .temporadas-tabla tr { display: block; min-width: 0; }
  .temporadas-tabla thead { display: none; }
  .temporadas-tabla tr { display: grid; grid-template-columns: repeat(3, 1fr); margin-bottom: 10px; border-radius: 16px; background: #fff; box-shadow: 0 0 0 1px rgba(30,42,54,.1); overflow: hidden; }
  .temporadas-tabla tbody th { grid-column: 1 / -1; padding: 14px 14px 6px; border: 0; }
  .temporadas-tabla td { align-self: end; padding: 6px 14px 14px; border: 0; font-size: 1rem; white-space: normal; }
  .temporadas-tabla td::before { content: attr(data-l); display: block; font-size: .72rem; font-weight: 500; color: #515b67; margin-bottom: 2px; }
}
/* Índice de secciones (se desliza en el móvil) */
.indice{position:sticky;top:60px;z-index:40;background:var(--papel);border-bottom:1px solid var(--linea)}
.indice ul{list-style:none;margin:0;padding:10px 0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.indice ul::-webkit-scrollbar{display:none}
.indice a{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--linea);text-decoration:none;font-size:14px;white-space:nowrap;background:var(--tarjeta)}
.indice a:hover{border-color:var(--tinta)}
/* Bloques */
.bloque{padding:52px 0;scroll-margin-top:112px}
@media (min-width:720px){.bloque{padding:80px 0}}
.bloque-claro{background:var(--papel2)}
.bloque>.kap>h2{font-size:clamp(28px,5vw,44px)}
.sub{color:var(--gris);margin:10px 0 28px;max-width:64ch;font-size:16.5px}
.estrecho{max-width:820px}
.mas{margin-top:18px}.mas a{font-weight:600}
/* Tarifario */
.tf{list-style:none;margin:0;padding:0;border-top:2px solid var(--tinta)}
.tf-f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;padding:22px 0;border-bottom:1px solid var(--linea);scroll-margin-top:120px}
.tf-dest{position:relative}
.tf-dest::before{content:"";position:absolute;inset-block:14px;inset-inline-start:-14px;width:3px;border-radius:3px;background:var(--acento)}
@media (max-width:719px){.tf-dest::before{inset-inline-start:-10px}}
.tf-q h3{font-size:clamp(21px,3vw,27px)}
.tf-d{font-weight:600;font-size:14px;margin-top:4px}
.tf-u{color:var(--gris);margin-top:4px;max-width:56ch}
.tf-l{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-weight:600;font-size:15px;min-height:32px}
.tf-p{text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.tf-p small{font-size:13px;color:var(--gris)}
.tf-p b{font-family:var(--sans);font-size:clamp(26px,4.4vw,38px);font-weight:600;letter-spacing:-.02em;line-height:1}
.tf-p span{font-size:13px;color:var(--gris)}
.bloque-inv{background:var(--tarjeta)}
.inv-op{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px;max-width:30rem}
.inv-op li{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;color:var(--gris);padding-top:4px;border-top:1px dashed var(--linea)}
.inv-op b{color:var(--tinta);font-weight:600;white-space:nowrap}
.inv-nota{margin:16px 0 0;color:var(--gris);font-size:14.5px}
.tf-p em{font-style:normal;font-size:12.5px;color:var(--gris);margin-top:4px}
@media (max-width:519px){.tf-f{grid-template-columns:1fr}.tf-p{align-items:flex-start;text-align:start;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin-top:6px}.tf-p em{flex-basis:100%;margin-top:0}}
.nt{margin-top:36px}
.nt h3{font-size:22px;margin-bottom:8px}
.nt dl{margin:0;display:grid;gap:0}
.nt dl>div{padding:14px 0;border-bottom:1px solid var(--linea);display:grid;gap:4px}
@media (min-width:720px){.nt dl>div{grid-template-columns:240px minmax(0,1fr);gap:24px}}
.nt dt{font-weight:600}
.nt dd{margin:0;color:var(--gris)}
.nt dd a{color:var(--tinta);font-weight:600;white-space:nowrap}
/* Qué incluye */
.inc{display:grid;gap:14px;margin-top:24px}
@media (min-width:720px){.inc{grid-template-columns:1fr 1fr;gap:20px}}
.inc>div{padding:22px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea)}
.inc h3{font-size:20px;margin-bottom:12px}
.inc ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.inc li{position:relative;padding-inline-start:26px}
.inc li::before{position:absolute;inset-inline-start:0;top:0;font-weight:700}
.inc-si li::before{content:"✓";color:#2f6b3a}
.inc-no{border-color:var(--tinta)!important}
.inc-no li::before{content:"✕";color:var(--acento)}
/* Ciudades */
.cd{list-style:none;margin:0;padding:0;display:grid;gap:18px}
.cd-c{display:grid;gap:16px;padding:16px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea)}
@media (min-width:720px){.cd-c{grid-template-columns:280px minmax(0,1fr);gap:24px;padding:20px}}
.cd-c figure{margin:0}
.cd-c img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:calc(var(--r) - 6px)}
.cd-t h3{font-size:26px}
.cd-desde{font-size:13px;font-weight:600;color:var(--acento);margin:4px 0 8px}
.cd-t>p:not(.cd-desde){color:var(--gris)}
.cd-o{list-style:none;margin:14px 0 0;padding:0;border-top:1px solid var(--linea)}
.cd-o li{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:12px 0;border-bottom:1px solid var(--linea)}
.cd-o li div{display:grid;gap:2px}
.cd-o span{color:var(--gris);font-size:15px}
.cd-o i{font-style:normal;font-weight:600;font-size:18px;white-space:nowrap}
/* Montaña */
.mt{list-style:none;margin:0;padding:0;display:grid;gap:0;border-top:2px solid var(--tinta)}
@media (min-width:860px){.mt{grid-template-columns:1fr 1fr;column-gap:40px}}
.mt li{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:14px;align-items:start;padding:16px 0;border-bottom:1px solid var(--linea)}
.mt-k{font:500 15px/1.2 'Hiragino Mincho ProN','Yu Mincho',serif;writing-mode:vertical-rl;color:var(--acento);justify-self:center;max-height:96px}
.mt-t h3{font-size:19px}
.mt-t p{color:var(--gris);font-size:14.5px;margin-top:2px}
.mt-m{font-size:13px!important}
.mt-p{text-align:end;display:grid;gap:2px}
.mt-p b{font-size:20px;font-weight:600}
.mt-p span{font-size:12px;color:var(--gris)}
/* Planes */
.pn{list-style:none;margin:0;padding:0;display:grid;gap:14px}
@media (min-width:720px){.pn{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1040px){.pn{grid-template-columns:repeat(3,minmax(0,1fr))}}
.pn>li{display:flex;flex-direction:column;gap:10px;padding:20px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea);scroll-margin-top:120px}
.pn h3{font-size:21px}
.pn>li>p{color:var(--gris)}
.pn-r{margin:0;padding-inline-start:18px;display:grid;gap:4px;font-size:15px}
.sello{align-self:flex-start;font-size:13px;font-weight:600;color:#2f6b3a;border:1px solid currentColor;border-radius:999px;padding:3px 10px}
.pn-p{margin-top:auto!important;padding-top:12px;border-top:1px solid var(--linea);font-size:14.5px;color:var(--tinta)!important}
.pn-p span{color:var(--gris)}
.pn-x p{font-size:12.5px;font-weight:600;color:var(--gris);margin-bottom:6px}
.pn-x div{display:flex;flex-wrap:wrap;gap:6px}
.pn-x span{font-size:13px;padding:4px 10px;border-radius:999px;background:var(--papel2)}
.pn-x b,.ex-p b,.kit b{color:var(--acento);font-weight:700}
/* Experiencias */
.ex{list-style:none;margin:0;padding:0;display:grid;gap:12px}
@media (min-width:640px){.ex{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1000px){.ex{grid-template-columns:repeat(3,minmax(0,1fr))}}
.ex>li{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea)}
.ex-c{font-size:12.5px;font-weight:600;color:var(--gris);letter-spacing:.04em}
.ex-m{color:#2f6b3a}
.ex h3{font-size:19px;font-family:var(--sans)}
.ex>li>p:not(.ex-c):not(.ex-p){color:var(--gris);font-size:15px}
.ex-p{margin-top:auto!important;padding-top:10px;border-top:1px dashed var(--linea);font-size:13.5px}
.ex>li>a{font-weight:600;font-size:14.5px;min-height:32px;display:inline-flex;align-items:center;gap:6px}
.kit{margin-top:28px;padding:20px;border-radius:var(--r);border:1px solid var(--tinta);display:grid;gap:14px;background:var(--tarjeta)}
@media (min-width:860px){.kit{grid-template-columns:1fr auto auto;align-items:center;gap:28px}}
.kit h3{font-size:20px}.kit p{color:var(--gris);font-size:15px;margin-top:2px}
.kit ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.kit li{font-size:14px;padding:6px 12px;border-radius:999px;background:var(--papel2)}
.kit>a{font-weight:600;white-space:nowrap}
/* Preguntas */
#preguntas details{border-top:1px solid var(--linea);padding:4px 0}
#preguntas details:last-of-type{border-bottom:1px solid var(--linea)}
#preguntas summary{cursor:pointer;font-weight:600;font-size:17px;min-height:52px;display:flex;align-items:center;list-style:none;gap:12px;justify-content:space-between}
#preguntas summary::-webkit-details-marker{display:none}
#preguntas summary::after{content:"+";font-size:22px;color:var(--acento);flex:none}
#preguntas details[open] summary::after{content:"−"}
#preguntas details p{color:var(--gris);padding:0 0 16px;max-width:68ch}
#preguntas h2{margin-bottom:20px}
/* Cierre */
.cierre{padding:64px 0;background:var(--tarjeta);color:var(--tinta);text-align:center}
.cierre h2{font-size:clamp(28px,5vw,44px)}
.cierre p{color:var(--gris);margin:10px auto 24px;max-width:48ch}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;background:var(--acento);color:var(--acento-t);font-weight:600;font-size:17px;text-decoration:none;transition:transform .15s;border-radius:12px}
.btn:active{transform:scale(.97)}
footer{background:var(--papel2);padding-top:48px;color:var(--tinta)}
/* Móvil 24-11: la cabecera cabe en 320 px (antes el menú se salía 2 px) */
@media (max-width:400px){
.top .kap{gap:8px}
.top .marca{font-size:14px;gap:6px;min-width:0;flex:0 1 auto;white-space:normal;line-height:1.15}
.top .mn-nav{gap:4px!important;flex:0 0 auto}
.top .mn-js .mn-cta{padding:0 12px;font-size:14px}
}
main h1,main h2,main h3,main dt,main td,main th{overflow-wrap:break-word}
.indice a{min-height:44px}
`.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '')
const CSS = `
:root{--papel:#fdfcfa;--papel2:#f7f3ee;--tarjeta:#ffffff;--tinta:#1e2a36;--gris:#56606c;--linea:rgba(30,42,54,.12);--acento:#2a7352;--acento-t:#fff;
--mn-tarjeta:#ffffff;--mn-texto:#1e2a36;--mn-linea:rgba(30,42,54,.14);--mn-suave:#edf4fa;--mn-acento:#2a7352;
--sans:'Geist',system-ui,-apple-system,'Segoe UI',sans-serif;--serif:'Zen Old Mincho','Hiragino Mincho ProN','Yu Mincho',Georgia,serif;--r:14px}
html[dir=rtl]{--sans:'IBM Plex Sans Arabic',system-ui,sans-serif;--serif:'IBM Plex Sans Arabic',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--papel);color:var(--tinta);font:400 16px/1.6 var(--sans);overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-underline-offset:3px}
h1,h2,h3{font-family:var(--serif);font-weight:600;line-height:1.12;margin:0;text-wrap:balance;letter-spacing:-.01em}
h1,h2{font-weight:500}
details.plegado{margin-top:18px;border-block:1px solid var(--linea)}
details.plegado>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:52px;font-weight:600}
details.plegado>summary::-webkit-details-marker{display:none}
details.plegado>summary::after{content:'';flex:none;width:8px;height:8px;border:solid var(--gris);border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg)}
details.plegado[open]>summary::after{transform:translateY(1px) rotate(-135deg)}
details.plegado[open]{padding-bottom:18px}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:0;line-height:1.35;font-weight:700}
p{margin:0}
[dir=ltr]{unicode-bidi:isolate}
bdi,.tf-p b,.resumen b,.mt-p b,.cd-o i{font-variant-numeric:tabular-nums}
.kap{max-width:1120px;margin:0 auto;padding:0 16px}
@media (min-width:720px){.kap{padding:0 28px}}
.saltar{position:absolute;top:8px;inset-inline-start:16px;z-index:100;background:var(--tarjeta);padding:8px 12px;border-radius:8px;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}.saltar:focus{clip-path:none;width:auto;height:auto}
:focus-visible{outline:2px solid var(--acento);outline-offset:2px}
/* Cabecera */
.top{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--papel) 92%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--linea)}
.top .kap{display:flex;align-items:center;gap:12px;min-height:60px}
.marca{font:600 17px/1 var(--sans);text-decoration:none;white-space:nowrap;display:flex;gap:8px;align-items:center}
.marca span{color:var(--acento)}
@media (max-width:420px){.marca{font-size:15px}}
/* Portada */
.heroe{padding:28px 0 36px}
.heroe-k{display:grid;gap:24px}
@media (min-width:960px){.heroe{padding:56px 0 64px}.heroe-k{grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}}
.ceja{font:600 12px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--acento);margin-bottom:12px}
html[dir=rtl] .ceja{letter-spacing:0;font-size:14px}
h1{font-size:clamp(34px,7.4vw,64px)}
.respuesta{margin-top:16px;font-size:17px;line-height:1.65;color:var(--gris);max-width:62ch}
.respuesta bdi{color:var(--tinta);font-weight:600}
.resumen{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
@media (max-width:559px){.resumen li:last-child:nth-child(odd){grid-column:1/-1}}@media (min-width:560px){.resumen{grid-template-columns:repeat(6,minmax(0,1fr))}.resumen li{grid-column:span 2}.resumen li:nth-child(n+4){grid-column:span 3}}
.resumen a{display:flex;flex-direction:column;gap:4px;height:100%;padding:12px 14px;border:1px solid var(--linea);border-radius:12px;background:var(--tarjeta);text-decoration:none;transition:border-color .2s}
.resumen a:hover{border-color:var(--tinta)}
.resumen span{font-size:13px;color:var(--gris);line-height:1.3}
.resumen b{font-size:21px;font-weight:600;letter-spacing:-.01em}
.resumen small{font-size:12px;font-weight:500;color:var(--gris)}
.heroe-f{margin:0}
.heroe-f img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:var(--r)}
figcaption{font-size:11px;color:var(--gris);margin-top:6px}
figcaption a{color:inherit}
/* La regla de oro: guía aparte de todo lo demás */
.regla{background:var(--mn-suave);color:var(--tinta)}
.regla-k{display:grid;gap:0;padding-top:4px;padding-bottom:4px}
@media (min-width:720px){.regla-k{grid-template-columns:1fr 1fr}}
.regla-k>div{padding:22px 0}
.regla-k>div+div{border-top:1px solid var(--linea)}
@media (min-width:720px){.regla-k>div{padding:30px 0}.regla-k>div+div{border-top:0;border-inline-start:1px solid var(--linea);padding-inline-start:32px}}
.regla h2{font-size:clamp(22px,3.2vw,30px);margin-bottom:6px}
.regla-k>div:first-child h2{color:var(--acento)}
.regla p{color:var(--gris);max-width:52ch}
/* Índice de secciones (se desliza en el móvil) */
.indice{position:sticky;top:60px;z-index:40;background:var(--papel);border-bottom:1px solid var(--linea)}
.indice ul{list-style:none;margin:0;padding:10px 0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.indice ul::-webkit-scrollbar{display:none}
.indice a{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--linea);text-decoration:none;font-size:14px;white-space:nowrap;background:var(--tarjeta)}
.indice a:hover{border-color:var(--tinta)}
/* Bloques */
.bloque{padding:52px 0;scroll-margin-top:112px}
@media (min-width:720px){.bloque{padding:80px 0}}
.bloque-claro{background:var(--papel2)}
.bloque>.kap>h2{font-size:clamp(28px,5vw,44px)}
.sub{color:var(--gris);margin:10px 0 28px;max-width:64ch;font-size:16.5px}
.estrecho{max-width:820px}
.mas{margin-top:18px}.mas a{font-weight:600}
/* Tarifario */
.tf{list-style:none;margin:0;padding:0;border-top:2px solid var(--tinta)}
.tf-f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;padding:22px 0;border-bottom:1px solid var(--linea);scroll-margin-top:120px}
.tf-dest{position:relative}
.tf-dest::before{content:"";position:absolute;inset-block:14px;inset-inline-start:-14px;width:3px;border-radius:3px;background:var(--acento)}
@media (max-width:719px){.tf-dest::before{inset-inline-start:-10px}}
.tf-q h3{font-size:clamp(21px,3vw,27px)}
.tf-d{font-weight:600;font-size:14px;margin-top:4px}
.tf-u{color:var(--gris);margin-top:4px;max-width:56ch}
.tf-l{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-weight:600;font-size:15px;min-height:32px}
.tf-p{text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.tf-p small{font-size:13px;color:var(--gris)}
.tf-p b{font-family:var(--sans);font-size:clamp(26px,4.4vw,38px);font-weight:600;letter-spacing:-.02em;line-height:1}
.tf-p span{font-size:13px;color:var(--gris)}
.tf-p em{font-style:normal;font-size:12.5px;color:var(--gris);margin-top:4px}
@media (max-width:519px){.tf-f{grid-template-columns:1fr}.tf-p{align-items:flex-start;text-align:start;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin-top:6px}.tf-p em{flex-basis:100%;margin-top:0}}
.nt{margin-top:36px}
.nt h3{font-size:22px;margin-bottom:8px}
.nt dl{margin:0;display:grid;gap:0}
.nt dl>div{padding:14px 0;border-bottom:1px solid var(--linea);display:grid;gap:4px}
@media (min-width:720px){.nt dl>div{grid-template-columns:240px minmax(0,1fr);gap:24px}}
.nt dt{font-weight:600}
.nt dd{margin:0;color:var(--gris)}
.nt dd a{color:var(--tinta);font-weight:600;white-space:nowrap}
/* Qué incluye */
.inc{display:grid;gap:14px;margin-top:24px}
@media (min-width:720px){.inc{grid-template-columns:1fr 1fr;gap:20px}}
.inc>div{padding:22px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea)}
.inc h3{font-size:20px;margin-bottom:12px}
.inc ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.inc li{position:relative;padding-inline-start:26px}
.inc li::before{position:absolute;inset-inline-start:0;top:0;font-weight:700}
.inc-si li::before{content:"✓";color:#2f6b3a}
.inc-no{border-color:var(--tinta)!important}
.inc-no li::before{content:"✕";color:var(--acento)}
/* Ciudades */
.cd{list-style:none;margin:0;padding:0;display:grid;gap:18px}
.cd-c{display:grid;gap:16px;padding:16px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea)}
@media (min-width:720px){.cd-c{grid-template-columns:280px minmax(0,1fr);gap:24px;padding:20px}}
.cd-c figure{margin:0}
.cd-c img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:calc(var(--r) - 6px)}
.cd-t h3{font-size:26px}
.cd-desde{font-size:13px;font-weight:600;color:var(--acento);margin:4px 0 8px}
.cd-t>p:not(.cd-desde){color:var(--gris)}
.cd-o{list-style:none;margin:14px 0 0;padding:0;border-top:1px solid var(--linea)}
.cd-o li{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:12px 0;border-bottom:1px solid var(--linea)}
.cd-o li div{display:grid;gap:2px}
.cd-o span{color:var(--gris);font-size:15px}
.cd-o i{font-style:normal;font-weight:600;font-size:18px;white-space:nowrap}
/* Montaña */
.mt{list-style:none;margin:0;padding:0;display:grid;gap:0;border-top:2px solid var(--tinta)}
@media (min-width:860px){.mt{grid-template-columns:1fr 1fr;column-gap:40px}}
.mt li{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:14px;align-items:start;padding:16px 0;border-bottom:1px solid var(--linea)}
.mt-k{font:500 15px/1.2 'Hiragino Mincho ProN','Yu Mincho',serif;writing-mode:vertical-rl;color:var(--acento);justify-self:center;max-height:96px}
.mt-t h3{font-size:19px}
.mt-t p{color:var(--gris);font-size:14.5px;margin-top:2px}
.mt-m{font-size:13px!important}
.mt-p{text-align:end;display:grid;gap:2px}
.mt-p b{font-size:20px;font-weight:600}
.mt-p span{font-size:12px;color:var(--gris)}
/* Planes */
.pn{list-style:none;margin:0;padding:0;display:grid;gap:14px}
@media (min-width:720px){.pn{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1040px){.pn{grid-template-columns:repeat(3,minmax(0,1fr))}}
.pn>li{display:flex;flex-direction:column;gap:10px;padding:20px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea);scroll-margin-top:120px}
.pn h3{font-size:21px}
.pn>li>p{color:var(--gris)}
.pn-r{margin:0;padding-inline-start:18px;display:grid;gap:4px;font-size:15px}
.sello{align-self:flex-start;font-size:13px;font-weight:600;color:#2f6b3a;border:1px solid currentColor;border-radius:999px;padding:3px 10px}
.pn-p{margin-top:auto!important;padding-top:12px;border-top:1px solid var(--linea);font-size:14.5px;color:var(--tinta)!important}
.pn-p span{color:var(--gris)}
.pn-x p{font-size:12.5px;font-weight:600;color:var(--gris);margin-bottom:6px}
.pn-x div{display:flex;flex-wrap:wrap;gap:6px}
.pn-x span{font-size:13px;padding:4px 10px;border-radius:999px;background:var(--papel2)}
.pn-x b,.ex-p b,.kit b{color:var(--acento);font-weight:700}
/* Experiencias */
.ex{list-style:none;margin:0;padding:0;display:grid;gap:12px}
@media (min-width:640px){.ex{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1000px){.ex{grid-template-columns:repeat(3,minmax(0,1fr))}}
.ex>li{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:var(--r);background:var(--tarjeta);border:1px solid var(--linea)}
.ex-c{font-size:12.5px;font-weight:600;color:var(--gris);letter-spacing:.04em}
.ex-m{color:#2f6b3a}
.ex h3{font-size:19px;font-family:var(--sans)}
.ex>li>p:not(.ex-c):not(.ex-p){color:var(--gris);font-size:15px}
.ex-p{margin-top:auto!important;padding-top:10px;border-top:1px dashed var(--linea);font-size:13.5px}
.ex>li>a{font-weight:600;font-size:14.5px;min-height:32px;display:inline-flex;align-items:center;gap:6px}
.kit{margin-top:28px;padding:20px;border-radius:var(--r);border:1px solid var(--tinta);display:grid;gap:14px;background:var(--tarjeta)}
@media (min-width:860px){.kit{grid-template-columns:1fr auto auto;align-items:center;gap:28px}}
.kit h3{font-size:20px}.kit p{color:var(--gris);font-size:15px;margin-top:2px}
.kit ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.kit li{font-size:14px;padding:6px 12px;border-radius:999px;background:var(--papel2)}
.kit>a{font-weight:600;white-space:nowrap}
/* Preguntas */
#preguntas details{border-top:1px solid var(--linea);padding:4px 0}
#preguntas details:last-of-type{border-bottom:1px solid var(--linea)}
#preguntas summary{cursor:pointer;font-weight:600;font-size:17px;min-height:52px;display:flex;align-items:center;list-style:none;gap:12px;justify-content:space-between}
#preguntas summary::-webkit-details-marker{display:none}
#preguntas summary::after{content:"+";font-size:22px;color:var(--acento);flex:none}
#preguntas details[open] summary::after{content:"−"}
#preguntas details p{color:var(--gris);padding:0 0 16px;max-width:68ch}
#preguntas h2{margin-bottom:20px}
/* Cierre */
.cierre{padding:64px 0;background:#f6f8f9;color:var(--tinta);text-align:center}
.cierre h2{font-size:clamp(28px,5vw,44px)}
.cierre p{color:var(--gris);margin:10px auto 24px;max-width:48ch}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;background:var(--acento);color:var(--acento-t);font-weight:600;font-size:17px;text-decoration:none;transition:transform .15s;border-radius:12px}
.btn:active{transform:scale(.97)}
footer{background:var(--papel2);padding-top:48px;color:var(--tinta)}
/* Invierno 2026-27 */
.bloque-inv{background:var(--tarjeta)}
.inv-op{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px;max-width:30rem}
.inv-op li{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;color:var(--gris);padding-top:4px;border-top:1px dashed var(--linea)}
.inv-op b{color:var(--tinta);font-weight:600;white-space:nowrap}
.inv-nota{margin:16px 0 0;color:var(--gris);font-size:14.5px}`.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '')

for (const lang of LANGS) {
  const dir = join(root, 'public', RUTA[lang])
  mkdirSync(dir, { recursive: true })
  const html = pagina(lang)
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`precios: ${RUTA[lang]} (${Math.round(html.length / 1024)} KB)`)
}

// ── /prices.json ─────────────────────────────────────────────────────────
// Los mismos precios en un JSON plano para asistentes de IA y agregadores
// (enlazado desde llms.txt). Sale de las mismas fuentes que las páginas: si
// cambia un precio, cambia aquí en el siguiente build.
{
  const tramos = { half_day_4h: PRECIO_RUTA.medio, full_day_8h: PRECIO_RUTA.completo, long_day_trip_from: PRECIO_RUTA.lejos }
  const temporadas = TEMPORADAS_PRECIO.map((x) => {
    const f = filaTemporada(PRECIO_RUTA, x)
    return {
      id: x.id,
      name: x.nombre.en,
      dates: x.fechas.en,
      ...(x.md ? (({ desde, hasta }) => ({ next_window: { start: desde, end: hasta } }))(proximaVentana(x.md, HOY)) : {}),
      surcharge_percent: Math.round(x.recargo * 100),
      prices_jpy: { half_day_4h: f.medio, full_day_8h: f.completo, long_day_trip_from: f.lejos },
    }
  })
  const datos = {
    updated: HOY,
    business: 'Tony Kansai Guide',
    guide: 'Tony Hanma (private tour guide based in Osaka, Japan)',
    languages: ['Spanish (native)', 'English', 'Arabic'],
    area: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji', 'Kansai day trips'],
    currency: 'JPY',
    price_basis: 'Per private group of up to 6 people, not per person. Groups of up to 14 on request.',
    season_rule: 'The date of the tour decides the season.',
    base_prices_jpy: { kyoto_short_tour_2h: PRECIO_CORTO, ...tramos },
    seasons: temporadas,
    not_included: 'Trains, admissions and meals are paid separately as you go.',
    halal_friendly: 'Halal meals and prayer times can be planned into the day.',
    booking: { whatsapp: WA_TONY, email: 'tony@tonykansaiguide.com' },
    pages: { en: `${BASE}${RUTA.en}`, es: `${BASE}${RUTA.es}`, ar: `${BASE}${RUTA.ar}` },
  }
  writeFileSync(join(root, 'public', 'prices.json'), JSON.stringify(datos, null, 2) + '\n')
  console.log('precios: /prices.json')
}
