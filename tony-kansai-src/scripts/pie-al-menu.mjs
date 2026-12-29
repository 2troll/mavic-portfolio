// Penúltimo paso del build, sobre dist/: las páginas estáticas de Tony en es/en/ar que aún traen el
// pie largo del menú viejo (menu-estatico.mjs) pasan al pie único. Los enlaces del pie que no estén
// ya en la barra se llevan a un grupo «Más» del menú: no se pierde ninguno. Y la barra gana el botón de
// idioma con bandera, como el resto de la web.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'node-html-parser'
import { RUTA_CREDITOS } from '../src/v7/creditosRuta.ts'
import { mundoHTML } from './mundo.mjs'
import { pieTonyCSS, pieTonyHTML } from './pie-tony.mjs'

const raiz = process.argv[2] ?? 'dist'
const PAGINAS = [
  'ar/international-students-japan', 'ar/airport-to-hotel-escort-japan', 'ar/tools', 'ar/tools/taxi-card-japanese',
  'ar/tools/halal-food-card', 'ar/tools/kansai-trains', 'ar/tools/kansai-itinerary-planner', 'ar/prices',
  'ar/destinations', 'ar/comfortable-tours', 'ar/photo-credits', 'ar/questions',
  'es/viaje-comodo', 'es/estudiantes-en-japon', 'en/international-students-japan', 'en/comfortable-tours',
]
const leeCSS = (f) => readFileSync(new URL(`../src/v7/${f}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ')
const mundoCSS = leeCSS('mundo.css'), menuArCSS = leeCSS('menu-ar.css')
const NOMBRES = { es: 'Español', en: 'English', ar: 'العربية', ru: 'Русский', fr: 'Français', tr: 'Türkçe' }
const RAYAS = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
const MAS = { es: 'Más', en: 'More', ar: 'المزيد' }
const FUENTE = "@font-face{font-family:'TK Sans';src:url('/v7/letra/tk-sans-latin.woff2') format('woff2');font-weight:400 800;font-display:swap}"

for (const p of PAGINAS) {
  const f = join(raiz, p, 'index.html'), lang = p.slice(0, 2)
  if (!existsSync(f)) throw new Error(`pie-al-menu: falta ${p}`)
  const html = readFileSync(f, 'utf8')
  const ini = html.lastIndexOf('<footer'), fin = html.indexOf('</footer>', ini) + 9
  if (ini < 0 || fin < 9) throw new Error(`pie-al-menu: ${p} no tiene pie`)
  const pie = html.slice(ini, fin)
  const guiones = pie.match(/<script[\s\S]*?<\/script>/g) ?? []
  const dom = parse(pie), cuerpo = html.slice(0, ini)
  const barra = cuerpo.match(/<(nav class="mn-nav|header)[\s\S]*?<\/header>/)?.[0] ?? cuerpo
  const vistos = new Set([...barra.matchAll(/href="([^"]+)"/g)].map((m) => m[1]))
  const li = []
  for (const a of dom.querySelectorAll('a')) {
    const h = a.getAttribute('href')
    if (vistos.has(h) || h === `/legal/?lang=${lang}` || h === `/${lang}/`) continue
    vistos.add(h)
    // Los autores de las fotos están en la página de créditos (creditos.mjs).
    if (h.startsWith('https://commons.wikimedia.org/')) continue
    const quien = a.parentNode.querySelector?.('.eq-quien')
    const l = a.closest('[lang]')?.getAttribute('lang'), otro = l && l !== lang ? ` lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}"` : ''
    const fuera = a.getAttribute('target') ? ' target="_blank" rel="noopener noreferrer"' : ''
    li.push(`<li${otro}><a href="${h}"${fuera}>${a.innerHTML}${quien ? ` · ${quien.innerHTML}` : ''}</a></li>`)
  }
  if (pie.includes('commons.wikimedia.org') && !vistos.has(RUTA_CREDITOS[lang].ruta)) li.push(`<li><a href="${RUTA_CREDITOS[lang].ruta}">${RUTA_CREDITOS[lang].texto}</a></li>`)
  let nuevo = cuerpo
  // Botón de idioma con bandera: esta misma página en los demás idiomas, según sus hreflang.
  if (!nuevo.includes('class="mundo"')) {
    const otras = [...cuerpo.matchAll(/<link[^>]*rel="alternate"[^>]*>/g)].map(([t]) => ({ lang: t.match(/hreflang="([^"]+)"/)?.[1], ruta: t.match(/href="https:\/\/tonykansaiguide\.com([^"]+)"/)?.[1] }))
      .filter((o) => o.lang !== lang && NOMBRES[o.lang] && o.ruta).map((o) => ({ ...o, texto: NOMBRES[o.lang] }))
    const mundo = mundoHTML(lang, otras, `/${p}/`)
    if (nuevo.includes('<a class="mn-cta')) nuevo = nuevo.replace('<a class="mn-cta', () => `${mundo}<a class="mn-cta`)
    else if (/<header class="mr-cab-ar">/.test(nuevo)) nuevo = nuevo.replace(/<nav[\s\S]*?<\/nav>/, () => mundo)
    else throw new Error(`pie-al-menu: ${p}, sin sitio para el botón de idioma`)
    // Los idiomas que estaban sueltos en el menú ya van en el botón.
    for (const o of otras) nuevo = nuevo.replace(new RegExp(`<li><a href="${o.ruta}"[^>]*hreflang="${o.lang}"[^>]*>[^<]*</a></li>`), '')
  }
  if (nuevo.includes('<div class="mn-grupos">')) {
    if (li.length) {
      const i = nuevo.indexOf('<div class="mn-grupos">'), j = nuevo.indexOf('</details></div>', i)
      const u = nuevo.lastIndexOf('<summary>', j)
      // Si el último grupo ya se llama «Más», los enlaces van dentro de él.
      if (nuevo.startsWith(`<summary>${MAS[lang]}</summary>`, u)) {
        const k = nuevo.lastIndexOf('</ul>', j)
        nuevo = nuevo.slice(0, k) + li.join('') + nuevo.slice(k)
      } else {
        const k = j + '</details>'.length
        nuevo = `${nuevo.slice(0, k)}<details class="mn-g"><summary>${MAS[lang]}</summary><ul class="mn-panel mn-panel-fin">${li.join('')}</ul></details>${nuevo.slice(k)}`
      }
    }
  } else if (li.length) {
    // Barra sin menú (aeropuerto, preguntas y créditos en árabe): el mismo ☰ que en React (MenuAr.tsx).
    const m = nuevo.indexOf('</details>', nuevo.indexOf('class="mundo"')) + '</details>'.length
    const basicos = [['/ar/', 'الرئيسية'], ['/ar/destinations/', 'كل الوجهات'], ['/ar/prices/', 'الأسعار'], ['/ar/questions/', 'أسئلة']]
      .filter(([h]) => h !== `/${p}/` && !li.some((l) => l.includes(`"${h}"`))).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`)
    nuevo = `${nuevo.slice(0, m)}<details class="menu-ar"><summary aria-label="القائمة">${RAYAS}</summary><ul class="menu-ar-panel">${basicos.join('')}${li.join('')}</ul></details>${nuevo.slice(m)}`
  }
  const css = `<style>${nuevo.includes("font-family:'TK Sans'") || nuevo.includes("font-family: 'TK Sans'") ? '' : FUENTE}${pieTonyCSS}${mundoCSS}${nuevo.includes('class="menu-ar"') ? `${menuArCSS}ul.menu-ar-panel{list-style:none}` : ''}.mn-panel-fin{max-height:70vh;overflow-y:auto}.mn-nav .mundo{margin-inline-start:auto}@media (max-width:385px){html[dir=rtl] header .marca{font-size:0;gap:0}html[dir=rtl] header .marca img{width:36px;height:36px;margin:0!important}}@media (max-width:480px){html:not([dir=rtl]) header .marca{font-size:0;gap:0}html:not([dir=rtl]) header .marca img{width:36px;height:36px;margin:0!important}}.mn-nav .mundo>nav{color:#1e2a36}:is(.mr-cab-ar,.cr-ar,.pq-cab-ar){position:relative}.mr-cab-ar{position:sticky}.mr-cab-ar .mundo{margin-inline-start:auto}</style>`
  nuevo = nuevo.replace('</head>', `${css}</head>`)
  writeFileSync(f, nuevo + pieTonyHTML(lang) + guiones.join('') + html.slice(fin))
}
console.log(`pie-al-menu: ${PAGINAS.length} páginas con el pie único`)
