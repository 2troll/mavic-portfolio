// Formato de cada familia de páginas: corte de la portada + efecto de los botones + paso entre
// páginas. Idea de los cortes: carrusel de @bee_ui.ux que mandó Luigi (26-12-2026). Regla suya:
// cada web con un formato distinto. Los botones los mueve public/toque/toque.js.
const svg = (w, h, d, estira) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${estira ? ' preserveAspectRatio="none"' : ''}><path d="${d}"/></svg>`)}")`
// [ancho, alto, dibujo, estirado]. Lo dibujado es lo que se ve; el resto, el fondo de la página.
const CORTES = {
  rampa: [400, 48, 'M0 0H400V34Q400 48 384 48H196C168 48 164 28 154 16S134 0 116 0Z', 1],
  rampad: [400, 48, 'M0 0H284C266 0 256 4 246 16S232 48 204 48H16Q0 48 0 34Z', 1],
  ola: [130, 24, 'M0 0H130V12Q97 26 65 12T0 12Z'],
  sello: [24, 12, 'M0 0H24V12H19A7 7 0 0 0 5 12H0Z'],
  tejas: [40, 20, 'M0 0H40A20 20 0 0 1 0 0Z'],
  pixel: [64, 32, 'M0 0H64V8H56V16H48V24H40V32H24V24H16V16H8V8H0Z'],
  montana: [220, 34, 'M0 0H220V22L186 6 150 28 112 12 74 34 34 14 0 22Z'],
  arco: [400, 46, 'M0 0H400C392 28 310 46 200 46S8 28 0 0Z', 1],
  bisel: [400, 40, 'M0 0H400L366 40H34Z', 1],
  escalera: [400, 54, 'M0 0H400V42Q400 54 388 54H282Q270 54 270 44T258 36H148Q136 36 136 27T124 18H12Q0 18 0 8Z', 1],
  muesca: [400, 44, 'M0 0H400V32Q400 44 386 44H258Q244 44 236 30T212 16H188Q172 16 164 30T142 44H14Q0 44 0 32Z', 1],
  corte: [400, 46, 'M0 0H400V4L0 46Z', 1],
  barras: [72, 32, 'M0 0H72V14H66V26H58V8H50V32H42V18H34V28H26V10H18V24H10V16H0Z'],
  bloques: [180, 26, 'M0 0H180V10H150V26H112V6H84V18H46V12H22V22H0Z'],
  iznik: [44, 26, 'M0 0H44C44 12 30 13 22 26 14 13 0 12 0 0Z'],
  peldanos: [1, 1, '', 1],
  cinta: [28, 14, 'M0 0H28V14L14 4 0 14Z'],
}
// La portada de Tony: foto en escalera (el 2.º diseño del reel), una para el móvil y otra para el ordenador.
const PELD = [svg(390, 234, 'M116 0H390V210Q390 234 366 234H24Q0 234 0 210V100Q0 82 18 82H34Q50 82 50 66V59Q50 41 68 41H82Q98 41 98 25V18Q98 0 116 0Z', 1), svg(600, 520, 'M196 0H576Q600 0 600 24V496Q600 520 576 520H24Q0 520 0 496V214Q0 190 24 190H62Q86 190 86 166V119Q86 95 110 95H148Q172 95 172 71V24Q172 0 196 0Z', 1)]
export function cssCorte(sel, corte, plano) {
  if (corte === 'peldanos') { const m = (u) => `${sel}{border-radius:0!important;-webkit-mask:${u} 0 0/100% 100% no-repeat;mask:${u} 0 0/100% 100% no-repeat}`; return `${m(PELD[0])}@media (min-width:900px){${m(PELD[1])}}` }
  const [w, h, d, estira] = CORTES[corte]
  const m = `${svg(w, h, d, estira)} bottom/${estira ? '100%' : `${w}px`} ${h}px ${estira ? 'no-repeat' : 'repeat-x'},linear-gradient(#000 0 0) top/100% calc(100% - ${h - 1}px) no-repeat`
  // plano: portadas sin foto ni color. Se les da un fondo suave del tono de su letra y sitio para el corte.
  const extra = plano ? `background-color:rgba(127,127,127,.13);background-color:color-mix(in srgb,currentColor 8%,transparent);border-bottom:${h + 14}px solid transparent;` : ''
  return `${sel}{${extra}-webkit-mask:${m};mask:${m}}`
}
const PASOS = {
  sube: ['to{opacity:0}', 'from{opacity:0;transform:translateY(28px)}'],
  lado: ['to{opacity:0;transform:translateX(-22%)}', 'from{transform:translateX(100%)}'],
  iris: ['to{opacity:1}', 'from{clip-path:circle(0 at 50% 85%)}to{clip-path:circle(150% at 50% 85%)}'],
  telon: ['to{opacity:1}', 'from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}'],
  zoom: ['to{opacity:0;transform:scale(1.08)}', 'from{opacity:0;transform:scale(.94)}'],
}
const cssPaso = (p) => `@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}@keyframes tq-v{${PASOS[p][0]}}@keyframes tq-n{${PASOS[p][1]}}::view-transition-old(root){animation:tq-v .3s ease both}::view-transition-new(root){animation:tq-n .36s cubic-bezier(.2,.7,.2,1) both;mix-blend-mode:normal}}`
const BASE = 'a,button,[role=button],summary{-webkit-tap-highlight-color:transparent;touch-action:manipulation}@media (max-width:720px){.btn,.btn2,.btn-sec,.mr-btn{min-height:44px}}'

// familia: [efecto, paso, [selector, corte, plano?]…]
export const FAMILIAS = {
  // Sin recorte: la portada es una foto entera a todo el ancho (Tony, 29-12-2026).
  tony: ['petalos', 'sube'],
  iheb: ['confeti', 'zoom'], francais: ['confeti', 'zoom'],
  'guias-musulmanas': ['onda', 'sube', ['.heroe .foto', 'arco']],
  empleo: ['sello', 'telon', ['main>.heroe', 'cinta']],
  kndr: ['ruta', 'lado', ['.hm', 'montana'], ['main>.heroe', 'montana', 'pad']],
  acompanante: ['ruta', 'lado', ['.mr-portada', 'corte', 'pad']],
  'acompanante-respuesta': ['ruta', 'sube', ['.mr-r-cab', 'bloques', 'pad']],
  formulario: ['sello', 'sube'],
  otvety: ['anillo', 'lado', ['main>.heroe', 'ola']],
  filipp: ['ecualizador', 'telon', ['main>.heroe', 'barras']],
  'zahra-madrid': ['abanico', 'lado', ['main .hero', 'sello', 'plano']],
  familias: ['barrido', 'sube', ['main>.hero', 'escalera', 'pad']],
  canarias: ['ola', 'lado', ['main>.heroe', 'ola', 'pad']],
  asia: ['tinta', 'iris', ['main>.hero', 'tejas', 'plano']],
  private: ['pixel', 'telon', ['.baslangic .cerceve img,.kahraman img', 'pixel']],
  partners: ['brillo', 'iris'],
  'partners-muslimah': ['brillo', 'sube', ['main>.hero', 'arco', 'plano']],
  'partners-dmc': ['anillo', 'zoom', ['main>.hero', 'muesca', 'plano']],
  'partners-gulf-vip': ['barrido', 'iris', ['main>.hero', 'rampad', 'plano']],
  estudiantes: ['sello', 'lado', ['main>.heroe', 'escalera', 'plano']],
  precios: ['neon', 'zoom', ['.heroe-f', 'rampa']],
  herramientas: ['tinta', 'sube', ['main>.heroe', 'cinta', 'plano']],
  'herramientas-viaje': ['ruta', 'zoom', ['main>.heroe', 'bloques', 'plano']],
  destinos: ['sello', 'iris', ['main>.heroe', 'ola', 'plano']],
  'viaje-comodo': ['ola', 'sube', ['main>.heroe', 'rampa', 'plano']],
  marruecos: ['corte', 'iris'],
  leyendas: ['corte', 'telon'],
  calculadora: ['onda', 'zoom'],
  arabi: ['barrido', 'iris', ['main>.hero', 'iznik']],
  'manual-japon': ['tinta', 'lado', ['main>.heroe', 'muesca']],
  fuji: ['anillo', 'iris'], 'fuji-redirect': ['anillo', 'iris'],
  usa: ['neon', 'lado', ['main>.hero', 'montana', 'plano']],
  sudeste: ['ola', 'iris', ['main>.hero', 'rampad']],
  italiano: ['barrido', 'zoom', ['.eroe', 'bisel']],
  shuhei: ['hielo', 'zoom'],
  tiktok: ['glitch', 'telon', ['main>.heroe', 'bloques']],
  turkce: ['abanico', 'iris', ['.giris .foto img', 'iznik'], ['main>.kahraman', 'iznik', 'pad']],
  international: ['petalos', 'zoom'],
}
import { REEL } from './estilos-familias.mjs'
// Apertura de la portada (skill scroll-zoom): la foto nace recortada y se abre una sola vez.
const ABRE = '@media (prefers-reduced-motion:no-preference){.rl-foto,.escena-m{animation:foto-abre 1.1s cubic-bezier(.2,.8,.1,1) backwards}}@keyframes foto-abre{from{clip-path:inset(16% 20% round 28px)}to{clip-path:inset(0 round 0px)}}'
export function cabezaToque(familia, src = '/toque/toque.js') {
  // Las que llevan un diseño del reel no necesitan el corte de abajo.
  const [efecto, paso, ...todos] = FAMILIAS[familia], cortes = REEL[familia] ? [] : todos
  const css = '' + BASE + ABRE + cssPaso(paso) + cortes.map(([s, c, p]) => cssCorte(s, c, p === 'plano') + (p === 'pad' ? `${s}{border-bottom:${CORTES[c][1]}px solid transparent}` : '')).join('')
  return `<style data-toque="${familia}">${css}</style>\n<script src="${src}" data-e="${efecto}" defer></script>\n<script src="/toque/skills.js" defer></script>\n`
}
