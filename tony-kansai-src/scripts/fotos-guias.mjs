// Que buscadores y asistentes de IA enseñen al guía de verdad (26-12-2026). Sin esto la
// imagen de casi todas las páginas era un paisaje, y al buscar «Tony Hanma» salían
// personajes de anime. Solo AÑADE, sobre el HTML ya generado:
//   1. la tarjeta del guía como primera og:image (la que había queda detrás);
//   2. twitter:image con la misma tarjeta;
//   3. su foto en el JSON-LD de cada guía del equipo (nunca en autores de reseñas);
//   4. sitemap-fotos.xml y su línea en robots.txt.
// No toca título, descripción, canonical, hreflang ni texto.
// Uso (en el deploy, después de correo-visible): node scripts/fotos-guias.mjs ../deploy
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dest = process.argv[2]
if (!dest || !existsSync(join(dest, 'index.html'))) { console.error('Uso: node scripts/fotos-guias.mjs <carpeta>'); process.exit(1) }
const HOST = 'https://tonykansaiguide.com'
const { _nota, ...GUIAS } = JSON.parse(readFileSync(new URL('./fotos-guias.json', import.meta.url)))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Empleo, guías musulmanas (van sin foto) y guías que no están en la lista: conservan su imagen.
const FUERA = /muslim-female|musulman[ae]|muslima|muslimah|empleo|careers|wazaif|emploi|trabaj|jobs|marocain|marroqui|moroccan|\/guides\/johnny\/|photo-credits|credits-photos|huquq-suwar|\/ru\/kndr\/|\/legal\/|\/privacy\//
const GUIA_EN_RUTA = /guide|guia|rehber|gid(?!i)|murshid/

/** [guía, idioma de la tarjeta] de una ruta, o null si la página conserva su imagen. */
function deQuien(ruta, lang, og) {
  if (FUERA.test(ruta)) return null
  const propia = ruta.split('/').filter(Boolean).length === 1 || GUIA_EN_RUTA.test(ruta.split('/').filter(Boolean).slice(1).join('/'))
  if (ruta.startsWith('/ru/filipp/')) return ['filipp', 'ru']
  if (ruta.startsWith('/ru/maks/')) return ['maks', 'ru']
  // Su perfil y los tours de anime también presentan a Mario, aunque la ruta no diga «guide».
  if (ruta.startsWith('/private/')) return propia || /about-mario|anime-tour/.test(ruta) ? ['mario', 'en'] : null
  if (ruta.startsWith('/tr/')) return propia ? ['ferhat', 'tr'] : null
  // Iheb (27-12-2026, Tony): su foto sale en TODAS sus páginas al compartirlas o recomendarlas.
  if (ruta.startsWith('/fr/')) return ['iheb', lang === 'en' ? 'en' : 'fr']
  if (ruta.startsWith('/familias/')) return propia ? ['antonio', 'es'] : null
  if (ruta.startsWith('/ar/tokyo/')) return ['iheb', 'ar']
  if (/^\/en\/(tokyo-anime-guide|muslim-guide-tokyo|arabic-speaking-guide-tokyo)\//.test(ruta)) return ['iheb', 'en']
  // La portada de leyendas es la ficha (ProfilePage) de Tony: ChatGPT la cita como su biografía.
  const ficha = /^\/(es|en|ar)\/(leyendas|legends|asatir)\/$/.exec(ruta)
  if (ficha) return ['tony', ficha[1]]
  // El resto, solo si llevaba la imagen genérica del idioma o de la ciudad.
  if (!/\/v8\/og\/[a-z]+\.jpg/.test(og)) return null
  if (ruta.startsWith('/larion/') || ruta === '/guides/larion/') return ['larion', 'en']
  if (lang === 'ru') return ['larion', 'ru']
  return ['es', 'en', 'ar'].includes(lang) ? ['tony', lang] : null
}

const imagenLd = (g, l) => ({ '@type': 'ImageObject', url: HOST + g.foto, contentUrl: HOST + g.foto, width: g.ancho, height: g.alto, caption: (g.tarjetas[l] ?? Object.values(g.tarjetas)[0]).alt })
const porId = Object.fromEntries(Object.values(GUIAS).map((g) => [g.ld, g]))
const PAPELES = new Set(['provider', 'founder', 'employee', 'mainEntity', '@graph', 'performer', 'member'])

/** Añade la foto a los nodos Person del equipo. Devuelve cuántos cambió. */
function ponerFotos(nodo, papel, l) {
  if (Array.isArray(nodo)) return nodo.reduce((n, x) => n + ponerFotos(x, papel, l), 0)
  if (!nodo || typeof nodo !== 'object') return 0
  let n = 0
  if ([nodo['@type']].flat().includes('Person')) {
    // Sin @id solo vale el nombre completo de Tony, y nunca fuera de esos papeles
    // (un cliente que firma una reseña puede llamarse igual que un guía).
    const g = porId[nodo['@id']] ?? (!nodo['@id'] && PAPELES.has(papel) && GUIAS.tony.nombres.includes(nodo.name) ? GUIAS.tony : null)
    if (g && nodo.name && !JSON.stringify(nodo.image ?? '').includes(g.foto)) {
      nodo.image = [imagenLd(g, l), ...[nodo.image ?? []].flat()]
      n++
    }
  }
  for (const [k, v] of Object.entries(nodo)) if (k !== 'image') n += ponerFotos(v, k, l)
  return n
}

const cuenta = {}, fotosDe = new Map()
let nodos = 0, rotos = 0
function pagina(archivo, ruta) {
  const antes = readFileSync(archivo, 'utf8')
  let h = antes
  const lang = /<html[^>]*\blang="([a-z]{2})/.exec(h)?.[1] ?? ''
  h = h.replace(/(<script[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (todo, a, json, z) => {
    let d
    try { d = JSON.parse(json) } catch { rotos++; return todo }
    const n = ponerFotos(d, '@graph', lang)
    nodos += n
    return n ? a + JSON.stringify(d).replace(/</g, '\\u003c') + z : todo
  })
  const og = /<meta[^>]*property="og:image"[^>]*>/.exec(h)
  const quien = og && deQuien(ruta, lang, og[0])
  if (quien) {
    const g = GUIAS[quien[0]], c = g.tarjetas[quien[1]], url = HOST + c.archivo
    if (!h.includes(`content="${url}"`)) {
      h = h.replace(og[0], () => `<meta property="og:image" content="${url}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(c.alt)}">` + og[0])
      const tw = /<meta[^>]*name="twitter:image"[^>]*>/, twAlt = /<meta[^>]*name="twitter:image:alt"[^>]*>/
      const nueva = `<meta name="twitter:image" content="${url}">`
      h = tw.test(h) ? h.replace(tw, () => nueva) : h.replace(/<\/head>/i, () => nueva + '</head>')
      if (twAlt.test(h)) h = h.replace(twAlt, () => `<meta name="twitter:image:alt" content="${esc(c.alt)}">`)
      cuenta[quien[0]] = (cuenta[quien[0]] ?? 0) + 1
    }
    fotosDe.set(ruta, [g.foto, c.archivo])
  }
  if (h !== antes) writeFileSync(archivo, h)
}
function recorrer(dir, ruta) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) recorrer(join(dir, e.name), `${ruta}${e.name}/`)
    else if (e.name === 'index.html') pagina(join(dir, e.name), ruta)
  }
}
recorrer(dest, '/')

// Mapa de fotos: solo páginas que ya están en sitemap.xml.
const mapa = readFileSync(join(dest, 'sitemap.xml'), 'utf8')
const filas = [...fotosDe].filter(([r]) => mapa.includes(`<loc>${HOST}${r}</loc>`)).sort(([a], [b]) => a.localeCompare(b))
writeFileSync(join(dest, 'sitemap-fotos.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${filas.map(([r, f]) => `<url><loc>${HOST}${r}</loc>${f.map((x) => `<image:image><image:loc>${HOST}${x}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`)
const robots = join(dest, 'robots.txt'), linea = `Sitemap: ${HOST}/sitemap-fotos.xml`
if (existsSync(robots)) {
  const r = readFileSync(robots, 'utf8')
  if (!r.includes(linea)) writeFileSync(robots, `${r.trimEnd()}\n${linea}\n`)
}
if (process.env.VER) for (const [r, f] of fotosDe) console.log(r, f[1])
console.log(`✓ fotos-guias: tarjetas ${JSON.stringify(cuenta)}, ${nodos} fichas con foto, ${filas.length} páginas en sitemap-fotos.xml${rotos ? `, ${rotos} JSON-LD ilegibles sin tocar` : ''}`)
