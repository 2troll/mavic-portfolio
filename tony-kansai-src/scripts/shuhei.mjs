#!/usr/bin/env node
// Genera public/shuhei/**: sección de Shuhei (japonés nativo; clases, traducción y ayuda en Japón).
//
//   node scripts/shuhei.mjs
//
// HTML estático sin React (las IAs no ejecutan JS). rutas-estaticas.mjs no las pisa
// porque llevan data-estatica en <html>. Contenido y reglas de verdad: shuhei-contenido.mjs.
import { mkdirSync, writeFileSync, copyFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
// La escena propia (canvas/hud/cargador) se retiro: las portadas son la experiencia igloo (shuhei-igloo.mjs).
const FUENTES = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap" media="print" onload="this.media=\'all\'">'
const CSS_UI = ':root{--mono:ui-monospace,"IBM Plex Mono",Menlo,monospace}'
let fragmentoIgloo = null
try { ({ fragmentoIgloo } = await import('./shuhei-igloo.mjs')) } catch (e) { console.warn('shuhei: igloo aun no disponible, portadas solo HTML') }
import { UI, PAGINAS, RAIZ, ALTERNAS, LINE_URL, WA_NUMERO, IG_URL } from './shuhei-contenido.mjs'
import { generarReserva } from './shuhei-reserva.mjs'
import { PAGINA_PADRES, PALABRAS } from './shuhei-padres.mjs'
import { escribir as escribirIA } from './shuhei-ai.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const HOY = '2026-12-24'
const FOTO = '/shuhei/foto/shuhei.jpg'
// Vista previa al compartir: recorte 1200x630 de la foto de profesor (hecha con IA; el texto alternativo lo dice).
const FOTO_OG = '/shuhei/foto/shuhei-profesor-og.jpg'
const ogImagen = (l) => `<meta property="og:image" content="${BASE}${FOTO_OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${ALT_FOTO[l]} (${PIE_FOTO[l]})`)}">
<meta name="twitter:card" content="summary_large_image">`
const hreflang = (slug) => { const g = ALTERNAS.find((x) => Object.values(x).includes(slug)); return g ? Object.entries(g).map(([l, s]) => `<link rel="alternate" hreflang="${l}" href="${url(s)}">`).join('\n') + '\n' : '' }
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const url = (slug) => `${BASE}/shuhei/${slug ? slug + '/' : ''}`
const wa = (texto) => `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(texto)}`
const NOMBRE_LENG = { ja: 'ja', es: 'es', en: 'en', fr: 'fr' }
const ETIQ = { ja: '日本語', es: 'Español', en: 'English', fr: 'Français' }

// Sistema: papel cálido, tinta, rojo sello (hanko) como único acento. Una familia serif para títulos
// y una sans para texto, con pilas del sistema (sin descargas, también para japonés).
const CSS = `
/* Sistema: DESIGN.md "claude" (design-md) · estructura de hero+selector de idioma: Babbel · botón con relleno circular: Uiverse (irfnmdlptra) */
:root{--canvas:#faf9f5;--soft:#f5f0e8;--card:#efe9de;--strong:#e8e0d2;--ink:#141413;--body:#3d3d3a;--muted:#6c6a64;--line:#e6dfd8;--coral:#cc785c;--coral-d:#a9583e;--dark:#181715;--dark2:#252320;--ondark:#faf9f5;--ondark2:#a09d96;--teal:#5db8a6;--amber:#e8a55a;
--serif:Copernicus,"Tiempos Headline","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",Georgia,serif;
--sans:StyreneB,Inter,"Hiragino Sans","Yu Gothic","Noto Sans JP",system-ui,-apple-system,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--canvas);color:var(--body);font:16px/1.55 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit}img{max-width:100%;display:block}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
header.top{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--canvas) 94%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
header.top .wrap{display:flex;align-items:center;gap:16px;min-height:64px;justify-content:space-between}
.brand{min-height:44px;white-space:nowrap;flex-shrink:0;display:flex;align-items:center;gap:10px;text-decoration:none;font-family:var(--serif);font-size:1.25rem;color:var(--ink)}
.brand img{width:40px;height:40px;border-radius:9px}
nav.lang{display:flex;gap:4px;flex-wrap:wrap}
nav.lang a{display:inline-flex;align-items:center;min-height:44px;min-width:44px;padding:6px 12px;border-radius:9999px;text-decoration:none;font-size:14px;font-weight:500;color:var(--muted)}
nav.lang a[aria-current]{color:var(--ink);background:var(--card)}
nav.lang a:hover{color:var(--ink)}
.hero{padding:80px 0 72px}
.hero .wrap{display:grid;grid-template-columns:1.2fr .8fr;gap:64px;align-items:center}
.saludo{font-family:var(--serif);font-size:clamp(2.8rem,7vw,4rem);line-height:1.05;letter-spacing:-1.5px;color:var(--coral);margin:0 0 20px;height:1.15em;position:relative;overflow:hidden}
.saludo span{position:absolute;left:0;top:0;opacity:0;animation:rota 12s infinite}
.saludo span:nth-child(2){animation-delay:3s}.saludo span:nth-child(3){animation-delay:6s}.saludo span:nth-child(4){animation-delay:9s}
@keyframes rota{0%{opacity:0;transform:translateY(40%)}4%,22%{opacity:1;transform:none}26%,100%{opacity:0;transform:translateY(-40%)}}
h1{font-family:var(--serif);font-weight:400;font-size:clamp(1.9rem,4vw,2.75rem);line-height:1.15;letter-spacing:-.5px;color:var(--ink);margin:0 0 20px}
.lead{font-size:1.125rem;color:var(--body);max-width:60ch;margin:0 0 32px}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.btn{position:relative;overflow:hidden;z-index:0;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:500;border:1px solid var(--ink);color:var(--ink);background:var(--canvas)}
.btn::before{content:"";position:absolute;left:50%;top:50%;width:0;height:0;border-radius:50%;background:rgba(255,255,255,.22);transform:translate(-50%,-50%);transition:width .5s ease,height .5s ease;z-index:-1}
.btn:hover::before{width:420px;height:420px}
.btn.primary{background:var(--coral);border-color:var(--coral);color:#fff}.btn.primary:hover{background:var(--coral-d);border-color:var(--coral-d)}
.btn.ghost::before{background:rgba(20,20,19,.07)}
.retrato{justify-self:end;width:100%;max-width:340px}
.retrato img{width:100%;aspect-ratio:1/1.05;object-fit:cover;object-position:top;border-radius:12px;background:var(--card)}
.retrato p{margin:10px 0 0;font-size:14px;color:var(--muted)}
section.bloque{padding:56px 0;border-top:1px solid var(--line)}
section.bloque h2{font-family:var(--serif);font-weight:400;font-size:clamp(1.6rem,3vw,2.25rem);line-height:1.2;letter-spacing:-.5px;color:var(--ink);margin:0 0 20px}
section.bloque p{max-width:68ch;margin:0 0 12px}
.tabla{width:100%;border-collapse:collapse;font-size:15.5px;line-height:1.6}.tabla th,.tabla td{text-align:left;vertical-align:top;padding:16px 16px 16px 0;border-bottom:1px solid var(--line)}.tabla thead th{font-weight:500;color:var(--muted);font-size:14px}.tabla tbody th{font-weight:500;color:var(--ink);width:30%}.tabla small{display:block;font-weight:400;font-size:13.5px;color:var(--muted)}.tabla td:last-child{width:22%}.tabla td a{color:var(--ink);display:inline-block;padding:10px 0;margin:-10px 0}
@media (max-width:700px){.tabla thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.tabla,.tabla tbody,.tabla tr,.tabla tbody th,.tabla td,.tabla td:last-child{display:block;width:auto}.tabla tr{padding:16px 0;border-bottom:1px solid var(--line)}.tabla tbody th,.tabla td{border:0;padding:2px 0}.tabla td a{font-size:14px}}
ul.lista{margin:0;padding:0;list-style:none;max-width:68ch}
ul.lista li{padding:12px 0 12px 24px;border-bottom:1px solid var(--line);position:relative}
ul.lista li a{display:block;padding:12px 0;margin:-12px 0}
ul.lista li::before{content:"";position:absolute;left:0;top:1.3em;width:8px;height:8px;border-radius:50%;background:var(--coral)}
.cred{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;padding:0;margin:0;list-style:none;max-width:800px}
.cred li{background:var(--card);border-radius:12px;padding:20px 24px;font-size:15.5px;color:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.card{display:block;padding:28px;border-radius:12px;text-decoration:none;background:var(--card);transition:background .2s,transform .2s}
.card:hover{background:var(--strong);transform:translateY(-2px)}
section.bloque .card h3{font-family:var(--serif);font-size:1.3rem;line-height:1.25;color:var(--ink);margin:0 0 8px}
section.bloque .card p{color:var(--muted);font-size:14.5px;line-height:1.5;margin:0}
details{border-bottom:1px solid var(--line);max-width:68ch}
summary{cursor:pointer;padding:16px 0;font-weight:500;color:var(--ink)}details p{margin:0 0 16px!important;color:var(--muted)}
.contacto{background:var(--dark);color:var(--ondark);padding:72px 0;margin-top:24px}
.contacto h2{font-family:var(--serif);font-weight:400;margin:0 0 12px;font-size:clamp(1.8rem,3.4vw,2.5rem);letter-spacing:-.5px}.contacto p{max-width:60ch;color:var(--ondark2);margin:0 0 28px}
.contacto .btn{background:var(--dark2);border-color:var(--dark2);color:var(--ondark)}.contacto .btn.primary{background:var(--coral);border-color:var(--coral)}
footer{padding:32px 0 96px;color:var(--muted);font-size:14px}footer a{color:var(--ink);display:inline-block;padding:11px 0}
.waflot{position:fixed;right:18px;bottom:18px;z-index:9;width:54px;height:54px;border-radius:50%;background:#1faa59;display:grid;place-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.waflot svg{width:28px;height:28px;fill:#fff}
.selector{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;margin-top:8px}
section.bloque .selector .card h3{font-size:1.75rem}
:focus-visible{outline:3px solid var(--coral);outline-offset:2px}
.hero.con-foto .wrap{display:grid;grid-template-columns:1.15fr .85fr;gap:clamp(28px,5vw,72px);align-items:center}
.foto-profe{margin:0;width:100%;max-width:430px;justify-self:end}.foto-profe .marco{overflow:hidden;border-radius:20px;box-shadow:0 30px 60px -28px rgba(20,34,52,.5)}.foto-profe img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;transform:scale(1.06)}.foto-profe figcaption{margin-top:12px;font-size:14px;color:var(--muted)}
.cinta{overflow:hidden;border-top:1px solid var(--line);padding:22px 0}.cinta div{display:flex;gap:clamp(28px,5vw,64px);width:max-content;white-space:nowrap}.cinta span{font-size:clamp(2.6rem,8vw,6rem);line-height:1.15;font-weight:500;letter-spacing:-.03em;color:var(--ink)}.cinta span:nth-child(3n+1){color:var(--coral)}
.kotoba{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:24px}.kotoba button{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:block;min-height:150px;perspective:900px;-webkit-tap-highlight-color:transparent}
.kotoba span{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px;border-radius:16px;text-align:center;-webkit-backface-visibility:hidden;backface-visibility:hidden;transition:transform .55s cubic-bezier(.22,1,.36,1)}
.kotoba .cara{background:#fff;color:var(--ink);border:1px solid var(--line)}.kotoba .cruz{background:var(--coral);color:#fff;transform:rotateY(180deg)}.kotoba b{font-weight:500;font-size:1.35rem;line-height:1.25}.kotoba i{font-style:normal;font-size:14px;color:var(--muted)}
.kotoba button[aria-pressed=true] .cara{transform:rotateY(-180deg)}.kotoba button[aria-pressed=true] .cruz{transform:none}.kotoba button:active{transform:scale(.97)}.kotoba button:focus-visible{outline:3px solid var(--coral);outline-offset:4px;border-radius:16px}
@media (hover:hover){.kotoba button:hover .cara{border-color:var(--coral)}}
.pasos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:28px}.pasos li{border-top:2px solid var(--coral);padding-top:16px}section.bloque .pasos h3{margin:0 0 6px}section.bloque .pasos p{margin:0}
.todas{max-width:none;border:0;padding:0}.todas>summary{padding:0;font-size:clamp(1.5rem,3vw,2rem);letter-spacing:-.02em;min-height:44px}.todas>div{max-width:68ch;padding-top:8px}.todas h3{margin:26px 0 6px!important;font-size:1.05rem!important}
.volver{display:none}
/* La página al final del iglú */
.con-3d.pag:not(.sin-3d) .ig-sr{position:fixed!important;inset:0;width:100%;height:100%;margin:0;overflow:hidden auto;clip:auto;clip-path:none;white-space:normal;z-index:95;background:var(--canvas);overscroll-behavior:contain;-webkit-overflow-scrolling:touch;transform:translateY(100%);border-radius:28px 28px 0 0;transition:transform .95s cubic-bezier(.22,1,.36,1),border-radius .95s;outline:0}
.con-3d.pag-on:not(.sin-3d) .ig-sr{transform:none;border-radius:0}
.con-3d.pag:not(.sin-3d) .volver{display:inline-flex;align-items:center;min-height:44px;margin:12px 0 4px max(24px,calc(50vw - 536px));padding:0 18px;border:1px solid var(--line);border-radius:9999px;background:#fff;color:var(--ink);font:500 15px/1 var(--sans);cursor:pointer}
@media (max-width:820px){.hero.con-foto .wrap{grid-template-columns:1fr}.foto-profe{justify-self:start;max-width:none}.kotoba{grid-template-columns:repeat(2,1fr)}.kotoba button{min-height:124px}.pasos{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.con-3d.pag .ig-sr{transition:none!important}.foto-profe img{transform:none}}
section.bloque .cred h3{margin:0;font-size:15.5px;font-weight:400}section.bloque .cred p{margin:0}.yen{font-size:1.6rem;font-weight:500;color:var(--ink);line-height:1.5}.nota-t{margin-top:20px!important}
section.bloque h3{font-weight:500;font-size:1.25rem;color:var(--ink);margin:40px 0 8px;scroll-margin-top:120px}

/* Formato único (referencia igloo.inc): gris azulado, vidrio, tipografía mono en etiquetas. Un acento por idioma (design-md: ja=notion, es=claude, en=intercom, fr=airbnb). */
:root{--canvas:#e9edf1;--soft:#dde3e9;--card:rgba(255,255,255,.55);--strong:#cfd7df;--ink:#141413;--body:#2b2f33;--muted:#56616b;--line:#c3ccd5;--dark:#141a20;--dark2:#232c35;--ondark:#eef2f5;--ondark2:#9fabb7;--mono:ui-monospace,"IBM Plex Mono",Menlo,monospace;--serif:var(--sans);--coral:#cc785c;--coral-d:#a9583e}
html[lang=ja]{--coral:#5645d4;--coral-d:#4534b3}html[lang=en]{--coral:#141413;--coral-d:#000}html[lang=fr]{--coral:#e0214a;--coral-d:#bf1f45}
/* El coral del español no llega a 4,5:1 con texto blanco: el botón usa el tono oscuro */
html[lang=es] .btn.primary{background:var(--coral-d);border-color:var(--coral-d)}html[lang=es] .btn.primary:hover{background:#8f4932;border-color:#8f4932}
h1,section.bloque h2,section.bloque .card h3{font-weight:500;letter-spacing:-.02em}
html[lang=ja] h1,html[lang=ja] .lead{word-break:auto-phrase;line-break:strict}
.btn{border-radius:9999px}.btn.primary{color:#fff}html[lang=en] .btn.primary{color:#f5f1ec}
.card{background:var(--card);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.65);border-radius:16px}
.card:hover{background:rgba(255,255,255,.8)}
.cred li{background:var(--card);border:1px solid rgba(255,255,255,.65);border-radius:16px}
nav.lang a,.brand{font-family:var(--mono)}.brand{font-size:1rem;letter-spacing:.02em}
section.bloque h2{font-size:clamp(1.5rem,3vw,2rem)}
.contacto .btn.primary{background:var(--coral);border-color:var(--coral)}html[lang=en] .contacto .btn.primary{background:#eef2f5;color:#141413;border-color:#eef2f5}
/* Portada 3D (referencia igloo.inc): sin JS/WebGL queda como bloque normal */
/* Portada igloo: con 3D el HTML semantico queda visualmente oculto (accesible); sin 3D se ve normal */
.ig-skip,.ig-logo{display:none}
.con-3d:not(.sin-3d) .ig-logo{display:block;position:fixed;left:216px;top:40px;width:44px;height:44px;border-radius:10px;z-index:50;pointer-events:none;opacity:0;transition:opacity .45s ease}
.con-3d:not(.sin-3d) .ig-logo.ve{opacity:1}
@media (max-width:639px){.con-3d:not(.sin-3d) .ig-logo{left:168px;top:22px;width:36px;height:36px;border-radius:8px}}
@media (min-width:1600px){.con-3d:not(.sin-3d) .ig-logo{left:332px;top:84px;width:54px;height:54px;border-radius:12px}}
.con-3d:not(.sin-3d) .ig-skip{display:block;position:fixed;left:-9999px;top:0;z-index:99999}.con-3d:not(.sin-3d) .ig-skip:focus{left:16px;top:16px;padding:10px 16px;background:#141413;color:#fff;font:500 13px/1 monospace;text-decoration:none}
.con-3d:not(.sin-3d) .ig-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0}
.sin-3d #app,.sin-3d body>canvas{display:none!important}
.sin-3d body{overflow:auto!important;height:auto!important;position:static!important}
.hero-ig{padding:72px 0 40px}.hero-ig .et{font:500 12px/1 var(--mono,monospace);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:0 0 14px}
@media (max-width:820px){.hero{padding:40px 0 40px}.hero .wrap{grid-template-columns:1fr;gap:28px}.retrato{justify-self:start;max-width:220px}.cred{grid-template-columns:1fr}header.top .wrap{padding-top:8px;padding-bottom:8px;flex-wrap:wrap}section.bloque{padding:40px 0}.card{padding:22px}}
@media (prefers-reduced-motion:reduce){.saludo{height:auto;overflow:visible}.saludo span{position:static;display:inline;opacity:1;animation:none;font-size:.4em;margin-right:.6em}*{transition:none!important}.btn::before{display:none}}
`

const SALUDOS_ALL = ['こんにちは', 'Bonjour', 'Hola', 'Hello']
const PRIMERO = { ja: 'こんにちは', fr: 'Bonjour', es: 'Hola', en: 'Hello' }
const saludos = (lang) => [PRIMERO[lang], ...SALUDOS_ALL.filter((x) => x !== PRIMERO[lang])]
const SVG_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/></svg>'

const head = (p) => {
  const u = p.url
  return `<!doctype html>
<html lang="${p.lang}" data-estatica="shuhei">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="icon" href="/marcas/shuhei-icono.png" type="image/png">
<link rel="canonical" href="${u}">
${hreflang(p.slug)}<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${u}">
${ogImagen(p.lang)}
${FUENTES}<style>${CSS}${CSS_UI}</style>
${p.jsonld}
${p.ig ? DECIDE : ''}
</head>`
}

function jsonld(p, ui) {
  const persona = {
    '@type': 'Person', '@id': `${BASE}/shuhei/#shuhei`, name: ui.nombre, image: `${BASE}${FOTO}`, url: `${BASE}/shuhei/`,
    knowsLanguage: ['ja', 'fr', 'es', 'en'], nationality: { '@type': 'Country', name: 'Japan' },
    description: ui.credL.join(' · ')
  }
  const grafo = [persona]
  if (!p.raiz) {
    grafo.push({ '@type': 'Service', name: p.h1, description: p.desc, inLanguage: p.lang, provider: { '@id': persona['@id'] }, url: p.url, ...(p.tarifa ? { serviceType: '子ども向けフランス語・スペイン語個人レッスン', areaServed: { '@type': 'Country', name: 'Japan' }, audience: { '@type': 'EducationalAudience', educationalRole: 'student' }, offers: [{ '@type': 'Offer', name: 'オンライン 1時間', price: '20000', priceCurrency: 'JPY' }, { '@type': 'Offer', name: '対面 1時間（交通費別）', price: '30000', priceCurrency: 'JPY' }] } : {}) })
    if (p.faq?.length) grafo.push({ '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo })}</script>`
}

const cabecera = (ui, lang) => `<header class="top"><div class="wrap">
<a class="brand" href="/shuhei/"><img src="/marcas/shuhei.webp" alt="" width="34" height="34"><span>${esc(ui.nombre)}</span></a>
<nav class="lang" aria-label="Languages">${['ja', 'es', 'en', 'fr'].map((l) => `<a href="/shuhei/${l}/" hreflang="${l}"${l === lang ? ' aria-current="page"' : ''}>${ETIQ[l]}</a>`).join('')}</nav>
</div></header>`

const contacto = (ui, tema, waLibre) => `<section class="contacto" id="contacto"><div class="wrap">
<h2>${esc(ui.contacto)}</h2><p>${esc(ui.contactoP)}</p>
<div class="cta"><a class="btn primary" href="${LINE_URL}" rel="noopener">${esc(ui.line)}</a><a class="btn ghost" href="${wa(waLibre || ui.waTexto + tema)}" rel="noopener">${esc(ui.wa)}</a>${IG_URL ? `<a class="btn ghost" href="${IG_URL}" rel="noopener">Instagram</a>` : ''}</div>
</div></section>`

const pie = (ui) => `<footer><div class="wrap">${esc(ui.pie)} <a href="/">${esc(ui.pieEnlace)}</a> · <a href="/shuhei/${ui.lang}/reserva/">${esc(ui.reserva)}</a></div></footer>
<a class="waflot" href="${wa(ui.waTexto)}" aria-label="WhatsApp" rel="noopener">${SVG_WA}</a>`

const credenciales = (ui) => `<section class="bloque"><div class="wrap"><h2>${esc(ui.cred)}</h2><ul class="cred">${ui.credL.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div></section>`

function bloquesHTML(blocks) {
  return blocks.map((b) => `<section class="bloque"><div class="wrap"><h2>${esc(b.h)}</h2>${b.ps ? b.ps.map((t) => `<p>${esc(t)}</p>`).join('') : ''}${b.ul ? `<ul class="lista">${b.ul.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div></section>`).join('\n')
}

const faqHTML = (ui, faq) => faq?.length ? `<section class="bloque"><div class="wrap"><h2>${esc(ui.preguntas)}</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>` : ''

// Tabla con fuentes (lista de colegios)
const tablaHTML = (t) => t ? `<section class="bloque"><div class="wrap"><h2>${esc(t.h)}</h2><table class="tabla"><thead><tr>${t.cab.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.filas.map(([n, l, x, f, u]) => `<tr><th scope="row">${esc(n)}<small>${esc(l)}</small></th><td>${esc(x)}</td><td><a href="${esc(encodeURI(u))}" rel="noopener nofollow">${esc(f)}</a></td></tr>`).join('')}</tbody></table><p class="nota-t">${esc(t.nota)}</p></div></section>` : ''

// Página de padres: precios (mismos componentes que el resto).
const tarifaHTML = (t) => t ? `<section class="bloque" id="ryokin-hyo"><div class="wrap"><h2>${esc(t.h)}</h2><ul class="cred">${t.filas.map(([a, b]) => `<li><h3>${esc(a)}</h3><p class="yen">${esc(b)}</p></li>`).join('')}</ul><p class="nota-t">${esc(t.nota)}</p></div></section>` : ''

// Foto de profesor (hecha con Nano Banana a partir de sus fotos; el pie lo dice)
const V = 'e24'
const PIE_FOTO = { ja: '写真はAIで制作したイメージです', es: 'Imagen hecha con IA a partir de sus fotos', en: 'Image made with AI from his photos', fr: 'Image réalisée par IA à partir de ses photos' }
const ALT_FOTO = { ja: 'スーツ姿で黒板の前に立ち、本を開いて教えるしゅうへい', es: 'Shuhei, de traje, da clase con un libro abierto delante de una pizarra', en: 'Shuhei in a suit, teaching with an open book in front of a blackboard', fr: 'Shuhei en costume, un livre ouvert à la main devant un tableau' }
const fotoHTML = (l) => `<figure class="foto-profe"><div class="marco"><img src="/shuhei/foto/shuhei-profesor-900.webp" srcset="/shuhei/foto/shuhei-profesor-560.webp 560w, /shuhei/foto/shuhei-profesor-900.webp 900w, /shuhei/foto/shuhei-profesor-1400.webp 1400w" sizes="(max-width:820px) 88vw, 430px" width="900" height="1125" alt="${esc(ALT_FOTO[l])}" fetchpriority="high"></div><figcaption>${esc(PIE_FOTO[l])}</figcaption></figure>`
const CINTA = [['Bonjour', 'fr'], ['こんにちは', 'ja'], ['Hola', 'es'], ['Merci', 'fr'], ['ありがとう', 'ja'], ['Gracias', 'es']]
const cintaHTML = () => `<div class="cinta" aria-hidden="true"><div>${[...CINTA, ...CINTA, ...CINTA].map(([t, l]) => `<span lang="${l}">${t}</span>`).join(' ')}</div></div>`
const palabrasHTML = () => `<section class="bloque"><div class="wrap"><h2>カードをめくって、声に出してみましょう</h2><p>カードを押すと意味が表示され、発音が聞こえます。音声はお使いの端末の合成音声です。</p><div class="kotoba">${PALABRAS.map(([l, t, j]) => `<button type="button" lang="${l}" data-voz="${esc(t)}" aria-pressed="false"><span class="cara"><b>${esc(t)}</b> <i lang="ja">${l === 'fr-FR' ? 'フランス語' : 'スペイン語'}</i></span> <span class="cruz" lang="ja"><b>${esc(j)}</b></span></button>`).join('')}</div></div></section>`
const pasosHTML = (x) => x ? `<section class="bloque"><div class="wrap"><h2>${esc(x.h)}</h2><ol class="pasos">${x.li.map(([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol></div></section>` : ''
// Preguntas: un solo bloque plegado. Las 150 completas van en el texto para IA.
const bloqueFaq = (faq) => `<section class="bloque" id="shitsumon"><div class="wrap"><details class="todas"><summary>よくある質問</summary><div>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}<p><a href="/shuhei/ai/hogosha-ja.txt">保護者の方からの質問150と回答（テキスト版）</a></p></div></details></div></section>`
const efectosJS = () => ['gsap.min', 'ScrollTrigger.min', 'SplitText.min', 'pagina'].map((f) => `<script src="/shuhei/efectos/${f}.js?v=${V}" defer></script>`).join('')

function escribir(slug, html) {
  const dir = join(root, 'public', 'shuhei', slug)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
}

function pagina(p) {
  const ui = UI[p.lang]
  p.url = url(p.slug)
  p.jsonld = jsonld(p, ui)
  const hermanas = PAGINAS.filter((x) => x.lang === p.lang && !x.hub && x.slug !== p.slug)
  const hijas = PAGINAS.filter((x) => x.lang === p.lang && !x.hub)
  const lista = p.hub ? hijas : hermanas
  const tarjetas = lista.length ? `<section class="bloque"><div class="wrap"><h2>${esc(p.hub ? ui.servicios : ui.otros)}</h2><div class="cards">${lista.map((x) => `<a class="card" href="/shuhei/${x.slug}/"><h3>${esc(x.h1)}</h3><p>${esc(x.desc.split(/[。.]/)[0])}</p></a>`).join('')}</div></div></section>` : ''
  const hero = `<section class="hero hero-ig"><div class="wrap"><p class="et">${esc(ui.nombre)} · ${ETIQ[p.lang]}</p><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p><div class="cta"><a class="btn primary" href="${LINE_URL}" rel="noopener">${esc(ui.line)}</a><a class="btn ghost" href="${p.wa ? wa(p.wa) : '#contacto'}">${esc(p.wa ? ui.wa : ui.contacto.split('.')[0])}</a></div></div></section>`
  const heroP = p.padres ? hero.replace('hero hero-ig"><div class="wrap">', 'hero hero-ig con-foto"><div class="wrap"><div>').replace(/<\/div><\/section>$/, `</div>${fotoHTML(p.lang)}</div></section>`) + cintaHTML() : hero
  const html = `${head(p)}
<body>
${cabecera(ui, p.lang)}
<main>
${heroP}
${bloquesHTML(p.blocks)}${tablaHTML(p.tabla)}${bloquesHTML(p.tras || [])}
${p.padres ? palabrasHTML() : ''}
${pasosHTML(p.pasos)}
${tarifaHTML(p.tarifa)}
${p.padres ? credenciales(ui) + '\n' + bloqueFaq(p.faq) + '\n' + tarjetas : tarjetas + '\n' + faqHTML(ui, p.faq)}
</main>
${contacto(ui, p.h1, p.wa)}
${pie(ui)}
${p.padres ? efectosJS() : ''}
</body></html>
`
  escribir(p.slug, html)
}

// Decide 3D: JS + WebGL + sin prefers-reduced-motion. Si no, se ve el HTML normal.
const DECIDE = `<script>(function(){var d=document.documentElement;try{var c=document.createElement('canvas');var gl=c.getContext('webgl2')||c.getContext('webgl');var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(gl&&!rm&&!/[?&]sin3d/.test(location.search))d.classList.add('con-3d')}catch(e){}})()</script>`

// Monta el fragmento igloo solo si hay 3D (los <script> de un innerHTML no se ejecutan: se recrean).
const montar = (frag) => `<script>(function(){if(!document.documentElement.classList.contains('con-3d'))return;var h=${JSON.stringify(frag).replace(/</g, '\\u003c')};var t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('script').forEach(function(o){var n=document.createElement('script');for(var i=0;i<o.attributes.length;i++)n.setAttribute(o.attributes[i].name,o.attributes[i].value);n.text=o.text;o.replaceWith(n)});document.body.prepend(t.content)})()</script>`

async function fragmento(id) {
  try {
    const r = await fragmentoIgloo?.(id)
    if (!r) return ''
    return typeof r === 'string' ? r : [r.head, r.body].filter(Boolean).join('\n')
  } catch (e) { console.warn('shuhei: fragmentoIgloo fallo para', id, e.message); return '' }
}

// Bloque de padres dentro de la portada japonesa
const padresEnPortada = () => `<section class="bloque"><div class="wrap"><h2>お子さまのフランス語を、ご家庭の目標に合わせて</h2><p>${esc(PAGINA_PADRES.lead)}</p><p><a class="btn" href="/shuhei/ja/kodomo-furansugo/">保護者の方へ：レッスンのくわしい内容</a></p></div></section>\n${palabrasHTML()}\n${tarifaHTML(PAGINA_PADRES.tarifa)}`

// Portada = igloo + HTML indexable. id: root | ja | es | en | fr
async function portada(p, id) {
  const lang = p.lang
  const ui = UI[lang]
  p.url = url(p.slug)
  p.jsonld = jsonld(p, ui)
  const frag = await fragmento(id)
  p.ig = !!frag // sin fragmento igloo no se oculta nada
  const hijas = PAGINAS.filter((x) => !x.hub && (id === 'root' || x.lang === lang))
  const cuerpoRaiz = id === 'root'
    ? `<section class="bloque"><div class="wrap"><h2>Choose your language · 言語を選ぶ</h2><div class="selector">${RAIZ.tarjetas.map((t) => `<a class="card" href="${t.href}" hreflang="${t.lang}" lang="${t.lang}"><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p></a>`).join('')}</div></div></section>
${['ja', 'es', 'en', 'fr'].map((l) => `<section class="bloque" lang="${l}"><div class="wrap"><h2>${esc(UI[l].servicios)}</h2><ul class="lista">${PAGINAS.filter((x) => x.lang === l && !x.hub).map((x) => `<li><a href="/shuhei/${x.slug}/">${esc(x.h1)}</a></li>`).join('')}</ul></div></section>`).join('\n')}
${credenciales(ui)}`
    : `${bloquesHTML(p.blocks)}
<section class="bloque"><div class="wrap"><h2>${esc(ui.servicios)}</h2><div class="cards">${hijas.map((x) => `<a class="card" href="/shuhei/${x.slug}/"><h3>${esc(x.h1)}</h3><p>${esc(x.desc.split(/[。.]/)[0])}</p></a>`).join('')}</div></div></section>
${credenciales(ui)}
${faqHTML(ui, p.faq)}`
  const h1 = p.h1
  const html = `${head(p)}
<body>
${frag ? montar(frag) : ''}
<img class="ig-logo" src="/marcas/shuhei.webp" alt="" width="160" height="160"><script>
/* Logo junto al nombre: aparece al acabar la entrada y se va al empezar a bajar (la portada no tiene scroll real, se mide la cámara). */
addEventListener('load',function(){var l=document.querySelector('.ig-logo'),listo=0,t0=0;if(!l)return;setInterval(function(){var g=window.__igloo;if(!g)return;t0=t0||Date.now();var e=g.camera.matrixWorld.elements,r=Math.hypot(e[12],e[14]);if(e[13]>10||Date.now()-t0>12000)listo=1;l.classList.toggle('ve',!!listo&&e[13]<5&&r>15&&r<20.3)},150)});
</script><a class="ig-skip" href="#contenido" onclick="document.documentElement.classList.add('sin-3d')">${lang === 'ja' ? '演出をスキップ · skip' : lang === 'fr' ? 'Passer l’animation · skip' : lang === 'es' ? 'Saltar la animación · skip' : 'Skip the animation'}</a>
<div class="ig-sr" id="contenido">
<button type="button" class="volver">${{ ja: '↑ 氷の世界へ戻る', es: '↑ Volver al iglú', en: '↑ Back to the igloo', fr: '↑ Retour à l’igloo' }[lang]}</button>
${cabecera(ui, id === 'root' ? '' : lang)}
<main>
<section class="hero hero-ig con-foto"><div class="wrap"><div><p class="et">${id === 'root' ? 'Shuhei · 語学 · langues · idiomas · languages' : `${esc(ui.nombre)} · ${ETIQ[lang]}`}</p><h1>${esc(h1)}</h1><p class="lead">${esc(p.lead)}</p><div class="cta"><a class="btn primary" href="${LINE_URL}" rel="noopener">${esc(ui.line)}</a><a class="btn ghost" href="${wa(ui.waTexto + (id === 'root' ? '' : h1))}" rel="noopener">${esc(ui.wa)}</a></div></div>${fotoHTML(lang)}</div></section>
${cintaHTML()}
${id === 'ja' ? padresEnPortada() : ''}
${cuerpoRaiz}
</main>
${contacto(ui, id === 'root' ? '' : h1)}
${pie(ui)}
</div>
${efectosJS()}
</body></html>
`
  escribir(p.slug, html)
}

mkdirSync(join(root, 'public', 'shuhei', 'foto'), { recursive: true })
const origen = join(root, 'scripts', 'shuhei-foto', 'shuhei.jpg')
if (existsSync(origen)) copyFileSync(origen, join(root, 'public', 'shuhei', 'foto', 'shuhei.jpg'))
if (existsSync(join(root, 'public', 'favicon.svg'))) copyFileSync(join(root, 'public', 'favicon.svg'), join(root, 'public', 'shuhei', 'favicon.svg'))
await portada({ ...RAIZ, lang: 'es', raiz: true, slug: '' }, 'root')
for (const p of PAGINAS) { if (p.hub) await portada(p, p.lang); else pagina(p) }
// Rutas para sitemap y llms.txt (otros scripts las importan).
const RESERVA = generarReserva({ root, base: BASE, foto: FOTO, og: ogImagen, lineUrl: LINE_URL, fuentes: FUENTES, etiq: ETIQ })
export const RUTAS = ['', ...PAGINAS.map((p) => p.slug), ...RESERVA]
console.log(`shuhei IA: ${escribirIA(root)} preguntas (solo archivos para IAs)`)
console.log(`shuhei: ${RUTAS.length} páginas en public/shuhei/ (${HOY})`)
