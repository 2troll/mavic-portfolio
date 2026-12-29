#!/usr/bin/env node
// Página de Tokio y alrededores en es/en (26-12-2026). Tony: «lo de Tokio, solo de
// Tokio: todas las zonas, Hakone, Kanazawa; no repitas Kioto». En árabe ya existe
// /ar/tokyo/ (Iheb). Sin precios inventados: el presupuesto cerrado va por WhatsApp.
// Estructura y estilo: los de scripts/preguntas.mjs y las tarjetas de PortadaTony.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cabeceraEsHTML, cabeceraEsCSS, esc, iconoWa } from './cabecera-es.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
import { cabeceraEnHTML, cabeceraEnCSS } from './cabecera-en.mjs'
import { pieEnHTML, pieEnCSS } from './pie-en.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
export const RUTAS_TOKIO = { es: '/es/tokio/', en: '/en/tokyo/' }

const FR = JSON.parse(readFileSync(join(root, 'scripts/francais-photos.json'), 'utf8'))
const FA = JSON.parse(readFileSync(join(root, 'scripts/familias-fotos.json'), 'utf8'))

// foto: public/v7/tokio/<id>-400|800.webp; credito: ficha de la foto original.
const GRUPOS = [
  { id: 'tokio', idEn: 'tokyo', t: { es: 'Tokio, zona a zona', en: 'Tokyo, area by area' }, l: [
    { id: 'asakusa', c: FR['senso-ji-pagode'], n: { es: 'Asakusa y Skytree', en: 'Asakusa and Skytree' }, x: { es: 'El Tokio antiguo: Senso-ji, la calle Nakamise y el río Sumida.', en: 'Old Tokyo: Senso-ji, Nakamise street and the Sumida river.' } },
    { id: 'shibuya', c: FR.shibuya, n: { es: 'Shibuya, Harajuku y Shinjuku', en: 'Shibuya, Harajuku and Shinjuku' }, x: { es: 'El gran cruce, el bosque de Meiji, la calle Takeshita y las luces de Shinjuku.', en: 'The big crossing, the Meiji forest, Takeshita street and the Shinjuku lights.' } },
    { id: 'akihabara', c: FR.akihabara, n: { es: 'Akihabara y Ueno', en: 'Akihabara and Ueno' }, x: { es: 'Anime y videojuegos; al lado, el parque y los museos de Ueno.', en: 'Anime and video games; next door, Ueno park and its museums.' } },
    { id: 'palacio', c: FR['palais-imperial'], n: { es: 'Ginza, Tsukiji y Palacio Imperial', en: 'Ginza, Tsukiji and Imperial Palace' }, x: { es: 'El mercado por la mañana, los jardines y las tiendas de Ginza.', en: 'The market in the morning, the gardens and the Ginza shops.' } },
    { id: 'torre', c: FA.tokio, n: { es: 'Torre de Tokio y Roppongi', en: 'Tokyo Tower and Roppongi' }, x: { es: 'La ciudad desde arriba, mejor al anochecer.', en: 'The city from above, best at dusk.' } },
    { id: 'odaiba', c: FR.odaiba, n: { es: 'Odaiba y la bahía', en: 'Odaiba and the bay' }, x: { es: 'El Rainbow Bridge y el paseo junto al mar.', en: 'The Rainbow Bridge and the seaside walk.' } },
  ] },
  { id: 'cerca', idEn: 'nearby', t: { es: 'Cerca de Tokio: Hakone, el Fuji y más', en: 'Near Tokyo: Hakone, Mount Fuji and more' }, l: [
    { id: 'hakone', d: 90, c: FA.hakone, r: { es: '/familias/hakone-y-monte-fuji-en-familia/' }, n: { es: 'Hakone', en: 'Hakone' }, x: { es: 'Lago Ashi, el valle volcánico de Owakudani y baños termales.', en: 'Lake Ashi, the volcanic Owakudani valley and hot springs.' } },
    { id: 'kawaguchiko', d: 120, c: FR['kawaguchiko-sakura'], r: { es: '/es/fuji/', en: '/en/fuji/' }, n: { es: 'Monte Fuji y Kawaguchiko', en: 'Mount Fuji and Kawaguchiko' }, x: { es: 'El Fuji reflejado en el lago. En verano, también la subida con guía.', en: 'Mount Fuji mirrored in the lake. In summer, the guided climb too.' } },
    { id: 'kamakura', d: 60, c: FR['kamakura-daibutsu'], n: { es: 'Kamakura y Enoshima', en: 'Kamakura and Enoshima' }, x: { es: 'El gran Buda al aire libre y la isla junto a la playa.', en: 'The great open-air Buddha and the island by the beach.' } },
    { id: 'nikko', d: 120, c: FR['nikko-yomeimon'], n: { es: 'Nikko', en: 'Nikko' }, x: { es: 'El santuario Toshogu entre cedros, y cascadas de montaña.', en: 'Toshogu shrine among cedars, and mountain waterfalls.' } },
    { id: 'yokohama', d: 30, c: FR.yokohama, n: { es: 'Yokohama', en: 'Yokohama' }, x: { es: 'El puerto, la noria y el barrio chino.', en: 'The harbour, the big wheel and Chinatown.' } },
  ] },
  { id: 'kanazawa', idEn: 'kanazawa', t: { es: 'Kanazawa y los Alpes japoneses', en: 'Kanazawa and the Japanese Alps' }, l: [
    { id: 'kanazawa', d: 150, c: FA.kanazawa, r: { es: '/familias/kanazawa-en-familia/' }, n: { es: 'Kanazawa', en: 'Kanazawa' }, x: { es: 'El jardín Kenroku-en, las casas de té de Higashi Chaya y el barrio samurái.', en: 'Kenroku-en garden, the Higashi Chaya teahouses and the samurai quarter.' } },
    { id: 'shirakawago', c: FA.shirakawago, r: { es: '/familias/takayama-y-shirakawago-en-familia/' }, n: { es: 'Shirakawa-go', en: 'Shirakawa-go' }, x: { es: 'La aldea de tejados de paja, entre Kanazawa y Takayama.', en: 'The village of thatched roofs, between Kanazawa and Takayama.' } },
    { id: 'takayama', c: FA.takayama, r: { es: '/familias/takayama-y-shirakawago-en-familia/' }, n: { es: 'Takayama', en: 'Takayama' }, x: { es: 'Calles de madera, mercados de la mañana y montaña.', en: 'Wooden streets, morning markets and mountains.' } },
  ] },
]
const dur = (m, l) => {
  const h = Math.floor(m / 60), r = m % 60
  const v = h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`
  return l === 'es' ? `≈ ${v} desde Tokio` : `≈ ${v} from Tokyo`
}

const T = {
  es: { title: 'Tokio con guía en español: zonas, Hakone y Kanazawa', h1: 'Tokio con guía en español',
    desc: 'Guía privado en español en Tokio: Asakusa, Shibuya, Akihabara, Ginza y Odaiba, con Hakone, el monte Fuji, Kamakura, Nikko, Kanazawa y Shirakawa-go.',
    lead: 'Todas las zonas de la ciudad y lo mejor de alrededor: Hakone, el monte Fuji, Kanazawa. Un guía solo para tu grupo.',
    wa: 'Preguntar por WhatsApp', msg: 'Hola Tony, quiero un guía en Tokio y alrededores. Fechas y personas: ', nombre: 'Español', alt: 'La torre de Tokio iluminada de noche entre rascacielos', ir: 'Ir a', ver: 'Ver más',
    dias: '¿Cuántos días?', plan: [['3 días', 'Tokio: una zona antigua, una moderna y la bahía.'], ['5 días', 'Lo anterior, más Hakone o el Fuji y Kamakura o Nikko.'], ['8 días', 'Lo anterior, más Kanazawa, Shirakawa-go y Takayama.']],
    tres: 'Tres días en Tokio con guía', tresL: [['Día 1', 'Tokio antiguo: Asakusa, el río Sumida y Ueno.'], ['Día 2', 'Tokio moderno: el bosque de Meiji, Harajuku, Shibuya y Shinjuku.'], ['Día 3', 'A elegir: Akihabara y Odaiba, o una salida a Kamakura, Nikko o Hakone.']], tresP: 'Puedes tener guía los tres días o solo el primero, para aprender a moverte, y seguir por tu cuenta. Escríbenos y te decimos el precio del grupo.',
    undia: 'Un día en Tokio con guía', undiaP: 'Por la mañana, Asakusa y el templo Senso-ji, cuando hay menos gente. A mediodía, Ueno o Akihabara, que están al lado. Por la tarde, el bosque de Meiji y Harajuku, y al anochecer el cruce de Shibuya. Es una ruta de metro, con un solo cambio grande de zona.',
    guiasH: 'Guías en Tokio según tu idioma', guias: [['Español', 'Escríbenos con tus fechas y te confirmamos el guía antes de reservar.', '', ''], ['Francés, árabe e inglés: Iheb', 'Vive en Japón y está especializado en anime y Pokémon. Desde 36.000 ¥ por 4 horas y 55.000 ¥ por 8 horas, por grupo.', '/en/tokyo-anime-guide/', 'Ver sus rutas (en inglés)'], ['Inglés: Mario', 'Rutas privadas por Tokio en inglés.', '/private/tokyo/', 'Ver Tokio con Mario (en inglés)']],
    dudas: 'Preguntas', faq: [
      ['¿Hay guía en español en Tokio?', 'Sí. Hacemos Tokio, Hakone y el monte Fuji, y viajes de varios días. Escríbenos con tus fechas y te confirmamos el guía antes de reservar.'],
      ['¿Cuánto cuesta un guía privado en Tokio?', 'El precio es cerrado, por grupo y no por persona. Con Iheb (francés, árabe o inglés) empieza en 36.000 ¥ por 4 horas y 55.000 ¥ por 8 horas. En español depende de la ruta y de los días: te lo damos por WhatsApp, gratis y sin compromiso.'],
      ['¿Se puede ir a Hakone en un día desde Tokio?', 'Sí: el tren Romancecar tarda cerca de 1 h 30 min desde Shinjuku. Si puedes, duerme una noche en un ryokan con baños termales.'],
      ['¿Se ve siempre el monte Fuji?', 'No. Las mañanas despejadas de otoño e invierno son las mejores; en verano suele taparse con nubes. Conviene tener un plan alternativo.'],
      ['¿Cómo se llega a Kanazawa desde Tokio?', 'En shinkansen directo, en unas 2 horas y media. Con una o dos noches se ve con calma y se combina con Shirakawa-go y Takayama.'],
    ], inicio: 'Inicio' },
  en: { title: 'Tokyo private guide: areas, Hakone, Mt. Fuji and Kanazawa', h1: 'Tokyo with a private guide',
    desc: 'Private guide in Tokyo: Asakusa, Shibuya, Akihabara, Ginza and Odaiba, plus Hakone, Mount Fuji, Kamakura, Nikko, Kanazawa and Shirakawa-go.',
    lead: 'Every area of the city and the best around it: Hakone, Mount Fuji, Kanazawa. A guide just for your group.',
    wa: 'Ask on WhatsApp', msg: 'Hi Tony, I would like a guide in Tokyo and around. Dates and people: ', nombre: 'English', alt: 'Tokyo Tower lit up at night among skyscrapers', ir: 'Go to', ver: 'See more',
    dias: 'How many days?', plan: [['3 days', 'Tokyo: an old area, a modern one and the bay.'], ['5 days', 'The above, plus Hakone or Mount Fuji and Kamakura or Nikko.'], ['8 days', 'The above, plus Kanazawa, Shirakawa-go and Takayama.']],
    tres: 'Three days in Tokyo with a guide', tresL: [['Day 1', 'Old Tokyo: Asakusa, the Sumida river and Ueno.'], ['Day 2', 'Modern Tokyo: the Meiji forest, Harajuku, Shibuya and Shinjuku.'], ['Day 3', 'Your choice: Akihabara and Odaiba, or a trip to Kamakura, Nikko or Hakone.']], tresP: 'You can have a guide on all three days or only on the first, to learn how to get around, and continue on your own. Write to us and we give you the price for your group.',
    undia: 'One day in Tokyo with a guide', undiaP: 'Morning in Asakusa and Senso-ji, while it is quieter. Midday in Ueno or Akihabara, which are next to each other. Afternoon in the Meiji forest and Harajuku, and Shibuya crossing at dusk. The route runs by subway, with only one long move across the city.',
    guiasH: 'Guides in Tokyo by language', guias: [['English, French and Arabic: Iheb', 'Lives in Japan and specializes in anime and Pokémon. From ¥36,000 for 4 hours and ¥55,000 for 8 hours, per group.', '/en/tokyo-anime-guide/', 'See his Tokyo routes'], ['English: Mario', 'Private routes around Tokyo in English.', '/private/tokyo/', 'See Tokyo with Mario'], ['Spanish', 'Send us your dates and we confirm the guide before you book.', '', '']],
    dudas: 'Questions', faq: [
      ['Do you have a private guide in Tokyo?', 'Yes. We cover Tokyo, Hakone and Mount Fuji, and trips of several days. Send us your dates and we confirm the guide before you book.'],
      ['How much does a private guide in Tokyo cost?', 'The price is fixed, per group and not per person. With Iheb it starts at ¥36,000 for 4 hours and ¥55,000 for 8 hours. For longer trips it depends on the route and the days: we quote it on WhatsApp, free and with no obligation.'],
      ['Can you visit Hakone in one day from Tokyo?', 'Yes: the Romancecar train takes about 1 h 30 min from Shinjuku. If you can, stay one night at a ryokan with hot springs.'],
      ['Can you always see Mount Fuji?', 'No. Clear autumn and winter mornings are best; in summer it is often behind clouds. Keep an alternative plan.'],
      ['How do you get to Kanazawa from Tokyo?', 'By direct shinkansen, in about 2 and a half hours. One or two nights are enough to enjoy it and add Shirakawa-go and Takayama.'],
    ], inicio: 'Home' },
}

const CSS = `
:root{--tq-fondo:#fff8fa;--tq-caja:#fbe3ea;--tq-tinta:#2b2326;--tq-tenue:#5d5056;--tq-acento:#9d4569;--tq-boton:#2d684c;--tq-linea:#f3d6df}
@font-face{font-family:'TK Sans';src:url(/v7/letra/tk-sans-latin.woff2) format('woff2');font-weight:400 800;font-stretch:100% 112%;font-display:swap}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--tq-fondo);color:var(--tq-tinta);font:16px/1.5 'TK Sans',-apple-system,'Segoe UI',sans-serif}
.tq{width:min(100% - 32px,1120px);margin:0 auto;padding:20px 0 36px}
.tq h1{font-size:clamp(2rem,8vw,3.4rem);line-height:1.08;margin:0 0 12px;font-weight:700;font-stretch:112%;letter-spacing:-.02em}
.tq h2{font-size:clamp(1.3rem,3vw,1.7rem);line-height:1.2;margin:30px 0 12px;font-weight:650}
.tq-heroe{display:grid;gap:18px}.tq-heroe p{margin:0 0 16px;color:var(--tq-tenue);font-size:17px}
.tq-foto{position:relative;margin:0;overflow:hidden;border-radius:20px;background:var(--tq-caja)}.tq-foto::before{content:"";display:block;padding-top:56%}
.tq img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover}
.tq-wa{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:10px 24px;border-radius:999px;background:var(--tq-boton);color:#fff;text-decoration:none;font-weight:650}.tq-wa svg{width:22px;height:22px}
.tq-ir{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}.tq-ir a{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:999px;background:var(--tq-caja);color:var(--tq-acento);text-decoration:none;font-weight:600}
.tq section{scroll-margin-top:70px}
.tq-lista{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px;list-style:none;margin:0;padding:0}
.tq-lista a{color:inherit;text-decoration:none;display:block}
.tq-marco{position:relative;display:block;overflow:hidden;border-radius:14px;background:var(--tq-caja)}.tq-marco::before{content:"";display:block;padding-top:62%}
.tq-lista h3{margin:8px 0 2px;font-size:16px;line-height:1.25;font-weight:650}.tq-lista p{margin:0;font-size:14.5px;line-height:1.4;color:var(--tq-tenue)}
.tq-lista .tq-t{color:var(--tq-acento);font-weight:600}.tq-lista a h3::after{content:" →";color:var(--tq-acento)}
.tq-plan{list-style:none;margin:0;padding:4px 18px;border-radius:16px;background:var(--tq-caja)}.tq-plan li{display:flex;gap:14px;padding:12px 0}.tq-plan li+li{border-top:1px solid #f1cbd6}.tq-plan b{flex:none;width:58px;color:var(--tq-acento)}
.tq details{border-top:1px solid var(--tq-linea)}.tq details:last-of-type{border-bottom:1px solid var(--tq-linea)}
.tq details summary{display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:50px;padding:10px 0;cursor:pointer;list-style:none}
.tq details summary::-webkit-details-marker{display:none}.tq details summary::after{content:'+';flex:none;font-size:22px;line-height:1;color:var(--tq-acento)}.tq details[open]>summary::after{content:'–'}
.tq summary h3{font:inherit;font-weight:600;margin:0}.tq details p{margin:0 0 14px;max-width:66ch}
.tq-fin{margin:24px 0 0}
.tq a:focus-visible,.tq summary:focus-visible{outline:3px solid var(--tq-acento);outline-offset:2px}
@media (max-width:520px){.tq-wa{width:100%}}
@media (max-width:759px){.tq-lista li:last-child:nth-child(odd){grid-column:1/-1}.tq-lista li:last-child:nth-child(odd) .tq-marco::before{padding-top:34%}}
@media (min-width:1000px){.tq .tq-l5{grid-template-columns:repeat(5,minmax(0,1fr))}}
@media (min-width:760px){.tq{padding-top:36px}.tq-heroe{grid-template-columns:1fr 1.15fr;gap:40px;align-items:center}.tq-lista{grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 20px}.tq-lista h3{font-size:18px}.tq-lista p{font-size:15.5px}.tq h2{margin-top:44px}.tq-dos{display:grid;grid-template-columns:1fr 1.2fr;gap:0 48px;align-items:start}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`

function pagina(lang) {
  const t = T[lang], url = BASE + RUTAS_TOKIO[lang], otro = lang === 'es' ? 'en' : 'es'
  const wa = `https://wa.me/34665777507?text=${encodeURIComponent(t.msg)}`
  const gid = (g) => (lang === 'es' ? g.id : g.idEn)
  const sitios = GRUPOS.flatMap((g) => g.l)
  const idiomas = [{ lang: otro, ruta: RUTAS_TOKIO[otro], texto: T[otro].nombre }]
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url + '#pagina', url, name: t.h1, description: t.desc, inLanguage: lang, isPartOf: { '@id': `${BASE}/#web` }, primaryImageOfPage: `${BASE}/v7/tokio/og.jpg`, dateModified: HOY },
    { '@type': 'Service', '@id': url + '#servicio', name: t.h1, serviceType: 'Private tour guide', url, description: t.desc, provider: { '@id': `${BASE}/#negocio` }, areaServed: ['Tokyo', 'Hakone', 'Mount Fuji', 'Kamakura', 'Nikko', 'Yokohama', 'Kanazawa', 'Shirakawa-go', 'Takayama'].map((name) => ({ '@type': 'Place', name })) },
    { '@type': 'ItemList', name: t.h1, itemListElement: sitios.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'TouristAttraction', name: s.n[lang], description: s.x[lang], image: `${BASE}/v7/tokio/${s.id}-800.webp` } })) },
    { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: lang, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.inicio, item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: t.h1, item: url }] },
  ] }
  const creditos = sitios.map((s) => `<li>${esc(s.n[lang])}: <a href="${esc(s.c.kaynak)}" target="_blank" rel="noopener noreferrer">${esc(s.c.autor)}</a>, ${esc(s.c.lisans)}</li>`).join('')
  const cab = lang === 'es' ? cabeceraEsHTML({ actual: RUTAS_TOKIO.es, idiomas }) : cabeceraEnHTML({ actual: RUTAS_TOKIO.en, idiomas })
  const pie = lang === 'es' ? pieEsHTML({ idiomas, creditos }) : pieEnHTML({ idiomas, creditos })
  const tarjeta = (s) => {
    const r = s.r?.[lang]
    const c = `<span class="tq-marco"><img src="/v7/tokio/${s.id}-400.webp" srcset="/v7/tokio/${s.id}-400.webp 400w, /v7/tokio/${s.id}-800.webp 800w" sizes="(min-width:760px) 360px, 46vw" width="400" height="266" alt="${esc(s.n[lang])}" loading="lazy" decoding="async"></span><h3>${esc(s.n[lang])}</h3>${s.d ? `<p class="tq-t">${esc(dur(s.d, lang))}</p>` : ''}<p>${esc(s.x[lang])}</p>`
    return `<li>${r ? `<a href="${r}">${c}</a>` : c}</li>`
  }
  return `<!doctype html>
<html lang="${lang}" data-estatica="tokio">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)} | Tony Kansai Guide</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${BASE + RUTAS_TOKIO.es}">
<link rel="alternate" hreflang="en" href="${BASE + RUTAS_TOKIO.en}">
<link rel="alternate" hreflang="x-default" href="${BASE + RUTAS_TOKIO.en}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${BASE}/v7/tokio/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>${lang === 'es' ? cabeceraEsCSS + pieEsCSS : cabeceraEnCSS + pieEnCSS}${CSS}</style>
</head>
<body>
${cab}
<main class="tq">
<div class="tq-heroe"><div><h1>${esc(t.h1)}</h1><p>${esc(t.lead)}</p><a class="tq-wa" href="${wa}" target="_blank" rel="noopener">${iconoWa} ${esc(t.wa)}</a>
<nav class="tq-ir" aria-label="${esc(t.ir)}">${GRUPOS.map((g) => `<a href="#${gid(g)}">${esc(g.t[lang].split(/[,:]/)[0])}</a>`).join('')}</nav></div>
<figure class="tq-foto"><img src="/v7/fotos/tokio-noche-900.webp" srcset="/v7/fotos/tokio-noche-600.webp 600w, /v7/fotos/tokio-noche-900.webp 900w, /v7/fotos/tokio-noche-1200.webp 1200w" sizes="(min-width:760px) 580px, 100vw" width="1200" height="675" alt="${esc(t.alt)}" fetchpriority="high"></figure></div>
${GRUPOS.map((g) => `<section id="${gid(g)}"><h2>${esc(g.t[lang])}</h2><ul class="tq-lista tq-l${g.l.length}">${g.l.map(tarjeta).join('')}</ul></section>`).join('\n')}
<section><h2>${esc(t.undia)}</h2><p>${esc(t.undiaP)}</p></section>
<section><h2>${esc(t.tres)}</h2><ul class="tq-plan">${t.tresL.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul><p>${esc(t.tresP)}</p></section>
<section><h2>${esc(t.guiasH)}</h2>${t.guias.map(([a, b, r, x]) => `<h3>${esc(a)}</h3><p>${esc(b)}${r ? ` <a href="${r}">${esc(x)}</a>` : ''}</p>`).join('')}</section>
<div class="tq-dos"><section><h2>${esc(t.dias)}</h2><ul class="tq-plan">${t.plan.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul></section>
<section><h2>${esc(t.dudas)}</h2>${t.faq.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</section></div>
<p class="tq-fin"><a class="tq-wa" href="${wa}" target="_blank" rel="noopener">${iconoWa} ${esc(t.wa)}</a></p>
</main>
${pie}
</body>
</html>
`
}

const HOY = new Date().toISOString().slice(0, 10)
if (import.meta.url === `file://${process.argv[1]}`) {
  for (const lang of Object.keys(RUTAS_TOKIO)) {
    const html = pagina(lang)
    if (/undefined|[\u0590-\u05ff]/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) throw new Error(`tokio: texto que falta en ${lang}`)
    const dir = join(root, 'public', RUTAS_TOKIO[lang]); mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html)
  }
  console.log(`✓ tokio: ${Object.values(RUTAS_TOKIO).join(' ')}`)
}
