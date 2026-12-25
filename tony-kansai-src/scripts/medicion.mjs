// Las páginas HTML sueltas (las de Mario, Ferhat, Antonio, Iheb, Zahra, Filipp,
// Canarias…) no cargan la app de React, así que no llevaban Clarity: de esos guías
// no había ni visitas ni clics de contacto. Este paso añade /medicion.js a cada
// HTML publicado que no sea de la app. Se saltan las páginas «noindex» (formularios
// de reseña, paneles): ahí no hay clientes que medir.
// Uso (en el deploy, después de rutas-estaticas): node scripts/medicion.mjs ../deploy
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const raiz = process.argv[2]
if (!raiz) { console.error('Uso: node scripts/medicion.mjs <carpeta>'); process.exit(1) }
if (!existsSync(join(raiz, 'medicion.js'))) { console.error(`✗ medicion: falta ${raiz}/medicion.js (¿se borró de public/?)`); process.exit(1) }

const ETIQUETA = '<script src="/medicion.js" defer></script>'
// Herramientas y calculadora: además, la barra fija de WhatsApp del móvil.
const BARRA = '<script src="/barra-wa.js" defer></script>'
const CON_BARRA = /\/(es\/(herramientas|calculadora-guia)|(en|ar)\/(tools|private-guide-calculator))\//
let barras = 0
let puestas = 0, deLaApp = 0, saltadas = 0
function recorrer(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n)
    if (statSync(p).isDirectory()) { recorrer(p); continue }
    if (!n.endsWith('.html')) continue
    const html = readFileSync(p, 'utf8')
    if (html.includes('/medicion.js')) continue
    // La app de React ya mide con src/lib/clarity.ts.
    if (/<script[^>]+src="\/assets\/index-[^"]+\.js"/.test(html)) { deLaApp++; continue }
    if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html) || !/<\/head>/i.test(html)) { saltadas++; continue }
    const barra = CON_BARRA.test(p.replaceAll('\\', '/')) ? BARRA : ''
    if (barra) barras++
    writeFileSync(p, html.replace(/<\/head>/i, `${ETIQUETA}${barra}</head>`))
    puestas++
  }
}
recorrer(raiz)
if (!puestas) { console.error('✗ medicion: no se ha añadido a ninguna página'); process.exit(1) }
console.log(`✓ medicion: ${puestas} páginas sueltas con medición (${deLaApp} de la app ya la tenían, ${saltadas} noindex sin medir) · ${barras} con barra de WhatsApp`)
