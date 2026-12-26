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
    { nombre: 'Himeji' },
    { nombre: 'Kioto', foto: 'kioto', alt: 'Camino de puertas rojas de Fushimi Inari, en Kioto' },
    { nombre: 'Nara', foto: 'nara', alt: 'Ciervos junto al agua entre arces rojos, en Nara' },
    { nombre: 'Miyajima', foto: 'miyajima', alt: 'La gran puerta roja de Miyajima en el mar' },
  ] },
  en: { elegir: 'Choose a photo', fotos: [
    { nombre: 'Himeji' },
    { nombre: 'Kyoto', foto: 'kioto', alt: 'Paths of red gates at Fushimi Inari, Kyoto' },
    { nombre: 'Nara', foto: 'nara', alt: 'Deer by the water among red maples in Nara' },
    { nombre: 'Miyajima', foto: 'miyajima', alt: 'The great red gate of Miyajima standing in the sea' },
  ] },
  ar: { elegir: 'اختر صورة', fotos: [
    { nombre: 'هيميجي' },
    { nombre: 'نارا', foto: 'nara', alt: 'غزلان قرب الماء بين أشجار القيقب الحمراء في نارا' },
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

  if (!v) return <>{children}</>
  return (
    <div className="v7-visor" ref={caja} onMouseEnter={() => setEncima(true)} onMouseLeave={() => setEncima(false)}>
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
