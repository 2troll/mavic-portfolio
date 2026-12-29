// Formato de las páginas de Iheb (26-12-2026, segunda vuelta).
// Origen de cada pieza: ficha y tarjetas (foto grande sin texto encima, texto debajo, líneas
// finas) → sistema de Airbnb (recursos-diseno/design-md/airbnb); cabecera de cristal, menú de
// bloques y barra «Navigation bar» de Material 3 → web de las excursiones en Astro.
// Iconos: Phosphor duotone (MIT); logos de pago: Simple Icons (CC0). Letra: las suyas,
// servidas desde aquí (/iheb/fuentes, licencia OFL). Colores: los propios de Iheb.
import { existsSync, readFileSync } from 'node:fs'
import { escenaIheb, firmaIheb, RECORTES_CSS } from './iheb-recortes.mjs'

const ICONOS = JSON.parse(readFileSync(new URL('./iheb-iconos.json', import.meta.url), 'utf8'))
export const icono = (n) => {
  if (!ICONOS[n]) throw new Error(`iheb-formato: falta el icono ${n}`)
  return `<svg class="ico" viewBox="${ICONOS[n][0]}" fill="currentColor" aria-hidden="true" focusable="false">${ICONOS[n][1]}</svg>`
}

// Anchos que se sirven de cada foto. El 3840 sigue en el servidor, pero no se ofrece: pesaba
// hasta 1,7 MB y ninguna foto se pinta a más de 1920.
const cacheAnchos = {}
export const anchosFoto = (k) => cacheAnchos[k] ??= [1920, 1280, 1080, 880, 640].filter((w) => existsSync(new URL(`../public/fr/foto/${k}-${w}.webp`, import.meta.url)))
export const SIZES_CARTE = '(max-width:767px) 50vw, 300px'

// Autores y licencias: fuera de las fotos, en una página por idioma enlazada al pie.
export const CREDITOS = {
  fr: ['/fr/credits-photos/', 'Crédits photos'],
  ar: ['/ar/tokyo/huquq-suwar/', 'حقوق الصور'],
  en: ['/en/tokyo-anime-guide/photo-credits/', 'Photo credits'],
}
// Broma temporal (Luigi, 26-12-2026; avisará para quitarla): marcas reales de nombre raro (SVG de Wikimedia Commons).
// El «not sponsored» va pequeño pero legible: nadie debe creer que colaboran. Fuera de fragmentos de Google.
const RARAS = [['bimbo', 'Bimbo', 126, 59], ['smeg', 'Smeg', 512, 102], ['yokogawa', 'Yokogawa', 179, 27], ['chupa-chups', 'Chupa Chups', 424, 424], ['gorenje', 'Gorenje', 193, 57], ['wd-40', 'WD-40', 512, 345], ['husqvarna', 'Husqvarna', 255, 50], ['dr-oetker', 'Dr. Oetker', 550, 350], ['liebherr', 'Liebherr', 512, 63], ['playmobil', 'Playmobil', 1024, 407], ['komatsu', 'Komatsu', 512, 102], ['tefal', 'Tefal', 1024, 219]]
// Segunda fila, al final de la portada: sin texto
const MAS_RARAS = [['swietelsky', 'Swietelsky', 957, 768], ['jungheinrich', 'Jungheinrich', 512, 75], ['doppelmayr', 'Doppelmayr', 512, 254], ['knipex', 'Knipex', 453, 221], ['wienerberger', 'Wienerberger', 644, 101], ['uhu', 'UHU', 1024, 477], ['rohde-schwarz', 'Rohde & Schwarz', 610, 123], ['pritt', 'Pritt', 825, 768], ['rowenta', 'Rowenta', 1024, 257], ['grohe', 'Grohe', 123, 94], ['stihl', 'Stihl', 954, 251], ['miele', 'Miele', 334, 82]]
const RARAS_CSS = '.raras{margin:72px auto;text-align:center}.raras p{font-size:13px;margin:0 0 24px}.raras div{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:32px 36px;align-items:center;justify-items:center}.raras img{width:auto;height:auto;max-width:100%;max-height:60px;display:block}@media(max-width:700px){.raras div{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px 18px}.raras img{max-height:42px}}'
const logosRaros = (lista) => `<div dir="ltr">${lista.map(([f, n, w, h]) => `<img src="/iheb/raras/${f}.svg" alt="${n.replace('&', '&amp;')}" width="${w * 2}" height="${h * 2}" loading="lazy">`).join('')}</div>`
// Solo logos, sin texto: la frase la pondrá Luigi
export const bromaHTML = () => `<section class="raras" data-nosnippet><style>${RARAS_CSS}</style>${logosRaros(RARAS)}</section>`
export const bromaFinalHTML = () => `<section class="raras" data-nosnippet>${logosRaros(MAS_RARAS)}</section>`
export const enlaceCreditos = (lang) => `<a href="${CREDITOS[lang][0]}">${CREDITOS[lang][1]}</a>`


// 29-12-2026: en las páginas de ruta el precio salía unas 7 pantallas más abajo (móvil).
// Mismas cifras que el FAQ y la página de tarifas. No va en las de agencias ni en la propia de tarifas.
const PRECIO = {
  fr: ['/fr/tarifs-transferts-excursions/', 'Dès 36\u00a0000\u00a0¥ les 4\u00a0h, 55\u00a0000\u00a0¥ les 8\u00a0h, par groupe'],
  en: ['/en/tokyo-anime-guide/prices/', 'From ¥36,000 for 4\u00a0h, ¥55,000 for 8\u00a0h, per group'],
  ar: ['/ar/tokyo/asaar/', 'من 36,000 ين لـ4 ساعات، و55,000 ين لـ8 ساعات، للمجموعة'],
}
// Estas ya enseñan los precios justo debajo de la portada.
const YA_LO_TIENE = /<h1>[^<]*(Maghreb|المغرب|بوكيمون|from India)/
const conPrecio = (lang, contenu) => {
  const boton = contenu.lastIndexOf('<p><a class="btn" href="https://wa.me/')
  if (boton < 0 || YA_LO_TIENE.test(contenu) || /¥| ين|agenc|وكالات|الأسعار|[Tt]arifs|[Pp]rices/.test(contenu.replace(/<a[^>]*>/g, ''))) return contenu
  return `${contenu.slice(0, boton)}<p class="hero-precio"><a href="${PRECIO[lang][0]}">${PRECIO[lang][1]}</a></p>
${contenu.slice(boton)}`
}

/**
 * Portada (varias fotos): escenaIheb, en iheb-recortes.mjs. Demás páginas: texto a un lado y
 * foto en escalera al otro.
 * fotos: [{ k, alt, lugar?, href? }] · dato(k) → { src, srcset, w, h }
 */
export function heroIheb({ fotos, dato, contenu, elegir = '', lang }) {
  const varias = fotos.length > 1
  if (varias) return escenaIheb({ lang, fotos, dato, contenu, elegir, icono })
  const figuras = fotos.map((f, n) => {
    const d = dato(f.k)
    const img = n === 0
      ? `src="${d.src}" srcset="${d.srcset}" alt="${f.alt}" fetchpriority="high"`
      : `data-src="${d.src}" data-srcset="${d.srcset}" alt="${f.alt}" decoding="async"`
    return `<figure class="visor-f" data-activa="${n === 0}"${n ? ' aria-hidden="true"' : ''}><img ${img} sizes="(min-width:62rem) 50vw, 100vw" width="${d.w}" height="${d.h}">${f.lugar ? `<a class="visor-pie" href="${f.href}" aria-label="${f.lugar}"${n ? ' tabindex="-1"' : ''}></a>` : ''}</figure>`
  }).join('')
  return `<section class="kahraman"><div class="kap"><div class="ortu">${conPrecio(lang, contenu)}</div>
<div class="visor escalon"><div class="visor-m">${figuras}</div>${firmaIheb(lang)}</div></div></section>`
}

const BARRA = {
  fr: ['Accès rapides', [['/fr/excursions-depuis-tokyo/', 'mountain', 'Visites'], ['/fr/guide-anime-tokyo/', 'gamepad-2', 'Anime'], ['/fr/tarifs-transferts-excursions/', 'japanese-yen', 'Tarifs'], ['/fr/halal-mosquees-tokyo/', 'moon-star', 'Halal']]],
  en: ['Shortcuts', [['/en/tokyo-anime-guide/day-trips/', 'mountain', 'Trips'], ['/en/tokyo-anime-guide/otaku-guide/', 'gamepad-2', 'Anime'], ['/en/tokyo-anime-guide/prices/', 'japanese-yen', 'Prices'], ['/en/muslim-guide-tokyo/', 'moon-star', 'Halal']]],
  ar: ['روابط سريعة', [['/ar/tokyo/rihlat-min-tokyo/', 'mountain', 'رحلات'], ['/ar/tokyo/anime-pokemon/', 'gamepad-2', 'أنمي'], ['/ar/tokyo/asaar/', 'japanese-yen', 'الأسعار'], ['/ar/tokyo/halal-masajid/', 'moon-star', 'حلال']]],
}
/** Barra de accesos del móvil; el último botón, en círculo, abre WhatsApp. */
export function barraIheb(lang, ruta, wa) {
  const [nombre, enlaces] = BARRA[lang]
  return `<nav class="bajo" aria-label="${nombre}">${enlaces.map(([h, i, t]) => `<a href="${h}"${h === ruta ? ' aria-current="page"' : ''}>${icono(i)}${t}</a>`).join('')}<a class="bajo-wa" href="${wa}">${icono('message-circle')}${lang === 'ar' ? 'واتساب' : 'WhatsApp'}</a></nav>`
}
export const FORMATO_JS = '<script src="/iheb/formato.js?v=3" defer></script>'

/** «Iheb · Guide francophone à Tokyo» → nombre grande y lema debajo. */
export const marcaIheb = (texto) => {
  const [n, ...r] = texto.split(' · ')
  return `<img class="logo-iheb" src="/iheb/logo-iheb.webp" alt="" width="142" height="144"><b>${n}</b> <small><i> · </i>${r.join(' · ')}</small>`
}

export const FORMATO_CSS = `
:root{color-scheme:light;--bg:#fff;--fg:#16132a;--soluk:#565269;--kart:#fff;--cizgi:#e2e0ea;--kirmizi:#c21f49;--yesil:#0f7f47;--sol:#ffd23f;--sol-claro:#fff4cc;--gris:#f5f4f8;--cab:4rem;--ease:cubic-bezier(.2,.7,.2,1);--golge:0 1px 2px rgba(22,19,42,.08),0 12px 28px -14px rgba(22,19,42,.3)}
html{scroll-padding-top:5rem}
html,body{overflow-x:clip}
body{background:var(--bg);color:var(--fg);font-family:"M PLUS Rounded 1c",system-ui,-apple-system,"Segoe UI",sans-serif;font-weight:500;font-size:17px;line-height:1.65;padding-bottom:0}
.kap{max-width:1160px}
h1,h2,h3{font-family:"Dela Gothic One","M PLUS Rounded 1c",system-ui,sans-serif;font-weight:400;letter-spacing:0;text-wrap:balance}
h2{font-size:clamp(1.5rem,1.05rem + 1.8vw,2.3rem)!important;line-height:1.2;margin:clamp(52px,7vw,80px) 0 16px!important}
h3{line-height:1.3}
p{text-wrap:pretty}
:focus-visible{outline:2px solid var(--kirmizi);outline-offset:3px}
.ico{width:1.5rem;height:1.5rem;flex:none}.ico .d{fill:var(--sol);opacity:1}
/* Cabecera de cristal */
header{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.86);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);border-bottom:1px solid rgba(22,19,42,.1);transition:transform .3s var(--ease)}
header.oculta{transform:translateY(-100%)}
header .kap{height:var(--cab);padding-block:0;flex-wrap:nowrap;gap:10px}
header .kap>a:first-child{display:flex;flex-direction:column;justify-content:center;min-height:44px;line-height:1.15;font-weight:400;white-space:nowrap}
header .kap>a:first-child b{font:400 1.35rem/1.1 "Dela Gothic One",system-ui,sans-serif}
header .kap>a:first-child small{font-size:.8rem;font-weight:700;color:var(--soluk)}
header .kap>a:first-child i{position:absolute;opacity:0}
header nav{font-size:15px}
.mn--fr{--mn-suave:var(--sol-claro)}
.mn-nav{margin-inline-start:0}
.mn-g>summary{font-weight:800}
.mn-panel{border-radius:16px;max-height:calc(100vh - 6rem);overflow:auto}
.mn-panel-fin{left:auto;right:0}[dir=rtl] .mn-panel{left:auto;right:0}[dir=rtl] .mn-panel-fin{right:auto;left:0}
.mn-cta{border-radius:999px;font-weight:800}
header .idiomas{order:0;width:auto;display:flex;flex-wrap:nowrap;gap:2px;margin-inline-start:auto;padding:3px;border-radius:999px;background:var(--gris)}
header .idiomas a,header .idiomas span{min-height:40px;padding:0 13px;border:0;border-radius:999px;background:none;box-shadow:none;color:var(--fg);font-size:14px}
header .idiomas a:hover{background:#fff}
header .idiomas [aria-current]{background:var(--sol);color:var(--fg);box-shadow:none}
@media (max-width:1100px){header .idiomas a,header .idiomas span{font-size:0;min-width:40px;justify-content:center;padding:0 8px}header .idiomas [data-c]::after{content:attr(data-c);font-size:14px}}
@media (max-width:860px){
html.menu-abierto{overflow:hidden}
.mn-js.mn-nav{position:static}
.mn-js .mn-cta{display:none}
.mn-js .mn-hamb{border:1.5px solid var(--fg);border-radius:50%}
.mn-js .mn-grupos{top:var(--cab);left:0;right:0;width:auto;height:calc(100vh - var(--cab));height:calc(100dvh - var(--cab));padding:12px 16px 110px;gap:8px;border:0;border-radius:0;box-shadow:none;overflow-y:auto;overscroll-behavior:contain;flex-wrap:nowrap}
.mn-js .mn-g{flex:none}
.mn-js .mn-g>summary{min-height:56px;padding:0 16px;border-radius:12px;background:var(--gris);font:400 1.15rem/1.2 "Dela Gothic One",system-ui,sans-serif}
.mn-js .mn-g[open]>summary{background:var(--sol-claro)}
.mn-js .mn-panel{max-height:none;padding:6px 0 6px}
}
@media (max-width:380px){header .kap>a:first-child small{font-size:.72rem}header .kap{gap:6px;padding-inline:12px}header .idiomas a,header .idiomas span{min-width:34px;padding:0 5px}}
/* Logo a un lado; en móvil encoge y el lema puede partirse para no empujar el menú fuera */
header .kap>a:first-child{position:relative;padding-inline-start:56px}.logo-iheb{position:absolute;inset-inline-start:0;top:50%;width:48px;height:auto;transform:translateY(-50%)}
@media (max-width:480px){header .kap>a:first-child{padding-inline-start:44px;flex:0 1 auto;min-width:0}header .kap>:not(a:first-child){flex-shrink:0}.logo-iheb{width:38px}header .kap>a:first-child small{white-space:normal;font-size:.68rem;line-height:1.15}}
/* Portada: texto y visor */
.kahraman{display:block;min-height:0;overflow:visible;background:#fff;color:var(--fg)}
.kahraman .kap{display:grid;gap:18px;padding-block:0 8px}
.kahraman .ortu{width:auto;min-width:0;padding:0;background:none}
.kahraman h1{color:var(--fg);font-size:clamp(1.8rem,1.15rem + 2.4vw,2.9rem);line-height:1.14;margin:6px 0 12px;text-shadow:none}
.kahraman .alt{color:var(--fg);font-size:clamp(1.05rem,1rem + .3vw,1.2rem);line-height:1.6;max-width:38em;margin:0 0 14px}
.kahraman .etiket,.kahraman .etiket.rb-shiny{display:block;margin:0;font-size:.95rem;font-weight:800;letter-spacing:0;text-transform:none;color:var(--kirmizi);background:none;-webkit-text-fill-color:currentColor;animation:none}
.kahraman .etiket a{color:inherit;text-underline-offset:.2em}
.visor{display:grid;gap:4px;min-width:0;order:-1;margin-inline:-16px}
.visor-m{position:relative;overflow:hidden;aspect-ratio:5/4;background:#dedce6}
.visor-f{position:absolute;inset:0;margin:0;opacity:0;visibility:hidden;transition:opacity .7s var(--ease),visibility 0s .7s}
.visor-f[data-activa=true]{opacity:1;visibility:visible;transition:opacity .7s var(--ease)}
.visor-f img{width:100%;height:100%;object-fit:cover;display:block}
.visor-pie{position:absolute;inset:0}.visor-pie:focus-visible{outline-offset:-4px}
.visor-i{display:flex;justify-content:center;margin:0;padding:0;list-style:none}
.visor-i button{display:grid;place-items:center;width:44px;height:32px;padding:0;border:0;background:none;cursor:pointer}
.visor-i button::before{content:"";width:30px;height:5px;border-radius:9px;background:#cfccd9;transition:background .2s}
.visor-i button[aria-current=true]::before{background:var(--fg)}
.datos{display:flex;flex-wrap:wrap;gap:10px 22px;list-style:none;padding:0;margin:16px 0 0;font-weight:800;font-size:.98rem}
.datos li{display:flex;align-items:center;gap:8px}.datos .ico{width:1.7rem;height:1.7rem}
@media (max-width:40rem){.kahraman .btn{display:flex;justify-content:center}.datos{flex-direction:column}}
@media (min-width:62rem){.kahraman .kap{grid-template-columns:1fr 1.15fr;gap:52px;align-items:center;padding-block:32px 24px}.visor{order:0;margin-inline:0}.visor-m{border-radius:24px}}
/* Botones */
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:10px 24px;margin:6px 0;border:0;border-radius:999px;background:var(--sol);color:var(--fg);font-weight:800;line-height:1.3;text-align:center;box-shadow:none;transition:background .15s,transform .15s}
.btn:hover{background:#ffc400}.btn:active{transform:scale(.97)}
.btn .rb-luz{display:none}
footer a{overflow-wrap:anywhere}
footer .kap>*,footer .kap>*>*{min-width:0}
main .btn+.btn{background:var(--sol-claro)}main .btn+.btn:hover{background:var(--sol)}
/* Tarjetas: foto limpia y texto debajo, sin caja */
.izgara{grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:34px 22px;margin:20px 0}
.izgara li{border:0;border-radius:0;background:none;box-shadow:none;overflow:visible}
.kf{aspect-ratio:1;border-radius:18px;background:#eceaf1}
.izgara li:hover .kf img{transform:scale(1.04)}
.izgara a{display:block;border-radius:18px}
.izgara h3{font-size:1.08rem}.izgara p{line-height:1.5}
.ki{padding:12px 2px 0}
@media (max-width:47.99rem){
.izgara{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 14px}
.izgara>:last-child:nth-child(odd){grid-column:1/-1}.izgara>:last-child:nth-child(odd) .kf{aspect-ratio:2/1}
.izgara h3{font-size:1rem;overflow-wrap:break-word}.izgara p{font-size:.9rem}
.izgara a p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
}
/* Bloques de datos, respuesta directa, ficha, preguntas */
main>.kap>ul.ozet,main>.kap>ol.adimlar{max-width:none}
ul.ozet{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));gap:0 44px;list-style:none;padding:0;margin:12px 0}
ul.ozet li{margin:0;padding:14px 0;border-bottom:1px solid var(--cizgi)}
ul.ozet.con-ico li{display:flex;gap:12px;align-items:flex-start}
.cevap{padding:18px 20px;border:0;border-radius:16px;background:var(--sol-claro);box-shadow:none;font-size:1.06rem;margin:22px 0}
.fiche{padding:24px;border:1px solid var(--cizgi);border-radius:20px;background:#fff;box-shadow:var(--golge);margin:44px 0;max-width:none}
.fiche h2{margin:0 0 8px!important;font-size:1.3rem!important}
.fiche ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));gap:8px 28px}.fiche li{margin:0}
.iheb-mini{border:0;border-radius:16px;background:var(--gris);box-shadow:none}
details:not(.mn-g):not(.mn-col):not(.mn-mas){background:none;border:0;border-bottom:1px solid var(--cizgi);border-radius:0;box-shadow:none;padding:0;margin:0}
details:not(.mn-g):not(.mn-col):not(.mn-mas)>summary{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:60px;padding:16px 0;font-weight:800;list-style:none}
details:not(.mn-g):not(.mn-col):not(.mn-mas)>summary::-webkit-details-marker{display:none}
details:not(.mn-g):not(.mn-col):not(.mn-mas)>summary::after{content:"";flex:none;width:9px;height:9px;margin:0 4px;border:solid var(--fg);border-width:0 2.5px 2.5px 0;transform:rotate(45deg);transition:transform .2s}
details[open]:not(.mn-g):not(.mn-col):not(.mn-mas)>summary::after{transform:rotate(225deg)}
details:not(.mn-g):not(.mn-col):not(.mn-mas)>p{margin:0;padding:0 0 20px}
table{border:0;border-radius:0;background:none}
td,th{padding:14px 12px}th{background:none;border-bottom:2px solid var(--fg);color:var(--fg)}
ul.yorumlar{max-width:none;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));align-items:start}
ul.yorumlar li{border:1px solid var(--cizgi);border-radius:20px;background:#fff;box-shadow:none;padding:20px 22px}
.adimlar{counter-reset:a;list-style:none;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.adimlar li{counter-increment:a;padding:4px 0}
.adimlar li::before{content:counter(a);display:grid;place-items:center;width:38px;height:38px;margin-bottom:10px;border-radius:50%;background:var(--sol);font:400 1.05rem/1 "Dela Gothic One",sans-serif}
.rozetler{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none;margin:18px 0}
.rozetler li{padding:6px 14px;border-radius:999px;background:var(--gris);font-size:.95rem;font-weight:800}
@media (max-width:640px){.rozetler{display:none}}
.guide{margin-top:clamp(52px,7vw,80px)}.guide .portrait{border-radius:24px;box-shadow:none}
.iheb-masjid{margin:18px 0 24px;max-width:520px}.iheb-masjid img{width:100%;height:auto;display:block;border-radius:16px}
/* Opciones: accesos con icono */
ul.opciones{list-style:none;padding:0;margin:18px 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
ul.opciones a{display:flex;flex-direction:column;gap:12px;height:100%;padding:20px;border:1px solid var(--cizgi);border-radius:20px;background:#fff;color:var(--fg);text-decoration:none;transition:border-color .15s,box-shadow .15s}
ul.opciones a:hover{border-color:var(--fg);box-shadow:var(--golge)}
ul.opciones .ico{width:46px;height:46px}
ul.opciones b{font-weight:800;line-height:1.35}
@media (max-width:56rem){ul.opciones{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}ul.opciones a{padding:16px 14px}ul.opciones b{font-size:.95rem}}
/* Formas de pago */
ul.pagos{list-style:none;padding:0;margin:16px 0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}
ul.pagos li{display:grid;justify-items:center;align-content:center;gap:8px;min-height:104px;padding:14px 6px;border:1px solid var(--cizgi);border-radius:16px;font-size:.92rem;font-weight:800;line-height:1.25;text-align:center}
ul.pagos .ico{width:38px;height:38px}
@media (max-width:56rem){ul.pagos{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}}
.creditos{list-style:none;padding:0;margin:20px 0;max-width:760px}
.creditos li{display:flex;gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--cizgi)}
.creditos img{width:84px;height:84px;flex:none;object-fit:cover;border-radius:12px}.creditos b{display:block}
/* Carta coleccionable de Iheb: su pieza propia */
.tcg{position:relative;max-width:340px;margin:0 auto;padding:12px;border-radius:22px;background:linear-gradient(135deg,var(--sol),#ff9f1c 50%,#e8325a);box-shadow:var(--golge);color:var(--fg)}
.tcg::before{content:"";position:absolute;inset:0;border-radius:22px;pointer-events:none;background:radial-gradient(circle at var(--hx,30%) var(--hy,20%),rgba(255,255,255,.6),transparent 40%);mix-blend-mode:soft-light}
.tcg-ust{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:8px 14px}
.tcg-ust b{font:400 22px/1.2 "Dela Gothic One",system-ui,sans-serif}.tcg-ust span{font-size:14px;font-weight:800}
.tcg img{display:block;width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;margin:10px 0;border-radius:12px}
.tcg-kutu{background:#fff;border-radius:12px;padding:10px 14px;font-size:14px;line-height:1.5}.tcg-kutu p{margin:4px 0}
.tcg-rozet{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px}.tcg-rozet span{background:var(--sol-claro);border-radius:999px;padding:2px 10px;font-size:13px;font-weight:800}
/* Cinta y banda oscura */
.serit{overflow:hidden;white-space:nowrap;background:var(--sol);padding:12px 0;font:400 clamp(17px,2.2vw,22px)/1.4 "Dela Gothic One",system-ui,sans-serif;margin:28px -16px}
.serit div{display:inline-block;animation:kay 34s linear infinite}.serit span{margin:0 22px}.serit i{font-style:normal;margin-inline-end:10px}
[dir=rtl] .serit div{animation-direction:reverse}@keyframes kay{to{transform:translateX(-50%)}}
.bant{background:var(--fg);color:#fff;padding:34px 0;margin-top:48px}.bant h2{margin-top:0!important;color:#fff}.bant a:not(.btn){color:var(--sol)}
footer{border-top:1px solid var(--cizgi);background:var(--gris)}
/* WhatsApp fijo (ordenador) y barra de accesos (móvil) */
.wa-sabit{right:20px;bottom:20px;background:var(--yesil);font-weight:800;box-shadow:var(--golge)}[dir=rtl] .wa-sabit{right:auto;left:20px}
.bajo{position:fixed;left:0;right:0;bottom:0;z-index:40;display:none;justify-content:space-between;gap:2px;padding:6px 6px calc(6px + env(safe-area-inset-bottom));background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 -6px 22px rgba(22,19,42,.12);transition:opacity .25s,transform .25s,visibility .25s}
.bajo a{flex:1 1 0;min-width:0;display:grid;justify-items:center;align-content:center;gap:2px;min-height:53px;padding:4px 2px;border-radius:24px;color:var(--fg);font-size:clamp(.76rem,3.4vw,.92rem);font-weight:800;line-height:1.15;text-decoration:none}
.bajo a[aria-current],.bajo a:active{background:var(--sol-claro)}
.bajo a.bajo-wa{align-content:end;background:none;color:var(--yesil)}
.bajo-wa .ico{box-sizing:border-box;width:50px;height:50px;margin-top:-24px;padding:12px;border-radius:50%;background:var(--yesil);color:#fff;box-shadow:0 0 0 4px #fff,0 8px 16px -4px rgba(15,127,71,.5)}.bajo-wa .ico .d{fill:#fff;opacity:.25}
.con-botones .bajo{opacity:0;visibility:hidden;transform:translateY(16px)}
@media (max-width:63.99rem){.bajo{display:flex}.wa-sabit{display:none}body{padding-bottom:calc(72px + env(safe-area-inset-bottom))}}
@media (max-width:640px){
table{display:block;overflow-x:auto}
table.dersler,table.dersler tbody,table.dersler tr,table.dersler td,table.dersler th{display:block;width:100%}
table.dersler{border:0;background:none;overflow:visible}table.dersler tr:first-child{display:none}
table.dersler tr{background:var(--gris);border-radius:14px;padding:12px 16px;margin:0 0 10px}
table.dersler td{border:0;padding:2px 0}table.dersler td:first-child{font-family:"Dela Gothic One",system-ui,sans-serif}
}
/* Árabe */
html[lang=ar] body{font-family:Tajawal,"M PLUS Rounded 1c",system-ui,sans-serif}
html[lang=ar] h1,html[lang=ar] h2,html[lang=ar] h3,html[lang=ar] .tcg-ust b,html[lang=ar] header .kap>a:first-child b,html[lang=ar] .mn-g>summary{font-family:Lalezar,Tajawal,system-ui,sans-serif}
html[lang=ar] td,html[lang=ar] th{text-align:right}
[lang=ar]{letter-spacing:0}
/* Movimiento */
.tcg{transition:transform .25s ease-out}
@media (prefers-reduced-motion:reduce){.serit div{animation:none}header,.bajo,.visor-f{transition:none!important}}
${RECORTES_CSS}`
