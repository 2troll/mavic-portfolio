// Último paso del build: pone en cada página de dist/ el formato de su familia.
// Se hace sobre dist/ (no sobre public/) para no tocar los generadores ni el repositorio.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { FAMILIAS, cabezaToque } from './toque-formatos.mjs'

const raiz = process.argv[2] ?? 'dist'
const POR_RUTA = [[/^\/it\//, 'italiano'], [/viaje-tailandia/, 'sudeste'], [/marroqui|marocain|moroccan|marruecos/, 'marruecos']]
const cuenta = {}
for (const f of readdirSync(raiz, { recursive: true }).filter((x) => x.endsWith('.html'))) {
  const ruta = join(raiz, f), html = readFileSync(ruta, 'utf8'), corte = html.lastIndexOf('</head>', html.search(/<body/i) + 1 || undefined)
  if (corte < 0 || html.includes('data-toque=')) continue
  const marca = html.match(/<html[^>]*data-estatica="([^"]+)"/)?.[1]
  const fam = FAMILIAS[marca] ? marca : POR_RUTA.find(([r]) => r.test('/' + f))?.[1] ?? 'tony'
  writeFileSync(ruta, html.slice(0, corte) + cabezaToque(fam) + html.slice(corte))
  cuenta[fam] = (cuenta[fam] ?? 0) + 1
}
console.log('toque:', Object.entries(cuenta).map(([k, n]) => `${k} ${n}`).join(' · '))
