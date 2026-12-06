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
footer{padding-block:48px 120px;border-top:1px solid var(--linea);font-size:14px;color:var(--gris);display:grid;gap:14px}
footer nav{line-height:1.9;overflow-wrap:anywhere}
footer strong{color:var(--tinta);font-weight:600}
footer a{color:#45413d}
.alt-bar{display:none}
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
 .bolum-bas,.rehber,.yorumlar{grid-template-columns:1fr}
 .rehber img{max-width:none;aspect-ratio:4/3;object-position:50% 25%}
 .alt-bar{display:flex;position:fixed;z-index:9;inset:auto 12px 12px;transform:translateY(140%);transition:transform .3s}
 .alt-bar.acik{transform:none}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.belir{opacity:1;transform:none;transition:none}.btn,.alt-bar{transition:none}}
`

export function portadaFerhat({ BASE, url, baslik, aciklama, jsonld, WA_GENEL, WA_VISIBLE, YORUMLAR, ORTALAMA, yorumKarti, sehirler, bilgiler, digerleri }) {
  const btn = (sinif = 'btn') => `<a class="${sinif}" href="${WA_GENEL}">${ICONO_WA}WhatsApp'tan Ferhat'a yaz</a>`
  const enlaces = (lista) => lista.map(([t, h, lang]) => `<a href="${h}"${lang ? ` lang="${lang}" hreflang="${lang}"` : ''}>${t}</a>`).join(' · ')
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
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&family=Geist:wght@400;600&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600&display=swap&text=${encodeURIComponent('京都大阪奈良神戸姫路・桜')}" rel="stylesheet">
<script>document.documentElement.classList.add('js')</script>
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
<header class="kap cab">
<a class="marca" href="/tr/"><span class="hanko" lang="ja" aria-hidden="true">桜</span>Ferhat · Türkçe Rehber</a>
<nav aria-label="Ana menü"><a href="#yorumlar">Yorumlar</a><a class="ikincil" href="#ferhat">Ferhat</a><a href="${WA_GENEL}">WhatsApp</a></nav>
</header>
<main>
<section class="kap giris">
<div class="giris-metin">
<h1>Japonya'da Türkçe rehber: Ferhat</h1>
<p>Kyoto, Osaka, Nara, Kobe ve Himeji'de özel tur. Sadece sizin aileniz veya grubunuz için, baştan sona Türkçe.</p>
${btn()}
<p class="not">Tarihlerinizi yazın; program ve fiyat WhatsApp'tan gelir.</p>
</div>
<figure>
<div class="foto"><p class="tate" lang="ja" aria-hidden="true">京都・大阪・奈良・神戸・姫路</p><img src="/tr/foto/heian-sakura-900.webp" srcset="/tr/foto/heian-sakura-600.webp 600w, /tr/foto/heian-sakura-900.webp 900w, /tr/foto/heian-sakura-1800.webp 1800w" sizes="(max-width:860px) 100vw, 54vw" alt="Kyoto'da Heian Tapınağı bahçesinde açmış sarkık kiraz çiçekleri" width="1800" height="1200" fetchpriority="high"></div>
<figcaption>Heian Tapınağı, Kyoto. Fotoğraf: KimonBerlin, CC BY-SA 2.0</figcaption>
</figure>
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

<section class="bolum" id="ferhat"><div class="kap rehber">
<img class="belir" src="/tr/foto/ferhat-rehber-640.webp" srcset="/tr/foto/ferhat-rehber-320.webp 320w, /tr/foto/ferhat-rehber-640.webp 640w, /tr/foto/ferhat-rehber-1080.webp 1080w" sizes="(max-width:860px) 100vw, 440px" alt="Ferhat, Japonya'da Türkçe tur rehberi" width="640" height="640" loading="lazy">
<div class="belir" style="--i:1">
<h2>Ferhat</h2>
<p>Türk, 4 yıldır Japonya'da yaşıyor. Turu baştan sona Türkçe anlatır.</p>
<p>Hangi gün hangi şehir, hangi tren, nerede helal yemek ve nerede namaz: programı sizinle birlikte hazırlar.</p>
<p>WhatsApp'tan doğrudan Ferhat'a yazarsınız; cevabı o verir, tur günü de sizinle o gezer.</p>
</div>
</div></section>

<section class="bolum son"><div class="kap belir">
<h2>Tarihlerinizi yazın.</h2>
<p>Kaç kişi olduğunuzu ve hangi şehirde kaldığınızı ekleyin, Ferhat Türkçe dönüş yapsın.</p>
${btn()}
<a class="tel" href="${WA_GENEL}" dir="ltr">WhatsApp ${WA_VISIBLE}</a>
</div></section>
</main>
<footer class="kap">
<nav aria-label="Şehirler"><strong>Şehirler:</strong> ${enlaces(sehirler)}</nav>
<nav aria-label="Türkçe bilgiler"><strong>Japonya gezisi için Türkçe bilgiler:</strong> ${enlaces(bilgiler)}</nav>
<nav aria-label="Diğer"><a href="/en/">Tony Kansai Guide</a> · ${enlaces(digerleri)}</nav>
<span>© Tony Kansai Guide · <a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a></span>
</footer>
${btn('btn alt-bar')}
<script>
// Entrada suave de los bloques y barra de WhatsApp en móvil una vez pasada la portada.
(function(){var io='IntersectionObserver'in window;
document.querySelectorAll('.belir').forEach(function(el){if(!io){el.classList.add('gorundu');return}
new IntersectionObserver(function(x,o){if(x[0].isIntersecting){el.classList.add('gorundu');o.disconnect()}},{rootMargin:'0px 0px -8% 0px'}).observe(el)});
var g=document.querySelector('.giris'),b=document.querySelector('.alt-bar');
if(io&&g&&b)new IntersectionObserver(function(x){b.classList.toggle('acik',!x[0].isIntersecting)}).observe(g)})()
</script>
</body>
</html>
`
}
