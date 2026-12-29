// Common English footer for the static pages: the same HTML, CSS
// (src/v7/pie-en.css, read as is) and tree (src/v7/arbolEn.ts) as PieEn.tsx.
//
//   import { pieEnHTML, pieEnCSS } from './pie-en.mjs'
//   <style>…${pieEnCSS}</style> … ${pieEnHTML({ idiomas, creditos, extra, equipo })}
import { pieTonyCSS, pieTonyHTML } from './pie-tony.mjs'
import { apuntaCreditos } from './creditos-apunta.mjs'
import { ARBOL_EN, cssDe, esc, iconoWa, logoEn, idiomasEnHTML } from './cabecera-en.mjs'

export const pieEnCSS = pieTonyCSS

/** creditos: <li> con las fotos propias de la página: salen en la página de créditos, no en el pie. */
export function pieEnHTML({ creditos = '' } = {}) {
  if (creditos) apuntaCreditos('en', creditos)
  return pieTonyHTML('en')
}
