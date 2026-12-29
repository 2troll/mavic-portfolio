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
import { SEDE } from '../src/v7/sede.ts'
import { temas } from './preguntas-datos.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
export const RUTAS_PREGUNTAS = { es: '/es/preguntas/', en: '/en/questions/', ar: '/ar/questions/' }

const T = {
  es: { title: 'Guía privado en Japón: preguntas y respuestas | Tony Kansai Guide', h1: 'Preguntas sobre tu guía en Japón',
    desc: 'Precios, pago, reserva, qué ver, niños, comida halal y aeropuerto: respuestas claras sobre tener un guía privado en Kioto, Osaka y todo Japón.',
    busca: 'Escribe tu pregunta', ej: ['Precio', 'Niños', 'Lluvia', 'Aeropuerto', 'Halal'], cuantas: 'respuestas sobre precios, rutas, trenes y comida', una: 'respuesta', varias: 'respuestas', borra: 'Borrar', envia: 'Preguntar esto por WhatsApp', nada: 'No la tenemos todavía. Pregúntanos por WhatsApp y te respondemos.', mas: 'Ver más',
    otra: '¿No está tu pregunta?', otraSub: 'Escríbenos y te respondemos normalmente el mismo día.', wa: 'Preguntar por WhatsApp', msg: 'Hola Tony, tengo una pregunta: ', nombre: 'Español', act: 'Actualizado', temas: 'Temas' },
  en: { title: 'Private guide in Japan: questions and answers | Tony Kansai Guide', h1: 'Questions about your guide in Japan',
    desc: 'Prices, payment, booking, what to see, children, halal food and airport: clear answers about having a private guide in Kyoto, Osaka and all Japan.',
    busca: 'Type your question', ej: ['Price', 'Children', 'Rain', 'Airport', 'Halal'], cuantas: 'answers about prices, routes, trains and food', una: 'answer', varias: 'answers', borra: 'Clear', envia: 'Ask this on WhatsApp', nada: 'We don’t have that one yet. Ask us on WhatsApp and we will answer.', mas: 'See more',
    otra: 'Is your question missing?', otraSub: 'Write to us. We usually reply the same day.', wa: 'Ask on WhatsApp', msg: 'Hi Tony, I have a question: ', nombre: 'English', act: 'Updated', temas: 'Topics' },
  ar: { title: 'مرشد خاص في اليابان: أسئلة وأجوبة | Tony Kansai Guide', h1: 'أسئلة عن مرشدك في اليابان',
    desc: 'الأسعار والدفع والحجز وماذا نزور والأطفال والطعام الحلال والمطار: إجابات واضحة عن المرشد الخاص في كيوتو وأوساكا وكل اليابان.',
    busca: 'اكتب سؤالك', ej: ['السعر', 'الأطفال', 'المطر', 'المطار', 'حلال'], cuantas: 'إجابة عن الأسعار والمسارات والقطارات والطعام', una: 'إجابة', varias: 'إجابة', borra: 'مسح', envia: 'اسأل هذا عبر واتساب', nada: 'لا يوجد هذا السؤال بعد. اسألنا عبر واتساب وسنجيبك.', mas: 'المزيد',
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
.pq{display:block;padding:0}.pq-an{width:min(100% - 40px,1080px);margin:0 auto}
.pq-foto{position:relative;overflow:hidden;background:#1b2434;color:#fff;text-align:center}
.pq-foto>img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover}
.pq-foto::after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;background:rgba(14,20,34,.6)}
.pq-foto>div{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(100% - 40px,760px);min-height:520px;margin:0 auto;padding:64px 0}
.pq h1{font-size:clamp(2.25rem,5.4vw,3.75rem);line-height:1.08;margin:0 0 14px;font-weight:700;letter-spacing:-.025em;text-wrap:balance}[dir=rtl] .pq h1{letter-spacing:0;line-height:1.35}
.pq-sub{margin:0 0 28px;font-size:1.125rem}
.pq-form{position:relative;width:100%;margin:0}
.pq-busca{-webkit-appearance:none;appearance:none;display:block;width:100%;height:64px;margin:0;padding:0 22px;border:0;border-radius:12px;background:#fff;color:#1e2a36;font:inherit;font-size:1.1875rem;text-align:start}
.pq-busca::placeholder{color:#56626e;opacity:1}.pq-busca::-webkit-search-cancel-button{display:none}
.pq-ej{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:16px 0 0}
.pq-ej button{min-height:44px;padding:0 18px;border:1px solid rgba(255,255,255,.75);border-radius:10px;background:none;color:#fff;font:inherit;font-size:1rem;cursor:pointer}
.pq-cuerpo{display:grid;grid-template-columns:230px minmax(0,1fr);gap:0 64px;padding:56px 0 72px}
.pq-temas{position:sticky;top:96px;align-self:start;display:flex;flex-direction:column}
.pq-temas a{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:46px;color:inherit;text-decoration:none;font-size:1rem}
.pq-temas a:hover{text-decoration:underline;text-underline-offset:4px}.pq-temas small{font-size:.9375rem;color:#56626e}
.pq section[id]{scroll-margin-top:88px}.pq section[id]+section[id]{margin-top:52px}
.pq h2{font-size:clamp(1.5rem,2.6vw,2rem);line-height:1.2;margin:0 0 10px;font-weight:650;letter-spacing:-.015em}[dir=rtl] .pq h2{letter-spacing:0;line-height:1.4}
.pq details{border-bottom:1px solid #dfe4e9}
.pq summary{display:flex;justify-content:space-between;align-items:center;gap:18px;min-height:68px;padding:14px 0;cursor:pointer;list-style:none}
.pq summary::-webkit-details-marker{display:none}.pq summary::after{content:'';flex:none;width:9px;height:9px;margin-inline-end:4px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-3px) rotate(45deg)}.pq details[open]>summary::after{transform:translateY(3px) rotate(225deg)}
.pq summary h3{font:inherit;font-size:1.1875rem;font-weight:600;line-height:1.35;margin:0}.pq details p{margin:0 0 14px;max-width:62ch;font-size:1.0625rem}
.pq details a{display:inline-flex;align-items:center;min-height:44px;color:inherit;font-weight:600;text-underline-offset:4px}
.pq-res{grid-column:1/-1;max-width:800px;width:100%;margin:0 auto}.pq-cuenta{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 8px;font-size:1.125rem;font-weight:600}
.pq-cuenta button{min-height:44px;padding:0 6px;border:0;background:none;color:inherit;font:inherit;font-size:1rem;font-weight:400;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.pq-nada{margin:28px 0 0;font-size:1.0625rem}.pq-nada p{margin:0 0 16px}
.pq-otra>div{min-height:460px}.pq-otra h2{font-size:clamp(2rem,4.6vw,3rem);margin:0 0 10px}.pq-otra p{margin:0 0 26px;font-size:1.125rem}
.pq-wa{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 28px;border-radius:10px;background:#1e2a36;color:#fff;text-decoration:none;font-weight:600}.pq-otra .pq-wa{background:#fff;color:#1e2a36}
.pq .pq-act{margin:20px 0 0;font-size:.9375rem}
.pq :is(a,summary,button):focus-visible{outline:3px solid #1e2a36;outline-offset:2px}.pq-foto :is(a,button,input):focus-visible{outline:3px solid #fff;outline-offset:3px}
.pq [hidden]{display:none!important}
@media (max-width:859px){.pq-foto>div{min-height:460px;padding:48px 0}.pq-cuerpo{display:block;padding:24px 0 56px}
.pq-temas{position:static;flex-direction:row;gap:8px;margin:0 -20px 32px;padding:2px 20px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.pq-temas::-webkit-scrollbar{display:none}
.pq-temas a{flex:none;padding:0 16px;border:1px solid #c9d0d8;border-radius:10px}.pq-temas small{display:none}}
.pq-cab-ar{background:#f9e4e9}.pq-cab-ar>div,.pq-pie-ar>div{width:min(100% - 32px,1120px);margin:0 auto;display:flex;flex-wrap:wrap;gap:6px 20px;align-items:center;min-height:64px}
.pq-cab-ar a,.pq-pie-ar a{color:inherit;min-height:44px;display:inline-flex;align-items:center;text-decoration:none}.pq-cab-ar a:first-child{margin-inline-end:auto;font-weight:650}
.pq-pie-ar{background:#f9e4e9;padding:20px 0}
@media (max-width:520px){.pq-wa{width:100%}}
`
// Buscador: entiende frases («cuánto cuesta ir con mi hijo»). Quita palabras vacías, acentos y
// terminaciones, puntúa (la pregunta pesa más que la respuesta) y pone la mejor primero, abierta.
// Sin JS se ve todo igual. ?q= y #pN funcionan al llegar desde otra página.
const JS = `(function(){var b=document.querySelector('.pq-busca');if(!b)return;var $=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))};
var n=function(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f\\u064b-\\u0655]/g,'').replace(/[^a-z0-9\\u0621-\\u064a]+/g,' ').trim()};
var V=' el la los las un una unos de del a al en y o u que se es son con por para mi mis tu tus me te nos hay si no lo le su sus como cual cuando donde puedo puede podemos quiero hacer hace ir voy vamos the an of to in on and or is are do does i we you my our your it can with for how what when where which there be if at from go want bring need necesito necesitamos llevar هل في من الى على عن ما ماذا كيف متى اين مع او انا نحن يمكن يمكنني هناك ',G=[['peopl','person'],['lluvi','lluev','llover','lloviend'],['hij','nin','beb','famil','peque'],['cost','cuest','preci','tarif','val','cuant','dinero'],['pag','efectiv','tarjet'],['cancel','anul'],['kid','child','babi','famil','son','daughter'],['cost','pric','much','fee','expens'],['pay','cash','card'],['rain','weather','wet'],['musulm','halal','rez','mezquit'],['muslim','halal','pray','mosque'],['abuel','mayor','movilid','silla','rued'],['grandp','elder','senior','wheel','mobil'],['comid','comer','restaur','cen'],['food','eat','restaur','meal'],['equipaj','malet'],['luggag','bag','suitc'],['cerez','sakur','flor'],['cherry','sakur','bloom'],['مطر','امطر'],['طفل','اطفال','اولاد'],['سعر','اسعار','تكلف','كم'],['دفع','ادفع','تدفع','نقد'],['صلا','مسجد'],['حقائب','امتع','حقيب']];
var R=function(w){if(/[\\u0621-\\u064a]/.test(w))return w.replace(/^(وال|بال|لل|ال)/,'').replace(/(ة|ه|ات|ين)$/,'');return w.length>6?w.slice(0,-2):w.length>4?w.replace(/(es|s|a|o|e)$/,''):w.replace(/s$/,'')};
var F=function(q){return n(q).split(' ').filter(function(w){return w.length>1&&V.indexOf(' '+w+' ')<0}).map(function(w){var r=R(w),o=[r];if(r.length>2)G.forEach(function(g){if(g.some(function(x){return w.indexOf(x)===0||r===x}))o=o.concat(g)});return o})};
var H=function(t,o){return o.some(function(x){return /[\\u0621-\\u064a]/.test(x)?t.indexOf(x)>=0:(' '+t).indexOf(' '+x)>=0})};
var D=A('.pq section[id] details').map(function(e){return{e:e,c:e.parentNode,q:n(e.querySelector('h3').textContent),t:n(e.textContent)}}),S=A('.pq section[id]'),T=$('.pq-temas'),X=$('.pq-res'),L=$('.pq-lista'),C=$('.pq-cuenta span'),N=$('.pq-nada'),W=$('.pq-nada a'),I=$('.pq-indice');
var P=function(){var f=F(b.value),on=f.length>0;D.forEach(function(d){d.e.open=false;d.c.appendChild(d.e)});I.hidden=on;T.hidden=on;X.hidden=!on;if(!on)return;
var r=D.map(function(d,i){var s=0,k=0;f.forEach(function(o){var a=H(d.q,o),c=H(d.t,o);if(a)s+=3;if(c){s+=1;k++}});return{d:d,s:s,k:k,i:i}}).filter(function(x){return x.k>0});var z=r.filter(function(x){return x.k>=Math.ceil(f.length*.6)});r=(z.length?z:r.filter(function(x){return x.s>x.k})).sort(function(a,c){return c.k-a.k||c.s-a.s||a.d.q.length-c.d.q.length||a.i-c.i}).slice(0,12);
r.forEach(function(x,i){x.d.e.open=i===0;L.appendChild(x.d.e)});C.textContent=r.length+' '+(r.length===1?C.dataset.una:C.dataset.varias);N.firstElementChild.hidden=r.length>0;W.href=W.dataset.wa+encodeURIComponent(W.dataset.msg+b.value.trim())};
b.addEventListener('input',P);$('.pq-form').addEventListener('submit',function(e){e.preventDefault();P();b.blur();if(!X.hidden)X.scrollIntoView()});
A('.pq-ej button').forEach(function(x){x.addEventListener('click',function(){b.value=x.textContent;P();X.scrollIntoView()})});$('.pq-cuenta button').addEventListener('click',function(){b.value='';P();b.focus()});
var q=new URLSearchParams(location.search).get('q');if(q){b.value=q;P()}
var a=function(){var e=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView()}};a();addEventListener('hashchange',a)})()`

const FOTO = (f, prioridad) => `<img src="/v8/zonas/${f}-900.webp" srcset="/v8/zonas/${f}-600.webp 600w, /v8/zonas/${f}-900.webp 900w, /v8/zonas/${f}.webp 1800w" sizes="(max-width: 759px) 75vw, 100vw" alt="" decoding="async"${prioridad ? ' fetchpriority="high"' : ' loading="lazy"'}>`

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
    : `<footer class="pq-pie-ar"><div><a href="/ar/">الرئيسية</a><a href="/ar/#experiencias">الجولات</a><a href="/ar/prices/">الأسعار</a>${idiomas.map((i) => `<a href="${i.ruta}" lang="${i.lang}" hreflang="${i.lang}">${i.texto}</a>`).join('')}<span>© Tony Kansai Guide · ${SEDE.ar}</span></div></footer>`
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
<div class="pq-foto">${FOTO('osaka-umeda', true)}<div>
<h1>${esc(t.h1)}</h1>
<p class="pq-sub">${todas.length} ${esc(t.cuantas)}</p>
<form class="pq-form" role="search" action="${RUTAS_PREGUNTAS[lang]}"><input class="pq-busca" type="search" name="q" placeholder="${esc(t.busca)}" aria-label="${esc(t.busca)}" autocomplete="off" enterkeyhint="search"></form>
<p class="pq-ej">${t.ej.map((x) => `<button type="button">${esc(x)}</button>`).join('')}</p>
</div></div>
<div class="pq-an pq-cuerpo">
<div class="pq-res" hidden><p class="pq-cuenta" role="status"><span data-una="${esc(t.una)}" data-varias="${esc(t.varias)}"></span><button type="button">${esc(t.borra)}</button></p>
<div class="pq-lista"></div>
<div class="pq-nada"><p>${esc(t.nada)}</p><a class="pq-wa" href="${wa}" data-wa="https://wa.me/34665777507?text=" data-msg="${esc(t.msg)}" target="_blank" rel="noopener">${iconoWa} ${esc(t.envia)}</a></div></div>
<nav class="pq-temas" aria-label="${esc(t.temas)}">${TT.map((x) => `<a href="#${x.id}">${esc(x.t[lang])} <small>${x.l.length}</small></a>`).join('')}</nav>
<div class="pq-indice">
${TT.map((x) => `<section id="${x.id}"><h2>${esc(x.t[lang])}</h2>${x.l.map((k) => `<details id="p${++n}"><summary><h3>${esc(k.q[lang])}</h3></summary><p>${esc(k.a[lang])}</p>${k.r?.[lang] ? `<p><a href="${k.r[lang]}" aria-label="${esc(t.mas)}: ${esc(k.q[lang])}">${esc(t.mas)}</a></p>` : ''}</details>`).join('')}</section>`).join('\n')}
</div>
</div>
<div class="pq-foto pq-otra">${FOTO('osaka-nakanoshima')}<div><h2>${esc(t.otra)}</h2><p>${esc(t.otraSub)}</p><a class="pq-wa" href="${wa}" target="_blank" rel="noopener">${iconoWa} ${esc(t.wa)}</a><p class="pq-act">${esc(t.act)}: <time datetime="${HOY}">${HOY}</time></p></div></div>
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
