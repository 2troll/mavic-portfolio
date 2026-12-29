// Último paso del build: pone en cada página de dist/ el formato de su familia.
//  1. Portada: uno de los 4 diseños del reel (estilos-reel.mjs), según estilos-familias.mjs. Se
//     recompone con lo que la página ya tiene: mismo h1, mismos textos, mismos enlaces.
//  2. Botones y paso entre páginas (toque-formatos.mjs).
// Se hace sobre dist/ (no sobre public/) para no tocar los generadores ni el repositorio.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { parse } from 'node-html-parser'
import { FAMILIAS, cabezaToque } from './toque-formatos.mjs'
import { REEL, ZONAS } from './estilos-familias.mjs'
import { pinta, CSS_REEL } from './estilos-reel.mjs'

const raiz = process.argv[2] ?? 'dist'
// Se quedan como salen de su generador, sin portada del reel ni efectos: Luigi pidió devolver la
// sección de Antonio (/familias/) a como era antes, porque la veía saturada (26-12-2026).
const SIN_TOQUE = new Set(['familias'])
const aqui = (f) => new URL(f, import.meta.url)
const CRED = JSON.parse(readFileSync(aqui('../src/v8/creditosZonas.json'), 'utf8'))
const EXTRA = JSON.parse(readFileSync(aqui('./reel-fotos.json'), 'utf8'))
const POR_RUTA = [[/^\/it\//, 'italiano'], [/viaje-tailandia/, 'sudeste'], [/marroqui|marocain|moroccan|marruecos/, 'marruecos']]
const esc = (s) => String(s).replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const limpio = (e) => e.textContent.replace(/\s+/g, ' ').trim()
const corto = (s, n = 40) => {
  const a = s.split(/\s*[:|—–]\s+/)[0]; let t = a.length >= 10 ? a : s
  if (t.length > n) t = t.slice(0, n).replace(/\s+\S*$/, '') + '…'
  return t
}
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const lengua = (l) => ['es', 'en', 'ar', 'ru'].includes(l.slice(0, 2)) ? l.slice(0, 2) : 'en'

// --- fotos propias por si la página no tiene ---
const zona = (z, l) => ({ src: `/v8/zonas/${z[0]}.webp`, srcset: `/v8/zonas/${z[0]}-900.webp 900w, /v8/zonas/${z[0]}.webp 1600w`, mini: `/v8/zonas/${z[0]}-600.webp`, l: z[1][lengua(l)], href: `/${lengua(l)}/${z[2]}/`, cred: CRED[z[0]] && [CRED[z[0]].autor, CRED[z[0]].licencia ?? CRED[z[0]].lic ?? '', CRED[z[0]].url] })
const extra = (k, l) => { const e = EXTRA[k]; return { src: `/toque/foto/${k}-1600.webp`, srcset: `/toque/foto/${k}-800.webp 800w, /toque/foto/${k}-1600.webp 1600w`, mini: `/toque/foto/${k}-480.webp`, l: e.l[lengua(l)] ?? e.l.en, cred: [e.aut, e.lic, e.pag] } }
const suelta = (id) => zona([id, { en: '' }, ''], 'en')
const PISTAS = {
  madrid: [[/food|gastro|shopping|gastronom/, 'san-miguel'], [/bernabeu|football|futbol/, 'bernabeu'], [/toledo/, 'toledo'], [/spain-and|espana-y/, 'canteras'], [/famil|student|estudiant/, 'retiro'], [/walking|a-pie|paseo/, 'plaza-mayor'], [/night|wedding|bodas|concierge/, 'gran-via'], [/arrival|llegada|transport/, 'alcala'], [/busines|trade|negoc|feria|deleg|agenc/, 'cibeles']],
  destinos: [[/balcan|balkan|البلقان/i, 'mostar'], [/mostar|kravic|موستار/i, 'mostar'], [/tunel|tunnel|trebevi|نفق/i, 'mostar'], [/capadoc|cappadoc|turqu|turkey|تركيا|estambul|istanbul|إسطنبول/i, 'capadocia'], [/sri/i, 'srilanka']],
}
const LISTA = { madrid: ['palacio-real', 'plaza-mayor', 'gran-via', 'retiro', 'cibeles', 'alcala', 'prado', 'segovia'], canarias: ['maspalomas', 'mogan', 'canteras', 'teror'], destinos: ['mostar', 'capadocia', 'srilanka'] }
const deLista = (pool, clave, l) => { const ls = (LISTA[pool] ?? []).filter((k) => EXTRA[k]); const p = PISTAS[pool]?.find(([r, k]) => r.test(clave) && EXTRA[k]); return ls.length ? extra(p ? p[1] : ls[hash(clave) % ls.length], l) : null }
const zonasDe = (c, l) => ZONAS.filter((z) => !(z[3] && (c.sinTemplos || l.startsWith('ar'))))

const deImg = (img) => {
  const set = img.getAttribute('srcset') ?? '', op = set.split(/,\s+/).map((x) => x.trim().split(/\s+/)).filter((x) => /w$/.test(x[1] ?? '')).map(([u, w]) => [u, parseInt(w)]).sort((a, b) => a[1] - b[1])
  return { src: img.getAttribute('src'), srcset: set, alt: esc(img.getAttribute('alt') ?? ''), mini: (op.find((x) => x[1] >= 400) ?? [img.getAttribute('src')])[0] }
}
const CEJA = '.ceja,.kicker,.lab,.etiket,.eti,.chip,.mr-kicker'
const PIE = 'small.credito,.credito,.kredi,figcaption'

// --- 1.ª pasada: qué páginas hay en cada familia, con su título corto y su foto ---
const paginas = []
for (const f of readdirSync(raiz, { recursive: true }).filter((x) => x.endsWith('.html'))) {
  const html = readFileSync(join(raiz, f), 'utf8')
  if (html.includes('data-toque=') || !/<\/head>/i.test(html)) continue
  const marca = html.match(/<html[^>]*data-estatica="([^"]+)"/)?.[1]
  if (SIN_TOQUE.has(marca) || f.startsWith('familias/')) continue
  const fam = FAMILIAS[marca] ? marca : POR_RUTA.find(([r]) => r.test('/' + f))?.[1] ?? 'tony'
  const p = { f, html, fam, url: '/' + f.replace(/index\.html$/, ''), lang: html.match(/<html[^>]*\blang="([^"]+)"/)?.[1] ?? 'es' }
  const c = REEL[fam]
  if (c) {
    p.dom = parse(html, { comment: true, blockTextElements: { script: true, style: true, noscript: true, pre: true } })
    p.hero = c.sel.split(',').map((s) => p.dom.querySelector(s)).find((e) => e?.querySelector('h1'))
    if (p.hero) {
      p.h1 = p.hero.querySelector('h1'); p.titulo = corto(limpio(parse(p.h1.innerHTML.replace(/<\/span>/g, ' </span>'))))
      const img = p.hero.querySelectorAll('img').find((i) => !/marcas|logo|leone/.test(i.getAttribute('src') ?? '') && !/logo/.test(i.getAttribute('class') ?? ''))
      p.img = img
      p.foto = img ? { ...deImg(img), l: '' } : c.fotos ? { ...suelta(c.fotos[hash(p.url) % c.fotos.length]), l: '' } : c.pool === 'manual' && fam === 'manual-japon' ? { src: '/manual-japon/portada.jpg', srcset: '', mini: '/manual-japon/portada.jpg', l: '' } : deLista(c.pool, p.url, p.lang)
    }
  }
  paginas.push(p)
}
const GRUPO = { herramientas: 'herr', 'herramientas-viaje': 'herr', acompanante: 'mr', 'acompanante-respuesta': 'mr', partners: 'par', 'partners-dmc': 'par', 'partners-muslimah': 'par', 'partners-gulf-vip': 'par' }
const grupo = (x) => GRUPO[x] ?? x

function hermanas(p, c) {
  const g = paginas.filter((q) => q.hero && grupo(q.fam) === grupo(p.fam) && q.lang === p.lang && q.url.split('/').length > 2)
  const i = g.indexOf(p), zs = zonasDe(c, p.lang)
  return [...g.slice(i + 1), ...g.slice(0, i)].map((q, n) => ({ ...(q.foto ?? zona(zs[(n + 1) % zs.length], p.lang)), l: esc(q.titulo), href: q.url }))
}
const distintas = (l) => { const v = new Set(); return l.filter((x) => x && x.src && !v.has(x.src) && v.add(x.src)) }

function recompone(p) {
  const c = REEL[p.fam], { dom, hero, h1 } = p, main = dom.querySelector('main') ?? dom, cambios = []
  // Índice de la página: sus propios h2. Al que no tiene id se le pone.
  const indice = []
  main.querySelectorAll('h2').forEach((h, n) => {
    if (h.range[0] >= hero.range[0] && h.range[1] <= hero.range[1]) return
    const t = limpio(h); if (!t || t.length > 46 || h.closest('footer')) return
    let id = h.getAttribute('id'); if (!id) { id = `s-${n + 1}`; cambios.push([h.range[0] + 3, h.range[0] + 3, ` id="${id}"`]) }
    indice.push([id, esc(t), h])
  })
  const ceja = hero.querySelector(CEJA), sale = []
  const pies = hero.querySelectorAll(PIE), cred = pies.map((e) => e.tagName === 'A' ? `<a href="${e.getAttribute('href')}" rel="nofollow noopener">${e.innerHTML.trim()}</a>` : e.innerHTML.trim()).filter(Boolean)
  // Todo lo que no es foto, etiqueta, título ni adorno se queda, en su orden.
  const resto = []
  const baja = (nodo) => {
    for (const e of nodo.childNodes) {
      if (e === h1 || e === ceja || e.nodeType === 8) continue
      if (e.nodeType === 3) { if (e.rawText.trim()) resto.push(`<p>${e.rawText.trim()}</p>`); continue }
      if (e.contains?.(h1) || e.querySelector?.('h1') === h1) { baja(e); continue }
      if (pies.includes(e) || (e.getAttribute('aria-hidden') === 'true' && !e.getAttribute('id')) || e === p.img || e.tagName === 'IMG' || e.tagName === 'PICTURE') continue
      if (/\bcinta\b/.test(e.getAttribute('class') ?? '')) { sale.push(e.outerHTML); continue }
      if (p.img && e.querySelectorAll('img').includes(p.img)) { const chips = e.querySelector('.chips'); if (chips) resto.push(chips.outerHTML); continue }
      if (!limpio(e) && !e.querySelector('img,video,canvas') && !e.getAttribute('id')) continue
      resto.push(e.outerHTML)
    }
  }
  baja(hero)
  let html = resto.join('\n')
  // Botón principal: el primero de la portada que lleva a un chat; si no, el primero de la página.
  const chat = /wa\.me|t\.me|m\.me/, a = hero.querySelectorAll('a').find((x) => chat.test(x.getAttribute('href') ?? '')) ?? dom.querySelectorAll('a').find((x) => chat.test(x.getAttribute('href') ?? ''))
  const href = a?.getAttribute('href') ?? ''
  const cta = a && { href, fuera: true, canal: /t\.me/.test(href) ? 'Telegram' : /m\.me/.test(href) ? 'Messenger' : 'WhatsApp' }
  let ctaHtml = ''
  if (c.estilo === 'marco') {
    const bs = hero.querySelectorAll('a').filter((x) => /\bbtn|\bbt\b/.test(x.getAttribute('class') ?? '')).slice(0, 2)
    bs.forEach((b) => { html = html.replace(b.outerHTML, '') })
    if (bs.length) ctaHtml = `<div class="rl-ctas">${bs.map((b) => b.outerHTML).join('')}</div>`
    html = html.replace(/<(div|p)[^>]*>\s*<\/\1>/g, '')
  }
  // Fotos y tarjetas: páginas hermanas; si hay pocas, las secciones con foto o las ciudades.
  const zs = zonasDe(c, p.lang).map((z) => zona(z, p.lang)), her = hermanas(p, c)
  let tarj = her
  const resumen = hero.querySelectorAll('.resumen a')
  if (p.fam === 'destinos') tarj = resumen.map((x) => { const t = limpio(x.querySelector('span') ?? x); const k = PISTAS.destinos.find(([r, q]) => r.test(t + x.getAttribute('href')) && EXTRA[q]); return { ...(k ? extra(k[1], p.lang) : deLista('destinos', t, p.lang)), l: `<em>${esc(limpio(x.querySelector('b') ?? x))}</em> ${esc(corto(t, 34))}`, href: x.getAttribute('href') } })
  else if (p.fam === 'viaje-comodo') { const k = [zona(ZONAS[1], p.lang), zona(ZONAS[2], p.lang), zona(ZONAS[0], p.lang)]; if (p.lang === 'ar') k[0] = { ...k[0], mini: '/v8/zonas/kioto-arashiyama-600.webp' }; tarj = resumen.slice(0, 3).map((x, n) => ({ ...k[n], l: esc(limpio(x.querySelector('span') ?? x)), href: x.getAttribute('href') })) }
  else if (p.fam === 'estudiantes') tarj = [...resumen.map((x, n) => { const s = `/manual-japon/${['estacion', 'ayuntamiento', 'barrio'][n % 3]}.jpg`; return { src: s, mini: s, l: esc(limpio(x.querySelector('span') ?? x)), href: x.getAttribute('href') } }), ...zs]
  else if (p.fam === 'manual-japon') tarj = main.querySelectorAll('img').map((i) => { const sec = i.closest('section'), h = sec?.querySelector('h2'), k = indice.find((x) => x[2] === h); return k && /\.jpg|\.webp/.test(i.getAttribute('src')) ? { ...deImg(i), l: k[1], href: `#${k[0]}` } : null }).filter(Boolean)
  else if (c.pool === 'canarias') tarj = LISTA.canarias.filter((k) => EXTRA[k]).map((k) => ({ ...extra(k, p.lang), href: indice[2] ? `#${indice[2][0]}` : cta?.href }))
  if (tarj.length < 3 || p.fam === 'empleo') tarj = [...(p.fam === 'empleo' ? [] : her), ...zs]
  if (p.fam === 'empleo') tarj = tarj.map((t) => ({ ...t, href: '' }))
  if (['destinos', 'viaje-comodo', 'estudiantes'].includes(p.fam)) { const u = hero.querySelector('.resumen'); if (u) html = html.replace(u.outerHTML, '') } else tarj = distintas(tarj).length >= 3 ? distintas(tarj) : tarj
  if (p.fam === 'destinos' && tarj[0]) p.foto = { ...tarj[0], l: '', href: '' }
  // Un retrato no aguanta a toda pantalla: va en su marco y de fondo queda un lugar.
  const retrato = c.estilo === 'marco' && p.img?.closest('.cara,.cerceve') ? { src: p.foto.src, alt: p.foto.alt } : null
  if (retrato) p.foto = null
  const propia = p.foto ?? tarj[hash(p.url) % Math.min(3, tarj.length)] ?? zs[0]
  const fotos = distintas([{ ...propia, l: propia.l || esc(p.titulo), hot: propia.l, href: p.foto ? '' : propia.href }, ...tarj]).slice(0, c.estilo === 'galeria' ? 3 : 4)
  const ul = hero.nextElementSibling?.querySelector?.('ul.datos') ?? null
  let datos = (ul?.querySelectorAll('li') ?? []).map((x) => [x.querySelector('b,strong')?.innerHTML, x.querySelector('span')?.innerHTML]).filter(([m, s]) => m && s && s.length < 20)
  if (datos.length < 2) datos = []
  const t = c.tonoPortada && p.url === '/tr/' ? { ...c.tono, ...c.tonoPortada } : c.tono
  const VAR = { bg: 'bg', fg: 'fg', hc: 'hc', sup: 'sup', ac: 'ac', acf: 'acf', ac2: 'ac2', lin: 'lin', ff: 'ff', fw: 'fw', ls: 'ls', lh: 'lh', tt: 'tt', k: 'k', ct: 'ct' }
  const estiloEn = Object.entries(t).filter(([k, v]) => VAR[k] && v != null).map(([k, v]) => `--${k}:${v}`).join(';').replace(/"/g, "'")
  const n = limpio(h1).length, firma = c.firma && { ...c.firma, img: /ferhat/.test(c.firma.img) ? (existsSync(join(raiz, c.firma.img + '-160.webp')) ? c.firma.img + '-160.webp' : c.ferhat ?? FERHAT) : c.firma.img, href: cta?.href ?? '#' }
  const creditos = distintas(fotos).map((x) => x.cred).filter(Boolean).map(([au, li, u]) => `<a href="${esc(u)}" rel="nofollow noopener">${esc(au)}</a> ${esc(li)}`)
  let out = pinta(c.estilo, { lang: p.lang, forma: c.forma, ceja: ceja ? ceja.innerHTML : '', cejaTxt: ceja ? esc(limpio(ceja)) : '', h1: h1.innerHTML, largo: n < 34 ? 1 : n < 58 ? 2 : 3, resto: html, ctaHtml, cta, retrato, fotos, tarj: (c.estilo === 'app' && tarj.length < 6 ? distintas([...tarj, ...zs]) : tarj).slice(0, 9), indice, datos, firma, marca: c.marca })
  out = out.replace('data-rl>', `data-rl style="${estiloEn}${c.cab ? `;padding-top:${c.cab + 10}px` : ''}">`)
  const linea = [...cred, ...creditos]
  if (linea.length) out = out.replace(/<\/section>$/, `<p class="rl-cred">${[...new Set(linea)].join(' · ')}</p></section>`)
  const id = hero.getAttribute('id'); if (id) out = out.replace('<section ', `<section id="${id}" `)
  cambios.push([hero.range[0], hero.range[1], out + sale.join('')])
  return cambios.sort((x, y) => y[0] - x[0]).reduce((h, [i, j, s]) => h.slice(0, i) + s + h.slice(j), p.html)
}
const FERHAT = readdirSync(aqui('../public/tr/foto/')).filter((x) => x.startsWith('ferhat-rehber')).map((x) => '/tr/foto/' + x).sort((a, b) => parseInt(a.match(/(\d+)\./)?.[1] ?? 9999) - parseInt(b.match(/(\d+)\./)?.[1] ?? 9999))[0]

// --- 2.ª pasada: escribir ---
mkdirSync(join(raiz, 'toque'), { recursive: true }); writeFileSync(join(raiz, 'toque/reel.css'), CSS_REEL)
const js = readFileSync(aqui('../public/toque/reel.js'), 'utf8'), v = createHash('md5').update(CSS_REEL + js).digest('hex').slice(0, 7)
const vVida = createHash('md5').update(readFileSync(aqui('../public/vida/vida.js'), 'utf8')).digest('hex').slice(0, 7)
const cuenta = {}
for (const p of paginas) {
  let html = p.html, cab = cabezaToque(p.fam)
  if (p.hero) { html = recompone(p); cab = `<link rel="stylesheet" href="/toque/reel.css?v=${v}">\n<script src="/toque/reel.js?v=${v}" defer></script>\n` + cab }
  // Reflejos, brillo y entradas (React Bits): solo en las páginas con el pie de Tony.
  if (html.includes('class="pie-tk"')) cab += `<script src="/vida/vida.js?v=${vVida}" defer></script>\n`
  const corte = html.lastIndexOf('</head>', html.search(/<body/i) + 1 || undefined)
  if (corte < 0) continue
  writeFileSync(join(raiz, p.f), html.slice(0, corte) + cab + html.slice(corte))
  const k = p.fam + (p.hero ? `[${REEL[p.fam].estilo}]` : REEL[p.fam] ? '[¡sin portada!]' : ''); cuenta[k] = (cuenta[k] ?? 0) + 1
}
console.log('toque:', Object.entries(cuenta).map(([k, n]) => `${k} ${n}`).join(' · '))
