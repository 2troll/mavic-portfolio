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
:root{--paper:#fbf8f3;--sheet:#f3eee5;--ink:#1d1b18;--muted:#6a645b;--line:#ddd5c7;--red:#c2331f;--red-d:#a22918;--r:14px;
--serif:"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",ui-serif,Georgia,serif;
--sans:system-ui,-apple-system,"Hiragino Sans","Yu Gothic","Noto Sans JP",Segoe UI,Roboto,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.7 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit}img{max-width:100%;display:block}
.wrap{max-width:1040px;margin:0 auto;padding:0 24px}
header.top{position:sticky;top:0;z-index:5;background:rgba(251,248,243,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
header.top .wrap{display:flex;align-items:center;gap:16px;min-height:60px;justify-content:space-between}
.brand{white-space:nowrap;flex-shrink:0;display:flex;align-items:center;gap:10px;text-decoration:none;font-weight:700;font-family:var(--serif);font-size:1.15rem}
.brand img{width:34px;height:34px;border-radius:50%;object-fit:cover;object-position:top}
nav.lang{display:flex;gap:4px;flex-wrap:wrap}
nav.lang a{padding:6px 10px;border-radius:8px;text-decoration:none;font-size:14px;color:var(--muted)}
nav.lang a[aria-current]{color:var(--ink);background:var(--sheet);font-weight:600}
nav.lang a:hover{color:var(--ink)}
.hero{padding:72px 0 56px}
.hero .wrap{display:grid;grid-template-columns:1.25fr .75fr;gap:56px;align-items:center}
.saludo{font-family:var(--serif);font-size:clamp(2.6rem,7vw,4.6rem);line-height:1.05;color:var(--red);margin:0 0 18px;height:1.15em;position:relative;overflow:hidden}
.saludo span{position:absolute;left:0;top:0;opacity:0;animation:rota 12s infinite}
.saludo span:nth-child(2){animation-delay:3s}.saludo span:nth-child(3){animation-delay:6s}.saludo span:nth-child(4){animation-delay:9s}
@keyframes rota{0%{opacity:0;transform:translateY(40%)}4%,22%{opacity:1;transform:none}26%,100%{opacity:0;transform:translateY(-40%)}}
h1{font-family:var(--serif);font-weight:700;font-size:clamp(1.7rem,3.6vw,2.5rem);line-height:1.25;margin:0 0 18px;letter-spacing:-.01em}
.lead{font-size:1.125rem;color:var(--muted);max-width:60ch;margin:0 0 28px}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 20px;border-radius:12px;text-decoration:none;font-weight:600;border:1px solid var(--ink);transition:background .2s,color .2s}
.btn.primary{background:var(--red);border-color:var(--red);color:#fff}.btn.primary:hover{background:var(--red-d)}
.btn.ghost:hover{background:var(--ink);color:var(--paper)}
.retrato{justify-self:end;width:100%;max-width:300px}
.retrato img{width:100%;aspect-ratio:1/1.05;object-fit:cover;object-position:top;border-radius:var(--r);background:var(--sheet)}
.retrato p{margin:10px 0 0;font-size:14px;color:var(--muted)}
section.bloque{padding:44px 0;border-top:1px solid var(--line)}
section.bloque h2{font-family:var(--serif);font-size:1.5rem;margin:0 0 16px}
section.bloque p{max-width:68ch;margin:0 0 12px}
ul.lista{margin:0;padding:0;list-style:none;display:grid;gap:0;max-width:68ch}
ul.lista li{padding:12px 0 12px 22px;border-bottom:1px solid var(--line);position:relative}
ul.lista li::before{content:"";position:absolute;left:0;top:1.35em;width:8px;height:8px;border-radius:50%;background:var(--red)}
.cred{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;padding:0;margin:0;list-style:none;max-width:760px}
.cred li{background:var(--sheet);border-radius:var(--r);padding:14px 16px;font-size:15.5px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
.card{display:block;padding:18px 18px 20px;border:1px solid var(--line);border-radius:var(--r);text-decoration:none;background:#fff;transition:border-color .2s,transform .2s}
.card:hover{border-color:var(--red);transform:translateY(-2px)}
.card b{display:block;font-family:var(--serif);font-size:1.08rem;line-height:1.35;margin-bottom:6px}
.card span{color:var(--muted);font-size:14.5px;line-height:1.5}
details{border-bottom:1px solid var(--line);max-width:68ch;padding:14px 0}
summary{cursor:pointer;font-weight:600}details p{margin:10px 0 0;color:var(--muted)}
.contacto{background:var(--ink);color:var(--paper);padding:56px 0;margin-top:24px}
.contacto h2{font-family:var(--serif);margin:0 0 12px;font-size:1.7rem}.contacto p{max-width:60ch;color:#cfc8bb;margin:0 0 24px}
.contacto .btn{border-color:var(--paper);color:var(--paper)}.contacto .btn.primary{border-color:var(--red);color:#fff}
.contacto .btn.ghost:hover{background:var(--paper);color:var(--ink)}
footer{padding:28px 0 90px;color:var(--muted);font-size:14px}footer a{color:var(--ink)}
.waflot{position:fixed;right:18px;bottom:18px;z-index:9;width:54px;height:54px;border-radius:50%;background:#1faa59;display:grid;place-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.waflot svg{width:28px;height:28px;fill:#fff}
.selector{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;margin-top:8px}
.selector .card b{font-size:1.5rem}
:focus-visible{outline:3px solid var(--red);outline-offset:2px}
@media (max-width:820px){.hero{padding:40px 0 36px}.hero .wrap{grid-template-columns:1fr;gap:28px}.retrato{justify-self:start;max-width:200px}.cred{grid-template-columns:1fr}header.top .wrap{padding-top:8px;padding-bottom:8px}}
@media (prefers-reduced-motion:reduce){.saludo{height:auto;overflow:visible}.saludo span{position:static;display:inline;opacity:1;animation:none;font-size:.4em;margin-right:.6em}*{transition:none!important}}
`

const SALUDOS = ['こんにちは', 'Bonjour', 'Hola', 'Hello']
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
${p.hub ? `<p class="saludo" aria-hidden="true">${SALUDOS.map((s) => `<span>${s}</span>`).join('')}</p>` : ''}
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
<section class="hero"><div class="wrap" style="grid-template-columns:1.25fr .75fr"><div>
<p class="saludo" aria-hidden="true">${SALUDOS.map((s) => `<span>${s}</span>`).join('')}</p>
<h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>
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

// Rutas para sitemap y llms.txt (otros scripts las importan).
export const RUTAS = ['', ...PAGINAS.map((p) => p.slug)]
console.log(`shuhei: ${RUTAS.length} páginas en public/shuhei/ (${HOY})`)
