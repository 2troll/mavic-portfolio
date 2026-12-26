// Piezas comunes de las páginas de Iheb (/fr/, /ar/tokyo/, /en/tokyo-anime-guide/): letra,
// movimiento, idiomas, hreflang y opciones. El aspecto está en iheb-formato.mjs.
// Sin logos, Poké Ball ni personajes de Nintendo/The Pokémon Company (marca registrada).
import { readFileSync } from 'node:fs'
import { icono } from './iheb-formato.mjs'

// Servidas desde aquí (antes, dos hojas de Google que bloqueaban la primera pintura).
const FUENTES = readFileSync(new URL('./iheb-fuentes.css', import.meta.url), 'utf8')
export const fuentesIheb = (lang) => `${(lang === 'ar' ? ['lalezar-400-arabic', 'tajawal-500-arabic'] : ['dela-400-latin', 'mplus-500-latin']).map((f) => `<link rel="preload" href="/iheb/fuentes/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}
<style>${FUENTES}</style>`

// Movimiento de las tarjetas, sin librerías.
export const ANIME_JS = '<script src="/iheb/movimiento.js" defer></script>'


// ——— Idiomas de Iheb: selector visible + hreflang con países (6-11-2026) ———
// Iheb pidió un selector como el de la cabecera de Tony (Français · العربية · English)
// que lleve a la MISMA página en el otro idioma cuando existe; si no, a la portada
// de ese idioma. Las mismas parejas dan los hreflang (página y sitemap), con
// variantes por país para que Google sirva cada idioma en su mercado:
// francés → Francia, Bélgica, Luxemburgo, Suiza, Canadá (Québec);
// árabe → Golfo (Catar, EAU, Arabia Saudí, Baréin, Omán, Kuwait);
// inglés → EE. UU., Canadá, Reino Unido, India, Suiza, Países Bajos.
export const IHEB_IDIOMAS = ['fr', 'ar', 'en']
const NOMBRE_IDIOMA = { fr: 'Français', ar: 'العربية', en: 'English' }
export const IHEB_INICIO = { fr: '/fr/', ar: '/ar/tokyo/', en: '/en/tokyo-anime-guide/' }
export const IHEB_REGIONES = { fr: ['FR', 'BE', 'LU', 'CH', 'CA'], ar: ['QA', 'AE', 'SA', 'BH', 'OM', 'KW'], en: ['US', 'CA', 'GB', 'IN', 'CH', 'NL', 'SG', 'MY'] }
// Los mismos mercados con nombre, para schema.org (audience.geographicArea).
export const IHEB_PAISES = {
  fr: ['France', 'Belgium', 'Luxembourg', 'Switzerland', 'Canada'],
  ar: ['Qatar', 'United Arab Emirates', 'Saudi Arabia', 'Bahrain', 'Oman', 'Kuwait'],
  en: ['United States', 'Canada', 'United Kingdom', 'India', 'Switzerland', 'Netherlands', 'Singapore', 'Malaysia'],
}

// Páginas equivalentes (una por idioma como mucho). Una página que no está aquí
// forma su propio grupo de un solo idioma: hreflang a sí misma con sus países.
// Los formularios de reseñas (noindex) solo usan el selector, sin hreflang.
export const IHEB_EQUIVALENTES = [
  { fr: '/fr/', ar: '/ar/tokyo/', en: '/en/tokyo-anime-guide/' },
  { fr: '/fr/guide-anime-tokyo/', ar: '/ar/tokyo/anime-pokemon/', en: '/en/tokyo-anime-guide/otaku-guide/' },
  { fr: '/fr/halal-mosquees-tokyo/', ar: '/ar/tokyo/halal-masajid/', en: '/en/muslim-guide-tokyo/' },
  { fr: '/fr/guide-francophone-agences-voyage/', ar: '/ar/tokyo/wakalat/', en: '/en/tokyo-anime-guide/travel-agencies/' },
  { fr: '/fr/avis/', ar: '/ar/tokyo/taqyim/', en: '/en/tokyo-anime-guide/review/' },
  { fr: '/fr/tokyo-quebec-canada/', en: '/en/tokyo-anime-guide/first-time-japan/' },
  { ar: '/ar/tokyo/fakhira/', en: '/en/arabic-speaking-guide-tokyo/' },
  { fr: '/fr/akihabara-que-faire/', en: '/en/tokyo-anime-guide/akihabara/' },
  { fr: '/fr/nakano-broadway/', en: '/en/tokyo-anime-guide/nakano-broadway/' },
  { fr: '/fr/ikebukuro-anime/', en: '/en/tokyo-anime-guide/ikebukuro/' },
  // 6-11-2026, fase 2. El Magreb lleva además sus países (solo en este grupo).
  { fr: '/fr/tokyo-maghreb/', ar: '/ar/tokyo/maghreb/', extra: { fr: ['TN', 'MA', 'DZ', 'SN', 'CI'], ar: ['TN', 'MA', 'DZ'] } },
  { fr: '/fr/excursions-depuis-tokyo/', ar: '/ar/tokyo/rihlat-min-tokyo/', en: '/en/tokyo-anime-guide/day-trips/' },
  { fr: '/fr/itineraire-tokyo-3-5-7-jours/', ar: '/ar/tokyo/barnamaj-tokyo/', en: '/en/tokyo-anime-guide/tokyo-itinerary/' },
  // 7-11-2026: Hakone en familia, la costa (la francesa es /fr/kamakura/), actividades y nieve.
  { fr: '/fr/hakone-onsen-prive/', ar: '/ar/tokyo/hakone/', en: '/en/tokyo-anime-guide/hakone/' },
  { fr: '/fr/kamakura/', ar: '/ar/tokyo/enoshima/', en: '/en/tokyo-anime-guide/enoshima-kamakura/' },
  { fr: '/fr/activites-ateliers-tokyo/', ar: '/ar/tokyo/anshita/', en: '/en/tokyo-anime-guide/experiences/' },
  { fr: '/fr/neige-depuis-tokyo/', ar: '/ar/tokyo/thalj/', en: '/en/tokyo-anime-guide/snow-trips/' },
  { fr: '/fr/tarifs-transferts-excursions/', ar: '/ar/tokyo/asaar/', en: '/en/tokyo-anime-guide/prices/' },
  { fr: '/fr/credits-photos/', ar: '/ar/tokyo/huquq-suwar/', en: '/en/tokyo-anime-guide/photo-credits/' },
]
const rutasDe = (g) => IHEB_IDIOMAS.map((l) => g[l]).filter(Boolean)
{
  // Una ruta en dos grupos rompería la reciprocidad: mejor fallar en el build.
  const vistas = new Set()
  for (const g of IHEB_EQUIVALENTES) for (const r of rutasDe(g)) {
    if (vistas.has(r)) throw new Error(`iheb-estilo: ${r} está en dos grupos de IHEB_EQUIVALENTES`)
    vistas.add(r)
  }
}
const grupoDe = (ruta, lang) => IHEB_EQUIVALENTES.find((g) => rutasDe(g).includes(ruta)) ?? { [lang]: ruta }

/** [hreflang, ruta] del grupo de una página: idioma, idioma-país y x-default (la inglesa). */
export function ihebAlternas(ruta, lang) {
  const g = grupoDe(ruta, lang)
  const filas = IHEB_IDIOMAS.filter((l) => g[l]).flatMap((l) => [[l, g[l]], ...[...IHEB_REGIONES[l], ...(g.extra?.[l] ?? [])].map((p) => [`${l}-${p}`, g[l]])])
  return [...filas, ['x-default', g.en ?? g.fr ?? g.ar]]
}
export const ihebHreflang = (ruta, lang, base = 'https://tonykansaiguide.com') =>
  ihebAlternas(ruta, lang).map(([hl, r]) => `<link rel="alternate" hreflang="${hl}" href="${base}${r}">`).join('\n')

/** La misma página en cada idioma; si no existe, la portada de Iheb en ese idioma (pie de página). */
export const ihebVersiones = (ruta, lang) => ({ ...IHEB_INICIO, ...grupoDe(ruta, lang) })

/** Selector de idioma: el activo no es enlace (aria-current), los otros llevan a la equivalente. */
export function ihebIdiomas(ruta, lang) {
  const g = grupoDe(ruta, lang)
  const etiqueta = { fr: 'Langue', ar: 'اللغة', en: 'Language' }[lang]
  return `<nav class="idiomas" aria-label="${etiqueta}">${IHEB_IDIOMAS.map((l) => {
    const atr = `data-c="${{ fr: 'FR', ar: 'عربي', en: 'EN' }[l]}" lang="${l}"${l === 'ar' ? ' dir="rtl"' : ''}`
    return l === lang
      ? `<span ${atr} aria-current="page">${NOMBRE_IDIOMA[l]}</span>`
      : `<a ${atr} hreflang="${l}" href="${g[l] ?? IHEB_INICIO[l]}">${NOMBRE_IDIOMA[l]}</a>`
  }).join('')}</nav>`
}
// Pastillas con sombra dura (estilo anime). Con colores de reserva para los
// formularios de reseñas, que no cargan FORMATO_CSS.
export const IHEB_IDIOMAS_CSS = `
.idiomas{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.idiomas a,.idiomas span{display:inline-flex;align-items:center;min-height:40px;padding:7px 16px;border:2px solid var(--cizgi,#16132a);border-radius:999px;font-weight:800;font-size:14px;line-height:1.5;text-decoration:none;color:var(--fg,#16132a);background:var(--kart,#fff);white-space:nowrap}
.idiomas a:hover{background:var(--gok,#3ec5ff);color:#16132a}
.idiomas [aria-current]{background:var(--sol,#ffd23f);color:#16132a;box-shadow:2px 2px 0 #16132a}
.idiomas [lang=ar]{font-family:Tajawal,system-ui,sans-serif}
header .idiomas{margin-inline-start:auto}
@media (max-width:640px){header .idiomas{order:3;width:100%;justify-content:center;margin:0}}`

// 7-11-2026: «a tu medida». Opciones flexibles en las tres portadas de Iheb, cada una
// enlazando a su página; en el móvil es un carrusel de pegatinas.
const OPC = {
  fr: { h: 'À votre façon : les options', p: 'Chaque journée se construit pour votre groupe. Choisissez, Iheb s’occupe du reste.', items: [
    ['clock', 'Demi-journée, journée ou plusieurs jours', '/fr/itineraire-tokyo-3-5-7-jours/'], ['mountain', 'Excursions : Fuji, Hakone, la mer', '/fr/excursions-depuis-tokyo/'],
    ['bath', 'Onsen privé en famille à Hakone', '/fr/hakone-onsen-prive/'], ['snowflake', 'La neige depuis Tokyo', '/fr/neige-depuis-tokyo/'],
    ['chef-hat', 'Ateliers, sumo, teamLab', '/fr/activites-ateliers-tokyo/'], ['gamepad-2', 'Anime et cartes Pokémon', '/fr/guide-anime-tokyo/'],
    ['moon-star', 'Halal et pauses prière', '/fr/halal-mosquees-tokyo/'], ['bus', 'Transferts aéroport et tarifs', '/fr/tarifs-transferts-excursions/']] },
  en: { h: 'Your trip, your way: options', p: 'Every day is built around your group. Pick what you like, Iheb handles the rest.', items: [
    ['clock', 'Half day, full day or several days', '/en/tokyo-anime-guide/tokyo-itinerary/'], ['mountain', 'Day trips: Fuji, Hakone, the coast', '/en/tokyo-anime-guide/day-trips/'],
    ['bath', 'Private family onsen in Hakone', '/en/tokyo-anime-guide/hakone/'], ['snowflake', 'Snow trips from Tokyo', '/en/tokyo-anime-guide/snow-trips/'],
    ['chef-hat', 'Classes, sumo, teamLab', '/en/tokyo-anime-guide/experiences/'], ['gamepad-2', 'Anime and Pokémon cards', '/en/tokyo-anime-guide/otaku-guide/'],
    ['moon-star', 'Halal food and prayer breaks', '/en/muslim-guide-tokyo/'], ['bus', 'Airport transfers and prices', '/en/tokyo-anime-guide/prices/']] },
  ar: { h: 'رحلتكم كما تريدون: الخيارات', p: 'كل يوم يُصمَّم لمجموعتكم. اختاروا ما يعجبكم، والباقي على إيهاب.', items: [
    ['clock', 'نصف يوم أو يوم كامل أو عدة أيام', '/ar/tokyo/barnamaj-tokyo/'], ['mountain', 'رحلات يومية: فوجي وهاكوني والبحر', '/ar/tokyo/rihlat-min-tokyo/'],
    ['bath', 'أونسن خاص للعائلة في هاكوني', '/ar/tokyo/hakone/'], ['snowflake', 'الثلج قرب طوكيو', '/ar/tokyo/thalj/'],
    ['chef-hat', 'ورش وسومو وتيم لاب', '/ar/tokyo/anshita/'], ['gamepad-2', 'الأنمي وبطاقات بوكيمون', '/ar/tokyo/anime-pokemon/'],
    ['moon-star', 'طعام حلال ووقت للصلاة', '/ar/tokyo/halal-masajid/'], ['bus', 'الاستقبال من المطار والأسعار', '/ar/tokyo/asaar/']] },
}
export const ihebOpciones = (lang) => {
  const o = OPC[lang]
  return `<h2>${o.h}</h2>
<p>${o.p}</p>
<ul class="opciones">${o.items.map(([i, t, h]) => `<li><a href="${h}">${icono(i)}<b>${t}</b></a></li>`).join('')}</ul>`
}

