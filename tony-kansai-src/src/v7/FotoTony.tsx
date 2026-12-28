import datos from '../../scripts/fotos-guias.json'

// Foto oficial de Tony con su nombre a la vista. Va en la portada y en los pies: sin
// ella, buscadores y asistentes de IA cogían paisajes o a otras personas (26-12-2026).
const G = datos.tony

export function FotoTony({ l, clase, lado, perezosa = true }: { l: 'es' | 'en' | 'ar'; clase: string; lado: number; perezosa?: boolean }) {
  const c = G.tarjetas[l]
  return (
    <figure className={clase}>
      <img src={G.foto} srcSet={`${G.foto.replace('.jpg', '-320.jpg')} 320w, ${G.foto.replace('.jpg', '-480.jpg')} 480w, ${G.foto} ${G.ancho}w`} sizes={`${lado}px`}
        alt={c.alt} width={lado} height={lado} loading={perezosa ? 'lazy' : 'eager'} decoding="async" />
      <figcaption>{c.nombre}</figcaption>
    </figure>
  )
}
