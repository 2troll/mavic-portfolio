// Reseñas de un guía durante el build, sin perderlas si el Worker falla.
//
// El 26-12-2026 el Worker dio 500 («KV list() limit exceeded for the day», tope
// del plan gratuito): publicar en ese momento quitaba 27 reseñas de la web, porque
// cada script seguía con la lista vacía. Ahora cada respuesta buena se guarda en
// public/resenas-respaldo.json (se publica con la web) y, si el Worker no contesta,
// se usa la copia publicada o, si no, la del repositorio.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const COPIA = new URL('../public/resenas-respaldo.json', import.meta.url)
const leer = () => existsSync(COPIA) ? JSON.parse(readFileSync(COPIA, 'utf8')) : {}
const respuesta = (reviews) => ({ ok: true, status: 200, json: async () => ({ reviews }) })

export async function pedirResenas(guia, url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    const { reviews } = await r.json()
    if (!Array.isArray(reviews)) throw new Error('respuesta sin reseñas')
    writeFileSync(COPIA, JSON.stringify({ ...leer(), [guia]: reviews }, null, 1) + '\n')
    return respuesta(reviews)
  } catch (e) {
    let copia
    try {
      const r = await fetch('https://tonykansaiguide.com/resenas-respaldo.json', { signal: AbortSignal.timeout(15000) })
      copia = r.ok ? (await r.json())[guia] : undefined
    } catch { /* se usa la del repositorio */ }
    copia ??= leer()[guia]
    if (!copia) throw e
    // Se deja escrita para que la próxima copia publicada no la pierda.
    writeFileSync(COPIA, JSON.stringify({ ...leer(), [guia]: copia }, null, 1) + '\n')
    console.warn(`⚠ reseñas de ${guia}: el Worker no contestó (${e.message}); uso la copia (${copia.length})`)
    return respuesta(copia)
  }
}
