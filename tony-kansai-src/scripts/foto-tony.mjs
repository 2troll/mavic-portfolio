// Versión en HTML de src/v7/FotoTony.tsx para los pies de las páginas estáticas.
import { readFileSync } from 'node:fs'
const G = JSON.parse(readFileSync(new URL('./fotos-guias.json', import.meta.url))).tony
export function fotoTony(l, clase, lado = 64) {
  const c = G.tarjetas[l]
  return `<figure class="${clase}"><img src="${G.foto}" srcset="${G.foto.replace('.jpg', '-480.jpg')} 480w, ${G.foto} ${G.ancho}w" sizes="${lado}px" alt="${c.alt}" width="${lado}" height="${lado}" loading="lazy" decoding="async"><figcaption>${c.nombre}</figcaption></figure>`
}
