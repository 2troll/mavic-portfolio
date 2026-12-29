// Página de NUEVOS DESTINOS fuera de Japón (ES / EN / AR), HTML estático y solo
// texto para Google y las IAs. Viajes que Tony coordina con operadores locales
// con licencia; Tony atiende y coordina en español, inglés y árabe.
//
// Reglas (13-11-2026):
//   · NUNCA se nombra al operador (no elusión): «operador local con licencia».
//   · Precio mostrado = precio público del operador × 1,10, redondeado HACIA
//     ARRIBA al múltiplo de 5 (la coordinación VIP de Tony). Se calcula aquí
//     desde PUBLICO; no se escribe ninguna cifra final a mano.
//   · Reserva por WhatsApp a Tony con el nombre del viaje en el mensaje.
//   · Texto halal: sin alcohol, sin vida nocturna, sin juego.
//
// Uso: node scripts/destinos.mjs → public/es/destinos/, public/en/destinations/, public/ar/destinations/
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { navHTML, pieHTML, menuCSS } from './menu-estatico.mjs'
import { equipoHTML, equipoCSS } from './equipo-estatico.mjs'
import { LOGO_SAKURA } from './logo-sakura.mjs'
import { cabeceraEsHTML, cabeceraEsCSS } from './cabecera-es.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
import { cabeceraEnHTML, cabeceraEnCSS } from './cabecera-en.mjs'
import { pieEnHTML, pieEnCSS } from './pie-en.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { WA_TONY } = await import('../src/v7/contenido.ts')

const BASE = 'https://tonykansaiguide.com'
// Sorpresa de Tony (6-12-2026: «TK de vidriera… alguna página que merezca la pena, sorpréndeme»):
// la palabra VIAJES (TRIPS) hecha de cristal de colores (Voronoi de Paper Shaders) encima del titular
// de destinos, los viajes fuera de Japón: un mosaico de países. Decorativa: aria-hidden y sin texto en el HTML.
const VIDRIERA_CSS = `.vidriera{position:relative;display:block;width:min(100%,640px);aspect-ratio:3.6/1;margin:0 0 22px;border-radius:10px;overflow:hidden}
body{background:#f4efe6 radial-gradient(circle at 20% 10%,rgba(158,197,255,.25),transparent 40%),radial-gradient(circle at 85% 30%,rgba(242,184,198,.3),transparent 40%),radial-gradient(circle at 40% 90%,rgba(255,231,201,.5),transparent 45%) fixed}
body *:not(svg):not(svg *){font-family:'Bricolage Grotesque',Geist,system-ui,sans-serif}
html[dir=rtl] body *:not(svg):not(svg *){font-family:'IBM Plex Sans Arabic',system-ui,sans-serif}
h1,h2,h3{font-family:Bungee,'Bricolage Grotesque',sans-serif!important;font-weight:400!important;letter-spacing:.01em;color:#171513!important}
html[dir=rtl] :is(h1,h2,h3){font-family:'IBM Plex Sans Arabic',sans-serif!important;font-weight:700!important}
main :is(article,li[class],.resumen li a,details,figure,section>.kap>div[class]){border:3px solid #171513!important;border-radius:14px!important;box-shadow:none!important}
main :is(article,.resumen li a,details):nth-of-type(4n+1){background:#ffe7c9!important}
main :is(article,.resumen li a,details):nth-of-type(4n+2){background:#dbe5ea!important}
main :is(article,.resumen li a,details):nth-of-type(4n+3){background:#d6e6ff!important}
main :is(article,.resumen li a,details):nth-of-type(4n+4){background:#e9dcff!important}
html body .resumen li:nth-child(4n+1) a{background:#ffe7c9!important}html body .resumen li:nth-child(4n+2) a{background:#dbe5ea!important}html body .resumen li:nth-child(4n+3) a{background:#d6e6ff!important}html body .resumen li:nth-child(4n+4) a{background:#e9dcff!important}
html body .tf-f:nth-child(4n+1),html body .tf-f:nth-child(4n+1) *{background-color:#ffe7c9!important}html body .tf-f:nth-child(4n+2),html body .tf-f:nth-child(4n+2) *{background-color:#dbe5ea!important}html body .tf-f:nth-child(4n+3),html body .tf-f:nth-child(4n+3) *{background-color:#d6e6ff!important}html body .tf-f:nth-child(4n+4),html body .tf-f:nth-child(4n+4) *{background-color:#e9dcff!important}html body .tf-f{border:3px solid #171513!important;border-radius:14px!important;padding:14px!important;margin-bottom:10px}
html body .heroe .vidriera{border:0!important;outline:0}
#caida,#caida-boton{display:none!important}
/* ── Menú único y créditos (public/js/pestanas.js, 7-12): tema vidriera, cristal de colores con plomo negro ── */
body{--m-fondo:#f4efe6;--m-superficie:#fffaf2;--m-tinta:#171513;--m-tenue:#4a453f;--m-acento:#171513;--m-acento-tinta:#ffe7c9;--m-linea:rgba(23,21,19,.16);--m-letra:'Bricolage Grotesque',system-ui,sans-serif;--m-letra-titulo:Bungee,'Bricolage Grotesque',sans-serif}
html[dir=rtl] body{--m-letra:'IBM Plex Sans Arabic',system-ui,sans-serif;--m-letra-titulo:'IBM Plex Sans Arabic',system-ui,sans-serif}
/* Un solo menú a la vista: la cabecera se queda arriba (no se pega) y al bajar solo queda la barra vidriera. */
html body :is(.cab-es,.cab-en,header.top){position:relative!important;top:auto!important;border-bottom:3px solid #171513!important;box-shadow:none!important}
html body .cab-es{--ce-barra:#f4efe6}html body .cab-en::before{background:#f4efe6!important}html body header.top{background:#f4efe6!important}
html body :is(.cab-es-boton,.cab-en-boton){border:3px solid #171513!important;background:#fffaf2!important;color:#171513!important}
/* El menú de la web ya no repite «En esta página» (lo tiene la barra), ni el índice de países ni el desplegable de destinos en árabe. */
.cab-es-arbol>details.cab-es-rama:not([class*=cab-es-rama-]),.cab-en-arbol>details.cab-en-rama:not([class*=cab-en-rama-]),header.top .mn-g:first-child,main>nav.indice{display:none!important}
header.top .marca>span[aria-hidden]{display:none}
/* Barra: papel crema con plomo negro; el progreso es una tira de vidriera que se va llenando. */
html body .mu-fondo-barra{background:rgba(244,239,230,.96)!important;border-bottom:3px solid #171513!important}
html body .mu-abrir{border:3px solid #171513;font:400 15px/1 Bungee,'Bricolage Grotesque',sans-serif;letter-spacing:.02em;padding:0 16px}
html[dir=rtl] body .mu-abrir{font:700 16px/1 'IBM Plex Sans Arabic',sans-serif}
html body .mu-abrir:hover{background:#2c2925}
html body .mu-donde b{font-size:15px;color:#171513}
html body .mu-progreso{height:10px;border:2px solid #171513;border-radius:6px;background:#fffaf2}
html body .mu-progreso i{background:repeating-linear-gradient(90deg,#f6c58f 0 34px,#171513 34px 36px,#e7a3b5 36px 62px,#171513 62px 64px,#9ec5ff 64px 100px,#171513 100px 102px,#c9b2f2 102px 128px,#171513 128px 130px)}
html body .mu-panel{border-inline-start:3px solid #171513}
html body .mu-cab strong{font-weight:400;font-size:22px}
html[dir=rtl] body .mu-cab strong{font-weight:700}
html body .mu-cerrar{border:3px solid #171513;background:#fffaf2}
html body .mu-panel .mu-grupo>h2{font:400 13px/1.3 Bungee,sans-serif!important;letter-spacing:.12em;color:#4a453f!important;text-transform:uppercase;margin-bottom:10px}
html[dir=rtl] body .mu-panel .mu-grupo>h2{font:700 14px/1.3 'IBM Plex Sans Arabic',sans-serif!important;letter-spacing:0}
html body .mu-lista a{border:2px solid transparent}
html body .mu-lista li:nth-child(4n+1) a:hover{background:#ffe7c9}html body .mu-lista li:nth-child(4n+2) a:hover{background:#dbe5ea}html body .mu-lista li:nth-child(4n+3) a:hover{background:#d6e6ff}html body .mu-lista li:nth-child(4n+4) a:hover{background:#e9dcff}
html body .mu-lista a:hover{border-color:#171513}
html body .mu-lista a[aria-current=true],html body .mu-lista a[aria-current=true]:hover{background:#171513;color:#ffe7c9;border-color:#171513}
html body .mu-lista a span{opacity:.75}
html body .mu-contacto a{border:3px solid #171513}
/* Créditos: fondo de plomo negro bajo una tira de vidriera; papel en el color de cada cristal y nombres en crema.
   Orden: secciones de la web, lo principal, el equipo, la marca como título de cierre y, debajo, la letra pequeña. */
html body footer.creditos{position:relative;display:flex!important;flex-direction:column;align-items:center;margin:0!important;padding:104px 20px 64px!important;background:#171513!important;color:#f4efe6!important;border:0!important;box-shadow:none!important}
html body footer.creditos::before{content:"";position:absolute;inset:0 0 auto;height:22px;border-bottom:4px solid #171513;background:repeating-linear-gradient(90deg,#ffe7c9 0 70px,#171513 70px 74px,#dbe5ea 74px 118px,#171513 118px 122px,#d6e6ff 122px 196px,#171513 196px 200px,#e9dcff 200px 250px,#171513 250px 254px)}
html body footer.creditos :is(.pie-es-in,.pie-en-in,.mn-pie){display:contents!important}
html body footer.creditos>*,html body footer.creditos :is(.pie-es-in,.pie-en-in,.mn-pie)>*{width:100%;max-width:680px!important;margin-inline:auto!important;padding-inline:0!important;background:none!important;border:0!important;box-shadow:none!important}
html body footer.creditos :is(.pie-es-cols,.pie-en-cols,.mn-cols){order:1}
html body footer.creditos :is(.pie-es-primeros,.pie-en-primeros){order:2;margin-top:52px!important;display:flex!important;flex-wrap:wrap;justify-content:center;gap:4px 22px}
html body footer.creditos .eq{order:3;margin-top:64px!important}
html body footer.creditos :is(.pie-es-cabeza,.pie-en-cabeza){order:4;margin-top:96px!important}
html body footer.creditos :is(.pie-es-base,.pie-en-base,.mn-fin){order:5;margin-top:40px!important;display:flex!important;flex-direction:column;align-items:center;gap:6px;padding-top:28px!important;border-top:1px solid rgba(244,239,230,.18)!important}
/* Papel (títulos): Bungee pequeño, cada uno de un color de cristal. */
html body footer.creditos :is(summary,h2,h3,h4){font:400 13px/1.4 Bungee,sans-serif!important;letter-spacing:.24em!important;color:#ffe7c9!important;opacity:1!important;margin:56px auto 14px!important;text-decoration:none!important}
html body footer.creditos :is(.pie-es-col,.pie-en-col,.mn-col):nth-of-type(4n+2)>summary{color:#dbe5ea!important}
html body footer.creditos :is(.pie-es-col,.pie-en-col,.mn-col):nth-of-type(4n+3)>summary{color:#d6e6ff!important}
html body footer.creditos :is(.pie-es-col,.pie-en-col,.mn-col):nth-of-type(4n+4)>summary{color:#e9dcff!important}
html body footer.creditos :is(.pie-es-col,.pie-en-col,.mn-col):first-of-type>summary,html body footer.creditos .mn-intro+.mn-col>summary{margin-top:0!important}
html[dir=rtl] body footer.creditos :is(summary,h2,h3,h4){font:700 15px/1.5 'IBM Plex Sans Arabic',sans-serif!important;letter-spacing:0!important}
/* Todo centrado, sin las rayas ni flechas de los desplegables del pie (están abiertos). */
html body footer.creditos :is(.mn-cols,.mn-col,.mn-col ul,.mn-intro,.eq,.eq-kap,.eq-guias,.eq-guias ul){text-align:center!important;border:0!important;justify-content:center}
html body footer.creditos :is(.mn-col,.eq-guias)>summary{display:block!important;text-align:center!important;padding:0!important;min-height:0!important;border:0!important;background:none!important}
html body footer.creditos :is(.mn-col,.eq-guias)>summary::after,html body footer.creditos :is(.mn-col,.eq-guias)>summary::before{display:none!important;content:none!important}
html body footer.creditos .mn-intro{margin-bottom:56px!important}
html body footer.creditos :is(.pie-es-col,.pie-en-col,.pie-es-mas,.pie-en-mas){border:0!important;box-shadow:none!important}
html body footer.creditos :is(.pie-es-primeros,.pie-en-primeros) a{font-family:'Bricolage Grotesque',sans-serif!important;font-weight:600!important}
html body footer.creditos .eq-guias>summary{margin-top:0!important}
/* «Ver todo» ya está abierto: su rótulo sobra en mitad de la lista. */
html body footer.creditos :is(.pie-es-mas,.pie-en-mas)>summary{display:none!important}
/* Nombres: grandes y en crema. */
html body footer.creditos a{color:#f4efe6!important;font-size:clamp(17px,1.7vw,21px)!important;line-height:1.5!important;padding:6px 8px!important;min-height:44px;display:inline-flex!important;align-items:center;justify-content:center;flex-wrap:wrap;gap:0 8px;text-align:center}
html body footer.creditos a:hover{text-decoration:underline!important;text-decoration-color:#e7a3b5!important;text-underline-offset:5px}
html body footer.creditos a:focus-visible{outline:3px solid #ffe7c9!important;outline-offset:2px;border-radius:8px}
html body footer.creditos li{padding:0!important}
html body footer.creditos :is(.pie-es-nuevo,.pie-en-nuevo){background:none!important;border:1.5px solid #dbe5ea;color:#dbe5ea!important;border-radius:999px;padding:1px 8px;font-size:11px!important;letter-spacing:.08em}
html body footer.creditos p{color:#ddd5c8!important;font-size:15px!important}
html body footer.creditos .mn-intro p{font-size:17px!important;line-height:1.7!important;max-width:520px}
html body footer.creditos .mn-col p{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:0 6px}
/* El equipo: el nombre del guía arriba en pequeño (como el papel) y su página debajo en grande. */
html body footer.creditos .eq{color:#f4efe6}
html body footer.creditos .eq-kap{display:flex!important;flex-direction:column;align-items:center;max-width:680px!important}
html body footer.creditos .eq-marca{color:#ddd5c8!important;font-size:15px!important;order:1}
html body footer.creditos .eq-marca strong{color:#f4efe6}
html body footer.creditos .eq-guias{order:0;width:100%}
html body footer.creditos .eq-guias>summary::after{display:none}
html body footer.creditos .eq-guias ul{display:block!important;padding:0!important}
html body footer.creditos .eq-guias li{display:flex!important;flex-direction:column-reverse;align-items:center;margin:0 0 18px!important;border:0!important;text-align:center}
html body footer.creditos .eq-quien{font:400 11px/1.3 Bungee,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#d6e6ff;margin-top:8px}
html body footer.creditos .eq-guias li:nth-child(4n+1) .eq-quien{color:#ffe7c9}html body footer.creditos .eq-guias li:nth-child(4n+2) .eq-quien{color:#dbe5ea}html body footer.creditos .eq-guias li:nth-child(4n+4) .eq-quien{color:#e9dcff}
html body footer.creditos .eq-guias a{min-height:40px}
html body footer.creditos .eq-guias a[aria-current=page]{color:#ffe7c9!important;text-decoration:underline!important;text-decoration-thickness:2px!important;text-underline-offset:6px}
html[dir=rtl] body footer.creditos .eq-quien{font:600 13px/1.3 'IBM Plex Sans Arabic',sans-serif;letter-spacing:0}
/* Título de cierre: la marca grande en Bungee, con el lema y el contacto debajo. */
html body footer.creditos :is(.pie-es-cabeza,.pie-en-cabeza){display:flex!important;flex-direction:column;align-items:center;gap:6px}
html body footer.creditos :is(.pie-es-cabeza,.pie-en-cabeza)>*{flex:none!important}
html body footer.creditos :is(.pie-es-marca,.pie-en-marca) .v7-logo-sakura{display:none!important}
html body footer.creditos :is(.pie-es-marca,.pie-en-marca) .v7-logo-texto{font:400 clamp(30px,6vw,60px)/1.05 Bungee,sans-serif!important;color:#f4efe6!important;letter-spacing:.01em!important;text-transform:uppercase;white-space:normal!important;display:inline-block!important;border:0!important;padding:0!important;background:linear-gradient(90deg,#ffe7c9,#dbe5ea 35%,#d6e6ff 65%,#e9dcff)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent}
html body footer.creditos :is(.pie-es-marca,.pie-en-marca) .v7-logo-guia{font:inherit!important;color:inherit!important;letter-spacing:inherit!important;display:inline!important}
html body footer.creditos :is(.pie-es-lema,.pie-en-lema){font-size:16px!important;color:#ddd5c8!important;margin:4px auto 10px!important}
/* 29-12-2026: pie corto también aquí; las ramas, en un solo desplegable cerrado. */
html body footer.creditos.creditos :is(.pie-es-todo,.pie-en-todo){order:1;width:100%;margin:0 auto!important;text-align:center}
html body footer.creditos.creditos :is(.pie-es-todo,.pie-en-todo)>summary{justify-content:center;margin:0 auto!important}
html body footer.creditos.creditos{padding:44px 20px 28px!important}
html body footer.creditos.creditos :is(.pie-es-cabeza,.pie-en-cabeza,.mn-pie>:first-child){margin-top:20px!important}
html body footer.creditos.creditos :is(.pie-es-primeros,.pie-en-primeros,.pie-es-base,.pie-en-base,.eq){margin-top:12px!important}
html body footer.creditos :is(.pie-es-contacto,.pie-en-contacto){display:flex!important;flex-wrap:wrap;justify-content:center;gap:6px 18px}
html body footer.creditos :is(.pie-es-contacto,.pie-en-contacto) a{font-weight:600}
/* Árabe: no tiene marca propia en el pie; la línea de la marca del equipo cierra en grande. */
html body footer.creditos .mn-pie .eq-marca{order:2;margin-top:72px!important;font-size:16px!important;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
html body footer.creditos .mn-pie .eq-marca strong{font:700 clamp(28px,6vw,52px)/1.1 'IBM Plex Sans Arabic',sans-serif;color:#ffe7c9}
/* Letra pequeña. */
html body footer.creditos :is(.pie-es-idiomas,.pie-en-idiomas,.pie-es-legal,.pie-en-legal){display:flex!important;flex-wrap:wrap;justify-content:center;align-items:center;gap:0 10px;color:#ddd5c8}
html body footer.creditos :is(.pie-es-legal,.pie-en-legal) a{font-size:15px!important;color:#ddd5c8!important}
html body footer.creditos :is(.pie-es-extra,.pie-en-extra,.pie-es-copy,.pie-en-copy),html body footer.creditos .mn-fin>span{display:block;font-size:14px;color:#c9c1b3;text-align:center;margin-inline:auto!important}
/* Créditos de las fotos: plegados, pero se pueden abrir con clic o teclado. */
html body footer.creditos :is(.pie-es-creditos,.pie-en-creditos)>summary{pointer-events:auto!important;cursor:pointer!important;display:inline-flex!important;align-items:center;min-height:44px;margin:18px auto 6px!important;padding:0 16px!important;font-size:12px!important;color:#ddd5c8!important;border:1.5px solid rgba(244,239,230,.3);border-radius:999px}
html body footer.creditos :is(.pie-es-creditos,.pie-en-creditos)>summary:hover{border-color:#ffe7c9;color:#ffe7c9!important}
html body footer.creditos :is(.pie-es-creditos,.pie-en-creditos) ul{list-style:none!important;padding:0!important;margin-top:10px!important;font-size:14px;line-height:1.6;color:#c9c1b3}
html body footer.creditos :is(.pie-es-creditos,.pie-en-creditos) li{padding:3px 0!important}
html body footer.creditos :is(.pie-es-creditos,.pie-en-creditos) a{display:inline!important;min-height:0;padding:0!important;font-size:14px!important;color:#ffe7c9!important;text-decoration:underline!important}
@media (max-width:719px){html body footer.creditos{padding:88px 16px 56px!important}html body footer.creditos :is(summary,h2,h3,h4){margin-top:44px!important}}
html body ol.tf{border-top:0}
html body .tf-f{margin-bottom:14px}
.kap.estrecho{max-width:1120px}.kap.estrecho>*{max-width:780px}
html body :is(.regla,.cierre){background:#fffaf2;color:#171513}
html body .regla{border-bottom:3px solid #171513}html body .cierre{border-top:3px solid #171513;border-bottom:3px solid #171513}
footer .mn-col a[href^=mailto]{overflow-wrap:anywhere}
@media (min-width:720px) and (max-width:1023px){html body footer .mn-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}
html body :is(.regla,.cierre) p{color:#4a453f}
html body .regla-k>div+div{border-color:rgba(23,21,19,.18)}
.kap.estrecho>h2{margin-bottom:14px}
html:not([lang=es]) .tf-l{color:#8f2a16}
html body #preguntas details{padding:4px 18px;margin-bottom:12px}
html body #preguntas details p{padding-bottom:16px}
.resumen span{font-size:14px;line-height:1.35}
.ceja{font-size:13px}
@media (max-width:719px){html body :is(.tf-x,.tf-d,.nota){font-size:15px}.resumen span{font-size:15px}html body .resumen{gap:10px}}
@media (max-width:519px){html body .resumen{grid-template-columns:1fr;gap:8px}html body .resumen a{flex-direction:row;align-items:center;gap:14px;padding:12px 14px}.resumen a>span{flex:1;min-width:0}.resumen a>b{flex:none;white-space:nowrap;text-align:end}}
main img{border:3px solid #171513;border-radius:14px}
main section+section{border-top:3px solid #171513}
main a.btn,main .btn,main a[class*=cta]{background:#171513!important;color:#ffe7c9!important;border-radius:999px!important;border:3px solid #171513!important}
`

const LANGS = ['es', 'en', 'ar']
const RUTA = { es: '/es/destinos/', en: '/en/destinations/', ar: '/ar/destinations/' }
const PRECIOS = { es: '/es/precios/', en: '/en/prices/', ar: '/ar/prices/' }
const HOY = new Date().toISOString().slice(0, 10)
// Fecha en que se copiaron los precios públicos de los operadores.
const FECHA_PRECIOS = '2026-11-13'
const LKR_POR_USD = 300

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Precio VIP = público × 1,10 redondeado hacia arriba a 5. Se hace con enteros
 * (×110 / 500) porque 3900 × 1.1 en coma flotante da 4290.000000000001 y
 * Math.ceil lo subiría a 4295.
 */
function precioVip({ importe, moneda }) {
  if (!Number.isInteger(importe) || importe <= 0) throw new Error(`destinos: precio público no válido (${importe})`)
  if (moneda === 'LKR') return { precio: Math.ceil((importe * 110) / (100 * 5 * LKR_POR_USD)) * 5, moneda: 'USD', aprox: true }
  if (moneda !== 'EUR' && moneda !== 'USD') throw new Error(`destinos: moneda «${moneda}» no prevista`)
  return { precio: Math.ceil((importe * 110) / (100 * 5)) * 5, moneda, aprox: false }
}

const LOCALE = { es: 'es-ES', en: 'en-US', ar: 'en-US' }
const dinero = (n, moneda, lang) => {
  const num = n.toLocaleString(LOCALE[lang])
  return moneda === 'EUR' ? (lang === 'es' ? `${num} €` : `€${num}`) : (lang === 'es' ? `${num} US$` : `US$${num}`)
}

// Precios públicos por persona tal como los publican los operadores (13-11-2026).
const VIAJES = [
  {
    id: 'balcanes-12-dias', pais: 'balcanes', publico: { importe: 3495, moneda: 'EUR' }, dias: 12,
    t: {
      es: { n: 'Gran ruta por los Balcanes', d: '12 días · 6 países · privado', u: 'Macedonia del Norte, Albania, Montenegro y otros países de la región, en un solo viaje privado.', base: 'por persona, en habitación doble' },
      en: { n: 'Balkans grand tour', d: '12 days · 6 countries · private', u: 'North Macedonia, Albania, Montenegro and other countries of the region, in one private trip.', base: 'per person, twin sharing' },
      ar: { n: 'الجولة الكبرى في البلقان', d: '12 يومًا · 6 دول · خاصة', u: 'مقدونيا الشمالية وألبانيا والجبل الأسود ودول أخرى في المنطقة، في رحلة خاصة واحدة.', base: 'للشخص، في غرفة مزدوجة' },
    },
  },
  {
    id: 'mostar-kravica', pais: 'bosnia', publico: { importe: 69, moneda: 'EUR' }, dias: 1,
    t: {
      es: { n: 'Mostar y las cascadas de Kravica', d: 'Excursión de un día desde Sarajevo · privada', u: 'Herzegovina: el puente de Mostar, su casco otomano y las cascadas de Kravica.', base: 'por persona' },
      en: { n: 'Mostar and Kravica waterfalls', d: 'Day trip from Sarajevo · private', u: 'Herzegovina: the Mostar bridge, its Ottoman old town and the Kravica waterfalls.', base: 'per person' },
      ar: { n: 'موستار وشلالات كرافيتسا', d: 'رحلة يوم من سراييفو · خاصة', u: 'الهرسك: جسر موستار وبلدته العثمانية القديمة وشلالات كرافيتسا.', base: 'للشخص' },
    },
  },
  {
    id: 'tunel-trebevic', pais: 'bosnia', publico: { importe: 73, moneda: 'EUR' }, dias: 1,
    t: {
      es: { n: 'Túnel de la Esperanza y teleférico del Trebević', d: 'Excursión de un día desde Sarajevo · privada', u: 'El túnel que unió Sarajevo con el exterior durante el asedio, y el teleférico al monte Trebević sobre la ciudad.', base: 'por persona' },
      en: { n: 'Tunnel of Hope and Trebević cable car', d: 'Day trip from Sarajevo · private', u: 'The tunnel that linked Sarajevo to the outside during the siege, and the cable car up Mount Trebević above the city.', base: 'per person' },
      ar: { n: 'نفق الأمل وتلفريك تريبيفيتش', d: 'رحلة يوم من سراييفو · خاصة', u: 'النفق الذي ربط سراييفو بالخارج أثناء الحصار، والتلفريك إلى جبل تريبيفيتش المطلّ على المدينة.', base: 'للشخص' },
    },
  },
  {
    id: 'estambul-capadocia-7', pais: 'turquia', publico: { importe: 2730, moneda: 'USD' }, dias: 7,
    t: {
      es: { n: 'Estambul y Capadocia', d: '7 días · privado · con vuelos internos', u: 'Estambul y Capadocia, con los vuelos dentro de Turquía incluidos.', base: 'por persona' },
      en: { n: 'Istanbul and Cappadocia', d: '7 days · private · domestic flights included', u: 'Istanbul and Cappadocia, with the flights inside Türkiye included.', base: 'per person' },
      ar: { n: 'إسطنبول وكابادوكيا', d: '7 أيام · خاصة · مع الرحلات الداخلية', u: 'إسطنبول وكابادوكيا، مع الرحلات الجوية داخل تركيا.', base: 'للشخص' },
    },
  },
  {
    id: 'turquia-clasica-10', pais: 'turquia', publico: { importe: 3900, moneda: 'USD' }, dias: 10,
    t: {
      es: { n: 'Turquía clásica', d: '10 días · privado', u: 'Estambul, Capadocia, Pamukkale y Éfeso.', base: 'por persona' },
      en: { n: 'Classic Türkiye', d: '10 days · private', u: 'Istanbul, Cappadocia, Pamukkale and Ephesus.', base: 'per person' },
      ar: { n: 'تركيا الكلاسيكية', d: '10 أيام · خاصة', u: 'إسطنبول وكابادوكيا وباموكاله وأفسس.', base: 'للشخص' },
    },
  },
  {
    id: 'turquia-oriental-9', pais: 'turquia', publico: { importe: 3510, moneda: 'USD' }, dias: 9,
    t: {
      es: { n: 'Turquía oriental', d: '9 días', u: 'Göbekli Tepe, Karahantepe, Mardin y el monte Nemrut.', base: 'por persona' },
      en: { n: 'Eastern Türkiye', d: '9 days', u: 'Göbekli Tepe, Karahantepe, Mardin and Mount Nemrut.', base: 'per person' },
      ar: { n: 'شرق تركيا', d: '9 أيام', u: 'غوبكلي تبه وكاراهان تبه وماردين وجبل نمرود.', base: 'للشخص' },
    },
  },
  {
    id: 'estambul-capadocia-3', pais: 'turquia', publico: { importe: 990, moneda: 'USD' }, dias: 3,
    t: {
      es: { n: 'Escapada Estambul → Capadocia', d: '3 días · paquete corto', u: 'De Estambul a Capadocia en tres días.', base: 'por persona' },
      en: { n: 'Istanbul → Cappadocia short break', d: '3 days · short package', u: 'From Istanbul to Cappadocia in three days.', base: 'per person' },
      ar: { n: 'رحلة قصيرة من إسطنبول إلى كابادوكيا', d: '3 أيام · باقة قصيرة', u: 'من إسطنبول إلى كابادوكيا في ثلاثة أيام.', base: 'للشخص' },
    },
  },
  {
    id: 'sri-lanka-7', pais: 'srilanka', publico: { importe: 116720, moneda: 'LKR' }, dias: 7,
    t: {
      es: { n: 'Sri Lanka', d: '7 días · privado', u: 'Una semana de viaje privado por Sri Lanka.', base: 'por persona' },
      en: { n: 'Sri Lanka', d: '7 days · private', u: 'A week-long private tour of Sri Lanka.', base: 'per person' },
      ar: { n: 'سريلانكا', d: '7 أيام · خاصة', u: 'أسبوع من الرحلة الخاصة في سريلانكا.', base: 'للشخص' },
    },
  },
].map((v) => ({ ...v, vip: precioVip(v.publico) }))

const PAISES = {
  balcanes: {
    es: { n: 'Balcanes', nota: 'Una ruta larga por varios países de la región, en privado.' },
    en: { n: 'The Balkans', nota: 'One long private route through several countries of the region.' },
    ar: { n: 'البلقان', nota: 'مسار طويل وخاص عبر عدة دول في المنطقة.' },
  },
  bosnia: {
    es: { n: 'Bosnia y Herzegovina', nota: 'País de mayoría musulmana: la comida halal se encuentra fácil en todas partes. Cascos otomanos como Baščaršija en Sarajevo y el puente de Mostar. Guías en árabe y en español disponibles bajo petición.' },
    en: { n: 'Bosnia and Herzegovina', nota: 'A Muslim-majority country: halal food is easy to find everywhere. Ottoman old towns such as Baščaršija in Sarajevo and the Mostar bridge. Guides in Arabic and Spanish available on request.' },
    ar: { n: 'البوسنة والهرسك', nota: 'بلد ذو أغلبية مسلمة: الطعام الحلال متوفر بسهولة في كل مكان. بلدات عثمانية قديمة مثل باشتشارشيا في سراييفو وجسر موستار. مرشدون بالعربية والإسبانية عند الطلب.' },
  },
  turquia: {
    es: { n: 'Turquía', nota: 'Los paquetes incluyen comidas y cenas, y lo normal es que la comida sea halal.' },
    en: { n: 'Türkiye', nota: 'Lunches and dinners are included in the packages, and halal food is the norm.' },
    ar: { n: 'تركيا', nota: 'الغداء والعشاء مشمولان في الباقات، والطعام الحلال هو القاعدة.' },
  },
  srilanka: {
    es: { n: 'Sri Lanka', nota: 'Comidas halal y coordinación en árabe disponibles.' },
    en: { n: 'Sri Lanka', nota: 'Halal meals and Arabic-speaking coordination available.' },
    ar: { n: 'سريلانكا', nota: 'وجبات حلال وتنسيق باللغة العربية متاحان.' },
  },
}
const ORDEN_PAISES = ['bosnia', 'turquia', 'balcanes', 'srilanka']

const T = {
  es: {
    title: 'Nuevos destinos: Bosnia, Turquía, Balcanes y Sri Lanka, con precios | Tony Kansai Guide',
    ceja: 'Viajes fuera de Japón · precios por persona',
    h1: 'Nuevos destinos con Tony',
    respuesta: 'Viajes privados que organiza un operador local con licencia en cada país, y que Tony coordina contigo en español, inglés o árabe: Bosnia y Herzegovina, Turquía, los Balcanes y Sri Lanka. Precios por persona; los vuelos internacionales no están incluidos.',
    desde: 'desde', aprox: 'aprox.', indice: 'Destinos',
    reservar: 'Reservar por WhatsApp', msg: (n) => `Hola, Tony. Me interesa el viaje «${n}» de la página de destinos.`,
    reglaT: 'Cómo funciona',
    regla: [
      ['Lo organiza', 'Un operador local con licencia en cada país.'],
      ['Te atiende', 'Tony, en español, inglés o árabe, de la primera pregunta al regreso.'],
      ['No incluye', 'Los vuelos internacionales, salvo que se diga lo contrario.'],
    ],
    lkr: (usd) => `Precio de referencia convertido de rupias de Sri Lanka a ${LKR_POR_USD} LKR por dólar; el importe final puede variar con el cambio.`,
    actualizado: (f) => `Precios revisados el ${f}. Pueden cambiar según fechas y temporada; Tony te confirma el precio cerrado antes de reservar.`,
    faqH: 'Preguntas',
    faq: [
      ['¿Qué incluye el precio?', 'Lo que pone en cada viaje. Todos son privados salvo que se indique; en Turquía los paquetes incluyen comidas y cenas, y el de 7 días incluye los vuelos internos. Los vuelos internacionales no están incluidos. Antes de reservar, Tony te manda el itinerario y la lista completa de lo incluido.'],
      ['¿Cómo se reserva?', 'Escribe a Tony por WhatsApp (+34 665 777 507) con el viaje, las fechas y cuántos sois. Te confirma disponibilidad y precio cerrado, y te explica el pago.'],
      ['¿Hay comida halal?', 'Sí. En Bosnia y Herzegovina y en Turquía la comida halal es lo normal; en Sri Lanka hay comidas halal disponibles. En el resto de rutas, dile a Tony lo que necesitas y lo consulta antes de reservar.'],
      ['¿Quién organiza el viaje?', 'Un operador local con licencia en cada país. Tony lo coordina contigo en tu idioma (español, inglés o árabe) y es tu contacto durante todo el viaje.'],
    ],
    japonH: '¿Y en Japón?',
    japon: 'En Japón, Tony no coordina: guía él mismo en Kansai, como <a href="/es/guia-espanol-arabe-japon/">guía en español y árabe</a>. Los precios por grupo están en <a href="/es/precios/">la página de precios</a>; para elegir, mira <a href="/es/tour-privado-o-en-grupo-japon/">tour privado o en grupo</a> y excursiones de un día como <a href="/es/excursion-nara-desde-osaka/">Nara desde Osaka</a> o <a href="/es/excursion-hiroshima-miyajima-desde-osaka/">Hiroshima y Miyajima</a>. Si viajas desde España o Latinoamérica: <a href="/es/viajar-a-japon-desde-espana-y-latinoamerica/">lo práctico antes de volar</a>.',
    ctaH: '¿Te interesa alguno?', ctaP: 'Dime el viaje, las fechas y cuántos sois, y te contesto con el precio cerrado.', ctaB: 'Escribir por WhatsApp',
    msgGeneral: 'Hola, Tony. Vengo de la página de nuevos destinos.',
    nav: { etiqueta: 'Secciones', abrir: 'Abrir menú', g1: 'Destinos', g2: 'Japón', g3: 'Más', cta: 'WhatsApp', japon: [['Precios en Japón', PRECIOS.es], ['Rutas por ciudad', '/es/rutas/'], ['Montaña', '/es/montana/']], mas: [['Página de Tony', '/es/'], ['Ventajas para tu viaje', '/es/ventajas/'], ['Tailandia, Camboya y Vietnam', '/es/viaje-tailandia-camboya-vietnam/']] },
    pie: { intro: 'Tony Hanma es guía privado en español, inglés y árabe en Kansai, y coordina viajes fuera de Japón con operadores locales con licencia.', c1: 'Japón', c2: 'Contacto', act: 'Actualizado', mas: 'Ver todo' },
  },
  en: {
    title: 'New destinations: Bosnia, Türkiye, the Balkans and Sri Lanka, with prices | Tony Kansai Guide',
    ceja: 'Trips beyond Japan · prices per person',
    h1: 'New destinations with Tony',
    respuesta: 'Private trips run by a licensed local partner operator in each country, coordinated with you by Tony in English, Spanish or Arabic: Bosnia and Herzegovina, Türkiye, the Balkans and Sri Lanka. Prices per person; international flights are not included.',
    desde: 'from', aprox: 'approx.', indice: 'Destinations',
    reservar: 'Book on WhatsApp', msg: (n) => `Hi Tony, I’m interested in the “${n}” trip from the destinations page.`,
    reglaT: 'How it works',
    regla: [
      ['Run by', 'A licensed local partner operator in each country.'],
      ['Your contact', 'Tony, in English, Spanish or Arabic, from the first question until you are home.'],
      ['Not included', 'International flights, unless stated otherwise.'],
    ],
    lkr: () => `Reference price converted from Sri Lankan rupees at ${LKR_POR_USD} LKR per US dollar; the final amount may vary with the exchange rate.`,
    actualizado: (f) => `Prices checked on ${f}. They may change with dates and season; Tony confirms one fixed price before you book.`,
    faqH: 'Questions',
    faq: [
      ['What does the price include?', 'What each trip lists. All are private unless stated; in Türkiye the packages include lunches and dinners, and the 7-day trip includes domestic flights. International flights are not included. Before you book, Tony sends you the itinerary and the full list of inclusions.'],
      ['How do I book?', 'Message Tony on WhatsApp (+34 665 777 507) with the trip, your dates and group size. He confirms availability and a fixed price, and explains how to pay.'],
      ['Is there halal food?', 'Yes. In Bosnia and Herzegovina and in Türkiye halal food is the norm; in Sri Lanka halal meals are available. For the other routes, tell Tony what you need and he checks before you book.'],
      ['Who runs the trip?', 'A licensed local operator in each country. Tony coordinates it with you in your language (English, Spanish or Arabic) and is your contact for the whole trip.'],
    ],
    japonH: 'And in Japan?',
    japon: 'In Japan, Tony does not coordinate: he guides you himself in Kansai, as an <a href="/en/arabic-speaking-guide-japan/">Arabic-speaking</a> or <a href="/en/spanish-speaking-guide-japan/">Spanish-speaking guide</a>, or in English. Group prices are on <a href="/en/prices/">the prices page</a>; popular days include <a href="/en/nara-day-trip-from-osaka/">a Nara day trip from Osaka</a> and <a href="/en/kobe-private-guide-one-day/">Kobe in one day</a>. Travelling from the UK or the USA? <a href="/en/travel-to-japan-from-uk-and-usa/">What to know before you fly</a>.',
    ctaH: 'Interested in one of them?', ctaP: 'Tell me the trip, your dates and group size, and I’ll reply with a fixed price.', ctaB: 'Message on WhatsApp',
    msgGeneral: 'Hi Tony, I’m coming from the new destinations page.',
    nav: { etiqueta: 'Sections', abrir: 'Open menu', g1: 'Destinations', g2: 'Japan', g3: 'More', cta: 'WhatsApp', japon: [['Prices in Japan', PRECIOS.en], ['Routes by city', '/en/routes/'], ['Hiking', '/en/hiking/']], mas: [['Tony’s page', '/en/'], ['Perks for your trip', '/en/perks/']] },
    pie: { intro: 'Tony Hanma is a private guide in English, Spanish and Arabic in Kansai, and coordinates trips beyond Japan with licensed local partner operators.', c1: 'Japan', c2: 'Contact', act: 'Updated', mas: 'See all' },
  },
  ar: {
    title: 'وجهات جديدة: البوسنة وتركيا والبلقان وسريلانكا، مع الأسعار | Tony Kansai Guide',
    ceja: 'رحلات خارج اليابان · الأسعار للشخص',
    h1: 'وجهات جديدة مع طوني',
    respuesta: 'رحلات خاصة ينظّمها مشغّل محلي مرخّص في كل بلد، ويتولّى طوني التنسيق معكم بالعربية أو الإنجليزية أو الإسبانية: البوسنة والهرسك وتركيا والبلقان وسريلانكا. الأسعار للشخص، والرحلات الجوية الدولية غير مشمولة.',
    desde: 'ابتداءً من', aprox: 'تقريبًا', indice: 'الوجهات',
    reservar: 'احجز عبر واتساب', msg: (n) => `مرحبًا طوني، أنا مهتم برحلة «${n}» من صفحة الوجهات.`,
    reglaT: 'كيف تعمل',
    regla: [
      ['المنظِّم', 'مشغّل محلي مرخّص في كل بلد.'],
      ['جهة تواصلكم', 'طوني، بالعربية أو الإنجليزية أو الإسبانية، من أول سؤال حتى العودة.'],
      ['غير مشمول', 'الرحلات الجوية الدولية، ما لم يُذكر خلاف ذلك.'],
    ],
    lkr: () => `سعر مرجعي محوَّل من الروبية السريلانكية بسعر ${LKR_POR_USD} روبية للدولار؛ وقد يتغيّر المبلغ النهائي مع سعر الصرف.`,
    actualizado: (f) => `رُوجعت الأسعار في ${f}. قد تتغيّر حسب التواريخ والموسم، ويؤكّد لكم طوني سعرًا ثابتًا قبل الحجز.`,
    faqH: 'أسئلة',
    faq: [
      ['ماذا يشمل السعر؟', 'ما هو مذكور في كل رحلة. كل الرحلات خاصة ما لم يُذكر غير ذلك؛ وفي تركيا تشمل الباقات الغداء والعشاء، وتشمل رحلة الأيام السبعة الرحلات الداخلية. الرحلات الجوية الدولية غير مشمولة. قبل الحجز يرسل لكم طوني البرنامج والقائمة الكاملة لما هو مشمول.'],
      ['كيف أحجز؟', 'راسلوا طوني على واتساب (+34 665 777 507) باسم الرحلة والتواريخ وعددكم. يؤكّد لكم التوفّر وسعرًا ثابتًا ويشرح طريقة الدفع.'],
      ['هل يتوفر طعام حلال؟', 'نعم. في البوسنة والهرسك وتركيا الطعام الحلال هو القاعدة، وفي سريلانكا تتوفر وجبات حلال. وفي المسارات الأخرى أخبروا طوني بما تحتاجونه ليتحقق قبل الحجز.'],
      ['من ينظّم الرحلة؟', 'مشغّل محلي مرخّص في كل بلد. ويتولّى طوني التنسيق معكم بلغتكم (العربية أو الإنجليزية أو الإسبانية) ويبقى جهة تواصلكم طوال الرحلة.'],
    ],
    japonH: 'وفي اليابان؟',
    japon: 'في اليابان لا يكتفي طوني بالتنسيق، بل يرشدكم بنفسه في كانساي بالعربية أو الإنجليزية أو الإسبانية. الأسعار للمجموعة في <a href="/ar/prices/">صفحة الأسعار</a>، ومن الرحلات المطلوبة <a href="/ar/hiroshima-miyajima-day-trip/">رحلة يوم إلى هيروشيما وميياجيما</a>. وللتخطيط: <a href="/ar/mosques-kansai/">المساجد في كانساي</a> و<a href="/ar/halal-kyoto-osaka/">الطعام الحلال في كيوتو وأوساكا</a>، وإن كنتم قادمين من الخليج: <a href="/ar/from-gulf/">ما تحتاجونه قبل السفر</a>. وللنساء والعائلات: <a href="/ar/murshida-muslima-yaban/">مرشدات مسلمات في اليابان</a>.',
    ctaH: 'هل تهمّكم إحدى هذه الرحلات؟', ctaP: 'أخبروني بالرحلة والتواريخ وعددكم، وأردّ عليكم بسعر ثابت.', ctaB: 'راسلني على واتساب',
    msgGeneral: 'مرحبًا طوني، جئت من صفحة الوجهات الجديدة.',
    nav: { etiqueta: 'الأقسام', abrir: 'افتح القائمة', g1: 'الوجهات', g2: 'اليابان', g3: 'المزيد', cta: 'واتساب', japon: [['الأسعار في اليابان', PRECIOS.ar], ['المسارات حسب المدينة', '/ar/routes/'], ['الجبال', '/ar/hiking/']], mas: [['صفحة طوني', '/ar/'], ['مزايا لرحلتك', '/ar/perks/']] },
    pie: { intro: 'طوني هانما مرشد خاص بالعربية والإسبانية والإنجليزية في كانساي، وينسّق رحلات خارج اليابان مع مشغّلين محليين مرخّصين.', c1: 'اليابان', c2: 'التواصل', act: 'آخر تحديث', mas: 'عرض الكل' },
  },
}

for (const l of LANGS) {
  for (const v of VIAJES) if (!v.t[l]) throw new Error(`destinos: falta el texto ${l} del viaje «${v.id}»`)
  for (const p of ORDEN_PAISES) if (!PAISES[p][l]) throw new Error(`destinos: falta el texto ${l} del país «${p}»`)
}

const wa = (msg) => `https://wa.me/${WA_TONY}?text=${encodeURIComponent(msg)}`
const flecha = (lang) => (lang === 'ar' ? '←' : '→')

function pagina(lang) {
  const t = T[lang]
  const rtl = lang === 'ar'
  const url = BASE + RUTA[lang]
  const precio = (v) => `<bdi dir="ltr">${dinero(v.vip.precio, v.vip.moneda, lang)}</bdi>`

  const tarjeta = (v) => {
    const tx = v.t[lang]
    return `<li class="tf-f" id="${v.id}">
<div class="tf-q"><h3>${esc(tx.n)}</h3><p class="tf-d">${esc(tx.d)}</p><p class="tf-u">${esc(tx.u)}</p>${v.vip.aprox ? `<p class="tf-x">${esc(t.lkr())}</p>` : ''}
<a class="tf-l" href="${esc(wa(t.msg(tx.n)))}" rel="noopener">${esc(t.reservar)} <span aria-hidden="true">${flecha(lang)}</span></a></div>
<div class="tf-p"><small>${esc(t.desde)}${v.vip.aprox ? ` · ${esc(t.aprox)}` : ''}</small><b>${precio(v)}</b><span>${esc(tx.base)}</span></div>
</li>`
  }

  const paisesHTML = ORDEN_PAISES.map((p) => {
    const pt = PAISES[p][lang]
    return `<section class="bloque" id="${p}"><div class="kap">
<h2>${esc(pt.n)}</h2><p class="sub">${esc(pt.nota)}</p>
<ol class="tf">${VIAJES.filter((v) => v.pais === p).map(tarjeta).join('')}</ol>
</div></section>`
  }).join('\n')

  const tony = { '@id': `${BASE}/#tony` }
  const desc = t.respuesta.slice(0, 300)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${BASE}/#tony`, name: 'Tony Hanma', url: `${BASE}/${lang}/`, knowsLanguage: ['es', 'en', 'ar'] },
      { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: t.title, description: desc, inLanguage: lang, dateModified: HOY, about: tony, mainEntity: { '@id': `${url}#viajes` } },
      {
        '@type': 'ItemList', '@id': `${url}#viajes`, name: t.h1, description: desc,
        itemListElement: VIAJES.map((v, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: {
            '@type': 'TouristTrip', '@id': `${url}#${v.id}`, name: v.t[lang].n, description: `${v.t[lang].d}. ${v.t[lang].u} ${PAISES[v.pais][lang].nota}`,
            url: `${url}#${v.id}`, inLanguage: lang, provider: tony,
            offers: {
              '@type': 'Offer', price: v.vip.precio, priceCurrency: v.vip.moneda, url: `${url}#${v.id}`, availability: 'https://schema.org/InStock', offeredBy: tony,
              priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: v.vip.precio, price: v.vip.precio, priceCurrency: v.vip.moneda, referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'person' } },
            },
          },
        })),
      },
      { '@type': 'FAQPage', '@id': `${url}#preguntas`, inLanguage: lang, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: t.nav.g1, item: url }] },
    ],
  }

  const fuentes = rtl
    ? 'family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Bungee'
    : 'family=Bricolage+Grotesque:wght@400;600;800&family=Bungee&family=Geist:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600'
  const idiomas = LANGS.filter((l) => l !== lang).map((l) => ({ t: l === 'ar' ? 'العربية' : l === 'es' ? 'Español' : 'English', h: RUTA[l], hreflang: l, lang: l }))

  return `<!doctype html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}" data-estatica="destinos">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="${lang === 'es' ? '#ffffff' : '#f3eee4'}">
<link rel="canonical" href="${url}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${BASE}${RUTA[l]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${BASE}${RUTA.en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fuentes}&display=swap">
<style>${lang === 'es' ? CSS_ES : CSS}${menuCSS}${equipoCSS}${lang === 'es' ? cabeceraEsCSS + pieEsCSS : lang === 'en' ? cabeceraEnCSS + pieEnCSS : ''}${VIDRIERA_CSS}</style>
</head>
<body>
<a class="saltar" href="#${ORDEN_PAISES[0]}">${esc(t.indice)}</a>
${lang === 'es' ? cabeceraEsHTML({ actual: RUTA.es, enPagina: [...ORDEN_PAISES.map((p) => [PAISES[p][lang].n, `#${p}`]), [t.faqH, '#preguntas']], idiomas: LANGS.filter((l) => l !== 'es').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'English' })) }) : lang === 'en' ? cabeceraEnHTML({ actual: RUTA.en, enPagina: [...ORDEN_PAISES.map((p) => [PAISES[p][lang].n, `#${p}`]), [t.faqH, '#preguntas']], ramasPagina: [{ titulo: t.nav.g2, enlaces: t.nav.japon }, { titulo: t.nav.g3, enlaces: t.nav.mas }], idiomas: LANGS.filter((l) => l !== 'en').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'Español' })) }) : `<header class="top"><div class="kap"><a class="marca" href="/${lang}/">${LOGO_SAKURA} Tony Kansai Guide</a>
${navHTML({ etiqueta: t.nav.etiqueta, abrir: t.nav.abrir, grupos: [
  { t: t.nav.g1, enlaces: ORDEN_PAISES.map((p) => [esc(PAISES[p][lang].n), `#${p}`]) },
  { t: t.nav.g2, enlaces: t.nav.japon.map(([n, h]) => [esc(n), h]) },
  { t: t.nav.g3, enlaces: [...t.nav.mas.map(([n, h]) => [esc(n), h]), ...idiomas] },
], cta: { t: t.nav.cta, h: wa(t.msgGeneral) } })}</div></header>`}
<main>
<section class="heroe"><div class="kap">
<div class="vidriera" data-ambiente="vidriera" data-texto="${lang === 'es' ? 'VIAJES' : 'TRIPS'}" aria-hidden="true"></div>
<p class="ceja">${esc(t.ceja)}</p>
<h1>${esc(t.h1)}</h1>
<p class="respuesta">${esc(t.respuesta)}</p>
<ul class="resumen" aria-label="${esc(t.indice)}">${VIAJES.map((v) => `<li><a href="#${v.id}"><span>${esc(v.t[lang].n)} · ${esc(v.t[lang].d.split(' · ')[0])}</span><b><small>${esc(t.desde)}</small> ${precio(v)}</b></a></li>`).join('')}</ul>
</div></section>

<section class="regla" aria-label="${esc(t.reglaT)}"><div class="kap regla-k">
${t.regla.map(([h, p]) => `<div><h2>${esc(h)}</h2><p>${esc(p)}</p></div>`).join('')}
</div></section>

<nav class="indice" aria-label="${esc(t.indice)}"><div class="kap"><ul>${ORDEN_PAISES.map((p) => `<li><a href="#${p}">${esc(PAISES[p][lang].n)}</a></li>`).join('')}<li><a href="#preguntas">${esc(t.faqH)}</a></li></ul></div></nav>

${paisesHTML}

<section class="bloque bloque-claro" id="preguntas"><div class="kap estrecho">
<h2>${esc(t.faqH)}</h2>
${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
<p class="nota">${esc(t.actualizado(FECHA_PRECIOS))}</p>
</div></section>

<section class="bloque" id="japon"><div class="kap estrecho">
<h2>${esc(t.japonH)}</h2><p>${t.japon}</p>
</div></section>

<section class="cierre"><div class="kap">
<h2>${esc(t.ctaH)}</h2><p>${esc(t.ctaP)}</p>
<a class="btn" href="${esc(wa(t.msgGeneral))}" rel="noopener">${esc(t.ctaB)} <span aria-hidden="true">${flecha(lang)}</span></a>
</div></section>
</main>
${lang === 'es' ? pieEsHTML({ idiomas: LANGS.filter((l) => l !== 'es').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'English' })), extra: `${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi>`, equipo: equipoHTML({ lang, actual: 'tony' }) }) : lang === 'en' ? pieEnHTML({ idiomas: LANGS.filter((l) => l !== 'en').map((l) => ({ lang: l, ruta: RUTA[l], texto: l === 'ar' ? 'العربية' : 'Español' })), extra: `${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi>`, equipo: equipoHTML({ lang, actual: 'tony' }) }) : `<footer>${pieHTML({ mas: t.pie.mas,
  intro: `<p>${esc(t.pie.intro)}</p>`,
  columnas: [
    { t: t.pie.c1, enlaces: t.nav.japon.map(([n, h]) => [esc(n), h]) },
    { t: t.nav.g3, enlaces: t.nav.mas.map(([n, h]) => [esc(n), h]) },
    { t: t.pie.c2, fija: true, html: `<p>WhatsApp: <a href="${esc(wa(t.msgGeneral))}"><bdi dir="ltr">+34 665 777 507</bdi></a></p><p><a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a></p>` },
  ],
  equipo: equipoHTML({ lang, actual: 'tony' }),
  fin: `<span>© Tony Kansai Guide</span><span>${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi></span>`,
})}</footer>`}
${lang === 'es' ? '<script src="/caida.js" defer></script>\n' : ''}<script src="/js/ambientes.js" defer></script>
<script src="/js/pestanas.js" defer data-tras=".heroe" data-siempre=".regla,.cierre"></script>
</body>
</html>
`
}

// Mismo papel y tinta que la página de precios (scripts/precios.mjs), solo texto.
// 24-11-2026: la paleta «sakura empolvado» solo va en español; EN/AR siguen con la hoja de siempre.
const CSS_ES = `html[lang=es] section.eq:not([class*="eq--"]){--eq-fondo:#ffffff;--eq-tenue:#515b67;--eq-acento:#2d684c}

:root{--papel:#ffffff;--papel2:#f1f4f6;--tarjeta:#ffffff;--tinta:#1e2a36;--gris:#515b67;--linea:rgba(30,42,54,.12);--acento:#2d684c;--acento-t:#fff;--rosa:#8e3b55;
--mn-tarjeta:#ffffff;--mn-texto:#1e2a36;--mn-linea:rgba(30,42,54,.18);--mn-suave:#f1f4f6;--mn-acento:#2d684c;
--sans:'Geist',system-ui,-apple-system,'Segoe UI',sans-serif;--serif:'Source Serif 4',Georgia,serif;--r:14px}
html[dir=rtl]{--sans:'IBM Plex Sans Arabic',system-ui,sans-serif;--serif:'IBM Plex Sans Arabic',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--papel);color:var(--tinta);font:400 16px/1.6 var(--sans);overflow-x:hidden}
a{color:inherit;text-underline-offset:3px}
h1,h2,h3{font-family:var(--serif);font-weight:600;line-height:1.12;margin:0;text-wrap:balance;letter-spacing:-.01em}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:0;line-height:1.35;font-weight:700}
p{margin:0}
[dir=ltr]{unicode-bidi:isolate}
bdi,.tf-p b,.resumen b{font-variant-numeric:tabular-nums}
.kap{max-width:1120px;margin:0 auto;padding:0 16px}
@media (min-width:720px){.kap{padding:0 28px}}
.saltar{position:absolute;top:8px;inset-inline-start:16px;z-index:100;background:var(--tarjeta);padding:8px 12px;border-radius:8px;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}.saltar:focus{clip-path:none;width:auto;height:auto}
:focus-visible{outline:2px solid var(--acento);outline-offset:2px}
.top{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--tarjeta) 94%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--linea)}
.top .kap{display:flex;align-items:center;gap:12px;min-height:60px}
.marca{font:600 17px/1 var(--sans);text-decoration:none;white-space:nowrap;display:flex;gap:8px;align-items:center}
.marca span{color:var(--rosa)}
@media (max-width:420px){.marca{font-size:15px}}
.heroe{padding:28px 0 36px}
@media (min-width:960px){.heroe{padding:56px 0 64px}}
.ceja{font:600 12px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--rosa);margin-bottom:12px}
html[dir=rtl] .ceja{letter-spacing:0;font-size:14px}
h1{font-size:clamp(34px,7.4vw,64px)}
.respuesta{margin-top:16px;font-size:17px;line-height:1.65;color:var(--gris);max-width:68ch}
.resumen{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
@media (min-width:720px){.resumen{grid-template-columns:repeat(4,minmax(0,1fr))}}
.resumen a{display:flex;flex-direction:column;justify-content:space-between;gap:6px;height:100%;padding:12px 14px;border:1px solid var(--linea);border-radius:12px;background:var(--tarjeta);text-decoration:none;transition:border-color .2s}
.resumen a:hover{border-color:var(--tinta)}
.resumen span{font-size:13px;color:var(--gris);line-height:1.3}
.resumen b{font-size:20px;font-weight:600;letter-spacing:-.01em}
.resumen small{font-size:12px;font-weight:500;color:var(--gris)}
.regla{background:var(--tarjeta);color:var(--tinta)}
.regla-k{display:grid;gap:0;padding-top:4px;padding-bottom:4px}
@media (min-width:720px){.regla-k{grid-template-columns:repeat(3,1fr)}}
.regla-k>div{padding:20px 0}
.regla-k>div+div{border-top:1px solid var(--linea)}
@media (min-width:720px){.regla-k>div{padding:28px 0}.regla-k>div+div{border-top:0;border-inline-start:1px solid var(--linea);padding-inline-start:28px}}
.regla h2{font-size:clamp(20px,2.8vw,26px);margin-bottom:6px;color:var(--rosa)}
.regla p{color:var(--gris);max-width:46ch}
.indice{position:sticky;top:60px;z-index:40;background:var(--papel);border-bottom:1px solid var(--linea)}
.indice ul{list-style:none;margin:0;padding:10px 0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.indice ul::-webkit-scrollbar{display:none}
.indice a{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--linea);text-decoration:none;font-size:14px;white-space:nowrap;background:var(--tarjeta)}
.indice a:hover{border-color:var(--tinta)}
.bloque{padding:44px 0;scroll-margin-top:112px}
@media (min-width:720px){.bloque{padding:64px 0}}
.bloque+.bloque:not(.bloque-claro){border-top:1px solid var(--linea)}
.bloque-claro{background:var(--papel2)}
.bloque>.kap>h2{font-size:clamp(28px,5vw,44px)}
.sub{color:var(--gris);margin:10px 0 24px;max-width:68ch;font-size:16.5px}
.estrecho{max-width:820px}
.tf{list-style:none;margin:0;padding:0;border-top:2px solid var(--tinta)}
.tf-f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;padding:22px 0;border-bottom:1px solid var(--linea);scroll-margin-top:120px}
.tf-q h3{font-size:clamp(21px,3vw,27px)}
.tf-d{font-weight:600;font-size:14px;margin-top:4px}
.tf-u{color:var(--gris);margin-top:4px;max-width:60ch}
.tf-x{color:var(--gris);font-size:13px;margin-top:6px;max-width:60ch}
.tf-l{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-weight:600;font-size:15px;min-height:44px;color:var(--acento)}
.tf-p{text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.tf-p small{font-size:13px;color:var(--gris)}
.tf-p b{font-family:var(--sans);font-size:clamp(26px,4.4vw,38px);font-weight:600;letter-spacing:-.02em;line-height:1;white-space:nowrap}
.tf-p span{font-size:13px;color:var(--gris)}
@media (max-width:519px){.tf-f{grid-template-columns:1fr}.tf-p{order:-1;text-align:start;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:4px 0}.tf-q{order:0}}
#preguntas details{border-top:1px solid var(--linea);padding:4px 0}
#preguntas details:last-of-type{border-bottom:1px solid var(--linea)}
#preguntas summary{cursor:pointer;font-weight:600;font-size:17px;min-height:52px;display:flex;align-items:center;list-style:none;gap:12px;justify-content:space-between}
#preguntas summary::-webkit-details-marker{display:none}
#preguntas summary::after{content:"+";font-size:22px;color:var(--acento);flex:none}
#preguntas details[open] summary::after{content:"−"}
#preguntas details p{color:var(--gris);padding:0 0 16px;max-width:68ch}
#preguntas h2{margin-bottom:20px}
.nota{margin-top:20px!important;font-size:14px;color:var(--gris)}
.cierre{padding:64px 0;background:var(--tarjeta);color:var(--tinta);text-align:center}
.cierre h2{font-size:clamp(28px,5vw,44px)}
.cierre p{color:var(--gris);margin:10px auto 24px;max-width:48ch}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;background:var(--acento);color:var(--acento-t);font-weight:600;font-size:17px;text-decoration:none;transition:transform .15s}
.btn:active{transform:scale(.97)}
footer{background:var(--papel2);padding-top:48px;color:var(--tinta)}
@media (max-width:400px){
.top .kap{gap:8px}
.top .marca{font-size:14px;gap:6px;min-width:0;flex:0 1 auto;white-space:normal;line-height:1.15}
.top .mn-nav{gap:4px!important;flex:0 0 auto}
.top .mn-js .mn-cta{padding:0 12px;font-size:14px}
}
main h1,main h2,main h3,main dt,main td,main th{overflow-wrap:break-word}
.indice a{min-height:44px}
`.replace(/\s*\n\s*/g, '')
const CSS = `
:root{--papel:#f3eee4;--papel2:#ebe4d6;--tarjeta:#fbf8f2;--tinta:#1d1b18;--gris:#5c574f;--linea:rgba(29,27,24,.14);--acento:#b8381f;--acento-t:#fff;
--mn-tarjeta:#fbf8f2;--mn-texto:#1d1b18;--mn-linea:rgba(29,27,24,.18);--mn-suave:#ebe4d6;--mn-acento:#b8381f;
--sans:'Geist',system-ui,-apple-system,'Segoe UI',sans-serif;--serif:'Source Serif 4',Georgia,serif;--r:14px}
html[dir=rtl]{--sans:'IBM Plex Sans Arabic',system-ui,sans-serif;--serif:'IBM Plex Sans Arabic',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--papel);color:var(--tinta);font:400 16px/1.6 var(--sans);overflow-x:hidden}
a{color:inherit;text-underline-offset:3px}
h1,h2,h3{font-family:var(--serif);font-weight:600;line-height:1.12;margin:0;text-wrap:balance;letter-spacing:-.01em}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:0;line-height:1.35;font-weight:700}
p{margin:0}
[dir=ltr]{unicode-bidi:isolate}
bdi,.tf-p b,.resumen b{font-variant-numeric:tabular-nums}
.kap{max-width:1120px;margin:0 auto;padding:0 16px}
@media (min-width:720px){.kap{padding:0 28px}}
.saltar{position:absolute;top:8px;inset-inline-start:16px;z-index:100;background:var(--tarjeta);padding:8px 12px;border-radius:8px;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}.saltar:focus{clip-path:none;width:auto;height:auto}
:focus-visible{outline:2px solid var(--acento);outline-offset:2px}
.top{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--papel) 92%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--linea)}
.top .kap{display:flex;align-items:center;gap:12px;min-height:60px}
.marca{font:600 17px/1 var(--sans);text-decoration:none;white-space:nowrap;display:flex;gap:8px;align-items:center}
.marca span{color:var(--acento)}
@media (max-width:420px){.marca{font-size:15px}}
.heroe{padding:28px 0 36px}
@media (min-width:960px){.heroe{padding:56px 0 64px}}
.ceja{font:600 12px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--acento);margin-bottom:12px}
html[dir=rtl] .ceja{letter-spacing:0;font-size:14px}
h1{font-size:clamp(34px,7.4vw,64px)}
.respuesta{margin-top:16px;font-size:17px;line-height:1.65;color:var(--gris);max-width:68ch}
.resumen{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
@media (min-width:720px){.resumen{grid-template-columns:repeat(4,minmax(0,1fr))}}
.resumen a{display:flex;flex-direction:column;justify-content:space-between;gap:6px;height:100%;padding:12px 14px;border:1px solid var(--linea);border-radius:12px;background:var(--tarjeta);text-decoration:none;transition:border-color .2s}
.resumen a:hover{border-color:var(--tinta)}
.resumen span{font-size:13px;color:var(--gris);line-height:1.3}
.resumen b{font-size:20px;font-weight:600;letter-spacing:-.01em}
.resumen small{font-size:12px;font-weight:500;color:var(--gris)}
.regla{background:var(--tinta);color:var(--papel)}
.regla-k{display:grid;gap:0;padding-top:4px;padding-bottom:4px}
@media (min-width:720px){.regla-k{grid-template-columns:repeat(3,1fr)}}
.regla-k>div{padding:20px 0}
.regla-k>div+div{border-top:1px solid rgba(243,238,228,.2)}
@media (min-width:720px){.regla-k>div{padding:28px 0}.regla-k>div+div{border-top:0;border-inline-start:1px solid rgba(243,238,228,.2);padding-inline-start:28px}}
.regla h2{font-size:clamp(20px,2.8vw,26px);margin-bottom:6px;color:#f0a48f}
.regla p{color:rgba(243,238,228,.82);max-width:46ch}
.indice{position:sticky;top:60px;z-index:40;background:var(--papel);border-bottom:1px solid var(--linea)}
.indice ul{list-style:none;margin:0;padding:10px 0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.indice ul::-webkit-scrollbar{display:none}
.indice a{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--linea);text-decoration:none;font-size:14px;white-space:nowrap;background:var(--tarjeta)}
.indice a:hover{border-color:var(--tinta)}
.bloque{padding:44px 0;scroll-margin-top:112px}
@media (min-width:720px){.bloque{padding:64px 0}}
.bloque+.bloque:not(.bloque-claro){border-top:1px solid var(--linea)}
.bloque-claro{background:var(--papel2)}
.bloque>.kap>h2{font-size:clamp(28px,5vw,44px)}
.sub{color:var(--gris);margin:10px 0 24px;max-width:68ch;font-size:16.5px}
.estrecho{max-width:820px}
.tf{list-style:none;margin:0;padding:0;border-top:2px solid var(--tinta)}
.tf-f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;padding:22px 0;border-bottom:1px solid var(--linea);scroll-margin-top:120px}
.tf-q h3{font-size:clamp(21px,3vw,27px)}
.tf-d{font-weight:600;font-size:14px;margin-top:4px}
.tf-u{color:var(--gris);margin-top:4px;max-width:60ch}
.tf-x{color:var(--gris);font-size:13px;margin-top:6px;max-width:60ch}
.tf-l{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-weight:600;font-size:15px;min-height:44px;color:var(--acento)}
.tf-p{text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.tf-p small{font-size:13px;color:var(--gris)}
.tf-p b{font-family:var(--sans);font-size:clamp(26px,4.4vw,38px);font-weight:600;letter-spacing:-.02em;line-height:1;white-space:nowrap}
.tf-p span{font-size:13px;color:var(--gris)}
@media (max-width:519px){.tf-f{grid-template-columns:1fr}.tf-p{order:-1;text-align:start;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:4px 0}.tf-q{order:0}}
#preguntas details{border-top:1px solid var(--linea);padding:4px 0}
#preguntas details:last-of-type{border-bottom:1px solid var(--linea)}
#preguntas summary{cursor:pointer;font-weight:600;font-size:17px;min-height:52px;display:flex;align-items:center;list-style:none;gap:12px;justify-content:space-between}
#preguntas summary::-webkit-details-marker{display:none}
#preguntas summary::after{content:"+";font-size:22px;color:var(--acento);flex:none}
#preguntas details[open] summary::after{content:"−"}
#preguntas details p{color:var(--gris);padding:0 0 16px;max-width:68ch}
#preguntas h2{margin-bottom:20px}
.nota{margin-top:20px!important;font-size:14px;color:var(--gris)}
.cierre{padding:64px 0;background:var(--tinta);color:var(--papel);text-align:center}
.cierre h2{font-size:clamp(28px,5vw,44px)}
.cierre p{color:rgba(243,238,228,.8);margin:10px auto 24px;max-width:48ch}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;background:var(--acento);color:var(--acento-t);font-weight:600;font-size:17px;text-decoration:none;transition:transform .15s}
.btn:active{transform:scale(.97)}
footer{background:var(--papel2);padding-top:48px;color:var(--tinta)}
`.replace(/\s*\n\s*/g, '')

for (const lang of LANGS) {
  const dir = join(root, 'public', RUTA[lang])
  mkdirSync(dir, { recursive: true })
  const html = pagina(lang)
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`destinos: ${RUTA[lang]} (${Math.round(html.length / 1024)} KB)`)
}
console.log(`destinos: ${VIAJES.map((v) => `${v.id}=${v.vip.precio} ${v.vip.moneda}`).join(', ')}`)
