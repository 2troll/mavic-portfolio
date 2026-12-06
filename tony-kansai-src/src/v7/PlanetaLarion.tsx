// Planeta de puntos de la página de Larion (Tony, 6-12-2026: voto 8/10 «Planeta de puntos +
// nombre debajo», «larion página completa»). Dithering de Paper Shaders (Apache 2.0), con
// carga diferida para no sumar el paquete de shaders al resto de páginas.
import { Dithering } from '@paper-design/shaders-react'

export default function PlanetaLarion() {
  const quieto = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <span className="larion-planeta" aria-hidden="true">
      <span className="larion-planeta-esfera"><Dithering style={{ width: '100%', height: '100%' }} colorBack="#00000000" colorFront="#ffe7c9" shape="sphere" type="4x4" size={2} speed={quieto ? 0 : 0.6} /></span>
      <span className="larion-planeta-nombre" />
    </span>
  )
}
