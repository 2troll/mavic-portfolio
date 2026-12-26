// Portada de Ferhat (/tr/). Pedido de Tony el 6-12-2026: página limpia, japonesa,
// con sakura y con lo mínimo para el cliente: escribir a Ferhat y leer las
// opiniones. Estilo «editorial» del repositorio taste-skill (minimalist-skill):
// papel claro, serif grande, una sola foto fuerte y nada de adornos.
// El resto de páginas turcas sigue enlazado en el pie.
// Ferhat no tiene lista de precios: el precio se da solo por WhatsApp.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.43c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.76 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43l-.48-.01Z"/></svg>'

const CSS = `
:root{--papel:#f7f5f0;--blanco:#fdfcf9;--tinta:#1d1b19;--gris:#6f6b65;--linea:#e4e0d8;--beni:#b3262f;--sakura:#f6e4e4;
--serif:'Newsreader',Georgia,serif;--sans:'Geist',system-ui,-apple-system,'Segoe UI',sans-serif;--mincho:'Shippori Mincho',serif}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--papel);color:var(--tinta);font:17px/1.6 var(--sans);overflow-x:clip}
a{color:inherit}
a:focus-visible{outline:2px solid var(--beni);outline-offset:3px}
img{display:block;max-width:100%;height:auto}
.kap{width:min(1180px,100% - 2*clamp(20px,5vw,56px));margin-inline:auto}
.cab{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:22px;font-size:15px}
.cab a{text-decoration:none}
.marca{white-space:nowrap;display:flex;align-items:center;gap:12px;font-weight:600}
.hanko{display:grid;place-items:center;width:30px;height:30px;border-radius:5px;background:var(--beni);color:#fff;font:600 16px/1 var(--mincho)}
.cab nav{display:flex;gap:clamp(16px,3vw,32px);color:var(--gris)}
.cab nav a:hover{color:var(--tinta)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 26px;border-radius:6px;background:var(--tinta);color:#fff;font-weight:600;font-size:16px;text-decoration:none;transition:background .2s,transform .2s}
.btn:hover{background:#3a3633}
.btn:active{transform:scale(.98)}
.btn svg{width:20px;height:20px;flex:none}
.giris{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(28px,5vw,80px);align-items:end;padding-block:clamp(24px,5vw,64px) clamp(72px,10vw,140px)}
.giris-metin{position:relative;padding-bottom:6px}
.foto{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(14px,1.6vw,22px);align-items:start}
.tate{margin:0;writing-mode:vertical-rl;font:500 clamp(15px,1.3vw,18px)/1 var(--mincho);letter-spacing:.5em;color:var(--beni)}
h1{margin:0 0 28px;font:400 clamp(46px,6.6vw,96px)/1.02 var(--serif);letter-spacing:-.035em;max-width:9.5em;text-wrap:balance}
.giris p{margin:0 0 32px;max-width:27em;font-size:clamp(17px,1.4vw,19px);color:#45413d}
.not{margin:16px 0 0!important;font-size:14px!important;color:var(--gris)!important}
.giris figure{margin:0}
.giris figure img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:46% 50%;border-radius:4px}
figcaption{margin-top:10px;font-size:13px;color:var(--gris)}
.bolum{padding-block:clamp(72px,10vw,130px);border-top:1px solid var(--linea)}
.bolum-bas{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:clamp(24px,5vw,80px);margin-bottom:clamp(36px,5vw,64px)}
h2{margin:0;font:400 clamp(34px,4.4vw,60px)/1.05 var(--serif);letter-spacing:-.03em;text-wrap:balance}
.puan{display:flex;align-items:baseline;gap:18px;flex-wrap:wrap}
.puan strong{font:400 clamp(64px,8vw,112px)/.9 var(--serif);letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.puan span{color:var(--gris);font-size:16px;max-width:16em}
.yorumlar{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,5vw,80px)}
.yorumlar li{padding-block:32px;border-top:1px solid var(--linea);display:flex;flex-direction:column;gap:16px}
.yorumlar p{margin:0}
.yorumlar .yildizlar{color:var(--beni);letter-spacing:.18em;font-size:15px}
.yorumlar li>p:nth-child(2){font:400 clamp(20px,1.75vw,24px)/1.45 var(--serif);letter-spacing:-.01em}
.yorumlar .kaynak{font-size:14px;color:var(--gris)}
.yorumlar img{border-radius:4px;max-height:280px;width:auto}
.yaz{display:inline-block;margin-top:36px;font-size:15px;color:var(--gris)}
.yaz:hover{color:var(--tinta)}
.rehber{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:clamp(28px,5vw,80px);align-items:center}
.rehber img{width:100%;max-width:440px;aspect-ratio:1;object-fit:cover;border-radius:4px}
.rehber p{margin:0 0 1em;max-width:32em;color:#45413d}
.rehber h2{margin-bottom:24px}
.son{text-align:center;background:var(--blanco)}
.son h2{font-size:clamp(40px,6vw,84px);margin-bottom:20px}
.son p{margin:0 auto 32px;color:var(--gris);max-width:28em}
.son .tel{display:block;margin-top:18px;font-size:15px;color:var(--gris);text-decoration:none;font-variant-numeric:tabular-nums}
/* Pie en el estilo del de NAWA: tinta, columnas y la marca grabada al final. */
.pie{background:#171513;color:#bdb6aa;padding-top:clamp(64px,8vw,104px);font-size:15px;overflow:clip}
.pie a{color:#ece6dc;text-decoration:none;transition:color .2s}
.pie a:hover,.pie a[aria-current]{color:#f2b8c6}
.pie-imza{display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px}
.pie-logo{position:relative;width:220px;height:220px}
/* CircularText de React Bits (MIT + Commons Clause, David Haz): su CSS, para la isla de pie-marca.js */
.circular-text{position:relative;margin:0 auto;border-radius:50%;text-align:center;cursor:grab;font-family:var(--sans)}
.circular-text__tilt,.circular-text__plane,.circular-text__ring{position:absolute;inset:0}
.circular-text__tilt{transform-style:preserve-3d}
.circular-text__plane{transition:transform .7s cubic-bezier(.22,1,.36,1)}
.circular-text__letter{position:absolute;inset:0;display:inline-block;white-space:pre}
.circular-text[data-settled] .circular-text__letter{transition:transform .5s cubic-bezier(0,0,0,1)}
.circular-text__line{position:absolute;inset:1.3em;border:0 solid currentColor;border-radius:50%;pointer-events:none;transition:opacity .4s ease}
.circular-text__center{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.pie-marka{font:400 clamp(30px,3vw,42px)/1.1 var(--serif);letter-spacing:-.02em}
.pie-imza p{margin:0;font-size:14px;color:#8f887d;letter-spacing:.02em}
.pie-rotulo{position:relative;margin:clamp(20px,3vw,36px) 0 calc(-1 * clamp(18px,3.4vw,52px));font:400 clamp(44px,10.4vw,168px)/.86 var(--serif);letter-spacing:-.045em;text-align:center;white-space:nowrap;color:transparent;background:linear-gradient(to bottom,rgba(236,230,220,.2),rgba(236,230,220,.03) 80%);-webkit-background-clip:text;background-clip:text;user-select:none;pointer-events:none}
.pie-rotulo::after{content:attr(data-texto);position:absolute;inset:0;color:transparent;background:linear-gradient(100deg,#f2b8c6,#ffe7c9 42%,#e2775f 76%,#f2b8c6);-webkit-background-clip:text;background-clip:text;-webkit-mask-image:radial-gradient(clamp(160px,24vw,340px) circle at var(--rx,50%) var(--ry,50%),#000 0%,#000 25%,rgba(0,0,0,.45) 55%,transparent 80%);mask-image:radial-gradient(clamp(160px,24vw,340px) circle at var(--rx,50%) var(--ry,50%),#000 0%,#000 25%,rgba(0,0,0,.45) 55%,transparent 80%);opacity:0;transition:opacity .6s}
@media (prefers-reduced-motion:no-preference){
 .pie-rotulo[data-foco]::after{opacity:1}
 @media (hover:none),(pointer:coarse){.pie[data-visto="si"] .pie-rotulo::after{opacity:.8;animation:pie-foco 9s ease-in-out infinite alternate}}
 .js .pie[data-visto="no"] .pie-imza>*{opacity:0;transform:translateY(14px)}
 .pie[data-visto="si"] .pie-imza>*{transition:opacity .7s ease,transform .9s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--i,0)*120ms)}
}
@keyframes pie-foco{0%{--rx:15%;--ry:40%}50%{--rx:60%;--ry:70%}100%{--rx:88%;--ry:35%}}
@property --rx{syntax:'<percentage>';inherits:true;initial-value:50%}
@property --ry{syntax:'<percentage>';inherits:true;initial-value:50%}
.alt-bar{display:none}
.ozet{padding-bottom:clamp(56px,8vw,110px)}
.ozet p{margin:0;max-width:30em;font:400 clamp(22px,2.3vw,32px)/1.4 var(--serif);letter-spacing:-.015em;color:#2b2825;text-wrap:pretty}
.ozet strong{font-weight:400;color:var(--beni)}
.not-bas{margin:14px 0 0;color:var(--gris);max-width:40em}
.tablo{border-top:1px solid var(--tinta);overflow-x:auto}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th,td{padding:18px 10px;text-align:end;border-bottom:1px solid var(--linea);white-space:nowrap}
th:first-child{text-align:start;padding-inline-start:0;white-space:normal}
thead th{font-weight:400;font-size:14px;color:var(--gris);vertical-align:bottom}
thead small,tbody small{display:block;font-size:13px;color:var(--gris);font-weight:400;margin-top:2px}
tbody th{font-weight:600}
tbody td{font:400 21px/1 var(--serif)}
.hoy{color:var(--beni)}
.dahil{margin:22px 0 0;max-width:62em;font-size:15px;color:var(--gris)}
.bilgi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,5vw,80px);margin:0}
.bilgi div{padding-block:22px;border-top:1px solid var(--linea)}
.bilgi dt{font-weight:600;margin-bottom:6px}
.bilgi dd{margin:0;color:#45413d}
.ertugrul{background:var(--sakura)}
.ertugrul .bolum-bas p{margin:0 0 1em;max-width:36em;color:#3a3633;font-size:clamp(17px,1.35vw,19px)}
.ertugrul .bolum-bas .yil{font:400 clamp(64px,9vw,128px)/.9 var(--serif);letter-spacing:-.04em;color:var(--beni);margin:0 0 18px}
.ertugrul ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,44px)}
.ertugrul li{border-top:1px solid rgba(29,27,25,.18);padding-top:16px;color:#3a3633}
.ertugrul li strong{display:block;color:var(--tinta);margin-bottom:6px}
.sehir-bol{padding-bottom:clamp(56px,8vw,100px)}
.serit{list-style:none;margin:0;padding:0 max(clamp(20px,5vw,56px),calc((100vw - 1180px)/2)) 12px;display:flex;gap:clamp(16px,2vw,28px);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:max(clamp(20px,5vw,56px),calc((100vw - 1180px)/2));scrollbar-width:none;-webkit-overflow-scrolling:touch}
.serit::-webkit-scrollbar{display:none}
.sehir{flex:0 0 clamp(270px,30vw,400px);scroll-snap-align:start}
.sehir a{display:block;text-decoration:none}
.sehir-foto{position:relative;overflow:hidden;border-radius:4px;aspect-ratio:4/5;background:var(--linea)}
.sehir-foto img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.16,1,.3,1)}
.sehir a:hover .sehir-foto img{transform:scale(1.04)}
.kanji{position:absolute;top:16px;right:14px;left:auto;writing-mode:vertical-rl;font:600 clamp(26px,2.6vw,34px)/1 var(--mincho);letter-spacing:.12em;color:#fff;text-shadow:0 1px 12px rgba(0,0,0,.45)}
.sehir h3{margin:18px 0 6px;font:400 clamp(28px,2.6vw,36px)/1.05 var(--serif);letter-spacing:-.02em}
.sehir p{margin:0 0 8px;color:#45413d;font-size:16px}
.sehir .sure{font-size:14px;color:var(--gris)}
.oklar{display:flex;gap:10px;margin-top:22px}
.oklar button{width:48px;height:48px;border:1px solid var(--linea);border-radius:6px;background:var(--blanco);color:var(--tinta);font:400 20px/1 var(--sans);cursor:pointer;transition:background .2s}
.oklar button:hover{background:#fff}
.oklar button:active{transform:scale(.97)}
.sehir small{display:block;margin-top:8px;font-size:11.5px;color:var(--gris)}
.sehir small a{color:inherit}
.sehirler{margin-top:26px;color:var(--gris);font-size:15px}
.js .belir{opacity:0;transform:translateY(12px);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .6s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--i,0)*80ms)}
.js .belir.gorundu{opacity:1;transform:none}
@media (max-width:860px){
 body{font-size:16px}
 .cab nav a.ikincil{display:none}
 .giris{grid-template-columns:1fr;gap:36px;padding-top:12px}
 .tate{display:none}
 .foto{display:block}
 .cab nav a[href^="https"]{display:none}
 h1{margin-bottom:20px}
 .giris p{margin-bottom:24px}
 .btn{width:100%}
 .giris figure img{aspect-ratio:4/3}
 .bolum-bas,.rehber,.yorumlar,.bilgi,.ertugrul ul{grid-template-columns:1fr}
 .tablo{overflow:visible}
 table,tbody,tr,th,td{display:block}
 thead{display:none}
 tbody tr{display:grid;grid-template-columns:1fr 1fr;column-gap:16px;padding:20px 0;border-bottom:1px solid var(--linea)}
 tbody th{grid-column:1/-1;border:0;padding:0 0 10px;font-size:17px}
 tbody td{border:0;padding:8px 0;text-align:start;font-size:22px}
 tbody td::before{content:attr(data-l);display:block;font:400 13px/1.4 var(--sans);color:var(--gris);margin-bottom:4px}
 .hoy::before{color:var(--beni)!important}
 .sehir{flex-basis:82vw}
 .oklar{display:none}
 .puan strong{font-size:64px}
 .rehber img{max-width:none;aspect-ratio:1/1;object-position:50% 30%}
 .alt-bar{display:flex;position:fixed;z-index:9;inset:auto 12px 12px;transform:translateY(140%);transition:transform .3s}
 .alt-bar.acik{transform:none}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.belir,.js .belir{opacity:1;transform:none;transition:none}.btn,.alt-bar{transition:none}}
`

export function portadaFerhat({ BASE, url, baslik, aciklama, jsonld, WA_GENEL, WA_VISIBLE, YORUMLAR, ORTALAMA, yorumKarti, sehirler, digerleri, PRECIOS, sehirKartlari }) {
  const btn = (sinif = 'btn') => `<a class="${sinif}" href="${WA_GENEL}">${ICONO_WA}WhatsApp'tan Ferhat'a yaz</a>`
  const enlaces = (lista) => lista.map(([t, h, lang]) => `<a href="${h}"${lang ? ` lang="${lang}" hreflang="${lang}"` : ''}>${t}</a>`).join(' · ')
  const yen = (n) => `${n.toLocaleString('tr-TR')}\u00a0¥`
  const ORDEN = ['otono', 'invierno', 'sakura', 'normal']
  const SEZON = { otono: ['Sonbahar', '15 Eki – 12 Ara'], invierno: ['Kış', '13 Ara – 28 Şub'], sakura: ['Sakura', '1 Mar – 30 Nis'], normal: ['Yılın geri kalanı', '1 May – 14 Eki'] }
  const sezon = (id) => PRECIOS.seasons.find((x) => x.id === id) ?? (() => { throw new Error(`turkce-portada: falta la temporada ${id} en prices.json`) })()
  const fiyat = (id, k) => sezon(id).prices_jpy[k] ?? PRECIOS.base_prices_jpy[k]
  const enAz = (k) => Math.min(...ORDEN.map((id) => fiyat(id, k)))
  const satir = (k, ad, alt, den = false) => `<tr><th scope="row">${ad}<small>${alt}</small></th>${ORDEN.map((id) => `<td data-t="${id}" data-l="${SEZON[id][0]}">${yen(fiyat(id, k))}${den ? "'den" : ''}</td>`).join('')}</tr>`
  const sirali = [...YORUMLAR].sort((a, b) => b.stars - a.stars)
  return `<!doctype html>
<html lang="tr" data-estatica="turkce">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(baslik)}</title>
<meta name="description" content="${esc(aciklama)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="tr" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(baslik)}">
<meta property="og:description" content="${esc(aciklama)}">
<meta property="og:image" content="${BASE}/tr/foto/heian-sakura-1800.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f7f5f0">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" as="image" href="/tr/foto/heian-sakura-900.webp" imagesrcset="/tr/foto/heian-sakura-600.webp 600w, /tr/foto/heian-sakura-900.webp 900w, /tr/foto/heian-sakura-1800.webp 1800w" imagesizes="(max-width:860px) 100vw, 54vw" fetchpriority="high">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nabla&family=Tilt+Neon&family=Tilt+Warp&family=Newsreader:opsz,wght@6..72,400&family=Geist:wght@400;600&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600&display=swap&text=${encodeURIComponent('京都大阪奈良神戸姫路・桜')}" rel="stylesheet">
<script>document.documentElement.classList.add('js')</script>
<style>${CSS}
/* Tema Nabla completo (Tony, 6-12-2026: «TK en 3D de color», «ferhat»; luego «todo de ese mismo
   theme, total»). Noche cálida, titulares y cifras en Nabla (3D isométrico), el resto en Tilt Neon,
   y cajas y botones con el mismo relieve que las letras. Solo aspecto: el texto no cambia. */
:root{--papel:#171310;--blanco:#201a15;--tinta:#fbe9cf;--gris:#cdb79a;--linea:rgba(255,200,120,.2);--beni:#ff9a3c;--sakura:#231b14;--sans:'Tilt Neon',Geist,system-ui,sans-serif;--serif:'Tilt Warp',Geist,serif;--relieve:1px 1px 0 #ff9a3c,2px 2px 0 #f2762e,3px 3px 0 #e0592a,4px 4px 0 #c43f27,5px 5px 0 #9e2c22,6px 6px 0 #6e1f1b;color-scheme:dark}
body{background:var(--papel);color:var(--tinta);font-family:'Tilt Neon',Geist,sans-serif}
body *:not(svg):not(svg *){font-family:'Tilt Neon',Geist,sans-serif}
h1,.puan b,.puan strong,.ertugrul .yil,.tablo td b{font-family:Nabla,'Tilt Warp',serif!important;font-weight:400!important;letter-spacing:0!important}
h1{font-size:clamp(46px,6.4vw,92px)!important;line-height:1.02!important}
h2{font-size:clamp(36px,4.6vw,64px)!important;line-height:1.05!important}
h3,.btn,.cab nav a,.not-bas,.bolum-bas p,th,small,.sure{font-family:'Tilt Warp',Geist,sans-serif!important;font-weight:400!important}
.hanko{font-size:0!important;background:none!important;width:auto!important;height:auto!important}
.hanko::before{content:'TK';font:400 28px/1 'Tilt Warp',sans-serif;color:#ffd36b;text-shadow:1px 1px 0 #ff9a3c,2px 2px 0 #e0592a,3px 3px 0 #9e2c22}
.cab{background:rgba(23,19,16,.86)!important;border-color:var(--linea)!important}
a{color:#ffc278}
.btn{background:#ffd36b!important;color:#2a1608!important;border-radius:10px!important;box-shadow:var(--relieve)!important;transform:translate(-3px,-3px);transition:transform .15s,box-shadow .15s}
.btn:hover{transform:translate(-1px,-1px);box-shadow:1px 1px 0 #ff9a3c,2px 2px 0 #e0592a,3px 3px 0 #9e2c22!important}
.ozet p{color:var(--tinta)!important}.ozet strong{color:#ffd36b!important}
.yorumlar>*,.tablo,.bilgi>div,.foto,.rehber img,.dahil{background:var(--blanco)!important;border:2px solid #ff9a3c!important;border-radius:12px!important;box-shadow:var(--relieve)!important;transform:translate(-3px,-3px)}
.yorumlar>*,.bilgi>div,.dahil{padding:18px!important}
.yorumlar{gap:28px!important}
@media(max-width:760px){ul.yorumlar:not(.todas){display:flex!important;overflow-x:auto;gap:12px!important;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;align-items:stretch;padding:4px 4px 12px!important}ul.yorumlar:not(.todas)>li{flex:0 0 84%;max-width:84%;scroll-snap-align:start;box-sizing:border-box;opacity:1!important}}
.tablo{padding:6px 10px}
.tablo th,.tablo td{border-color:var(--linea)!important}
.hoy{color:#ffd36b!important}.hoy::before{color:#ffd36b!important}
.ertugrul{background:radial-gradient(80% 70% at 80% 0%,rgba(255,154,60,.16),transparent 60%),#1d1712!important}
.sehir-foto,.foto img{border-radius:10px!important}
.kanji{text-shadow:var(--relieve)!important}
.tate{color:#ffd36b!important}
.alt-bar{background:#ffd36b!important;color:#2a1608!important}
main p,main dd,main li,main blockquote{color:var(--tinta)}
.not,.not-bas,small,.sure,.bolum-bas p{color:var(--gris)!important}
.ozet p{font-family:'Tilt Warp',sans-serif!important}
main dd,main dt,.giris p,.giris-metin p,.sehir p,.rehber p{color:var(--tinta)!important;opacity:1!important}
main dd,.sehir p{color:var(--gris)!important}
.pie-logo{width:auto;height:auto}
.pie-logo::before{content:'TK';display:block;font:400 clamp(96px,13vw,160px)/1 'Tilt Warp',sans-serif;color:#ffd36b;text-shadow:var(--relieve),7px 7px 0 #4a1512,8px 8px 0 #4a1512}
.pie-rotulo{color:inherit;background:none;-webkit-background-clip:border-box;background-clip:border-box;font-size:clamp(38px,8.6vw,140px);line-height:1;margin-bottom:0;padding-bottom:clamp(24px,4vw,48px)}
.pie-rotulo::after{display:none}
/* Revisión 7-12 («todo colapsado»): en Nabla la K se lee como H («Hansai», «Hyoto») y la ı/i se
   confunden, así que Nabla queda solo para h1, cifras y logo TK; el resto de titulares va en
   Tilt Warp con el mismo relieve escalonado. Cajas con aire entre ellas para que el relieve no
   pise a la siguiente, y nada de letra de lectura por debajo de 15 px. */
h2,.sehir h3,.pie-marka,.pie-rotulo{font-family:'Tilt Warp',Geist,sans-serif!important;font-weight:400!important;letter-spacing:0!important;color:#ffd36b!important;text-shadow:1px 1px 0 #ff9a3c,2px 2px 0 #f2762e,3px 3px 0 #c43f27,4px 4px 0 #6e1f1b}
h2{font-size:clamp(32px,4vw,54px)!important;line-height:1.12!important}
.son h2{font-size:clamp(36px,5vw,68px)!important}
.sehir h3{font-size:clamp(26px,2.4vw,32px)!important;margin:16px 4px 8px!important}
.pie-marka{font-size:clamp(26px,3vw,38px)!important}
.pie-rotulo{-webkit-text-fill-color:#ffd36b;text-shadow:2px 2px 0 #ff9a3c,4px 4px 0 #e0592a,6px 6px 0 #9e2c22;font-size:clamp(34px,8vw,124px)!important;white-space:normal;line-height:1.05!important;padding-inline:16px}
.foto{padding:10px}
.foto .tate{padding-top:4px}
.sehir>a{display:block;padding:10px 10px 16px;background:var(--blanco)!important;border:2px solid #ff9a3c!important;border-radius:12px!important;box-shadow:var(--relieve)!important;transform:translate(-3px,-3px)}
.sehir small a{all:unset;display:inline;color:var(--gris);text-decoration:underline;cursor:pointer}
.sehir small{font-size:13px;margin-top:14px;padding-inline:4px;line-height:1.5}
.sehir p{padding-inline:4px}
.serit{padding-top:6px;padding-bottom:20px}
.bilgi{row-gap:22px!important;column-gap:clamp(24px,4vw,48px)!important}
.bilgi>div{border-top:2px solid #ff9a3c!important}
.yorumlar{row-gap:30px!important}
.ertugrul li{color:var(--gris)!important;border-top-color:var(--linea)!important;line-height:1.6}
.ertugrul li strong{color:var(--tinta)!important}
.not,.yorumlar .kaynak,.sehir .sure,.yaz,.dahil,figcaption,.son .tel,.pie-imza p{font-size:15px!important}
thead small,tbody small{font-size:14px!important}
.pie-imza p{color:var(--gris)!important}
.dahil{line-height:1.6}
@media (max-width:860px){tbody td::before{font-size:14px!important}.bilgi{row-gap:18px!important}}
.pie-rotulo{margin-bottom:0!important;padding-bottom:clamp(32px,4vw,56px)!important}
@media (max-width:420px){.cab{gap:10px}.marca{gap:8px}}
/* La barra de WhatsApp del móvil se quedaba siempre a la vista: el translate del .btn 3D pisaba su
   translateY(140%). Oculta mientras se ve la portada o el pie; aparece al bajar. */
@media (max-width:860px){.btn.alt-bar:not(.acik){transform:translateY(160%);box-shadow:none!important}}
/* ── Menú único y créditos (public/js/pestanas.js, 7-12): mismo tema cálido en 3D ── */
body{--m-fondo:#171310;--m-superficie:#1d1712;--m-tinta:#fbe9cf;--m-tenue:#cdb79a;--m-acento:#ffd36b;--m-acento-tinta:#2a1608;--m-linea:rgba(255,200,120,.22);--m-letra:'Tilt Neon',Geist,sans-serif;--m-letra-titulo:'Tilt Warp',Geist,sans-serif}
/* Un solo menú: la cabecera repetía Yorumlar/Fiyatlar/Şehirler; quedan la marca y WhatsApp. */
.cab nav a[href^="#"]{display:none!important}
.cab nav a[href^="https"]{display:inline-flex!important;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;border:2px solid #ff9a3c;color:#ffd36b!important;font-size:16px}
.cab nav a[href^="https"]:hover{background:#ffd36b;color:#2a1608!important}
.mu-abrir{font-family:'Tilt Warp',Geist,sans-serif!important;font-weight:400!important;box-shadow:1px 1px 0 #ff9a3c,2px 2px 0 #e0592a,3px 3px 0 #9e2c22;transform:translate(-2px,-2px);transition:transform .15s,box-shadow .15s}
.mu-abrir:hover{transform:none;box-shadow:none}
.mu-donde b small{opacity:1!important;color:var(--gris)}
.mu-panel{border-inline-start:2px solid #ff9a3c}
.mu-panel .mu-grupo>h2{font:400 14px/1.3 'Tilt Neon',Geist,sans-serif!important;letter-spacing:.14em!important;color:var(--gris)!important;text-shadow:none!important;margin:0 0 10px!important}
.mu-panel .mu-cab strong{color:#ffd36b;text-shadow:1px 1px 0 #ff9a3c,2px 2px 0 #c43f27;font-size:24px}
.mu-panel .mu-contacto a{font-family:'Tilt Warp',Geist,sans-serif!important;font-weight:400!important;box-shadow:1px 1px 0 #ff9a3c,2px 2px 0 #e0592a,3px 3px 0 #9e2c22}
.mu-panel .mu-lista a[aria-current=true] span{opacity:1}
/* Créditos de película: el papel pequeño y espaciado, el nombre grande en 3D; al final TK y el
   rótulo como título de cierre. Las líneas «Türkçe rehber / Ferhat / Yapım» son solo CSS. */
footer.creditos.pie{display:flex;flex-direction:column;align-items:center;padding:clamp(72px,10vw,130px) 0 0!important}
footer.creditos .pie-imza{display:contents!important}
footer.creditos::before,footer.creditos .pie-imza::before{display:block;font:400 15px/1.3 'Tilt Neon',Geist,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:var(--gris);padding-inline:20px}
footer.creditos::before{content:'Türkçe rehber';order:1}
footer.creditos::after{content:'Ferhat';order:2;display:block;margin:14px 0 0;font:400 clamp(48px,8vw,96px)/1 'Tilt Warp',Geist,sans-serif;color:#ffd36b;text-shadow:var(--relieve)}
footer.creditos .pie-imza::before{content:'Yapım';order:3;margin-top:clamp(56px,7vw,84px)}
footer.creditos .pie-marka{order:4;margin-top:14px!important;font-size:clamp(28px,3.4vw,40px)!important;line-height:1.15!important;padding:4px 10px!important;color:#ffd36b!important}
footer.creditos .pie-imza p{order:5;margin:12px auto 0!important;padding-inline:20px;font-size:16px!important;letter-spacing:.04em;color:var(--gris)!important}
footer.creditos .pie-logo{order:6;margin-top:clamp(72px,9vw,120px)}
footer.creditos .pie-logo::before{font-size:clamp(88px,11vw,140px)}
footer.creditos .pie-rotulo{order:7;max-width:none!important;width:100%;margin:8px 0 0!important;font-size:clamp(34px,8vw,124px)!important;line-height:1.05!important;padding:0 16px clamp(36px,5vw,64px)!important}
.js footer.creditos[data-visto="no"]::before,.js footer.creditos[data-visto="no"]::after,.js footer.creditos[data-visto="no"] .pie-imza::before{opacity:0;transform:translateY(16px)}
footer.creditos::before,footer.creditos::after,footer.creditos .pie-imza::before{transition:opacity .8s ease,transform .9s cubic-bezier(.16,1,.3,1)}
footer.creditos::after{transition-delay:.15s}footer.creditos .pie-imza::before{transition-delay:.3s}
@media (prefers-reduced-motion:reduce){footer.creditos::before,footer.creditos::after,footer.creditos .pie-imza::before{opacity:1!important;transform:none!important;transition:none}}
</style>
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
<header class="kap cab">
<a class="marca" href="/tr/"><span class="hanko" lang="ja" aria-hidden="true">桜</span>Ferhat · Türkçe Rehber</a>
<nav aria-label="Ana menü"><a href="#yorumlar">Yorumlar</a><a href="#fiyatlar">Fiyatlar</a><a class="ikincil" href="#sehirler">Şehirler</a><a href="${WA_GENEL}">WhatsApp</a></nav>
</header>
<main>
<section class="kap giris">
<div class="giris-metin">
<h1>Japonya'da Türkçe rehber: Ferhat</h1>
<p>Kyoto, Osaka, Nara, Kobe ve Himeji'de özel tur. Sadece sizin aileniz veya grubunuz için, baştan sona Türkçe.</p>
${btn()}
<p class="not">Grup başına sabit fiyat: Kyoto'da 2 saatlik tur ${yen(PRECIOS.base_prices_jpy.kyoto_short_tour_2h)}, yarım gün ${yen(enAz('half_day_4h'))}'den. <a href="#fiyatlar">Fiyatlar</a></p>
</div>
<figure>
<div class="foto"><p class="tate" lang="ja" aria-hidden="true">京都・大阪・奈良・神戸・姫路</p><img src="/tr/foto/heian-sakura-900.webp" srcset="/tr/foto/heian-sakura-600.webp 600w, /tr/foto/heian-sakura-900.webp 900w, /tr/foto/heian-sakura-1800.webp 1800w" sizes="(max-width:860px) 100vw, 54vw" alt="Kyoto'da Heian Tapınağı bahçesinde açmış sarkık kiraz çiçekleri" width="1800" height="1200" fetchpriority="high"></div>
<figcaption>Heian Tapınağı, Kyoto. Fotoğraf: KimonBerlin, CC BY-SA 2.0</figcaption>
</figure>
</section>

<section class="kap ozet belir" aria-label="Kısa cevap">
<p>Japonya'da Türkçe rehber arıyorsanız: <strong>Ferhat</strong>, 4 yıldır Japonya'da yaşayan Türk bir rehber. Kyoto, Osaka, Nara, Kobe ve Himeji'de, sadece sizin aileniz veya grubunuz için, baştan sona Türkçe özel tur yapar. Fiyat kişi başı değil grup başıdır ve sabittir: yarım gün ${yen(enAz('half_day_4h'))}'den, tam gün ${yen(enAz('full_day_8h'))}'den. Helal yemek ve namaz molaları programa eklenir. Rezervasyon doğrudan Ferhat'ın WhatsApp'ından: ${WA_VISIBLE}.</p>
</section>

<section class="bolum" id="yorumlar"><div class="kap">
<div class="bolum-bas belir">
<h2>Misafirler ne diyor?</h2>
${YORUMLAR.length ? `<p class="puan"><strong>${ORTALAMA}</strong><span>5 üzerinden, ${YORUMLAR.length} misafir yorumunun ortalaması</span></p>` : ''}
</div>
<ul class="yorumlar" id="yorumListe">${sirali.map((y, i) => yorumKarti(y).replace('<li ', `<li class="belir" style="--i:${i % 2}" `)).join('')}</ul>
<script src="/resena-foto.js" data-guia="ferhat" data-lista="yorumListe" defer></script>
<p id="yorumBos" ${YORUMLAR.length ? 'hidden' : ''}>Henüz yorum yok. Ferhat'la tur yaptıysanız ilk yorumu siz yazın.</p>
<a class="yaz" href="/tr/yorum/">Ferhat ile tur yaptınız mı? Yorumunuzu yazın</a>
<script>
fetch('/api/resenas/publicas?guia=ferhat',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{
  const ul=document.getElementById('yorumListe'); if(!d||!ul) return
  const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
  for(const y of d.reviews||[]){ if(!y.text||!y.stars||ul.querySelector('[data-id="'+CSS.escape(y.id)+'"]')) continue
    ul.insertAdjacentHTML('afterbegin','<li data-id="'+e(y.id)+'"><p class="yildizlar">'+'★'.repeat(y.stars)+'☆'.repeat(5-y.stars)+'</p><p>'+e(y.text)+'</p><p class="kaynak">'+e(y.name)+(y.country?' · '+e(y.country):'')+(y.tour?' · '+e(y.tour):'')+'</p></li>')
    document.getElementById('yorumBos').hidden=true }
}).catch(()=>{})
</script>
</div></section>

<section class="bolum" id="fiyatlar"><div class="kap">
<div class="bolum-bas belir">
<h2>Fiyatlar</h2>
<div><p class="puan"><strong>${yen(enAz('half_day_4h'))}</strong><span>yarım günden başlar; kişi başı değil, grup başı</span></p>
<p class="not-bas">6 kişiye kadar özel grup için, yen olarak. Hangi sezonun fiyatının geçerli olduğunu tur tarihi belirler. Ekibin bütün rehberleri aynı fiyatı uygular.</p></div>
</div>
<div class="tablo belir"><table>
<thead><tr><th scope="col">Tur</th>${ORDEN.map((id) => `<th scope="col" data-t="${id}">${SEZON[id][0]}<small>${SEZON[id][1]}</small></th>`).join('')}</tr></thead>
<tbody>
${satir('kyoto_short_tour_2h', "Kyoto'da kısa tur", '2 saat')}
${satir('half_day_4h', 'Yarım gün', '4 saat')}
${satir('full_day_8h', 'Tam gün', '8 saat')}
${satir('long_day_trip_from', 'Uzun günübirlik', 'Koyasan, Amanohashidate, Kumano', true)}
</tbody></table></div>
<p class="dahil">Fiyata dahil: planlanmış rota, otel lobisinde buluşma, tren, otobüs ve IC kart konusunda yardım, helal veya vejetaryen restoran önerileri. Dahil değil: tren biletleri, giriş ücretleri, yemekler ve aktiviteler. 6 kişiden büyük gruplar (14 kişiye kadar) WhatsApp'tan sorulabilir.</p>
</div></section>

<section class="bolum ertugrul" id="ertugrul"><div class="kap">
<div class="bolum-bas belir">
<div><p class="yil">1890</p><h2>Ertuğrul: Kansai'deki Türk hikâyesi</h2></div>
<div>
<p>16 Eylül 1890'da Osmanlı fırkateyni Ertuğrul, Japonya dönüşünde Wakayama'nın Kushimoto kıyısında, Kashinozaki fenerinin önünde fırtınaya yakalanıp battı. 500'den fazla denizci hayatını kaybetti; 69 denizciyi Oshima adasının köylüleri kurtardı ve ellerindeki son yiyeceği onlarla paylaştı. Sağ kalanlar Japon savaş gemileriyle İstanbul'a götürüldü.</p>
<p>Türkiye ile Japonya arasındaki dostluk bu geceden doğdu. 1985'te İran-Irak savaşı sırasında Tahran'da kalan Japon vatandaşlarını Türk Hava Yolları tahliye etti; Japonya'da bu olay Ertuğrul'un karşılığı olarak anlatılır.</p>
</div>
</div>
<ul class="belir">
<li><strong>Nerede</strong>Kushimoto, Wakayama ili: Kansai bölgesinin güney ucu.</li>
<li><strong>Ne görülür</strong>Ertuğrul Şehitliği ve anıtı, Kashinozaki feneri ve Kushimoto Türk Müzesi.</li>
<li><strong>Nasıl gidilir</strong>Shin-Osaka'dan JR Kuroshio ekspres treniyle Kushimoto'ya yaklaşık 3,5 saat. Ferhat ile uzun günübirlik ya da bir gece konaklamalı gezi olarak sorulabilir.</li>
</ul>
</div></section>

<section class="bolum" id="bilgiler"><div class="kap">
<div class="bolum-bas belir"><h2>Türkiye'den Kansai'ye: kısaca</h2><p class="not-bas">Türk gezginlerin en çok sorduğu ve kolay kolay değişmeyen bilgiler.</p></div>
<dl class="bilgi belir">
<div><dt>Vize</dt><dd>Umuma mahsus (bordo) pasaportlu Türk vatandaşları turistik amaçla 90 güne kadar vizesiz girer.</dd></div>
<div><dt>Uçuş</dt><dd>Türk Hava Yolları İstanbul'dan Osaka Kansai Havalimanı'na (KIX) direkt uçar; yaklaşık 11 saat.</dd></div>
<div><dt>Saat farkı</dt><dd>Japonya, Türkiye'den 6 saat ileridedir.</dd></div>
<div><dt>Para</dt><dd>Japon yeni. Kart çoğu yerde geçer, ama küçük tapınak ve dükkânlar için biraz nakit taşıyın.</dd></div>
<div><dt>Priz</dt><dd>A tipi priz, 100 volt. Türkiye'deki fişler için adaptör gerekir.</dd></div>
<div><dt>Ulaşım</dt><dd>Trenler için IC kart (Kansai'de ICOCA). Osaka ile Kyoto arası trenle yaklaşık 30 dakika.</dd></div>
<div><dt>Cami ve namaz</dt><dd>Kobe Camii (1935, Japonya'nın en eski camisi), Osaka İbaraki Camii ve Kyoto Camii. Kansai Havalimanı'nda namaz odası var.</dd></div>
<div><dt>Helal yemek</dt><dd>Kyoto şehrinin resmi turizm sitesinde helal ve Müslüman dostu restoran listesi var; Osaka'da helal restoranlar çoğunlukla Namba ve Dotonbori'de.</dd></div>
<div><dt>Ne zaman</dt><dd>En güzeli ilkbahar (kiraz çiçekleri, mart sonu ile nisan başı) ve sonbahar (kızıl yapraklar, kasım ortası ile aralık başı).</dd></div>
<div><dt>Günlük bütçe</dt><dd>Konaklama hariç kişi başı günde yaklaşık 6.000-10.000 ¥: yemek, şehir içi ulaşım ve giriş ücretleri.</dd></div>
<div><dt>Dil</dt><dd>İngilizce her yerde konuşulmaz; tabela, tren ve menüler ilk gelişte zor gelebilir. Ferhat bütün gün Türkçe anlatır ve tercüme eder.</dd></div>
<div><dt>Kaç gün</dt><dd>Kansai için en az 3 gün: Kyoto, Nara ve Osaka. 5 günle Kobe ve Himeji de eklenir.</dd></div>
</dl>
</div></section>

<section class="bolum" id="ferhat"><div class="kap rehber">
<img class="belir" src="/tr/foto/ferhat-rehber-640.webp" srcset="/tr/foto/ferhat-rehber-320.webp 320w, /tr/foto/ferhat-rehber-640.webp 640w, /tr/foto/ferhat-rehber-1080.webp 1080w" sizes="(max-width:860px) 100vw, 440px" alt="Ferhat, Japonya'da Türkçe tur rehberi" width="640" height="640" loading="lazy">
<div class="belir" style="--i:1">
<h2>Ferhat</h2>
<p>Türk, 4 yıldır Japonya'da yaşıyor. Turu baştan sona Türkçe anlatır.</p>
<p>Hangi gün hangi şehir, hangi tren, nerede helal yemek ve nerede namaz: programı sizinle birlikte hazırlar.</p>
<p>WhatsApp'tan doğrudan Ferhat'a yazarsınız; cevabı o verir, tur günü de sizinle o gezer.</p>
</div>
</div></section>

<section class="bolum sehir-bol" id="sehirler"><div class="kap">
<div class="bolum-bas belir"><h2>Ferhat'ın Kansai'si</h2><div><p class="not-bas">Beş şehir, her biri trenle birkaç dakikadan bir saate kadar. Kaydırarak gezin.</p><div class="oklar"><button type="button" data-ok="-1" aria-label="Önceki şehir">&larr;</button><button type="button" data-ok="1" aria-label="Sonraki şehir">&rarr;</button></div></div></div>
</div>
<ol class="serit" aria-label="Şehirler">
${sehirKartlari.map((k, i) => `<li class="sehir belir" style="--i:${i}">
<a href="${k.yol}"><div class="sehir-foto"><img src="${k.src}" srcset="${k.srcset}" sizes="(max-width:860px) 82vw, 420px" alt="${esc(k.alt)}" width="${k.w}" height="${k.h}" loading="lazy" decoding="async"><span class="kanji" lang="ja" aria-hidden="true">${k.kanji}</span></div>
<h3>${esc(k.ad)}</h3>
<p>${esc(k.metin)}</p>
<p class="sure">${esc(k.sure)}</p></a>
<small>${k.kredi}</small>
</li>`).join('\n')}
</ol>
</section>

<section class="bolum son"><div class="kap belir">
<h2>Tarihlerinizi yazın.</h2>
<p>Kaç kişi olduğunuzu ve hangi şehirde kaldığınızı ekleyin, Ferhat Türkçe dönüş yapsın.</p>
${btn()}
<a class="tel" href="${WA_GENEL}" dir="ltr">WhatsApp ${WA_VISIBLE}</a>
</div></section>
</main>
<footer class="pie" data-visto="no">
<div class="kap pie-imza">
<div class="pie-logo" aria-hidden="true"></div>
<a class="pie-marka" href="/en/">Tony Kansai Guide</a>
<p>Tony Hanma · Osaka, Japonya · © 2026</p>
</div>
<p class="pie-rotulo" aria-hidden="true" data-texto="Tony Kansai Guide">Tony Kansai Guide</p>
</footer>
${btn('btn alt-bar')}
<script>
// Entrada suave de los bloques y barra de WhatsApp en móvil una vez pasada la portada.
(function(){var io='IntersectionObserver'in window;
document.querySelectorAll('.belir').forEach(function(el){if(!io){el.classList.add('gorundu');return}
new IntersectionObserver(function(x,o){if(x[0].isIntersecting){el.classList.add('gorundu');o.disconnect()}},{rootMargin:'0px 0px -8% 0px'}).observe(el)});
var d=new Date(),n=(d.getMonth()+1)*100+d.getDate(),t=n>=301&&n<=425?'sakura':n>=1020&&n<=1212?'otono':(n>=1213||n<=228)?'invierno':'normal';
document.querySelectorAll('[data-t="'+t+'"]').forEach(function(c){c.classList.add('hoy')});
var sr=document.querySelector('.serit');document.querySelectorAll('[data-ok]').forEach(function(b){b.addEventListener('click',function(){var k=sr.querySelector('.sehir');sr.scrollBy({left:(+b.dataset.ok)*(k?k.offsetWidth+24:400),behavior:'smooth'})})});
var pie=document.querySelector('.pie');
if(pie){pie.querySelectorAll('.pie-imza>*').forEach(function(el,i){el.style.setProperty('--i',i)});
if(io)new IntersectionObserver(function(x,o){if(x[0].isIntersecting){pie.dataset.visto='si';o.disconnect()}},{threshold:.15}).observe(pie);else pie.dataset.visto='si';
var ro=pie.querySelector('.pie-rotulo');
if(ro&&matchMedia('(hover:hover) and (pointer:fine)').matches){var X=50,Y=50,ax=50,ay=50,raf=0;
var adim=function(){ax+=(X-ax)*.12;ay+=(Y-ay)*.12;ro.style.setProperty('--rx',ax.toFixed(2)+'%');ro.style.setProperty('--ry',ay.toFixed(2)+'%');raf=Math.abs(X-ax)+Math.abs(Y-ay)>.05?requestAnimationFrame(adim):0};
pie.addEventListener('pointermove',function(e){var b=ro.getBoundingClientRect();X=(e.clientX-b.left)/b.width*100;Y=(e.clientY-b.top)/b.height*100;ro.dataset.foco='1';if(!raf)raf=requestAnimationFrame(adim)});
pie.addEventListener('pointerleave',function(){delete ro.dataset.foco})}}
var g=document.querySelector('.giris'),b=document.querySelector('.alt-bar');
if(io&&g&&b){var gGor=true,pGor=false,yenile=function(){b.classList.toggle('acik',!gGor&&!pGor)};new IntersectionObserver(function(x){gGor=x[0].isIntersecting;yenile()}).observe(g);if(pie)new IntersectionObserver(function(x){pGor=x[0].isIntersecting;yenile()}).observe(pie)}})()
</script>
<script src="/js/pestanas.js" defer data-tras=".ozet" data-siempre=".son" data-etiquetas="{&quot;yorumlar&quot;: &quot;Yorumlar&quot;, &quot;fiyatlar&quot;: &quot;Fiyatlar&quot;, &quot;ertugrul&quot;: &quot;Ertuğrul hikâyesi&quot;, &quot;bilgiler&quot;: &quot;Seyahat bilgileri&quot;, &quot;ferhat&quot;: &quot;Rehber Ferhat&quot;, &quot;sehirler&quot;: &quot;Şehirler&quot;}"></script>
</body>
</html>
`
}
