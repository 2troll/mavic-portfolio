// Pie único para las páginas estáticas: mismo HTML y CSS que src/v7/PieTony.tsx.
import { readFileSync } from 'node:fs'
import { SEDE } from '../src/v7/sede.ts'
import { PIE_TONY } from '../src/v7/pieTonyDatos.ts'
export const pieTonyCSS = readFileSync(new URL('../src/v7/pie-tony.css', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim()
export function pieTonyHTML(lang) {
  const t = PIE_TONY[lang]
  return `<footer class="pie-tk"><div class="pie-tk-linea"><span>${SEDE[lang]}</span><a href="/legal/?lang=${lang}">${t.legal}</a></div>`
    + `<a href="/${lang}/" class="pie-tk-nombre" lang="en" dir="ltr" aria-label="${t.inicio}">Tony Kansai</a>`
    + `<p class="pie-tk-labs" lang="en" dir="ltr">Powered by <img src="/vida/hanma-labs.svg" width="20" height="20" alt="" loading="lazy"><b>Hanma Labs</b></p></footer>`
}
