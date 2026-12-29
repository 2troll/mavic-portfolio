// Pie común en español para las páginas estáticas: el mismo HTML, CSS
// (src/v7/pie-es.css, leído tal cual) y árbol (src/v7/arbolEs.ts) que PieEs.tsx.
//
//   import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
//   <style>…${pieEsCSS}</style> … ${pieEsHTML({ idiomas, creditos, extra, equipo })}
import { pieTonyCSS, pieTonyHTML } from './pie-tony.mjs'
import { apuntaCreditos } from './creditos-apunta.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ARBOL, cssDe, esc, iconoWa, logoEs, idiomasHTML, cabeceraEsHTML, cabeceraEsCSS } from './cabecera-es.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

export const pieEsCSS = pieTonyCSS

/** creditos: <li> con las fotos propias de la página: salen en la página de créditos, no en el pie. */
export function pieEsHTML({ creditos = '' } = {}) {
  if (creditos) apuntaCreditos('es', creditos)
  return pieTonyHTML('es')
}

// ── Páginas españolas escritas a mano (no tienen generador) ─────────────────────
// `node scripts/pie-es.mjs` pone (o pone al día) la cabecera y el pie comunes
// entre marcas <!-- ARBOL-ES:… --> en public/resenas.html. Idempotente.
const A_MANO = [
  { archivo: 'public/resenas.html', actual: '/resenas.html', extra: '<a href="/opinar.html">Deja tu reseña</a>' },
]
async function ponerEnPaginasAMano() {
  const marca = (n, html) => `<!-- ARBOL-ES:${n} -->${html}<!-- /ARBOL-ES:${n} -->`
  const poner = (html, n, nuevo, donde) => {
    const re = new RegExp(`<!-- ARBOL-ES:${n} -->[\\s\\S]*?<!-- /ARBOL-ES:${n} -->`)
    return re.test(html) ? html.replace(re, () => marca(n, nuevo)) : donde(html, marca(n, nuevo))
  }
  for (const p of A_MANO) {
    const ruta = join(root, p.archivo)
    let html = readFileSync(ruta, 'utf8')
    if (!/<html lang="es"/.test(html)) throw new Error(`${p.archivo}: no es una página en español`)
    html = poner(html, 'css', `<style>${cabeceraEsCSS}${pieEsCSS}</style>`, (h, x) => h.replace('</head>', `${x}\n</head>`))
    html = poner(html, 'cabecera', cabeceraEsHTML({ actual: p.actual }), (h, x) => h.replace(/<body([^>]*)>/, (m) => `${m}\n${x}`))
    // El <footer> propio se sustituye la primera vez (sus enlaces van en «extra»).
    html = poner(html, 'pie', pieEsHTML({ extra: p.extra }), (h, x) => {
      const sin = h.replace(/<footer>[\s\S]*?<\/footer>/, x)
      if (sin === h) throw new Error(`${p.archivo}: no encuentro su <footer>`)
      return sin
    })
    writeFileSync(ruta, html)
    console.log(`pie-es: ${p.archivo} con cabecera y pie comunes`)
  }
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await ponerEnPaginasAMano()
