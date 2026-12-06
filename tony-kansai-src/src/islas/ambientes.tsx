// Isla de React para las páginas estáticas: los «ambientes» que Tony votó en la página
// de logos (6-12-2026). Cada elemento con data-ambiente se monta cuando se acerca a la
// pantalla y se desmonta al alejarse (el navegador aguanta ~16 lienzos WebGL).
//   carga    → letras de plantilla (Big Shoulders Stencil) rellenas de GrainGradient (voto 9/10)
//   planeta  → esfera de puntos de Dithering (voto 8/10)
//   vidriera → letras rellenas de celdas de Voronoi
// Efectos: Paper Shaders (Apache 2.0). Se compila con esbuild → public/js/ambientes.js.
import { createRoot } from 'react-dom/client'
import { useEffect, useState, type CSSProperties } from 'react'
import { GrainGradient, Dithering, Voronoi } from '@paper-design/shaders-react'

const lleno: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%' }
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches

/** Texto como imagen (data URL) del tamaño del elemento, para usarlo de máscara. */
async function letras(el: HTMLElement, texto: string, fuente: string) {
  const r = el.getBoundingClientRect()
  const k = Math.min(2, devicePixelRatio || 1)
  const an = Math.max(2, Math.round(r.width * k)), al = Math.max(2, Math.round(r.height * k))
  const filas = texto.split('|')
  await document.fonts.load(`800 40px ${fuente}`, texto)
  const c = document.createElement('canvas'); c.width = an; c.height = al
  const x = c.getContext('2d')!
  // El tamaño de letra que llena el ancho sin pasarse del alto.
  let tam = al / filas.length / 0.9
  x.font = `800 ${tam}px ${fuente}`
  const ancho = Math.max(...filas.map((f) => x.measureText(f).width))
  if (ancho > an * 0.98) tam *= (an * 0.98) / ancho
  x.font = `800 ${tam}px ${fuente}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000'
  filas.forEach((f, i) => x.fillText(f, an / 2, al / 2 + (i - (filas.length - 1) / 2) * tam * 0.9 + tam * 0.04))
  return c.toDataURL('image/png')
}

function Mascara({ el, texto, fuente, children }: { el: HTMLElement; texto: string; fuente: string; children: React.ReactNode }) {
  const [img, setImg] = useState('')
  useEffect(() => { letras(el, texto, fuente).then(setImg) }, [el, texto, fuente])
  if (!img) return null
  const m = `url(${img}) center / 100% 100% no-repeat`
  return <div style={{ ...lleno, WebkitMask: m, mask: m } as CSSProperties}>{children}</div>
}

const PIEZAS: Record<string, (el: HTMLElement) => React.ReactNode> = {
  carga: (el) => (
    <Mascara el={el} texto={el.dataset.texto || 'TONY|KANSAI'} fuente="'Big Shoulders Stencil Display'">
      <GrainGradient style={lleno} colorBack="#e2775f" colors={['#ffd29d', '#ff7a59', '#b3262f']} softness={0.4} intensity={0.5} noise={0.5} shape="wave" speed={quieto ? 0 : 0.6} />
    </Mascara>
  ),
  planeta: () => <Dithering style={{ ...lleno, borderRadius: '50%' }} colorBack="#00000000" colorFront={getComputedStyle(document.documentElement).getPropertyValue('--planeta').trim() || '#ffe7c9'} shape="sphere" type="4x4" size={2} speed={quieto ? 0 : 0.6} />,
  vidriera: (el) => (
    <Mascara el={el} texto={el.dataset.texto || 'TK'} fuente="'Bungee'">
      <Voronoi style={lleno} colors={['#ffe7c9', '#f2b8c6', '#9ec5ff']} stepsPerColor={2} colorGap="#171513" colorGlow="#ffffff" distortion={0.4} gap={0.04} glow={0.3} speed={quieto ? 0 : 0.5} scale={0.4} />
    </Mascara>
  ),
}

document.querySelectorAll<HTMLElement>('[data-ambiente]').forEach((el) => {
  const pieza = PIEZAS[el.dataset.ambiente!]
  if (!pieza) return
  el.style.position ||= 'relative'
  const caja = document.createElement('span')
  caja.setAttribute('aria-hidden', 'true')
  Object.assign(caja.style, { position: 'absolute', inset: '0', display: 'block' })
  el.appendChild(caja)
  let raiz: ReturnType<typeof createRoot> | null = null
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raiz) { raiz = createRoot(caja); raiz.render(<>{pieza(el)}</>); el.classList.add('ambiente-vivo') }
    else if (!e.isIntersecting && raiz) { raiz.unmount(); raiz = null }
  }, { rootMargin: '200px' }).observe(el)
})
