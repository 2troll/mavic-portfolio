#!/usr/bin/env node
// Página de preguntas y respuestas en es/en/ar, con buscador (26-12-2026).
// Textos: scripts/preguntas-datos.mjs. Precios: src/v7 (fuente única).
// Cabecera y pie: los de la web (cabecera-es/en, pie-es/en). Ejecutar: node scripts/preguntas.mjs
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cabeceraEsHTML, cabeceraEsCSS, esc, iconoWa } from './cabecera-es.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
import { cabeceraEnHTML, cabeceraEnCSS, logoEn } from './cabecera-en.mjs'
import { pieEnHTML, pieEnCSS } from './pie-en.mjs'
import { temas } from './preguntas-datos.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
export const RUTAS_PREGUNTAS = { es: '/es/preguntas/', en: '/en/questions/', ar: '/ar/questions/' }

const T = {
  es: { title: 'Guía privado en Japón: preguntas y respuestas | Tony Kansai Guide', h1: 'Preguntas sobre tu guía en Japón',
    desc: 'Precios, pago, reserva, qué ver, niños, comida halal y aeropuerto: respuestas claras sobre tener un guía privado en Kioto, Osaka y todo Japón.',
    busca: 'Busca: precio, niños, lluvia…', nada: 'No la tenemos todavía. Pregúntanos por WhatsApp y te respondemos.', mas: 'Ver más',
    otra: '¿No está tu pregunta?', otraSub: 'Escríbenos y te respondemos normalmente el mismo día.', wa: 'Preguntar por WhatsApp', msg: 'Hola Tony, tengo una pregunta: ', nombre: 'Español', act: 'Actualizado', temas: 'Temas' },
  en: { title: 'Private guide in Japan: questions and answers | Tony Kansai Guide', h1: 'Questions about your guide in Japan',
    desc: 'Prices, payment, booking, what to see, children, halal food and airport: clear answers about having a private guide in Kyoto, Osaka and all Japan.',
    busca: 'Search: price, children, rain…', nada: 'We don’t have that one yet. Ask us on WhatsApp and we will answer.', mas: 'See more',
    otra: 'Is your question missing?', otraSub: 'Write to us. We usually reply the same day.', wa: 'Ask on WhatsApp', msg: 'Hi Tony, I have a question: ', nombre: 'English', act: 'Updated', temas: 'Topics' },
  ar: { title: 'مرشد خاص في اليابان: أسئلة وأجوبة | Tony Kansai Guide', h1: 'أسئلة عن مرشدك في اليابان',
    desc: 'الأسعار والدفع والحجز وماذا نزور والأطفال والطعام الحلال والمطار: إجابات واضحة عن المرشد الخاص في كيوتو وأوساكا وكل اليابان.',
    busca: 'ابحث: السعر، الأطفال، المطر…', nada: 'لا يوجد هذا السؤال بعد. اسألنا عبر واتساب وسنجيبك.', mas: 'المزيد',
    otra: 'لم تجد سؤالك؟', otraSub: 'راسلنا، نرد عادةً في اليوم نفسه.', wa: 'اسأل عبر واتساب', msg: 'السلام عليكم يا طوني، عندي سؤال: ', nombre: 'العربية', act: 'آخر تحديث', temas: 'المواضيع' },
}

async function precios() {
  const { PRECIO } = await import('../src/v7/datosRutas.ts')
  const { TEMPORADAS_PRECIO, filaTemporada } = await import('../src/v7/preciosTemporada.ts')
  const corto2 = Number(readFileSync(join(root, 'src/v7/datosRespuestasNuevas.ts'), 'utf8').match(/export const PRECIO_CORTO = (\d+)/)[1])
  const f = { es: (n) => `¥${String(n).replace(/\B(?=(\d{3})+$)/g, '.')}`, en: (n) => `¥${String(n).replace(/\B(?=(\d{3})+$)/g, ',')}`, ar: (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, ',')} ين` }
  return Object.fromEntries(Object.entries(f).map(([l, y]) => [l, {
    ...Object.fromEntries(TEMPORADAS_PRECIO.map((t) => { const x = filaTemporada(PRECIO, t); return [t.id, { medio: y(x.medio), completo: y(x.completo), lejos: y(x.lejos) }] })),
    corto: [y(20000), y(corto2)], fuji: y(68000), // 1 h y Fuji: mismas cifras que llms.txt y /es/fuji/
  }]))
}

const CSS = `
:root{--pq-fondo:#fff;--pq-caja:#f9e4e9;--pq-tinta:#2b2326;--pq-acento:#9d4569;--pq-boton:#2d684c;--pq-linea:#ecd9df}
html[lang=en]{--pq-caja:#efe9dc;--pq-tinta:#1c2733;--pq-acento:#7d5f1c;--pq-boton:#1f3a5f;--pq-linea:#e2d9c6}
@font-face{font-family:'TK Sans';src:url(/v7/letra/tk-sans-latin.woff2) format('woff2');font-weight:400 800;font-stretch:100% 112%;font-display:swap}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--pq-fondo);color:var(--pq-tinta);font:17px/1.6 'TK Sans',-apple-system,'Segoe UI',sans-serif}
[dir=rtl] body{font-family:-apple-system,'SF Arabic','Geeza Pro','Segoe UI',Tahoma,sans-serif}
.pq{width:min(100% - 32px,800px);margin:0 auto;padding:36px 0 56px}
.pq h1{font-size:clamp(1.9rem,6vw,2.8rem);line-height:1.12;margin:0 0 18px;font-weight:650;letter-spacing:-.02em}[dir=rtl] .pq h1{letter-spacing:0;line-height:1.4}
.pq-busca{display:block;width:100%;min-height:54px;padding:12px 18px;font:inherit;font-size:17px;color:inherit;background:#fff;border:1.5px solid var(--pq-acento);border-radius:14px}
.pq-temas{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 8px}
.pq-temas a{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:999px;background:var(--pq-caja);color:var(--pq-tinta);text-decoration:none;font-size:15px;font-weight:550}
.pq section{scroll-margin-top:84px}.pq h2{font-size:1.35rem;margin:34px 0 8px;font-weight:650}
.pq details{border-top:1px solid var(--pq-linea)}.pq details:last-of-type{border-bottom:1px solid var(--pq-linea)}
.pq summary{display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:56px;padding:12px 0;cursor:pointer;list-style:none}
.pq summary::-webkit-details-marker{display:none}.pq summary::after{content:'+';flex:none;font-size:24px;line-height:1;color:var(--pq-acento)}.pq details[open]>summary::after{content:'–'}
.pq summary h3{font:inherit;font-weight:600;margin:0}.pq details p{margin:0 0 16px;max-width:66ch}
.pq details a{display:inline-flex;align-items:center;min-height:44px;color:var(--pq-acento);font-weight:600}
.pq-nada{padding:20px;border-radius:14px;background:var(--pq-caja)}
.pq-otra{margin-top:40px;padding:26px 22px;border-radius:18px;background:var(--pq-caja)}.pq-otra h2{margin:0 0 6px}.pq-otra p{margin:0 0 16px}
.pq-wa{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:12px 24px;border-radius:12px;background:var(--pq-boton);color:#fff;text-decoration:none;font-weight:650}
.pq-act{font-size:14px;margin:22px 0 0}
.pq a:focus-visible,.pq summary:focus-visible,.pq-busca:focus-visible{outline:3px solid var(--pq-acento);outline-offset:2px}
.pq [hidden]{display:none!important}
.pq-cab-ar{background:#f9e4e9}.pq-cab-ar>div,.pq-pie-ar>div{width:min(100% - 32px,1120px);margin:0 auto;display:flex;flex-wrap:wrap;gap:6px 20px;align-items:center;min-height:64px}
.pq-cab-ar a,.pq-pie-ar a{color:inherit;min-height:44px;display:inline-flex;align-items:center;text-decoration:none}.pq-cab-ar a:first-child{margin-inline-end:auto;font-weight:650}
.pq-pie-ar{background:#f9e4e9;padding:20px 0}
@media (max-width:520px){.pq-wa{width:100%}}
`
// Buscador: sin acentos ni mayúsculas; abre lo que encuentra. Sin JS se ve todo igual.
const JS = `(function(){var b=document.querySelector('.pq-busca');if(!b)return;var n=function(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f\\u064b-\\u0655]/g,'')};
var G=[['lluvia','lluev'],['lloviendo','lluev'],['hijo','nino'],['bebe','nino'],['coste','precio'],['cuesta','precio'],['tarifa','precio'],['pagar','pag'],['cancelacion','cancel'],['kids','child'],['kid','child'],['cost','price'],['raining','rain'],['cancellation','cancel'],['المطر','امطرت'],['مطر','امطرت'],['اطفال','الاطفال'],['الاسعار','السعر']],hay=function(t,w){return /^[a-z0-9]/.test(w)?(' '+t.replace(/[^a-z0-9]+/g,' ')).indexOf(' '+w)>=0:t.indexOf(w)>=0},ok1=function(t,w){return hay(t,w)||G.some(function(g){return g[0]===w.replace(/s$/,'')&&hay(t,g[1])})};
var d=[].slice.call(document.querySelectorAll('.pq details')).map(function(e){var h=e.closest('section').querySelector('h2');return{e:e,p:n(e.textContent),t:n(e.textContent+' '+(h?h.textContent:''))}}),s=[].slice.call(document.querySelectorAll('.pq section')),v=document.querySelector('.pq-nada'),m=document.querySelector('.pq-temas');
b.addEventListener('input',function(){var q=n(b.value).split(/\\s+/).filter(function(x){return x.length>1}),c=0;d.forEach(function(x){var ok=q.every(function(w){return ok1(x.t,w)});x.e.hidden=!ok;x.e.open=ok&&q.length>0&&q.every(function(w){return ok1(x.p,w)});if(ok)c++});
s.forEach(function(x){x.hidden=!x.querySelector('details:not([hidden])')});v.hidden=c>0;m.hidden=q.length>0});
var a=function(){var e=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView()}};a();addEventListener('hashchange',a)})()`

const HOY = new Date().toISOString().slice(0, 10)
function pagina(lang, TT) {
  const t = T[lang], url = BASE + RUTAS_PREGUNTAS[lang], rtl = lang === 'ar'
  const wa = `https://wa.me/34665777507?text=${encodeURIComponent(t.msg)}`
  const todas = TT.flatMap((x) => x.l)
  const idiomas = Object.entries(RUTAS_PREGUNTAS).filter(([l]) => l !== lang).map(([l, ruta]) => ({ lang: l, ruta, texto: T[l].nombre }))
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'FAQPage', '@id': url + '#faq', url, name: t.h1, description: t.desc, inLanguage: lang, isPartOf: { '@id': `${BASE}/#web` },
      mainEntity: todas.map((x) => ({ '@type': 'Question', name: x.q[lang], acceptedAnswer: { '@type': 'Answer', text: x.a[lang], ...(x.r?.[lang] ? { url: BASE + x.r[lang] } : {}) } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: t.h1, item: url }] },
  ] }
  const cab = lang === 'es' ? cabeceraEsHTML({ actual: RUTAS_PREGUNTAS.es, idiomas }) : lang === 'en' ? cabeceraEnHTML({ actual: RUTAS_PREGUNTAS.en, idiomas })
    : `<header class="pq-cab-ar"><div><a href="/ar/">Tony Kansai Guide</a><a href="/ar/prices/">الأسعار</a><a href="/ar/#contacto">تواصل</a></div></header>`
  const pie = lang === 'es' ? pieEsHTML({ idiomas }) : lang === 'en' ? pieEnHTML({ idiomas })
    : `<footer class="pq-pie-ar"><div><a href="/ar/">الرئيسية</a><a href="/ar/#experiencias">الجولات</a><a href="/ar/prices/">الأسعار</a>${idiomas.map((i) => `<a href="${i.ruta}" lang="${i.lang}" hreflang="${i.lang}">${i.texto}</a>`).join('')}</div></footer>`
  let n = 0
  return `<!doctype html>
<html lang="${lang}"${rtl ? ' dir="rtl"' : ''} data-estatica="preguntas">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${Object.entries(RUTAS_PREGUNTAS).map(([l, x]) => `<link rel="alternate" hreflang="${l}" href="${BASE + x}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${BASE + RUTAS_PREGUNTAS.en}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(t.h1)}"><meta property="og:description" content="${esc(t.desc)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>${lang === 'es' ? cabeceraEsCSS + pieEsCSS : lang === 'en' ? cabeceraEnCSS + pieEnCSS : ''}${CSS}</style>
</head>
<body>
${cab}
<main class="pq">
<h1>${esc(t.h1)}</h1>
<input class="pq-busca" type="search" placeholder="${esc(t.busca)}" aria-label="${esc(t.busca)}" autocomplete="off" enterkeyhint="search">
<nav class="pq-temas" aria-label="${esc(t.temas)}">${TT.map((x) => `<a href="#${x.id}">${esc(x.t[lang])}</a>`).join('')}</nav>
<p class="pq-nada" role="status" hidden>${esc(t.nada)}</p>
${TT.map((x) => `<section id="${x.id}"><h2>${esc(x.t[lang])}</h2>${x.l.map((k) => `<details id="p${++n}"><summary><h3>${esc(k.q[lang])}</h3></summary><p>${esc(k.a[lang])}</p>${k.r?.[lang] ? `<p><a href="${k.r[lang]}" aria-label="${esc(t.mas)}: ${esc(k.q[lang])}">${esc(t.mas)} ${rtl ? '←' : '→'}</a></p>` : ''}</details>`).join('')}</section>`).join('\n')}
<div class="pq-otra"><h2>${esc(t.otra)}</h2><p>${esc(t.otraSub)}</p><a class="pq-wa" href="${wa}" target="_blank" rel="noopener">${iconoWa} ${esc(t.wa)}</a></div>
<p class="pq-act">${esc(t.act)}: <time datetime="${HOY}">${HOY}</time></p>
</main>
${pie}
<script>${JS}</script>
</body>
</html>
`
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const TT = temas(await precios())
  for (const x of TT.flatMap((y) => y.l)) for (const l of ['es', 'en', 'ar']) {
    if (!x.q[l] || !x.a[l] || /undefined/.test(x.a[l]) || /[\u0590-\u05ff]/.test(x.q[l] + x.a[l])) throw new Error(`preguntas: falta o sobra algo en «${x.q.es}» (${l})`)
  }
  for (const lang of Object.keys(RUTAS_PREGUNTAS)) {
    const dir = join(root, 'public', RUTAS_PREGUNTAS[lang]); mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), pagina(lang, TT))
  }
  console.log(`✓ preguntas: ${TT.flatMap((x) => x.l).length} por idioma, ${Object.values(RUTAS_PREGUNTAS).join(' ')}`)
}
