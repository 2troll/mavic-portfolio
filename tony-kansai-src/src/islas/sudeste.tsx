// Isla de /es/viaje-tailandia-camboya-vietnam/ (9-12-2026).
// Objeto central = globo COBE (MIT, github.com/shuding/cobe): gira solo hacia cada parada, dibuja los
// arcos de la ruta y se puede arrastrar. Texto: SplitText y ScrollReveal de React Bits (versión gratuita).
// El HTML ya trae todo el texto y los botones; esto solo los anima (sin JS, la página se lee igual).
// Se compila con esbuild → public/es/viaje-tailandia-camboya-vietnam/sudeste.js (ver "build").
import createGlobe from 'cobe'
import { createRoot } from 'react-dom/client'
import SplitText from './reactbits/SplitText'
import ScrollReveal from './reactbits/ScrollReveal'

type Parada = { id: string; n: string; pais: string; lat: number; lng: number; d: string }
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
const rad = Math.PI / 180

// Ángulo phi que deja una longitud mirando al visitante (comprobado con capturas, ver nota en el commit).
const phiDe = (lng: number) => -lng * rad + Math.PI * 1.5
// Camino más corto entre dos ángulos, para que el globo no dé la vuelta entera.
const entre = (a: number, b: number) => a + ((((b - a) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI)

function globo(raiz: HTMLElement) {
  const datos = JSON.parse(raiz.dataset.datos || '{}') as { ruta: string[]; paradas: Parada[] }
  const canvas = raiz.querySelector('canvas') as HTMLCanvasElement
  const ficha = raiz.querySelector('.ficha') as HTMLElement
  const botones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-p]')]
  const porId = new Map(datos.paradas.map((p) => [p.id, p]))
  const ruta = datos.ruta.map((id) => porId.get(id)!)
  const lado = () => Math.min(canvas.clientWidth || 600, 900)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  let objetivo = ruta[0]
  let phi = phiDe(objetivo.lng)
  let theta = objetivo.lat * rad * 0.55
  let arrastre = 0
  let tocando = false
  let x0 = 0
  let progreso = quieto ? 1 : 0

  const g = createGlobe(canvas, {
    devicePixelRatio: dpr, width: lado() * dpr, height: lado() * dpr,
    phi, theta, dark: 1, diffuse: 2.2, scale: 1.2, mapSamples: 40000, mapBrightness: 7, mapBaseBrightness: 0.02,
    baseColor: [0.12, 0.36, 0.62], markerColor: [1, 0.42, 0.16], glowColor: [0.25, 0.6, 0.8],
    markerElevation: 0.02, arcColor: [1, 0.78, 0.3], arcWidth: 0.7, arcHeight: 0.25,
    markers: datos.paradas.map((p) => ({ location: [p.lat, p.lng] as [number, number], size: ruta.includes(p) ? 0.04 : 0.03, color: (ruta.includes(p) ? [1, 0.36, 0.1] : [1, 0.8, 0.3]) as [number, number, number] })),
    arcs: ruta.slice(1).map((p, i) => ({ from: [ruta[i].lat, ruta[i].lng] as [number, number], to: [p.lat, p.lng] as [number, number], progress: progreso })),
    onRender: (s: Record<string, unknown>) => {
      if (!tocando) {
        const pf = entre(phi, phiDe(objetivo.lng) + arrastre)
        phi += (pf - phi) * 0.06
        theta += (objetivo.lat * rad * 0.55 - theta) * 0.06
      }
      if (progreso < 1) progreso = Math.min(1, progreso + 0.006)
      s.phi = phi
      s.theta = theta
      s.width = lado() * dpr
      s.height = lado() * dpr
      s.arcs = ruta.slice(1).map((p, i) => ({ from: [ruta[i].lat, ruta[i].lng], to: [p.lat, p.lng], progress: progreso }))
    },
  } as never)
  raiz.classList.add('listo')

  const elegir = (id: string) => {
    objetivo = porId.get(id)!
    arrastre = 0
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.p === id)))
    ficha.innerHTML = ''
    const b = document.createElement('b')
    b.textContent = objetivo.n
    const s = document.createElement('small')
    s.textContent = objetivo.pais
    b.append(s)
    ficha.append(b, objetivo.d)
  }
  // Los lectores de pantalla solo oyen la ficha cuando la persona elige una parada (el recorrido automático no habla).
  botones.forEach((b) => b.addEventListener('click', () => { ficha.setAttribute('aria-live', 'polite'); elegir(b.dataset.p!) }))

  // Arrastrar para girar; al soltar vuelve suavemente a la parada elegida.
  canvas.addEventListener('pointerdown', (e) => { tocando = true; x0 = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing' })
  canvas.addEventListener('pointermove', (e) => { if (!tocando) return; phi += (e.clientX - x0) * 0.006; x0 = e.clientX })
  const soltar = () => { tocando = false; canvas.style.cursor = 'grab' }
  canvas.addEventListener('pointerup', soltar)
  canvas.addEventListener('pointercancel', soltar)

  // Recorrido automático por la ruta mientras nadie toca nada.
  if (!quieto) {
    let i = 0
    const paso = () => { if (!document.hidden && !tocando) { i = (i + 1) % ruta.length; elegir(ruta[i].id) } }
    let t = window.setInterval(paso, 5200)
    raiz.addEventListener('click', () => { window.clearInterval(t); t = window.setInterval(paso, 12000) })
  }
  window.addEventListener('pagehide', () => g.destroy())
}

document.querySelectorAll<HTMLElement>('[data-globo]').forEach(globo)

if (!quieto) {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    createRoot(el).render(
      <SplitText text={el.dataset.text || ''} tag="h1" className="titular" splitType="words" trigger="load"
        delay={70} duration={1.1} ease="power3.out" from={{ opacity: 0, y: 46 }} to={{ opacity: 1, y: 0 }} textAlign="left" />,
    )
  })
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    createRoot(el).render(
      <ScrollReveal effect="rise" splitBy="words" mode="scrub" enableBlur baseOpacity={0.12} blurStrength={5}>
        {el.dataset.text || ''}
      </ScrollReveal>,
    )
  })
}
