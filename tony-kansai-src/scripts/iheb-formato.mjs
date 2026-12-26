// Formato de las páginas de Iheb (26-12-2026). Estructura y componentes tomados de la web
// nueva hecha en Astro para las excursiones (portada «hero-17» con visor de fotos, cabecera de cristal que se
// esconde al bajar, menú de bloques, tarjetas de dos en dos en el móvil y barra de accesos
// «Navigation bar» de Material 3). Colores y letra: los propios de Iheb. Iconos: Lucide (ISC).
import { readFileSync } from 'node:fs'

const ICONOS = JSON.parse(readFileSync(new URL('./iheb-iconos.json', import.meta.url), 'utf8'))
export const icono = (n) => {
  if (!ICONOS[n]) throw new Error(`iheb-formato: falta el icono ${n}`)
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONOS[n]}</svg>`
}

/**
 * Portada: texto a un lado y foto enmarcada al otro. Con varias fotos lleva índice para cambiarlas.
 * fotos: [{ k, alt, lugar?, href? }] · dato(k) → { src, srcset, w, h, credito }
 */
export function heroIheb({ fotos, dato, contenu, elegir = '' }) {
  const varias = fotos.length > 1
  const figuras = fotos.map((f, n) => {
    const d = dato(f.k)
    const img = n === 0
      ? `src="${d.src}" srcset="${d.srcset}" alt="${f.alt}" fetchpriority="high"`
      : `data-src="${d.src}" data-srcset="${d.srcset}" alt="${f.alt}" decoding="async"`
    return `<figure class="visor-f" data-activa="${n === 0}"${n ? ' aria-hidden="true"' : ''}><img ${img} sizes="(min-width:62rem) 50vw, 100vw" width="${d.w}" height="${d.h}"><small class="kredi">${d.credito}</small>${f.lugar ? `<a class="visor-pie" href="${f.href}"${n ? ' tabindex="-1"' : ''}>${f.lugar}</a>` : ''}</figure>`
  }).join('')
  const indice = varias
    ? `<ol class="visor-i" aria-label="${elegir}">${fotos.map((f, n) => `<li><button type="button" aria-current="${n === 0}"><span>${String(n + 1).padStart(2, '0')}</span>${f.lugar}</button></li>`).join('')}</ol>`
    : ''
  return `<section class="kahraman"><div class="kap"><div class="ortu">${contenu}</div>
<div class="visor"${varias ? ' data-visor' : ''}><div class="visor-m">${figuras}</div>${indice}</div></div></section>`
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
export const FORMATO_JS = '<script src="/iheb/formato.js" defer></script>'

/** «Iheb · Guide francophone à Tokyo» → nombre grande y lema debajo. */
export const marcaIheb = (texto) => {
  const [n, ...r] = texto.split(' · ')
  return `<b>${n}</b> <small><i> · </i>${r.join(' · ')}</small>`
}

export const FORMATO_CSS = `
:root{color-scheme:light;--bg:#fff;--fg:#16132a;--soluk:#565269;--kart:#fff;--cizgi:#e2e0ea;--kirmizi:#c21f49;--yesil:#0f7f47;--sol:#ffd23f;--sol-claro:#fff4cc;--gris:#f5f4f8;--cab:4rem;--ease:cubic-bezier(.2,.7,.2,1);--golge:0 1px 2px rgba(22,19,42,.08),0 12px 28px -14px rgba(22,19,42,.3)}
html{scroll-padding-top:5rem}
html,body{overflow-x:clip}
body{background:var(--bg);color:var(--fg);font-family:"M PLUS Rounded 1c",system-ui,-apple-system,"Segoe UI",sans-serif;font-weight:500;font-size:17px;line-height:1.65;padding-bottom:0}
.kap{max-width:1160px}
h1,h2,h3{font-family:"Dela Gothic One","M PLUS Rounded 1c",system-ui,sans-serif;font-weight:400;letter-spacing:0;text-wrap:balance}
h2{font-size:clamp(1.45rem,1.05rem + 1.6vw,2.1rem)!important;line-height:1.2;margin:44px 0 14px!important}
h3{line-height:1.3}
p{text-wrap:pretty}
:focus-visible{outline:2px solid var(--kirmizi);outline-offset:3px}
.ico{width:1.5rem;height:1.5rem;flex:none}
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
/* Portada: texto y visor */
.kahraman{display:block;min-height:0;overflow:visible;background:linear-gradient(180deg,var(--sol-claro),#fff);color:var(--fg)}
.kahraman .kap{display:grid;gap:20px;padding-block:22px 26px}
.kahraman .ortu{width:auto;min-width:0;padding:0;background:none}
.kahraman h1{color:var(--fg);font-size:clamp(1.8rem,1.15rem + 2.4vw,2.9rem);line-height:1.14;margin:6px 0 12px;text-shadow:none}
.kahraman .alt{color:var(--fg);font-size:clamp(1.05rem,1rem + .3vw,1.2rem);line-height:1.6;max-width:38em;margin:0 0 14px}
.kahraman .etiket,.kahraman .etiket.rb-shiny{display:block;margin:0;font-size:.95rem;font-weight:800;letter-spacing:0;text-transform:none;color:var(--kirmizi);background:none;-webkit-text-fill-color:currentColor;animation:none}
.kahraman .etiket a{color:inherit;text-underline-offset:.2em}
.visor{display:grid;gap:10px;min-width:0}
.visor-m{position:relative;overflow:hidden;aspect-ratio:4/3;border-radius:16px;background:#dedce6;box-shadow:var(--golge)}
.visor-f{position:absolute;inset:0;margin:0;opacity:0;visibility:hidden;transition:opacity .7s var(--ease),visibility 0s .7s}
.visor-f[data-activa=true]{opacity:1;visibility:visible;transition:opacity .7s var(--ease)}
.visor-f img{width:100%;height:100%;object-fit:cover;display:block}
.visor-pie{position:absolute;inset:auto 0 0;padding:56px 18px 16px;background:linear-gradient(transparent,rgba(16,13,32,.78));color:#fff;font:400 clamp(1.15rem,2.4vw,1.6rem)/1.2 "Dela Gothic One",system-ui,sans-serif;text-decoration:none}
.kredi{position:absolute;top:0;right:0;left:auto;z-index:2;padding:4px 10px;border-radius:0 0 0 10px;background:rgba(16,13,32,.55);color:#fff;font-size:11px;line-height:1.5}
.visor-i{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0;padding:0;list-style:none}
.visor-i button{display:grid;align-content:start;gap:2px;width:100%;height:100%;min-height:60px;padding:9px 11px;border:0;border-radius:10px;background:var(--gris);color:var(--fg);font:700 .95rem/1.25 inherit;font-family:inherit;text-align:start;cursor:pointer}
.visor-i button span{font-size:.8rem;font-weight:800;color:var(--soluk)}
.visor-i button[aria-current=true]{background:var(--sol)}.visor-i button[aria-current=true] span{color:inherit}
@media (max-width:40rem){.visor-i{display:none}.kahraman .btn{display:flex;justify-content:center}}
@media (min-width:62rem){.kahraman .kap{grid-template-columns:1fr 1.05fr;gap:44px;align-items:center;padding-block:36px 44px}}
/* Botones */
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:10px 24px;margin:6px 0;border:0;border-radius:999px;background:var(--sol);color:var(--fg);font-weight:800;line-height:1.3;text-align:center;box-shadow:none;transition:background .15s,transform .15s}
.btn:hover{background:#ffc400}.btn:active{transform:scale(.97)}
.btn .rb-luz{display:none}
footer a{overflow-wrap:anywhere}
footer .kap>*,footer .kap>*>*{min-width:0}
main .btn+.btn{background:var(--sol-claro)}main .btn+.btn:hover{background:var(--sol)}
/* Tarjetas */
.izgara{grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;margin:16px 0}
.izgara li{border:1px solid var(--cizgi);border-radius:16px;background:var(--kart);box-shadow:none;transition:box-shadow .2s}
.izgara li:hover{box-shadow:var(--golge)}
.izgara h3{font-size:1.1rem}.izgara p{line-height:1.5}
.ki{padding:14px 16px 16px}.kf{aspect-ratio:3/2}
@media (max-width:47.99rem){
.izgara{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.izgara .kf{aspect-ratio:1}
.izgara>:last-child:nth-child(odd){grid-column:1/-1}.izgara>:last-child:nth-child(odd) .kf{aspect-ratio:2/1}
.izgara .ki{padding:11px 12px 14px}.izgara h3{font-size:1rem;overflow-wrap:break-word}.izgara p{font-size:.9rem}
.izgara a p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
}
/* Bloques de datos, respuesta directa, ficha, preguntas */
main>.kap>ul.ozet,main>.kap>ol.adimlar{max-width:none}
ul.ozet{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:10px;list-style:none;padding:0;margin:14px 0}
ul.ozet li{margin:0;padding:12px 16px;border-radius:12px;background:var(--gris)}
.cevap{padding:18px 20px;border:0;border-radius:16px;background:var(--sol-claro);box-shadow:none;font-size:1.06rem;margin:22px 0}
.fiche{padding:16px 20px 14px;border:0;border-radius:16px;background:var(--gris);box-shadow:none;margin:22px 0;max-width:none}
.fiche h2{margin:0 0 8px!important;font-size:1.3rem!important}
.fiche ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));gap:8px 28px}.fiche li{margin:0}
.iheb-mini{border:0;border-radius:16px;background:var(--gris);box-shadow:none}
details:not(.mn-g):not(.mn-col):not(.mn-mas){background:var(--gris);border:0;border-radius:12px;box-shadow:none;padding:0 18px;margin:8px 0}
details:not(.mn-g):not(.mn-col):not(.mn-mas)>summary{min-height:52px;padding:14px 0;font-weight:800}
details:not(.mn-g):not(.mn-col):not(.mn-mas)>p{margin:0;padding:0 0 16px}
table{border:1px solid var(--cizgi);border-radius:12px;overflow:hidden;background:var(--kart)}
td,th{padding:10px 12px}th{background:var(--sol-claro);color:var(--fg)}
ul.yorumlar{max-width:none;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));align-items:start}
ul.yorumlar li{border:0;border-radius:16px;background:var(--gris);box-shadow:none;padding:16px 18px}
.adimlar{counter-reset:a;list-style:none;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.adimlar li{counter-increment:a;padding:16px 18px;border-radius:16px;background:var(--gris)}
.adimlar li::before{content:counter(a);display:grid;place-items:center;width:38px;height:38px;margin-bottom:10px;border-radius:50%;background:var(--sol);font:400 1.05rem/1 "Dela Gothic One",sans-serif}
.rozetler{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none;margin:18px 0}
.rozetler li{padding:6px 14px;border-radius:999px;background:var(--gris);font-size:.95rem;font-weight:800}
@media (max-width:640px){.rozetler{display:none}}
.guide{margin-top:36px}.guide .portrait{border-radius:16px;box-shadow:var(--golge)}
.iheb-masjid{margin:18px 0 24px;max-width:520px}.iheb-masjid img{width:100%;height:auto;display:block;border-radius:16px}.iheb-masjid figcaption{font-size:14px;color:var(--soluk);margin-top:8px}
.kf-kredi{font-size:11px}
/* Opciones: accesos con icono */
ul.opciones{list-style:none;padding:0;margin:16px 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
ul.opciones a{display:flex;flex-direction:column;gap:10px;height:100%;padding:16px;border-radius:16px;background:var(--gris);color:var(--fg);text-decoration:none;transition:background .15s}
ul.opciones a:hover{background:var(--sol-claro)}
ul.opciones .oi{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--sol)}
ul.opciones b{font-weight:800;line-height:1.35}
@media (max-width:56rem){ul.opciones{grid-template-columns:repeat(2,minmax(0,1fr))}ul.opciones a{padding:14px}ul.opciones b{font-size:.95rem}}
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
.bajo-wa .ico{box-sizing:border-box;width:50px;height:50px;margin-top:-24px;padding:12px;border-radius:50%;background:var(--yesil);color:#fff;box-shadow:0 0 0 4px #fff,0 8px 16px -4px rgba(15,127,71,.5)}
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
html[lang=ar] h1,html[lang=ar] h2,html[lang=ar] h3,html[lang=ar] .tcg-ust b,html[lang=ar] .visor-pie,html[lang=ar] header .kap>a:first-child b,html[lang=ar] .mn-g>summary{font-family:Lalezar,Tajawal,system-ui,sans-serif}
html[lang=ar] td,html[lang=ar] th{text-align:right}
[lang=ar]{letter-spacing:0}
/* Movimiento */
.hz .gir{opacity:0}
.ilerleme{position:fixed;top:0;left:0;right:0;height:4px;z-index:110;transform:scaleX(0);transform-origin:0 50%;background:linear-gradient(90deg,var(--sol),#e8325a);pointer-events:none}[dir=rtl] .ilerleme{transform-origin:100% 50%}
@media (prefers-reduced-motion:reduce){.serit div{animation:none}header,.bajo,.visor-f{transition:none!important}}
`
