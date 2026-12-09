#!/usr/bin/env node
// Página para españoles que viajan a Tailandia, Camboya y Vietnam (9-12-2026, pedido de Tony):
// /es/viaje-tailandia-camboya-vietnam/. El contacto es SIEMPRE Antonio (WhatsApp +81 70 9050 8554,
// el mismo de /familias/ y /it/). Antonio habla español, inglés, japonés y catalán.
// Honestidad (regla 3 de Mi-contexto: nada inventado):
//   · NO hay precios publicados ni nombres de guías/operadores: no constan. Antonio presupuesta.
//   · Modelo real (llms.txt, Hanma Travel Partners): fuera de Japón se busca un operador local con
//     licencia al llegar la petición y se comprueba su licencia y referencias antes de presentarlo.
//   · Normas de entrada marcadas ⚠ con fecha: cambian a menudo; se remite a Exteriores y a las webs oficiales.
// Objeto central: globo 3D (cobe, MIT) que encadena las paradas con arcos; fuera foto de fondo y
// adornos dibujados a mano. Efectos de texto: React Bits gratuito (SplitText, ScrollReveal) ya en el repo.
// Ejecutar: node scripts/sudeste.mjs  (el JS de la isla: esbuild src/islas/sudeste.tsx, ver "build")
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
export const RUTA_SUDESTE = '/es/viaje-tailandia-camboya-vietnam/'
const URL_PAGINA = `${BASE}${RUTA_SUDESTE}`
const WA_NUMERO = '817090508554'
const WA_VISIBLE = '+81 70 9050 8554'
const MODIFICADO = '2026-12-09'
const REVISADO = '9 de diciembre de 2026'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const soloTexto = (h) => h.replace(/<[^>]+>/g, '')

const T = {
  title: 'Viaje a Tailandia, Camboya y Vietnam desde España, a medida y en español | Tony Kansai Guide',
  desc: 'Encadena Tailandia, Camboya y Vietnam en un solo viaje privado: Bangkok, Angkor, Hanói, Hoi An. Itinerario a medida, operadores locales con licencia verificada y trato directo en español con Antonio, coordinador del equipo Tony Kansai Guide.',
  h1: 'Tailandia, Camboya y Vietnam, en un solo viaje.',
  sub: 'Un recorrido privado que enlaza los tres países sin que tengas que coordinar nada: Antonio lo prepara contigo, en español, y te pone en contacto con un operador local con licencia.',
  cta: 'Escribe a Antonio por WhatsApp',
  msg: 'Hola Antonio, he visto la página de Tailandia, Camboya y Vietnam de Tony Kansai Guide.\nFechas aproximadas:\nPersonas (y edades si hay niños):\nPaíses o ciudades que nos gustaría ver:\nDías de viaje:\nDesde qué ciudad de España salimos:',
  manifiesto: 'Templos al amanecer. Mercados que huelen a hierbas y brasas. Ríos, bahías y arrozales. Tres países pegados que se recorren bien si el viaje está pensado de principio a fin: por eso lo encadenamos nosotros, de Bangkok a Hanói.',
}

// Paradas del globo, en orden de recorrido sur→norte para que los arcos enlacen sin cruzarse.
// lat/lng = coordenadas públicas de cada ciudad.
const PARADAS = [
  { id: 'bangkok', n: 'Bangkok', pais: 'Tailandia', lat: 13.7563, lng: 100.5018, d: 'Palacios, templos y el río Chao Phraya. La puerta de entrada más cómoda a la región.' },
  { id: 'siemreap', n: 'Siem Reap', pais: 'Camboya', lat: 13.3671, lng: 103.8448, d: 'Base para Angkor, el mayor conjunto de templos de la región (siglo 12), Patrimonio de la Humanidad.' },
  { id: 'saigon', n: 'Ho Chi Minh', pais: 'Vietnam', lat: 10.8231, lng: 106.6297, d: 'La ciudad más grande de Vietnam y puerta al delta del Mekong.' },
  { id: 'hoian', n: 'Hoi An', pais: 'Vietnam', lat: 15.8801, lng: 108.338, d: 'Casco antiguo de comerciantes, Patrimonio de la Humanidad, a un paso del mar.' },
  { id: 'hanoi', n: 'Hanói', pais: 'Vietnam', lat: 21.0285, lng: 105.8542, d: 'Barrio Antiguo, lagos y cocina callejera; desde aquí se llega a la bahía de Ha Long.' },
]
const EXTRA = [{ id: 'chiangmai', n: 'Chiang Mai', pais: 'Tailandia', lat: 18.7883, lng: 98.9853, d: 'El norte de Tailandia: templos entre montañas, mercados y naturaleza.' }]

const PAISES = [
  ['01', 'Tailandia', 'Bangkok · Ayutthaya · Chiang Mai', 'Bangkok mezcla palacios dorados, canales y mercados nocturnos. A poco más de una hora hacia el norte está Ayutthaya, la antigua capital, con ruinas de templos Patrimonio de la Humanidad. Si quieres montaña y calma, Chiang Mai y su norte.'],
  ['02', 'Camboya', 'Siem Reap · Angkor · Phnom Penh', 'Angkor Wat se levantó en el siglo 12 y es solo uno de los cientos de templos del complejo de Angkor, junto a Siem Reap. Phnom Penh, la capital, ofrece el Palacio Real y la historia reciente del país, contada con respeto.'],
  ['03', 'Vietnam', 'Hanói · Ha Long · Hoi An · Ho Chi Minh', 'Un país largo y estrecho: Hanói y su Barrio Antiguo al norte, la bahía de Ha Long (Patrimonio de la Humanidad), la ciudad de farolillos de Hoi An en el centro y el delta del Mekong cerca de Ho Chi Minh, al sur.'],
]

const RUTAS = [
  ['Clásico', '12-14 días', 'Bangkok → Siem Reap (Angkor) → Hoi An → Hanói y la bahía de Ha Long. El recorrido más equilibrado para un primer viaje.'],
  ['Templos y campo', '14-16 días', 'Bangkok → Ayutthaya → Chiang Mai → Siem Reap (Angkor) → Hanói. Más ritmo lento, menos ciudad.'],
  ['Mekong y Angkor', '10-12 días', 'Ho Chi Minh → delta del Mekong → Phnom Penh → Siem Reap (Angkor). Para recorrer la región por el río.'],
]

const ENTRADA = [
  ['Tailandia', 'Con pasaporte español no hace falta visado para turismo. Los días permitidos han cambiado hace poco (varias fuentes de 2026 hablan de 30 días) y hay que rellenar la TDAC, la tarjeta de llegada digital y gratuita, unos días antes de entrar.', 'tdac.immigration.go.th'],
  ['Camboya', 'Hace falta visado de turista: se pide por internet (e-visa oficial) o se paga a la llegada, unos 30 USD en efectivo según las fuentes. Ojo con webs intermediarias que cobran mucho más. Además, la e-Arrival Card, gratuita.', 'evisa.gov.kh'],
  ['Vietnam', 'Los españoles pueden entrar sin visado hasta 45 días; la exención está en vigor hasta marzo de 2028. Se suele pedir pasaporte con 6 meses de validez y billete de salida.', 'Embajada de España en Vietnam'],
]

const FAQ = [
  ['¿Cuánto cuesta el viaje?', 'No publicamos precios cerrados porque dependen de las fechas, del número de personas, del hotel y de cuántas ciudades quieras enlazar. Antonio te manda una propuesta por escrito, con lo que incluye y lo que no, antes de que pagues nada.'],
  ['¿Quién organiza el viaje en cada país?', 'Un operador local con licencia en cada país. Cuando recibimos tu petición buscamos al adecuado y comprobamos su licencia y sus referencias antes de presentártelo. Antonio coordina todo contigo, en español, de principio a fin.'],
  ['¿Habrá guía que hable español?', 'Pedimos guía en español en cada tramo. Si en algún punto solo hubiera guía en inglés, Antonio te lo dice antes de reservar para que decidas con la información completa.'],
  ['¿Cuántos días hacen falta?', 'Para enlazar los tres países con calma, entre 10 y 16 días. Con menos días merece la pena elegir dos países en lugar de tres. Las rutas de esta página son orientativas: Antonio las ajusta a tu fecha y a tu ritmo.'],
  ['¿Cuándo es mejor ir?', 'Orientativo ⚠: en Tailandia y Camboya la época más seca va de noviembre a abril; en Vietnam el clima cambia mucho entre el norte, el centro y el sur, así que la mejor fecha depende de la ruta. Antonio te lo concreta según tus días.'],
  ['¿Incluye vuelos?', 'No reservamos vuelos, ni los internacionales desde España ni los internos entre países, por motivos legales. Antonio te orienta sobre los tramos y los horarios para que el itinerario encaje.'],
  ['¿Qué papeles necesito?', 'Pasaporte con validez suficiente y, según el país, la tarjeta digital o el visado de la tabla de esta página. Las normas cambian a menudo: confírmalas siempre en la web del Ministerio de Asuntos Exteriores antes de reservar.'],
  ['¿Se puede viajar con niños, con mayores o comiendo halal?', 'Sí. El ritmo se adapta a cada grupo, con pausas y trayectos cortos. Las comidas halal o vegetarianas se pueden planificar de antemano.'],
  ['¿Cómo contacto?', 'Escribiendo directamente a Antonio por WhatsApp. Responde desde Japón, así que hay una diferencia de unas 8 horas con la España peninsular en invierno (7 en verano): si le escribes por la tarde, te contesta a primera hora de tu mañana.'],
]

const CSS = `
:root{--arena:#f2ebdb;--arena2:#e8dfc9;--laguna:#0b2d2c;--laguna2:#123d3b;--tinta:#14201f;--tenue:#5d6a66;--linea:rgba(20,32,31,.16);--laterita:#b4532a;--lat2:#e08a5e;
--serif:'Fraunces','Iowan Old Style',Georgia,serif;--sans:'Hanken Grotesk',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}
html{background:var(--arena);-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;color:var(--tinta);font-family:var(--sans);font-size:18px;line-height:1.65}
a{color:inherit}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--lat2);outline-offset:3px;border-radius:4px}
.cab{position:absolute;z-index:6;inset:0 0 auto 0;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px clamp(20px,5vw,64px);color:var(--arena)}
.cab a{text-decoration:none}
.marca{font-family:var(--serif);font-weight:600;font-size:20px}
.cab .mini{font-size:15px;font-weight:600;border:1px solid rgba(242,235,219,.6);border-radius:999px;padding:9px 18px;transition:background .2s,color .2s}
.cab .mini:hover{background:var(--arena);color:var(--laguna)}
.hero{position:relative;min-height:100vh;min-height:100svh;display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);align-items:center;gap:clamp(16px,3vw,48px);padding:120px clamp(20px,5vw,64px) clamp(36px,6vh,64px);background:radial-gradient(120% 90% at 78% 45%,var(--laguna2) 0%,var(--laguna) 62%);color:var(--arena);overflow:hidden}
.et{margin:0 0 20px;font-size:13px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--lat2)}
h1,.titular{margin:0;max-width:10.5em;font-family:var(--serif);font-weight:500;font-size:clamp(46px,7.4vw,118px);line-height:.98;letter-spacing:-.025em;text-wrap:balance}
.sub{margin:26px 0 30px;max-width:33em;font-size:clamp(18px,1.5vw,21px);color:#d6dccf}
.btn{display:inline-flex;align-items:center;gap:12px;min-height:60px;padding:0 32px;border-radius:999px;background:var(--laterita);color:#fff;font-weight:700;font-size:17px;text-decoration:none;transition:background .2s,transform .2s}
.btn:hover{background:#c9633a;transform:translateY(-2px)}
.btn svg{width:24px;height:24px;flex:none}
.btn.claro{background:var(--arena);color:var(--laguna)}.btn.claro:hover{background:#fff;color:var(--laterita)}
.num{display:block;margin-top:16px;font-size:16px;font-weight:600}
.num small{display:block;font-weight:500;font-size:14px;opacity:.78;margin-top:2px}
.globo{position:relative;display:grid;gap:18px;justify-items:center}
.globo .lienzo{position:relative;width:min(100%,640px);aspect-ratio:1/1}
.globo canvas{width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y;contain:layout paint size;opacity:0;transition:opacity 1s}
.globo.listo canvas{opacity:1}
.globo .respaldo{position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#1c5a56,#0e3a38 60%,#082220);box-shadow:0 0 90px rgba(224,138,94,.18)}
.globo.listo .respaldo{opacity:0}
.paradas{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.paradas button{font:inherit;font-size:15px;font-weight:600;color:var(--arena);background:rgba(242,235,219,.08);border:1px solid rgba(242,235,219,.28);border-radius:999px;padding:9px 16px;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.paradas button:hover{background:rgba(242,235,219,.18)}
.paradas button[aria-pressed=true]{background:var(--arena);color:var(--laguna);border-color:var(--arena)}
.ficha{min-height:5.6em;max-width:30em;text-align:center;font-size:16px;color:#d6dccf}
.ficha b{display:block;font-family:var(--serif);font-weight:500;font-size:26px;color:var(--arena);line-height:1.1;margin-bottom:4px}
.ficha b small{font-family:var(--sans);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--lat2);margin-left:10px}
main section:not(.hero){padding:clamp(72px,10vw,140px) clamp(20px,5vw,64px)}
.larg{max-width:1100px;margin:0 auto}
.manifiesto{padding-block:clamp(90px,13vw,190px)!important}
.manifiesto .scroll-reveal{margin:0}
.manifiesto .scroll-reveal-text{font-family:var(--serif);font-weight:500;font-size:clamp(30px,4.4vw,64px);line-height:1.18;letter-spacing:-.02em}
.scroll-reveal-word,.scroll-reveal-piece{display:inline-block}
.manifiesto p.fb{margin:0;font-family:var(--serif);font-weight:500;font-size:clamp(30px,4.4vw,64px);line-height:1.18;letter-spacing:-.02em}
h2{margin:0 0 .6em;font-family:var(--serif);font-weight:500;font-size:clamp(34px,5vw,64px);line-height:1.04;letter-spacing:-.02em}
.fila{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:clamp(20px,5vw,72px);padding:clamp(28px,4vw,48px) 0;border-top:1px solid var(--linea)}
.fila:last-child{border-bottom:1px solid var(--linea)}
.fila .n{font-size:14px;font-weight:700;color:var(--laterita);letter-spacing:.1em}
.fila h3{margin:6px 0 0;font-family:var(--serif);font-weight:500;font-size:clamp(30px,3.6vw,50px);line-height:1.05}
.fila .lug{display:block;margin-top:8px;font-size:14px;font-weight:600;color:var(--tenue)}
.fila p{margin:0;color:#2c3a38;max-width:34em}
.rutas{background:var(--laguna);color:var(--arena)}
.rutas h2{color:var(--arena)}.rutas .et{color:var(--lat2)}
.rutas .fila{border-color:rgba(242,235,219,.22)}.rutas .fila p{color:#d6dccf}.rutas .fila .n{color:var(--lat2)}
.rutas .fila .lug{color:#b9c6bf}
.peq{margin:18px 0 0;max-width:56em;font-size:15px;color:var(--tenue)}
.rutas .peq{color:#b9c6bf}
.entrada{background:var(--arena2)}
.tabla{margin-top:clamp(24px,3vw,40px);border-top:1px solid var(--linea)}
.tabla>div{display:grid;grid-template-columns:minmax(0,.55fr) minmax(0,1.6fr) minmax(0,.7fr);gap:clamp(14px,3vw,40px);padding:22px 0;border-bottom:1px solid var(--linea)}
.tabla b{font-family:var(--serif);font-weight:500;font-size:clamp(24px,2.6vw,34px)}
.tabla p{margin:0;font-size:16.5px}
.tabla em{font-style:normal;font-size:14px;font-weight:600;color:var(--laterita);word-break:break-word}
.como ol{margin:clamp(24px,3vw,40px) 0 0;padding:0;list-style:none;counter-reset:p;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.como li{counter-increment:p;border-top:2px solid var(--laterita);padding-top:16px}
.como li::before{content:'0' counter(p);display:block;font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--laterita);margin-bottom:6px}
.como li b{display:block;font-family:var(--serif);font-weight:500;font-size:24px;line-height:1.1;margin-bottom:6px}
.como li span{font-size:15.5px;color:#2c3a38}
.contacto{background:var(--laguna);color:var(--arena);text-align:center}
.contacto h2{margin-inline:auto;max-width:11em;color:var(--arena)}
.contacto p{margin:0 auto 30px;max-width:31em;color:#d6dccf}
.contacto ul{display:inline-block;margin:0 0 32px;padding:0;list-style:none;text-align:left;color:#d6dccf;font-size:16px}
.contacto li::before{content:'→ ';color:var(--lat2)}
.faq h2{font-size:clamp(30px,4vw,52px)}
details.q{border-top:1px solid var(--linea);padding:18px 0}
details.q:last-of-type{border-bottom:1px solid var(--linea)}
details.q summary{cursor:pointer;font-family:var(--serif);font-size:clamp(20px,2vw,27px);font-weight:500;list-style:none}
details.q summary::-webkit-details-marker{display:none}
details.q summary::after{content:'+';float:right;color:var(--laterita)}
details.q[open] summary::after{content:'–'}
details.q p{margin:.7em 0 0;color:#2c3a38;max-width:46em}
footer{padding:34px clamp(20px,5vw,64px) 120px;font-size:13px;color:var(--tenue);display:grid;gap:8px}
footer a{color:var(--tinta)}
.barra{position:fixed;z-index:9;left:12px;right:12px;bottom:12px;display:none}
.barra .btn{width:100%;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.28)}
.fuera .barra{display:block}
@media (min-width:821px){.fuera .barra{left:auto;right:20px;width:auto}.barra .btn{width:auto}}
@media (max-width:980px){.hero{grid-template-columns:1fr;padding-top:104px}.globo{order:2}.como ol{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:820px){body{font-size:17px}.fila{grid-template-columns:1fr;gap:12px}.btn{width:100%;justify-content:center}.cab .mini{display:none}.tabla>div{grid-template-columns:1fr;gap:8px}}
@media (max-width:520px){.como ol{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn,.globo canvas{transition:none}}
`

const ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.43c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.76 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43l-.48-.01Z"/></svg>'

const NUMERO = `<span class="num" dir="ltr">WhatsApp ${WA_VISIBLE}<small>Antonio escribe en español, inglés, japonés y catalán</small></span>`

function pagina() {
  const wa = `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(T.msg)}`
  const todas = [...PARADAS, ...EXTRA]
  const datosGlobo = JSON.stringify({ ruta: PARADAS.map((p) => p.id), paradas: todas.map(({ id, n, pais, lat, lng, d }) => ({ id, n, pais, lat, lng, d })) })
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${URL_PAGINA}#antonio`, name: 'Antonio', jobTitle: 'Coordinador de viajes del equipo Tony Kansai Guide', knowsLanguage: ['es', 'en', 'ja', 'ca'], worksFor: { '@type': 'LocalBusiness', '@id': `${BASE}/#negocio`, name: 'Tony Kansai Guide' }, sameAs: [`${BASE}/familias/`], contactPoint: { '@type': 'ContactPoint', telephone: `+${WA_NUMERO}`, contactType: 'customer service', availableLanguage: ['Spanish', 'English', 'Japanese', 'Catalan'] } },
      { '@type': 'Service', name: 'Viaje privado a medida por Tailandia, Camboya y Vietnam, en español', serviceType: 'Viaje privado a medida', description: T.desc, inLanguage: 'es', url: URL_PAGINA, provider: { '@id': `${URL_PAGINA}#antonio` }, audience: { '@type': 'Audience', audienceType: 'Viajeros de España', geographicArea: { '@type': 'Country', name: 'España' } }, areaServed: ['Thailand', 'Cambodia', 'Vietnam', 'Bangkok', 'Chiang Mai', 'Siem Reap', 'Hanoi', 'Hoi An', 'Ho Chi Minh City'] },
      { '@type': 'FAQPage', inLanguage: 'es', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: soloTexto(a) } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/es/` }, { '@type': 'ListItem', position: 2, name: 'Viaje a Tailandia, Camboya y Vietnam', item: URL_PAGINA }] },
    ],
  }
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(T.title)}</title>
<meta name="description" content="${esc(T.desc)}">
<link rel="canonical" href="${URL_PAGINA}">
<link rel="alternate" hreflang="es" href="${URL_PAGINA}">
<link rel="alternate" hreflang="x-default" href="${URL_PAGINA}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(T.title)}">
<meta property="og:description" content="${esc(T.desc)}">
<meta property="og:url" content="${URL_PAGINA}">
<meta name="theme-color" content="#0b2d2c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-estatica="sudeste">
<header class="cab">
<a class="marca" href="/es/">Tony Kansai Guide</a>
<a class="mini" href="${wa}" data-wa>Escribe a Antonio</a>
</header>
<main>
<section class="hero" data-hero>
<div class="texto">
<p class="et">Tailandia · Camboya · Vietnam</p>
<div data-split data-text="${esc(T.h1)}"><h1>${esc(T.h1)}</h1></div>
<p class="sub">${esc(T.sub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
${NUMERO}
</div>
<div class="globo" data-globo data-datos='${esc(datosGlobo)}'>
<div class="lienzo"><div class="respaldo" aria-hidden="true"></div><canvas aria-label="Globo con la ruta Bangkok, Siem Reap, Ho Chi Minh, Hoi An y Hanói" role="img"></canvas></div>
<div class="paradas" role="group" aria-label="Paradas del viaje">${todas.map((p, i) => `<button type="button" data-p="${p.id}" aria-pressed="${i === 0}">${esc(p.n)}</button>`).join('')}</div>
<p class="ficha" aria-live="polite"><b>${esc(PARADAS[0].n)}<small>${esc(PARADAS[0].pais)}</small></b>${esc(PARADAS[0].d)}</p>
</div>
</section>

<section class="manifiesto"><div class="larg">
<div data-reveal data-text="${esc(T.manifiesto)}"><p class="fb">${esc(T.manifiesto)}</p></div>
</div></section>

<section><div class="larg">
<h2>Tres países, un hilo.</h2>
${PAISES.map(([n, t, lug, p]) => `<div class="fila"><div><span class="n">${n}</span><h3>${esc(t)}</h3><span class="lug">${esc(lug)}</span></div><p>${esc(p)}</p></div>`).join('\n')}
</div></section>

<section class="rutas"><div class="larg">
<p class="et">Tres formas de encadenarlo</p>
<h2>Rutas para empezar a pensar.</h2>
${RUTAS.map(([t, d, p], i) => `<div class="fila"><div><span class="n">0${i + 1}</span><h3>${esc(t)}</h3><span class="lug">${esc(d)}</span></div><p>${esc(p)}</p></div>`).join('\n')}
<p class="peq">Son ideas orientativas, no paquetes cerrados: Antonio las ajusta a tus fechas, a tu ritmo y a quién viaja contigo.</p>
</div></section>

<section class="como"><div class="larg">
<h2>Cómo lo hacemos.</h2>
<ol>
<li><b>Hablas con Antonio</b><span>Le cuentas fechas, quién viaja y qué te apetece ver. En español, por WhatsApp.</span></li>
<li><b>Buscamos el operador</b><span>En cada país, un operador local con licencia. Comprobamos su licencia y sus referencias antes de presentártelo.</span></li>
<li><b>Propuesta por escrito</b><span>Itinerario, qué incluye y qué no, y precio. No pagas nada hasta tenerlo claro y aceptado por escrito.</span></li>
<li><b>Tú decides</b><span>Si te encaja, se confirma por escrito y se reserva. Si no, sin problema: no hay compromiso.</span></li>
</ol>
</div></section>

<section class="entrada"><div class="larg">
<h2>Antes de viajar: la entrada a cada país.</h2>
<p class="peq" style="margin:0">⚠ Información revisada el ${esc(REVISADO)} en guías de viaje y fuentes consulares; no es una fuente oficial y las normas cambian a menudo. Confírmala siempre en la web del <a href="https://www.exteriores.gob.es" rel="noopener">Ministerio de Asuntos Exteriores</a> y en las webs oficiales de cada país antes de reservar.</p>
<div class="tabla">
${ENTRADA.map(([p, t, f]) => `<div><b>${esc(p)}</b><p>${esc(t)}</p><em>${esc(f)}</em></div>`).join('\n')}
</div>
</div></section>

<section class="contacto" id="contacto"><div class="larg">
<h2>Escribe directamente a Antonio.</h2>
<p>Antonio es el coordinador de viajes de nuestro equipo y vive en Japón desde hace 4 años. Habla español, inglés, japonés y catalán. Cuéntale:</p>
<ul><li>las fechas aproximadas</li><li>cuántos sois (y si hay niños)</li><li>qué países o ciudades te atraen</li><li>desde qué ciudad de España salís</li></ul><br>
<a class="btn claro" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
${NUMERO}
</div></section>

<section class="faq"><div class="larg">
<h2>Preguntas frecuentes</h2>
${FAQ.map(([q, a]) => `<details class="q"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</div></section>
</main>
<footer>
<span><a href="/es/">Tony Kansai Guide</a> · <a href="/familias/">Viajes por Japón en español</a> · <a href="/es/destinos/">Más destinos fuera de Japón</a></span>
<span>Última revisión: ${esc(REVISADO)}. Globo: COBE (MIT) · Texto animado: React Bits (MIT + Commons Clause), © David Haz · GSAP.</span>
</footer>
<div class="barra"><a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a></div>
<script>
// Barra de WhatsApp fija fuera del hero y del bloque de contacto.
(function(){var h=document.querySelector('[data-hero]'),c=document.getElementById('contacto'),v={h:1,c:0};
function r(){document.documentElement.classList.toggle('fuera',!v.h&&!v.c)}
if('IntersectionObserver'in window){[[h,'h'],[c,'c']].forEach(function(p){if(p[0])new IntersectionObserver(function(x){v[p[1]]=x[0].isIntersecting?1:0;r()}).observe(p[0])})}})()
</script>
<script src="/es/viaje-tailandia-camboya-vietnam/sudeste.js" defer></script>
</body>
</html>
`
}

function escribir() {
  const dir = join(root, 'public', RUTA_SUDESTE)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), pagina())
  console.log(`sudeste: 1 página (${RUTA_SUDESTE}) · modificado ${MODIFICADO}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) escribir()
