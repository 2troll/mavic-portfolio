// Isla de React para el pie de /tr/ (página estática): la flor del logo de la web
// dentro del CircularText de React Bits, con quién es Ferhat escrito alrededor.
// Se compila aparte con `npm run isla:pie-ferhat` → public/tr/js/pie-marca.js.
import { createRoot } from 'react-dom/client'
import CircularText from '../v7/reactbits/CircularText'
import { SAKURA_D } from '../v7/logo-sakura'

const sitio = document.getElementById('pie-marca')
if (sitio) {
  sitio.textContent = ''
  createRoot(sitio).render(
    <CircularText text="FERHAT ✦ TÜRKÇE REHBER ✦ TONY KANSAI GUIDE ✦ " size={180} fontSize={13} fontWeight={600} letterSpacing={2} spinDuration={28} onHover="slowDown" color="#ece6dc" ring ringColor="rgba(236,230,220,.18)" draggable>
      <svg viewBox="0 0 24 24" width="64" height="64" aria-hidden="true"><defs><radialGradient id="tr-petalo" cx="50%" cy="50%" r="58%"><stop offset="0" stopColor="#fbd3de" /><stop offset=".55" stopColor="#f2a9bd" /><stop offset="1" stopColor="#e4849f" /></radialGradient></defs><path fill="url(#tr-petalo)" fillRule="evenodd" d={SAKURA_D} /><circle cx="12" cy="12" r="1.9" fill="#c9577c" /></svg>
    </CircularText>
  )
}
