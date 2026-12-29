// Opiniones de la portada (Tony, 29-12-2026: «lo veo muy saturado, todo junto…
// fotos grandes y la información enfrente»). Un solo testimonio cada vez, grande y
// centrado sobre una foto a todo el ancho, como las citas de github.com; pasa con el
// dedo o con las flechas (patrón Carousel de component.gallery). Van TODAS en el
// HTML, para Google y las IAs. Nota y número salen de la lista, nunca a mano.
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { foto } from './foto'

export interface Opinion { id: string; nombre: string; lugar: string; estrellas: number; texto: ReactNode }
type Idioma = 'es' | 'en' | 'ar'
const TXT: Record<Idioma, { n: (n: number) => string; todas: (n: number) => string; ant: string; sig: string }> = {
  es: { n: (n) => `${n} reseñas de clientes`, todas: (n) => `Ver las ${n} reseñas`, ant: 'Reseña anterior', sig: 'Reseña siguiente' },
  en: { n: (n) => `${n} guest reviews`, todas: (n) => `See all ${n} reviews`, ant: 'Previous review', sig: 'Next review' },
  ar: { n: (n) => `${n} مراجعة من الضيوف`, todas: (n) => `كل المراجعات (${n})`, ant: 'المراجعة السابقة', sig: 'المراجعة التالية' },
}

export function ResenasUna({ titulo, media, lang, opiniones }: { titulo: string; media: string; lang: string; opiniones: Opinion[] }) {
  const fila = useRef<HTMLDivElement>(null)
  const l: Idioma = lang === 'en' || lang === 'ar' ? lang : 'es'
  const x = TXT[l], n = opiniones.length
  const mover = (dir: 1 | -1) => {
    const f = fila.current
    if (!f) return
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // En árabe la fila corre hacia la izquierda.
    f.scrollBy({ left: dir * (l === 'ar' ? -1 : 1) * f.clientWidth, behavior: quieto ? 'auto' : 'smooth' })
  }
  return (
    <section className="ru" id="resenas">
      <img className="ru-foto" {...foto('/v8/zonas/nara-yoshino', '(max-width: 759px) 75vw, 100vw')} alt="" loading="lazy" decoding="async" />
      <div className="ru-in">
        <h2>{titulo}</h2>
        <p className="ru-nota"><strong>{media}</strong><span className="ru-estrellas" aria-hidden="true">★★★★★</span><span>{x.n(n)}</span></p>
        <div ref={fila} className="ru-fila" role="region" aria-label={titulo} tabIndex={0}>
          {opiniones.map((o) => (
            <figure key={o.id} id={`resena-${o.id}`}>
              {o.texto}
              <figcaption>
                <strong>{o.nombre}</strong>{o.lugar && <small>{o.lugar}</small>}
                {o.estrellas < 5 && <small aria-label={`${o.estrellas}/5`}>{'★'.repeat(o.estrellas)}</small>}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="ru-mandos">
          <button type="button" onClick={() => mover(-1)} aria-label={x.ant}>{l === 'ar' ? '→' : '←'}</button>
          <a href={`/resenas.html?lang=${l}`}>{x.todas(n)}</a>
          <button type="button" onClick={() => mover(1)} aria-label={x.sig}>{l === 'ar' ? '←' : '→'}</button>
        </div>
      </div>
    </section>
  )
}
