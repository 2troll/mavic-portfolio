// Las fotos van en WebP a dos anchos (900 y 1800 px): el móvil baja la
// pequeña. El JPG original se queda para Open Graph, que no siempre lee WebP.
// `con1200`: solo para fotos que tengan la variante -1200 (portadas de ciudad); sin ella
// un móvil de pantalla densa salta de 900 a 1800 px y la portada pesa el triple.
export function foto(jpg: string, sizes = '100vw', con1200 = false) {
  const base = jpg.replace(/\.jpg$/, '')
  // srcSet y sizes ANTES que src: React 18 pone los atributos en este orden y,
  // con src primero, el navegador ya ha empezado a bajar la de 1800 px.
  return { srcSet: `${base}-600.webp 600w, ${base}-900.webp 900w, ${con1200 ? `${base}-1200.webp 1200w, ` : ''}${base}.webp 1800w`, sizes, src: `${base}.webp` }
}
