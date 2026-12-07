// Isla de React para /it/ (8-12-2026): efectos de React Bits (versión GRATUITA, licencia
// MIT + Commons Clause, github.com/DavidHDev/react-bits): Silk (fondo de seda), SplitText
// (titular) y ScrollReveal (frase grande). El HTML ya trae todo el texto; esto solo lo anima.
// Se compila con esbuild → public/it/italiano.js (ver "build" en package.json).
import { createRoot } from 'react-dom/client'
import Silk from './reactbits/Silk'
import SplitText from './reactbits/SplitText'
import ScrollReveal from './reactbits/ScrollReveal'
import { pannelli, ascii } from './italiano-effetti'

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches

document.querySelectorAll<HTMLElement>('[data-silk]').forEach((el) => {
  createRoot(el).render(
    <Silk lightMode color={el.dataset.color || '#eadfc9'} sheenColor="#fffaf0" speed={2.2} scale={1.1}
      noiseIntensity={0.8} sheen={0.35} depth={0.3} mouseInteraction={!quieto} clickRipple={false}
      paused={quieto} dpr={Math.min(window.devicePixelRatio || 1, 1.5)} />,
  )
})

if (!quieto) {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    createRoot(el).render(
      <SplitText text={el.dataset.text || ''} tag="h1" className="titolo" splitType="words" trigger="load"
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

// Efectos del reel (8-12-2026): paneles de ciudades y foto en arte ASCII.
if (!quieto) {
  ascii()
  pannelli()
}
