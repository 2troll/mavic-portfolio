// Una sola página de créditos por idioma (Tony, 29-12-2026: «los créditos de la foto, en otra página»).
// Junta los comunes, los de cada página React y los que apuntan los generadores (creditos-apunta.mjs).
// noindex y fuera del sitemap: cumple las licencias CC sin competir con las páginas que venden.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cssDe, cabeceraEsHTML, cabeceraEsCSS, esc } from './cabecera-es.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
import { cabeceraEnHTML, cabeceraEnCSS, logoEn } from './cabecera-en.mjs'
import { pieEnHTML, pieEnCSS } from './pie-en.mjs'
import { mundoHTML } from './mundo.mjs'
import { LISTA } from './creditos-apunta.mjs'
import { SEDE } from '../src/v7/sede.ts'
import { CREDITOS } from '../src/v7/contenido.ts'
import { CREDITOS_ITIN } from '../src/v7/creditosItin.ts'
import { CREDITOS_SONIDO } from '../src/v7/sonido.ts'
import { RUTA_CREDITOS } from '../src/v7/creditosRuta.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const json = (f) => JSON.parse(readFileSync(join(root, f), 'utf8'))
const titulo = (archivo) => decodeURIComponent(archivo).replace(/^File:/, '').replace(/\.\w+$/, '').replace(/[_-]+/g, ' ')
const T = {
  es: { sonido: 'Sonido', sub: 'Gracias a quienes comparten sus fotos, sonidos y datos con licencia libre. Los relatos de leyendas son originales: © Tony Hanma.', datos: 'Datos y mapas' },
  en: { sonido: 'Sound', sub: 'Thank you to everyone who shares photos, sounds and data under a free licence. The legend stories are original: © Tony Hanma.', datos: 'Data and maps' },
  ar: { sonido: 'صوت', sub: 'شكرًا لكل من يشارك صوره وأصواته وبياناته برخصة حرة. حكايات الأساطير أصلية: © Tony Hanma.', datos: 'البيانات والخرائط' },
}
const DATOS = [
  ['Open-Meteo', 'CC BY 4.0', 'https://open-meteo.com/'], ['Japan Meteorological Agency', '', 'https://www.jma.go.jp/bosai/map.html#contents=typhoon'],
  ['MET Norway', 'CC BY 4.0', 'https://api.met.no/'], ['metno/weathericons', 'MIT', 'https://github.com/metno/weathericons'],
  ['Natural Earth', 'public domain', 'https://www.naturalearthdata.com/'],
]
const fila = (foto, autor, licencia, url) => `<li><bdi>${esc(foto)}</bdi><br><a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><bdi>${esc(autor)}</bdi></a>${licencia ? ` · <bdi>${esc(licencia)}</bdi>` : ''}</li>`
const apuntadas = existsSync(LISTA) ? readFileSync(LISTA, 'utf8').trim().split('\n').filter(Boolean).map((x) => JSON.parse(x)) : []

for (const lang of ['es', 'en', 'ar']) {
  const t = T[lang], { ruta, texto } = RUTA_CREDITOS[lang], vistos = new Set(), filas = []
  const pon = (url, html) => { if (!vistos.has(url)) { vistos.add(url); filas.push(html) } }
  for (const c of [...CREDITOS, ...CREDITOS_ITIN]) pon(c.url, fila(c.tr?.[lang] ?? c.foto, c.autor, c.licencia, c.url))
  for (const c of Object.values(json('src/v8/creditosZonas.json'))) pon(c.url, fila(titulo(c.archivo), c.autor, c.licencia, c.url))
  for (const c of Object.values(json('src/v7/expedicion.json').creditos)) pon(c.pagina, fila(c.titulo, c.autor, c.licencia, c.pagina))
  for (const a of apuntadas.filter((x) => x.lang === lang)) for (const li of a.html.match(/<li>[\s\S]*?<\/li>/g) ?? []) pon(li.match(/href="([^"]+)"/)?.[1] ?? li, li)
  for (const c of CREDITOS_SONIDO) pon(c.url, fila(`${t.sonido}: ${c.sonido}`, c.autor, c.licencia, c.url))
  const idiomas = Object.entries(RUTA_CREDITOS).filter(([l]) => l !== lang).map(([l, x]) => ({ lang: l, ruta: x.ruta, texto: '' }))
  const cab = lang === 'es' ? cabeceraEsHTML({ actual: ruta, idiomas }) : lang === 'en' ? cabeceraEnHTML({ actual: ruta, idiomas })
    : `<header class="cr-ar"><a href="/ar/">${logoEn}</a>${mundoHTML('ar', idiomas, ruta)}</header>`
  const pie = lang === 'es' ? pieEsHTML() : lang === 'en' ? pieEnHTML() : `<footer class="cr-ar cr-pie"><a href="/ar/">الرئيسية</a><span>© Tony Kansai Guide · ${SEDE.ar}</span></footer>`
  const html = `<!doctype html>
<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''} data-estatica="creditos">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${texto} | Tony Kansai Guide</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="https://tonykansaiguide.com${ruta}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${lang === 'es' ? cabeceraEsCSS + pieEsCSS : lang === 'en' ? cabeceraEnCSS + pieEnCSS : cssDe('mundo.css')}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:#fff;color:#1e2a36;font:400 17px/1.5 'TK Sans',system-ui,-apple-system,'Segoe UI',sans-serif}
.cr{width:min(100% - 40px,680px);margin:0 auto;padding:40px 0 56px}.cr h1{margin:0 0 8px;font-size:32px;line-height:1.15}.cr h2{margin:40px 0 0;font-size:20px}.cr>p{margin:0;color:#515b67}
.cr ul{margin:20px 0 0;padding:0;list-style:none}.cr li{padding:12px 0;border-top:1px solid #dfe4e9;overflow-wrap:anywhere}.cr a{color:#24563e;text-underline-offset:3px}
.cr-ar{display:flex;align-items:center;justify-content:space-between;gap:16px;width:min(100% - 32px,1120px);min-height:64px;margin:0 auto}.cr-ar>a{color:inherit;text-decoration:none;font-weight:700}.cr-ar .v7-logo{display:inline-flex;align-items:center;gap:10px}.cr-pie{flex-direction:column;gap:4px;padding:24px 0;font-size:15px}</style>
</head>
<body>
${cab}
<main class="cr"><h1>${texto}</h1><p>${t.sub}</p>
<ul>${filas.join('\n')}</ul>
<h2>${t.datos}</h2><ul>${DATOS.map(([a, l, u]) => fila(a, a, l, u).replace(/<bdi>[^<]*<\/bdi><br>/, '')).join('')}</ul></main>
${pie}
</body>
</html>
`
  mkdirSync(join(root, 'public', ruta), { recursive: true })
  writeFileSync(join(root, 'public', ruta, 'index.html'), html)
  console.log(`creditos: ${ruta} ${filas.length} fotos y sonidos`)
}
