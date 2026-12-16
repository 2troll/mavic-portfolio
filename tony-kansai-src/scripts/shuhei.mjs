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
import { UI, PAGINAS, RAIZ, LINE_URL, WA_NUMERO } from './shuhei-contenido.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const HOY = '2026-12-16'
const FOTO = '/shuhei/foto/shuhei.jpg'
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
.brand{white-space:nowrap;flex-shrink:0;display:flex;align-items:center;gap:10px;text-decoration:none;font-family:var(--serif);font-size:1.25rem;color:var(--ink)}
.brand img{width:36px;height:36px;border-radius:50%;object-fit:cover;object-position:top}
nav.lang{display:flex;gap:4px;flex-wrap:wrap}
nav.lang a{padding:6px 12px;border-radius:9999px;text-decoration:none;font-size:14px;font-weight:500;color:var(--muted)}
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
ul.lista{margin:0;padding:0;list-style:none;max-width:68ch}
ul.lista li{padding:12px 0 12px 24px;border-bottom:1px solid var(--line);position:relative}
ul.lista li::before{content:"";position:absolute;left:0;top:1.3em;width:8px;height:8px;border-radius:50%;background:var(--coral)}
.cred{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;padding:0;margin:0;list-style:none;max-width:800px}
.cred li{background:var(--card);border-radius:12px;padding:20px 24px;font-size:15.5px;color:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.card{display:block;padding:28px;border-radius:12px;text-decoration:none;background:var(--card);transition:background .2s,transform .2s}
.card:hover{background:var(--strong);transform:translateY(-2px)}
.card b{display:block;font-family:var(--serif);font-weight:400;font-size:1.3rem;line-height:1.25;color:var(--ink);margin-bottom:8px}
.card span{color:var(--muted);font-size:14.5px;line-height:1.5}
details{border-bottom:1px solid var(--line);max-width:68ch;padding:16px 0}
summary{cursor:pointer;font-weight:500;color:var(--ink)}details p{margin:10px 0 0;color:var(--muted)}
.contacto{background:var(--dark);color:var(--ondark);padding:72px 0;margin-top:24px}
.contacto h2{font-family:var(--serif);font-weight:400;margin:0 0 12px;font-size:clamp(1.8rem,3.4vw,2.5rem);letter-spacing:-.5px}.contacto p{max-width:60ch;color:var(--ondark2);margin:0 0 28px}
.contacto .btn{background:var(--dark2);border-color:var(--dark2);color:var(--ondark)}.contacto .btn.primary{background:var(--coral);border-color:var(--coral)}
footer{padding:32px 0 96px;color:var(--muted);font-size:14px}footer a{color:var(--ink)}
.waflot{position:fixed;right:18px;bottom:18px;z-index:9;width:54px;height:54px;border-radius:50%;background:#1faa59;display:grid;place-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.waflot svg{width:28px;height:28px;fill:#fff}
.selector{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;margin-top:8px}
.selector .card b{font-size:1.75rem}
:focus-visible{outline:3px solid var(--coral);outline-offset:2px}

/* Un sistema por idioma (design-md): ja=notion · es=claude · en=intercom · fr=airbnb */
html[lang=ja]{--canvas:#ffffff;--soft:#fafaf9;--card:#f6f5f4;--strong:#ede9e4;--ink:#000;--body:#37352f;--muted:#6b6a67;--line:#e5e3df;--coral:#5645d4;--coral-d:#4534b3;--dark:#0a1530;--dark2:#1a2a52;--ondark:#fff;--ondark2:#b8c0d6;--serif:var(--sans)}
html[lang=ja] h1,html[lang=ja] section.bloque h2,html[lang=ja] .card b{font-weight:700;letter-spacing:0}
html[lang=ja] h1,html[lang=ja] .lead{word-break:auto-phrase;line-break:strict}html[lang=ja] h1{font-size:clamp(1.7rem,3.4vw,2.4rem)}
html[lang=ja] .btn{border-radius:8px}html[lang=ja] .card{border-radius:16px}html[lang=ja] .retrato img{border-radius:24px}
html[lang=en]{--canvas:#f5f1ec;--soft:#ebe7e1;--card:#ebe7e1;--strong:#d3cec6;--ink:#111;--body:#111;--muted:#626260;--line:#d3cec6;--coral:#111;--coral-d:#000;--dark:#111;--dark2:#2a2a28;--ondark:#f5f1ec;--ondark2:#9c9fa5;--serif:var(--sans)}
html[lang=en] .saludo{color:#111}html[lang=en] h1,html[lang=en] section.bloque h2,html[lang=en] .card b{font-weight:500}
html[lang=en] .btn{border-radius:9999px}html[lang=en] .btn.primary{color:#f5f1ec}html[lang=en] .contacto .btn.primary{background:#f5f1ec;color:#111;border-color:#f5f1ec}
html[lang=en] .card{border-radius:24px}html[lang=en] .retrato img{border-radius:24px}
html[lang=fr]{--canvas:#fff;--soft:#f7f7f7;--card:#f7f7f7;--strong:#ebebeb;--ink:#222;--body:#3f3f3f;--muted:#6a6a6a;--line:#ddd;--coral:#ff385c;--coral-d:#e00b41;--dark:#222;--dark2:#3f3f3f;--ondark:#fff;--ondark2:#b0b0b0;--serif:var(--sans)}
html[lang=fr] h1,html[lang=fr] section.bloque h2,html[lang=fr] .card b{font-weight:700;letter-spacing:-.02em}
html[lang=fr] .btn{border-radius:14px}html[lang=fr] .card{border-radius:20px;border:1px solid var(--line);background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.06)}
html[lang=fr] .card:hover{background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.12)}html[lang=fr] .retrato img{border-radius:32px}

/* Portada 3D (referencia igloo.inc): sin JS/WebGL queda como bloque normal */
#mundo{position:relative;background:#a6afba;color:#141413;font-family:ui-monospace,"IBM Plex Mono",Menlo,monospace}
#mundo canvas{display:none}
#mundo .caps{padding:56px 0}
#mundo .cap{max-width:1120px;margin:0 auto;padding:20px 24px}
#mundo .cap h2,#mundo .cap h1{font-family:var(--serif);font-weight:400;font-size:clamp(2rem,5vw,3.6rem);line-height:1.05;letter-spacing:-.02em;margin:6px 0 12px;color:#141413}
#mundo .cap p{max-width:46ch;margin:0 0 16px;font-size:15px;line-height:1.6}
#mundo .cap .et{font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.7}
#mundo .cap a.ir{display:inline-block;padding:10px 16px;border:1px solid #141413;border-radius:9999px;text-decoration:none;font-size:14px}
#mundo .cap a.ir:hover{background:#141413;color:#fff}
.mundo-3d #mundo{height:620vh}
.mundo-3d #mundo .fija{position:sticky;top:64px;height:calc(100vh - 64px);overflow:hidden}
.mundo-3d #mundo canvas{display:block;width:100%;height:100%}
.mundo-3d #mundo .caps{position:absolute;inset:0;padding:0;pointer-events:none}
.mundo-3d #mundo .cap{position:absolute;left:0;right:0;bottom:12vh;opacity:0;transform:translateY(24px);transition:opacity .6s,transform .6s;margin:0 auto;pointer-events:none}
.mundo-3d #mundo .cap .wrap{padding:20px 24px!important;margin:0;max-width:560px;width:fit-content;background:rgba(166,175,186,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-radius:12px}
.mundo-3d #mundo .cap.on{opacity:1;transform:none;pointer-events:auto}
.mundo-3d #mundo .cap h1,.mundo-3d #mundo .cap h2{text-shadow:0 1px 24px rgba(255,255,255,.55)}
.mundo-3d #mundo .mundo-barra{position:absolute;left:24px;right:24px;top:16px;height:2px;background:rgba(20,20,19,.15)}
.mundo-3d #mundo .mundo-barra i{display:block;height:100%;background:#141413;transform-origin:left;transform:scaleX(0)}
#mundo .mundo-barra{display:none}.mundo-3d #mundo .mundo-barra{display:block}
#mundo .pista{display:none}.mundo-3d #mundo .pista{display:block;position:absolute;right:24px;top:28px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.7}
@media (max-width:820px){.mundo-3d #mundo .fija{top:102px;height:calc(100vh - 102px)}.mundo-3d #mundo .cap{bottom:8vh}.mundo-3d #mundo .cap p{font-size:14px}}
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
<link rel="canonical" href="${u}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${u}">
<meta property="og:image" content="${BASE}${FOTO}">
<meta name="twitter:card" content="summary">
<style>${CSS}</style>
${p.jsonld}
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
    grafo.push({ '@type': 'Service', name: p.h1, description: p.desc, inLanguage: p.lang, provider: { '@id': persona['@id'] }, url: p.url })
    if (p.faq?.length) grafo.push({ '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo })}</script>`
}

const cabecera = (ui, lang) => `<header class="top"><div class="wrap">
<a class="brand" href="/shuhei/"><img src="${FOTO}" alt="" width="34" height="34"><span>${esc(ui.nombre)}</span></a>
<nav class="lang" aria-label="Languages">${['ja', 'es', 'en', 'fr'].map((l) => `<a href="/shuhei/${l}/" hreflang="${l}"${l === lang ? ' aria-current="page"' : ''}>${ETIQ[l]}</a>`).join('')}</nav>
</div></header>`

const contacto = (ui, tema) => `<section class="contacto" id="contacto"><div class="wrap">
<h2>${esc(ui.contacto)}</h2><p>${esc(ui.contactoP)}</p>
<div class="cta"><a class="btn primary" href="${LINE_URL}" rel="noopener">${esc(ui.line)}</a><a class="btn ghost" href="${wa(ui.waTexto + tema)}" rel="noopener">${esc(ui.wa)}</a></div>
</div></section>`

const pie = (ui) => `<footer><div class="wrap">${esc(ui.pie)} <a href="/">${esc(ui.pieEnlace)}</a></div></footer>
<a class="waflot" href="${wa(ui.waTexto)}" aria-label="WhatsApp" rel="noopener">${SVG_WA}</a>`

const credenciales = (ui) => `<section class="bloque"><div class="wrap"><h2>${esc(ui.cred)}</h2><ul class="cred">${ui.credL.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div></section>`

function bloquesHTML(blocks) {
  return blocks.map((b) => `<section class="bloque"><div class="wrap"><h2>${esc(b.h)}</h2>${b.ps ? b.ps.map((t) => `<p>${esc(t)}</p>`).join('') : ''}${b.ul ? `<ul class="lista">${b.ul.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div></section>`).join('\n')
}

const faqHTML = (ui, faq) => faq?.length ? `<section class="bloque"><div class="wrap"><h2>${esc(ui.preguntas)}</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>` : ''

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
  const tarjetas = lista.length ? `<section class="bloque"><div class="wrap"><h2>${esc(p.hub ? ui.servicios : ui.otros)}</h2><div class="cards">${lista.map((x) => `<a class="card" href="/shuhei/${x.slug}/"><b>${esc(x.h1)}</b><span>${esc(x.desc.split(/[。.]/)[0])}</span></a>`).join('')}</div></div></section>` : ''
  const hero = `<section class="hero"><div class="wrap"><div>
${p.hub ? `<p class="saludo" aria-hidden="true">${saludos(p.lang).map((s) => `<span>${s}</span>`).join('')}</p>` : ''}
<h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>
<div class="cta"><a class="btn primary" href="${LINE_URL}" rel="noopener">${esc(ui.line)}</a><a class="btn ghost" href="#contacto">${esc(ui.contacto.split('.')[0])}</a></div>
</div><figure class="retrato" style="margin:0"><img src="${FOTO}" alt="${p.lang === 'ja' ? 'しゅうへい' : 'Shuhei'}" width="300" height="315" loading="eager"><p>${esc(ui.nombre)} · 日本語 · Français · Español · English</p></figure></div></section>`
  const html = `${head(p)}
<body>
${cabecera(ui, p.lang)}
<main>
${hero}
${bloquesHTML(p.blocks)}
${tarjetas}
${credenciales(ui)}
${faqHTML(ui, p.faq)}
</main>
${contacto(ui, p.h1)}
${pie(ui)}
</body></html>
`
  escribir(p.slug, html)
}

function raiz() {
  const ui = UI.es
  const p = { ...RAIZ, lang: 'es', raiz: true, url: url('') }
  p.jsonld = jsonld(p, ui)
  const html = `${head(p)}
<body>
${cabecera(ui, '')}
<main>
<section id="mundo" aria-label="Shuhei · 日本語 · Français · Español · English"><div class="fija"><canvas aria-hidden="true"></canvas>
<div class="mundo-barra" aria-hidden="true"><i></i></div><div class="pista" aria-hidden="true">scroll ↓</div>
<div class="caps">
<div class="cap on"><div class="wrap" style="padding:0"><p class="et">Shuhei · 語学 · langues · idiomas · languages</p><h1>${esc(p.h1)}</h1><p>${esc(p.lead)}</p></div></div>
${RAIZ.tarjetas.map((t) => `<div class="cap"><div class="wrap" style="padding:0"><p class="et">${esc(t.lang)}</p><h2 lang="${t.lang}">${esc(t.t)}</h2><p lang="${t.lang}">${esc(t.d)}</p><a class="ir" href="${t.href}" hreflang="${t.lang}">${esc(t.t)} →</a></div></div>`).join('\n')}
</div></div></section>
<script src="/shuhei/mundo.js" defer></script>
<section class="hero"><div class="wrap" style="grid-template-columns:1.25fr .75fr"><div>
<p class="saludo" aria-hidden="true">${SALUDOS_ALL.map((s) => `<span>${s}</span>`).join('')}</p>
<p class="lead" style="font-size:1.4rem;color:var(--ink)">${esc(p.h1)}</p><p class="lead">${esc(p.lead)}</p>
<div class="cta"><a class="btn primary" href="${LINE_URL}" rel="noopener">LINE</a><a class="btn ghost" href="${wa(ui.waTexto)}" rel="noopener">WhatsApp</a></div>
</div><figure class="retrato" style="margin:0"><img src="${FOTO}" alt="Shuhei" width="300" height="315" loading="eager"><p>Shuhei · 日本語 · Français · Español · English</p></figure></div></section>
<section class="bloque"><div class="wrap"><h2>Choose your language · 言語を選ぶ</h2><div class="selector">${RAIZ.tarjetas.map((t) => `<a class="card" href="${t.href}" hreflang="${t.lang}" lang="${t.lang}"><b>${esc(t.t)}</b><span>${esc(t.d)}</span></a>`).join('')}</div></div></section>
${credenciales(ui)}
</main>
${contacto(ui, '')}
${pie(ui)}
</body></html>
`
  escribir('', html)
}

mkdirSync(join(root, 'public', 'shuhei', 'foto'), { recursive: true })
const origen = join(root, 'scripts', 'shuhei-foto', 'shuhei.jpg')
if (existsSync(origen)) copyFileSync(origen, join(root, 'public', 'shuhei', 'foto', 'shuhei.jpg'))
raiz()
PAGINAS.forEach(pagina)
// Escena 3D de la portada: three.js empaquetado con esbuild (el despliegue ya lo tiene instalado).
const { build } = await import('esbuild')
await build({ entryPoints: [join(root, 'scripts', 'shuhei-mundo-src.js')], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: join(root, 'public', 'shuhei', 'mundo.js'), logLevel: 'error' })

// Rutas para sitemap y llms.txt (otros scripts las importan).
export const RUTAS = ['', ...PAGINAS.map((p) => p.slug)]
console.log(`shuhei: ${RUTAS.length} páginas en public/shuhei/ (${HOY})`)
