// Isla de React para el pie de /tr/ (página estática). Marca de Tony Kansai Guide:
// el torii de MingCute (Apache 2.0, el mismo del logo de la web) convertido en metal
// líquido con LiquidMetal de Paper Shaders (Apache 2.0, el efecto de liquid.paper.design),
// dentro del CircularText de React Bits con quién es Ferhat escrito alrededor.
// Se compila aparte (ver "build" en package.json) → public/tr/js/pie-marca.js.
import { createRoot } from 'react-dom/client'
import { LiquidMetal } from '@paper-design/shaders-react'
import CircularText from '../v7/reactbits/CircularText'

const sitio = document.getElementById('pie-marca')
if (sitio) {
  // Paper Shaders solo acepta direcciones absolutas para la imagen.
  const torii = new URL('/tr/js/torii.svg', location.href).href
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
  sitio.textContent = ''
  createRoot(sitio).render(
    <CircularText text="FERHAT ✦ TÜRKÇE REHBER ✦ TONY KANSAI GUIDE ✦ " size={220} fontSize={14} fontWeight={600} letterSpacing={2} spinDuration={28} onHover="slowDown" color="#ece6dc" ring ringColor="rgba(236,230,220,.18)" draggable>
      <LiquidMetal style={{ width: 128, height: 128 }} image={torii} colorBack="#00000000" colorTint="#ffe7c9"
        repetition={3} softness={0.15} shiftRed={0.2} shiftBlue={0.2} distortion={0.07} contour={0.4} angle={70} speed={quieto ? 0 : 0.8} fit="contain" scale={0.85} minPixelRatio={2} maxPixelCount={400 * 400} />
    </CircularText>
  )
}
