// Dibuja las tarjetas 1200×630 de cada guía (su foto real + nombre) en public/guias/.
// Se ejecuta a mano al cambiar una foto; el despliegue no la necesita.
//   PC=<ruta a playwright-core> node scripts/tarjetas-guias.mjs
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)(process.env.PC || 'playwright-core')
const raiz = new URL('../public', import.meta.url).pathname
const datos = JSON.parse(readFileSync(new URL('./fotos-guias.json', import.meta.url)))
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
for (const g of Object.values(datos)) {
  if (!g.tarjetas) continue
  const img = 'data:image/jpeg;base64,' + readFileSync(raiz + g.foto).toString('base64')
  for (const [l, c] of Object.entries(g.tarjetas)) {
    const ar = l === 'ar'
    await p.setContent(`<html lang="${l}" dir="${ar ? 'rtl' : 'ltr'}"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;display:grid;grid-template-columns:540px 1fr;background:#fbf6f1;color:#2a2025;font-family:${ar ? "'Geeza Pro'," : ''}'Helvetica Neue',Arial,sans-serif}
img{width:540px;height:630px;object-fit:cover;object-position:${g.pos}}
div{padding:0 52px;display:flex;flex-direction:column;justify-content:center;gap:22px}
h1{font:600 ${ar ? 84 : 82}px/1.1 ${ar ? "'Geeza Pro'" : "Georgia,'Times New Roman'"},serif}
.l{font-size:36px;line-height:1.3;color:#a8324a;font-weight:600}.z,.i{font-size:27px;line-height:1.4}.i{color:#6b5a60}
.m{margin-top:22px;padding-top:24px;border-top:2px solid #ecd9d6;font-size:25px;font-weight:600}</style>
<body><img src="${img}"><div><h1>${c.nombre}</h1><p class="l">${c.linea}</p><p class="z">${c.zona}</p><p class="i"><bdi>${c.idiomas}</bdi></p><p class="m" dir="ltr" style="text-align:${ar ? 'right' : 'left'}">tonykansaiguide.com</p></div></body></html>`)
    await p.evaluate(() => document.querySelector('img').decode())
    await p.screenshot({ path: raiz + c.archivo, type: 'jpeg', quality: 88 })
  }
}
await b.close()
