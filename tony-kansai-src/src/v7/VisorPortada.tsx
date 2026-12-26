// Visor de fotos de la portada de Tony (es, en, ar): el mismo componente que la
// web nueva de excursiones y las páginas de Iheb (portada «hero-17» con índice).
// La primera foto es la de siempre y llega como `children`: el HTML pregenerado,
// su alt y la velocidad de carga no cambian. Las demás se piden cuando la página
// ya ha terminado de cargar. Solo fotos sin personas; en árabe, sin santuarios.
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { foto } from './foto'
import './visor-portada.css'

type Lugar = { nombre: string; foto?: string; alt?: string }
const LUGARES: Record<string, { elegir: string; fotos: Lugar[] }> = {
  es: { elegir: 'Elegir foto', fotos: [
    { nombre: 'Monte Fuji' },
    { nombre: 'Tokio', foto: 'tokio-noche', alt: 'La torre de Tokio iluminada de noche entre rascacielos' },
    { nombre: 'Kioto', foto: 'kioto', alt: 'Camino de puertas rojas de Fushimi Inari, en Kioto' },
    { nombre: 'Miyajima', foto: 'miyajima', alt: 'La gran puerta roja de Miyajima en el mar' },
  ] },
  en: { elegir: 'Choose a photo', fotos: [
    { nombre: 'Mount Fuji' },
    { nombre: 'Tokyo', foto: 'tokio-noche', alt: 'Tokyo Tower lit up at night among skyscrapers' },
    { nombre: 'Kyoto', foto: 'kioto', alt: 'Paths of red gates at Fushimi Inari, Kyoto' },
    { nombre: 'Miyajima', foto: 'miyajima', alt: 'The great red gate of Miyajima standing in the sea' },
  ] },
  ar: { elegir: 'اختر صورة', fotos: [
    { nombre: 'جبل فوجي' },
    { nombre: 'طوكيو', foto: 'tokio-noche', alt: 'برج طوكيو مضاءً ليلًا بين ناطحات السحاب' },
    { nombre: 'كوبي', foto: 'kobe', alt: 'ميناء كوبي وبرجه الأحمر ليلًا' },
  ] },
}
const CADA = 6500

export function VisorPortada({ lang, children }: { lang: string; children: ReactNode }) {
  const v = LUGARES[lang]
  const caja = useRef<HTMLDivElement>(null)
  const [actual, setActual] = useState(0)
  const [vistas, setVistas] = useState<number[]>([0]) // solo se descarga lo que se va a enseñar
  const [lista, setLista] = useState(false)
  const [visible, setVisible] = useState(true)
  const [encima, setEncima] = useState(false)
  const [elegida, setElegida] = useState(false) // quien elige una foto se queda con ella
  const total = v?.fotos.length ?? 1

  useEffect(() => {
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
    let t = 0
    const tras = () => { t = window.setTimeout(() => setLista(true), 1200) }
    if (document.readyState === 'complete') tras(); else addEventListener('load', tras, { once: true })
    const io = new IntersectionObserver((e) => setVisible(e[0].isIntersecting))
    if (caja.current) io.observe(caja.current)
    return () => { clearTimeout(t); removeEventListener('load', tras); io.disconnect() }
  }, [v])

  const pon = (n: number) => { setVistas((a) => (a.includes(n) ? a : [...a, n])); setActual(n) }
  useEffect(() => {
    if (!lista || !visible || encima || elegida) return
    const t = window.setTimeout(() => pon((actual + 1) % total), CADA)
    return () => clearTimeout(t)
  }, [lista, visible, encima, elegida, actual, total])

  // Tocar la foto pasa a la siguiente y deslizar el dedo, a la que toque. En Clarity
  // (26-12-2026) un visitante la tocó 13 veces seguidas esperando justo eso.
  const inicio = useRef<{ x: number; y: number } | null>(null)
  const mueve = (d: number) => { setElegida(true); pon((actual + d + total) % total) }
  const suelta = (x: number, y: number) => {
    const i = inicio.current
    inicio.current = null
    if (!i) return
    const dx = x - i.x
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(y - i.y) * 1.5) return
    mueve((dx < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1))
  }

  if (!v) return <>{children}</>
  return (
    <div className="v7-visor" ref={caja}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setEncima(true) }} onPointerLeave={() => setEncima(false)}
      onTouchStart={(e) => { inicio.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={(e) => suelta(e.changedTouches[0].clientX, e.changedTouches[0].clientY)}
      onClick={(e) => { if (e.target instanceof HTMLImageElement) mueve(1) }}>
      {v.fotos.map((f, n) => (n === 0 || vistas.includes(n)) && (
        <div key={f.nombre} className={`v7-visor-f${n === actual ? ' activa' : ''}`} aria-hidden={n !== actual || undefined}>
          {n === 0 ? children : <img {...foto(`/v7/fotos/${f.foto}.jpg`, '100vw')} alt={f.alt} decoding="async" />}
        </div>
      ))}
      <div className="v7-visor-i" role="group" aria-label={v.elegir}>
        {v.fotos.map((f, n) => (
          <button key={f.nombre} type="button" aria-pressed={n === actual} aria-label={f.nombre} onClick={() => { setElegida(true); pon(n) }}><span>{f.nombre}</span></button>
        ))}
      </div>
    </div>
  )
}
