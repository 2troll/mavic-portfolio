// Los 4 diseños del carrusel de @bee_ui.ux que mandó Luigi (instagram.com/p/DhFps5gjRD-),
// hechos para nuestras páginas con sus textos, fotos y colores. Regla suya (26-12-2026):
// cada web lleva uno de esos estilos, entero, y ninguna es igual que otra.
//   galeria  = foto alta con 01-03, tira de miniaturas con flechas metida en la foto, etiquetas
//   escalera = foto en escalones con la firma en la muesca y tres tarjetas debajo
//   marco    = foto enmarcada con pestañas recortadas, panel de cristal y 01-04
//   app      = índice al lado, historias en círculo arriba y la portada como una publicación
// Recibe piezas ya sacadas de la página (toque.mjs): aquí no se inventa ningún texto.
const S = (d, w = 2.2) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const I = {
  sube: S('<path d="M7 7h10v10M7 17 17 7"/>', 2.4), der: S('<path d="M5 12h14M13 6l6 6-6 6"/>', 2.4),
  chat: S('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z"/>'), comparte: S('<path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/>'),
}
const UI = {
  es: ['Ver', 'Elegir foto', 'En esta página', 'Más páginas', 'Anterior', 'Siguiente', 'Compartir'], en: ['View', 'Choose a photo', 'On this page', 'More pages', 'Previous', 'Next', 'Share'],
  ar: ['المزيد', 'اختر الصورة', 'في هذه الصفحة', 'صفحات أخرى', 'السابق', 'التالي', 'مشاركة'], fr: ['Voir', 'Choisir la photo', 'Sur cette page', 'Autres pages', 'Précédent', 'Suivant', 'Partager'],
  ru: ['Открыть', 'Выбрать фото', 'На этой странице', 'Другие страницы', 'Назад', 'Вперёд', 'Поделиться'], tr: ['Gör', 'Fotoğraf seç', 'Bu sayfada', 'Diğer sayfalar', 'Önceki', 'Sonraki', 'Paylaş'],
  pt: ['Ver', 'Escolher foto', 'Nesta página', 'Mais páginas', 'Anterior', 'Próxima', 'Compartilhar'], it: ['Vedi', 'Scegli la foto', 'In questa pagina', 'Altre pagine', 'Precedente', 'Successiva', 'Condividi'],
  de: ['Ansehen', 'Foto wählen', 'Auf dieser Seite', 'Weitere Seiten', 'Zurück', 'Weiter', 'Teilen'], ja: ['見る', '写真を選ぶ', 'このページの内容', 'ほかのページ', '前へ', '次へ', '共有'],
  ko: ['보기', '사진 선택', '이 페이지', '다른 페이지', '이전', '다음', '공유'], zh: ['查看', '选择照片', '本页内容', '更多页面', '上一个', '下一个', '分享'],
}
const ui = (l) => UI[l] ?? UI[l.slice(0, 2)] ?? UI.en

const figuras = (fotos, sizes) => fotos.map((f, n) => `<figure class="rl-f" data-on="${n === 0}"${n ? ' aria-hidden="true"' : ''}>${f.html && n === 0 ? f.html : `<img ${n ? 'data-src' : 'src'}="${f.src}"${f.srcset ? ` ${n ? 'data-srcset' : 'srcset'}="${f.srcset}"` : ''} sizes="${sizes}" alt="${f.alt ?? ''}" width="1600" height="1067" ${n ? 'decoding="async"' : 'fetchpriority="high"'}>`}</figure>`).join('')
const numeros = (fotos, u) => fotos.length < 2 ? '' : `<ol class="rl-n" aria-label="${u[1]}">${fotos.map((f, n) => `<li><button type="button" aria-current="${n === 0}" aria-label="${f.l || n + 1}" data-l="${f.hot ?? f.l ?? ''}">0${n + 1}</button></li>`).join('')}</ol>`
const canal = (p, cls) => p.cta ? `<a class="${cls}" href="${p.cta.href}"${p.cta.fuera ? ' target="_blank" rel="noopener"' : ''}><span dir="ltr">${p.cta.canal}</span><i>${I.sube}</i></a>` : ''
const titulo = (p) => `${p.ceja ? `<p class="rl-ceja">${p.ceja}</p>` : ''}<h1 class="rl-h${p.largo}">${p.h1}</h1>`
const etiquetas = (p, n = 5) => { const e = p.indice.filter(([, t]) => t.length < 27).slice(0, n); return e.length < 2 ? '' : `<ul class="rl-tags">${e.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul>` }
const abre = (p, x) => `<section class="rl rl-${x} rl-${p.forma}" data-rl>`

const E = {
  galeria(p, u) {
    return `${abre(p, 'galeria')}<div class="rl-g">
<div class="rl-foto">${figuras(p.fotos, '(min-width:900px) 60vw, 100vw')}${numeros(p.fotos, u)}<span class="rl-hot" data-rl-l>${p.fotos[0].hot ?? p.fotos[0].l ?? ''}</span></div>
${canal(p, 'rl-canal')}
<div class="rl-tira"><ul>${p.tarj.map((t) => `<li><a href="${t.href}"><img src="${t.mini}" alt="" width="300" height="300" loading="lazy" decoding="async"><b>${t.l}</b></a></li>`).join('')}</ul><button type="button" class="rl-ant" aria-label="${u[4]}">${I.der}</button><button type="button" class="rl-sig" aria-label="${u[5]}">${I.der}</button></div>
<div class="rl-txt">${titulo(p)}<div class="rl-resto">${p.resto}</div>${etiquetas(p)}</div>
</div></section>`
  },
  escalera(p, u) {
    return `${abre(p, 'escalera')}<div class="rl-g">
<div class="rl-txt">${titulo(p)}<div class="rl-resto">${p.resto}</div></div>
<div class="rl-esc"><div class="rl-foto">${figuras(p.fotos.slice(0, 1), '(min-width:900px) 52vw, 100vw')}</div>${p.firma ? `<a class="rl-firma" href="${p.firma.href}">${p.firma.img ? `<img src="${p.firma.img}" alt="" width="46" height="46">` : ''}<span><b>${p.firma.n}</b><small dir="ltr">${p.firma.s}</small></span></a>` : canal(p, 'rl-firma rl-firma-c')}</div>
</div><ul class="rl-tres">${p.tarj.slice(0, 3).map((t) => `<li><a href="${t.href}"><img src="${t.mini}" alt="" width="300" height="300" loading="lazy" decoding="async"><span><b>${t.l}</b>${t.s ? `<small>${t.s}</small>` : ''}</span><i>${I.sube}</i></a></li>`).join('')}</ul></section>`
  },
  marco(p, u) {
    const tab = p.datos.length > 1 ? `<ul class="rl-tb">${p.datos.slice(0, 3).map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>` : p.ceja ? `<p class="rl-tb rl-tb-t">${p.ceja}</p>` : ''
    return `${abre(p, 'marco')}<div class="rl-m">
<div class="rl-foto">${figuras(p.fotos, '100vw')}</div>
${p.retrato ? `<img class="rl-ret" src="${p.retrato.src}" alt="${p.retrato.alt}" width="640" height="640">` : ''}
<div class="rl-txt">${p.datos.length > 1 ? titulo(p) : titulo({ ...p, ceja: '' })}${p.ctaHtml ?? ''}</div>
${canal(p, 'rl-ta')}${tab}${numeros(p.fotos, u)}
${p.fotos.length > 1 ? `<div class="rl-panel">${p.fotos.map((f, n) => `<div data-on="${n === 0}"${f.href ? '' : ' hidden'}><b>${f.l}</b>${f.s ? `<p>${f.s}</p>` : ''}${f.href ? `<a href="${f.href}" aria-label="${u[0]}: ${f.l}">${u[0]}${I.sube}</a>` : ''}</div>`).join('')}</div>` : ''}
</div><div class="rl-bajo"><div class="rl-resto">${p.resto}</div>${etiquetas(p, 6)}</div></section>`
  },
  app(p, u) {
    return `${abre(p, 'app')}<div class="rl-g">
<nav class="rl-lado" aria-label="${u[2]}"><b class="rl-marca">${p.marca}</b><ul>${p.indice.slice(0, 9).map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
<nav class="rl-hist" aria-label="${u[3]}"><ul>${p.tarj.map((t) => `<li><a href="${t.href}"><span><img src="${t.mini}" alt="" width="72" height="72" loading="lazy" decoding="async"></span>${t.l}</a></li>`).join('')}</ul></nav>
<article class="rl-post"><header>${p.firma?.img ? `<img src="${p.firma.img}" alt="" width="40" height="40">` : `<span class="rl-ini" aria-hidden="true">${p.marca[0]}</span>`}<b>${p.firma?.n ?? p.marca}</b><small>${p.cejaTxt || ''}</small></header>
<div class="rl-foto">${figuras(p.fotos, '(min-width:900px) 70vw, 100vw')}${numeros(p.fotos, u)}</div>
<div class="rl-barra">${canal(p, 'rl-acc').replace('<i>', '<i hidden>').replace('<span', `${I.chat}<span`)}<button type="button" class="rl-acc rl-comp" data-rl-comparte>${I.comparte}<span>${u[6]}</span></button></div>
<div class="rl-txt"><div><h1 class="rl-h${p.largo}">${p.h1}</h1></div><div class="rl-resto">${p.resto}</div></div></article>
</div></section>`
  },
}
export const pinta = (estilo, p) => E[estilo](p, ui(p.lang))

const svg = (w, h, d) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="${d}"/></svg>`)}")`
// Formas de cada variante: redonda (la de la referencia), recta (cortes a 45°), cuadro (esquina viva).
const ESCALONES = {
  redonda: 'M172 0H478A22 22 0 0 1 500 22V314A22 22 0 0 1 478 336H332A22 22 0 0 0 310 358V378A22 22 0 0 1 288 400H22A22 22 0 0 1 0 378V202A22 22 0 0 1 22 180H53A22 22 0 0 0 75 158V112A22 22 0 0 1 97 90H128A22 22 0 0 0 150 68V22A22 22 0 0 1 172 0Z',
  recta: 'M176 0H474L500 26V336H336L310 362V400H26L0 374V206L26 180H49L75 154V116L101 90H124L150 64V26Z',
  cuadro: 'M150 0H500V336H310V400H0V180H75V90H150Z',
}
const RAMPAS = { redonda: 'M0 0h2c13 0 19 8 25 20l11 24c6 13 12 20 22 20H0z', recta: 'M0 0H8L52 64H0Z', cuadro: 'M0 0H15V16H30V32H45V48H60V64H0Z' }

export const CSS_REEL = `
.rl{--r:26px;position:relative;box-sizing:border-box;padding:14px clamp(12px,1.6vw,24px) clamp(28px,4vw,56px);color:var(--fg);background:var(--bg);text-align:start}
.rl-g,.rl-m{max-width:1480px;margin-inline:auto}.rl-ctas{display:flex;flex-wrap:wrap;gap:12px}.rl *,.rl *::before,.rl *::after{box-sizing:border-box}
.rl-recta{--r:0px}.rl-cuadro{--r:0px}
.rl ul,.rl ol{list-style:none;margin:0;padding:0}.rl .rl-txt li::before,.rl nav li::before,.rl-n li::before{content:none}
.rl a{text-underline-offset:.2em}
.rl h1{font-family:var(--ff);font-weight:var(--fw);letter-spacing:var(--ls,normal);text-transform:var(--tt,none);color:var(--hc,var(--fg));text-shadow:none;margin:0;max-width:none;text-wrap:balance;overflow-wrap:break-word;line-height:var(--lh,1.06)}
.rl .rl-h1{font-size:calc(clamp(2.1rem,1.1rem + 3.9vw,4.5rem)*var(--k,1))}.rl .rl-h2{font-size:calc(clamp(1.85rem,1.1rem + 3vw,3.5rem)*var(--k,1))}.rl .rl-h3{font-size:calc(clamp(1.6rem,1.1rem + 2.1vw,2.7rem)*var(--k,1))}
@media(max-width:400px){html[lang=ru] .rl .rl-h1{font-size:calc(1.85rem*var(--k,1));overflow-wrap:break-word}html[lang=ru] .rl .rl-h2{font-size:calc(1.7rem*var(--k,1));overflow-wrap:break-word}}
@media(max-width:350px){html[lang=ru] .rl .rl-h1{font-size:calc(1.6rem*var(--k,1))}html[lang=ru] .rl .rl-h2{font-size:calc(1.5rem*var(--k,1))}}
.rl-ceja{margin:0 0 12px;font-size:.95rem;font-weight:700;line-height:1.35;color:var(--ct,var(--ac))}.rl-ceja a{color:inherit}
.rl-resto{margin-top:18px;font-size:1.06rem;line-height:1.6}.rl-resto>:first-child{margin-top:0}.rl-resto p{max-width:44rem}
.rl-resto :is(p,li,small,span,div,ol,em):not(a *):not(button *):not(.btn){color:inherit!important}.rl .hero-fila{display:block}.rl .h1-alt,.rl .dev{display:block;-webkit-text-stroke:0;filter:none}.rl .h1-alt{margin-top:.35em;font-size:.48em;line-height:1.25;letter-spacing:0}
.rl-ret{display:block;object-fit:cover;border:3px solid var(--ac);border-radius:calc(var(--r)*.8)}.rl-marco .rl-ret{position:absolute;z-index:1;top:104px;inset-inline-end:110px;width:clamp(180px,19vw,290px);aspect-ratio:1;height:auto}
.rl-foto{position:relative;overflow:hidden;border-radius:var(--r);background:var(--sup)}
.rl-f{position:absolute;inset:0;margin:0;opacity:0;visibility:hidden;transition:opacity .7s,visibility 0s .7s}
.rl-f[data-on=true]{opacity:1;visibility:visible;transition:opacity .7s}
.rl .rl-f img,.rl .rl-f picture{display:block;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:0;aspect-ratio:auto;filter:none}
@media (prefers-reduced-motion:no-preference){.rl-f[data-on=true]>img{animation:rl-acerca 9s ease-out both}}
@keyframes rl-acerca{from{transform:scale(1.07)}to{transform:none}}
.rl-n button{display:grid;place-items:center;width:46px;height:46px;padding:0;border:1.5px solid rgba(255,255,255,.75);border-radius:calc(var(--r)*9);background:rgba(15,15,20,.42);color:#fff;font:700 .92rem/1 var(--fb);cursor:pointer;transition:background .2s,color .2s}
.rl-n button[aria-current=true]{background:var(--ac);border-color:var(--ac);color:var(--acf)}
.rl-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px!important}
.rl-tags a{display:flex;align-items:center;min-height:44px;padding:6px 16px;border:1.5px solid var(--lin);border-radius:calc(var(--r)*9);color:var(--fg);font-size:.93rem;font-weight:600;text-decoration:none;transition:background .15s,border-color .15s}
.rl-tags a:hover{border-color:var(--ac);background:var(--sup)}
.rl :focus-visible{outline:3px solid var(--ac);outline-offset:3px}
.rl .rl-cred a{color:inherit}.rl .rl-cred{max-width:1280px;margin-inline:auto!important}.rl .rl-cred{margin:14px 4px 0;font-size:.8rem;opacity:.75}
/* 1 · Galería */
.rl-galeria .rl-g{position:relative;display:grid;grid-template-columns:minmax(0,41fr) minmax(0,59fr);grid-template-rows:auto 1fr;column-gap:26px;min-height:min(760px,calc(100vh - 96px))}
.rl-galeria .rl-foto{grid-area:1/2/3/3;min-height:560px}
.rl-tira{--h:clamp(170px,15vw,230px);position:relative;z-index:2;grid-area:1/1/2/2;align-self:start;width:calc(100% + 26px + clamp(90px,9vw,150px));margin-top:64px;padding:14px 14px 14px 0;background:var(--bg);border-start-end-radius:var(--r);border-end-end-radius:var(--r)}
[dir=rtl] .rl-tira{padding:14px 0 14px 14px}
.rl-tira::before,.rl-tira::after{content:"";position:absolute;width:calc(clamp(90px,9vw,150px));height:var(--r);inset-inline-end:0;pointer-events:none}
.rl-tira ul{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;overscroll-behavior-x:contain;border-radius:calc(var(--r)*.8)}
.rl-tira ul::-webkit-scrollbar{display:none}
.rl-tira li{flex:0 0 clamp(150px,13vw,190px);scroll-snap-align:start}
.rl-tira li a{position:relative;display:block;height:var(--h);overflow:hidden;border-radius:calc(var(--r)*.8);background:var(--sup);color:#fff;text-decoration:none}
.rl-tira li img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}
.rl-tira li em{display:block;font-style:normal;font-size:1.05em}.rl-tira li a:hover img{transform:scale(1.06)}
.rl-tira li b{position:absolute;inset:auto 0 0;padding:34px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.78));font-size:.92rem;font-weight:700;line-height:1.25;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}
.rl-tira button{position:absolute;top:50%;z-index:2;display:grid;place-items:center;width:58px;height:44px;margin-top:-22px;padding:0;border:0;border-radius:calc(var(--r)*9);background:var(--bg);color:var(--fg);box-shadow:0 6px 20px -6px rgba(0,0,0,.45);cursor:pointer;transition:opacity .2s,background .15s}
.rl-tira button:hover{background:var(--ac);color:var(--acf)}.rl-tira button[disabled]{opacity:0;pointer-events:none}
.rl-ant{inset-inline-start:-8px}.rl-sig{inset-inline-end:-4px}
.rl-ant svg,[dir=rtl] .rl-sig svg{transform:scaleX(-1)}[dir=rtl] .rl-ant svg{transform:none}
.rl-galeria .rl-txt{grid-area:2/1/3/2;padding:26px 0 8px;align-self:center}
.rl-galeria .rl-n{position:absolute;z-index:1;inset-inline-start:18px;bottom:18px;display:grid;gap:8px}
.rl-hot{position:absolute;z-index:1;inset-inline-end:22px;bottom:26px;display:flex;align-items:center;gap:9px;max-width:62%;padding:10px 18px;border-radius:calc(var(--r)*9);background:var(--bg);color:var(--fg);font-size:.94rem;font-weight:700;line-height:1.25}
.rl-hot::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--ac)}.rl-hot:empty{display:none}
.rl-canal{position:absolute;z-index:2;top:0;inset-inline-end:0;display:flex;align-items:center;justify-content:center;gap:12px;min-width:190px;min-height:66px;padding:0 0 10px 12px;background:var(--bg);border-end-start-radius:var(--r);color:var(--acf);font-weight:700;text-decoration:none}
[dir=rtl] .rl-canal{padding:0 12px 10px 0}
.rl-canal::before{content:"";position:absolute;inset:0 0 10px 12px;border-radius:calc(var(--r)*9);background:var(--ac);transition:filter .15s}[dir=rtl] .rl-canal::before{inset:0 12px 10px 0}
.rl-canal:hover::before{filter:brightness(1.12)}.rl-canal>*{position:relative}.rl-canal i,.rl-ta i{display:grid}
.rl-redonda .rl-canal::after,.rl-redonda .rl-tira::after{content:"";position:absolute;width:26px;height:26px;pointer-events:none}
.rl-redonda .rl-canal::after{top:0;inset-inline-end:100%;background:radial-gradient(circle at 0 100%,transparent 25.5px,var(--bg) 26px)}
.rl-redonda .rl-tira::before{width:26px;height:26px;bottom:100%;inset-inline-end:calc(clamp(90px,9vw,150px) - 26px);background:radial-gradient(circle at 100% 0,transparent 25.5px,var(--bg) 26px)}
.rl-redonda .rl-tira::after{top:100%;inset-inline-end:calc(clamp(90px,9vw,150px) - 26px);background:radial-gradient(circle at 100% 100%,transparent 25.5px,var(--bg) 26px)}
[dir=rtl] .rl-canal::after,[dir=rtl] .rl-tira::before,[dir=rtl] .rl-tira::after{transform:scaleX(-1)}
@media (max-width:899px){
.rl-galeria .rl-g{display:block;min-height:0}
.rl-galeria .rl-foto{height:min(66vh,560px);min-height:400px}
.rl-canal{min-width:154px;min-height:58px;padding-bottom:8px}.rl-canal::before{inset-block-end:8px!important}
.rl-tira{--h:132px;width:86%;margin-top:-112px;padding:12px 12px 6px 0}[dir=rtl] .rl-tira{padding:12px 0 6px 12px}
.rl-tira li{flex-basis:112px}.rl-tira li b{font-size:.8rem;padding:26px 9px 9px;-webkit-line-clamp:3}
.rl-redonda .rl-tira::before{inset-inline-end:auto;inset-inline-start:0;background:radial-gradient(circle at 100% 0,transparent 25.5px,var(--bg) 26px)}
.rl-redonda .rl-tira::after{top:auto;bottom:0;inset-inline-end:-26px;height:26px;background:radial-gradient(circle at 100% 0,transparent 25.5px,var(--bg) 26px);bottom:36px}
.rl-tira{border-end-end-radius:0}
.rl-galeria .rl-n{top:14px;bottom:auto;inset-inline-start:12px}.rl-hot{bottom:128px;inset-inline-end:12px}
.rl-galeria .rl-txt{padding:18px 4px 0}
}
/* 2 · Escalera */
.rl-escalera .rl-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:clamp(20px,3vw,48px);align-items:center;max-width:1280px;margin-inline:auto}
.rl-esc{position:relative}
.rl-escalera .rl-foto{aspect-ratio:5/4;border-radius:0;background:none;-webkit-mask:var(--esc) 0 0/100% 100% no-repeat;mask:var(--esc) 0 0/100% 100% no-repeat}
[dir=rtl] .rl-escalera .rl-foto,[dir=rtl] .rl-escalera .rl-f{transform:scaleX(-1)}
.rl-redonda{--esc:${svg(500, 400, ESCALONES.redonda)};--ramp:${svg(60, 64, RAMPAS.redonda)}}.rl-recta{--esc:${svg(500, 400, ESCALONES.recta)};--ramp:${svg(60, 64, RAMPAS.recta)}}.rl-cuadro{--esc:${svg(500, 400, ESCALONES.cuadro)};--ramp:${svg(60, 64, RAMPAS.cuadro)}}
.rl-firma{position:absolute;inset-inline-end:0;bottom:0;width:37%;height:14.5%;display:flex;align-items:center;justify-content:center;gap:10px;color:var(--fg);text-decoration:none;line-height:1.2}
.rl-firma img{width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:50% 20%}.rl-firma b{display:block;font-size:1.02rem}.rl-firma small{display:block;font-size:.84rem;opacity:.8;white-space:nowrap}
.rl-firma-c{padding-top:10px;font-weight:700}.rl-firma-c i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--ac);color:var(--acf)}
.rl-tres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;max-width:1280px;margin:clamp(20px,2.6vw,34px) auto 0!important}
.rl-tres a{position:relative;display:grid;grid-template-columns:104px 1fr 40px;gap:14px;align-items:center;height:100%;min-height:104px;padding:10px;border:1.5px solid var(--lin);border-radius:var(--r);background:var(--sup);color:var(--fg);text-decoration:none;transition:border-color .15s,transform .2s}
.rl-tres a:hover{border-color:var(--ac);transform:translateY(-3px)}
.rl-tres img{width:104px;height:92px;object-fit:cover;border-radius:calc(var(--r)*.65)}
.rl-tres b{display:block;font-size:1.02rem;line-height:1.3}.rl-tres small{display:block;margin-top:3px;font-size:.88rem;opacity:.8}
.rl-tres i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--bg);align-self:start}[dir=rtl] .rl-tres i svg,[dir=rtl] .rl-ta svg,[dir=rtl] .rl-canal svg,[dir=rtl] .rl-panel svg{transform:scaleX(-1)}
@media (max-width:899px){.rl-escalera .rl-g{display:flex;flex-direction:column;align-items:stretch;gap:20px}.rl-esc{order:-1}.rl-tres{grid-template-columns:1fr;gap:10px}.rl-escalera .rl-txt{padding-inline:4px}.rl-firma{gap:8px}.rl-firma img{width:38px;height:38px}.rl-firma b{font-size:.95rem}.rl-firma small{font-size:.74rem}}
/* 3 · Marco */
.rl-m{position:relative;height:calc(100vh - 7.5rem);height:calc(100svh - 7.5rem);min-height:560px;max-height:840px;isolation:isolate}
.rl-marco .rl-foto{position:absolute;inset:0;z-index:-1;background:#14131a}
.rl-marco .rl-foto::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,10,16,.84),rgba(10,10,16,.6) 40%,rgba(10,10,16,.1) 75%),linear-gradient(0deg,rgba(10,10,16,.5),transparent 45%)}
[dir=rtl] .rl-marco .rl-foto::after{background:linear-gradient(270deg,rgba(10,10,16,.84),rgba(10,10,16,.6) 40%,rgba(10,10,16,.1) 75%),linear-gradient(0deg,rgba(10,10,16,.5),transparent 45%)}
.rl-marco .rl-txt{position:absolute;inset-inline-start:clamp(20px,4vw,64px);top:0;bottom:84px;width:min(46rem,64%);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:18px;color:#fff}
.rl-marco .rl-txt h1{color:var(--hm,#fff)}.rl-marco .rl-txt .rl-ceja{color:#fff;margin:0}
.rl-marco .rl-txt>div{margin:0}
.rl-tb,.rl-ta{position:absolute;z-index:2;display:flex;align-items:center;min-height:64px;margin:0;background:var(--bg);color:var(--fg)}
.rl-tb::after,.rl-ta::after{content:"";position:absolute;top:0;width:60px;height:100%;pointer-events:none;background:var(--bg);-webkit-mask:var(--ramp) 0 0/100% 100% no-repeat;mask:var(--ramp) 0 0/100% 100% no-repeat}
.rl ul.rl-tb,.rl p.rl-tb{bottom:-1px;inset-inline-start:-1px;gap:clamp(14px,2vw,30px);padding:10px 4px 0 8px;max-width:calc(100% - 70px)}[dir=rtl] ul.rl-tb,[dir=rtl] p.rl-tb{padding:10px 8px 0 4px}
.rl-tb::after{inset-inline-start:calc(100% - 1px)}
.rl-ta{top:-1px;inset-inline-end:-1px;padding:0 0 10px 2px;font-weight:700;text-decoration:none;gap:12px}[dir=rtl] .rl-ta{padding:0 2px 10px 0}
.rl-ta::after{inset-inline-end:calc(100% - 1px);transform:rotate(180deg)}[dir=rtl] .rl-tb::after{transform:scaleX(-1)}[dir=rtl] .rl-ta::after{transform:scaleY(-1)}
.rl-ta i{place-items:center;width:46px;height:46px;border-radius:calc(var(--r)*9);background:var(--ac);color:var(--acf);transition:transform .2s}.rl-ta:hover i{transform:scale(1.08)}
.rl-redonda .rl-tb::before,.rl-redonda .rl-ta::before{content:"";position:absolute;width:26px;height:26px;pointer-events:none;background:radial-gradient(circle at 100% 0,transparent 25.5px,var(--bg) 26px)}
.rl-redonda .rl-tb::before{bottom:calc(100% - 1px);inset-inline-start:0}.rl-redonda .rl-ta::before{top:calc(100% - 1px);inset-inline-end:0;transform:rotate(180deg)}
[dir=rtl] .rl-tb::before{transform:scaleX(-1)}[dir=rtl] .rl-ta::before{transform:scaleY(-1)!important}
.rl-tb li{display:grid;line-height:1.2}.rl-tb b{font-size:1.2rem;white-space:nowrap}.rl-tb span{font-size:.86rem;opacity:.8}.rl-tb-t{font-weight:700;font-size:.98rem;line-height:1.3}.rl-tb-t a{color:inherit}
.rl-marco .rl-n{position:absolute;z-index:1;top:88px;inset-inline-end:16px;display:grid;gap:4px}
.rl-marco .rl-n button{border-color:transparent;background:none;text-shadow:0 1px 6px rgba(0,0,0,.7)}.rl-marco .rl-n button[aria-current=true]{background:var(--ac);text-shadow:none}
.rl-panel{position:absolute;z-index:1;inset-inline-end:20px;bottom:20px;width:290px;display:grid;color:#fff}
.rl-panel>div{grid-area:1/1;align-self:end;padding:18px;border-radius:calc(var(--r)*.8);background:rgba(18,17,28,.74);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.22);opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .4s,transform .4s,visibility 0s .4s}
.rl-panel>div[data-on=true]{opacity:1;visibility:visible;transform:none;transition:opacity .4s,transform .4s}
.rl-panel b{display:block;font-size:1.1rem;line-height:1.3}.rl-panel p{margin:6px 0 0;font-size:.94rem;line-height:1.45}
.rl .rl-panel a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;margin-top:14px;border:1.5px solid rgba(255,255,255,.55);border-radius:calc(var(--r)*9);color:#fff;font-weight:700;text-decoration:none}.rl .rl-panel a:hover{background:#fff;color:#111}
.rl-bajo{max-width:1180px;margin:0 auto;padding:6px 4px 0}.rl-bajo .rl-resto:empty{display:none}
@media (max-width:1100px) and (min-width:900px){.rl-marco .rl-txt{width:56%}.rl-panel{width:250px}}
@media (max-width:899px){.rl-marco .rl-ret{top:20px;inset-inline-end:auto;inset-inline-start:18px;width:112px}.rl-panel{display:none}.rl-m{height:calc(100vh - 11rem);height:calc(100svh - 11rem);min-height:470px;max-height:660px}
.rl-marco .rl-txt{inset-inline:18px;width:auto;justify-content:flex-end;bottom:84px;top:70px;gap:14px}.rl-marco .rl-txt h1{padding-inline-end:44px}
.rl-marco .rl-foto::after,[dir=rtl] .rl-marco .rl-foto::after{background:linear-gradient(0deg,rgba(10,10,16,.9),rgba(10,10,16,.68) 50%,rgba(10,10,16,.2) 76%,rgba(10,10,16,.05))}
.rl .rl-tb{min-height:58px;gap:14px}.rl-tb li{min-width:0}.rl-tb b{font-size:.94rem;white-space:normal;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}.rl-tb span{font-size:.76rem}.rl-tb-t{font-size:.84rem}.rl-tb::after{width:44px}
.rl-ta{min-height:54px}.rl-marco .rl-n{top:66px;inset-inline-end:8px;gap:0}.rl-marco .rl-n button{width:44px;height:44px}}
/* 4 · App */
.rl-app .rl-g{display:grid;grid-template-columns:232px minmax(0,1fr);gap:16px;max-width:1280px;margin-inline:auto;padding:14px;border:1.5px solid var(--lin);border-radius:calc(var(--r) + 8px);background:var(--sup)}
.rl-lado,.rl-hist,.rl-post{min-width:0;border-radius:var(--r);background:var(--bg);border:1px solid var(--lin)}
.rl-lado{grid-row:1/3;padding:20px 10px;align-self:stretch}.rl-marca{display:block;padding:0 12px 14px;font-family:var(--ff);font-weight:var(--fw);font-size:1.25rem;line-height:1.2}
.rl-lado a{display:flex;align-items:center;min-height:46px;padding:8px 12px;border-radius:calc(var(--r)*.5);color:var(--fg);font-size:.98rem;font-weight:600;line-height:1.3;text-decoration:none;border-inline-start:3px solid transparent;transition:background .15s}
.rl-lado a:hover,.rl-lado li:first-child a{background:var(--sup)}.rl-lado li:first-child a{border-color:var(--ac)}
.rl-hist ul{display:flex;gap:16px;padding:16px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}.rl-hist ul::-webkit-scrollbar{display:none}
.rl-hist li{flex:0 0 86px}.rl-hist a{display:grid;justify-items:center;gap:7px;color:var(--fg);font-size:.82rem;font-weight:600;line-height:1.2;text-align:center;text-decoration:none}
.rl-hist span{padding:3px;border-radius:calc(var(--r)*9);background:conic-gradient(from 200deg,var(--ac),var(--ac2,var(--ac)),var(--lin),var(--ac));transition:transform .2s}.rl-hist a:hover span{transform:scale(1.06)}
.rl-hist img{display:block;width:66px;height:66px;object-fit:cover;border:3px solid var(--bg);border-radius:calc(var(--r)*9)}
.rl-post{overflow:hidden}.rl .rl-post>header{all:unset;display:flex;align-items:center;gap:10px;padding:12px 16px}
.rl-post>header img,.rl-ini{flex:none;width:40px;height:40px;border-radius:calc(var(--r)*9);object-fit:cover;object-position:50% 20%}.rl-ini{display:grid;place-items:center;background:var(--ac);color:var(--acf);font-weight:700}
.rl-post>header small{font-size:.88rem;opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.rl-post>header b{white-space:nowrap}
.rl-app .rl-foto{height:clamp(260px,40vh,440px);border-radius:0}
.rl-app .rl-n{position:absolute;z-index:1;inset-inline-end:14px;bottom:14px;display:flex;gap:6px}
.rl-barra{display:flex;gap:8px;flex-wrap:wrap;padding:12px 14px 0}
.rl-acc{display:inline-flex;align-items:center;gap:9px;min-height:46px;padding:6px 18px;border:1.5px solid var(--lin);border-radius:calc(var(--r)*9);background:none;color:var(--fg);font:700 .97rem/1.2 var(--fb);text-decoration:none;cursor:pointer}
a.rl-acc{background:var(--ac);border-color:var(--ac);color:var(--acf)}
.rl-app .rl-txt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:14px 34px;padding:18px 18px 24px}.rl-app .rl-resto{margin:0}
.rl .rl-post .rl-h1{font-size:clamp(1.8rem,1.1rem + 2.3vw,3.1rem)}.rl .rl-post .rl-h2{font-size:clamp(1.65rem,1.1rem + 1.9vw,2.6rem)}.rl .rl-post .rl-h3{font-size:clamp(1.5rem,1.1rem + 1.4vw,2.15rem)}
@media (max-width:899px){.rl-app{padding-inline:8px}.rl-app .rl-g{display:flex;flex-direction:column;gap:8px;padding:8px}.rl-lado{order:3;padding:12px 4px}.rl-lado .rl-marca{display:none}.rl-lado ul{display:flex;gap:8px;overflow-x:auto;padding:0 8px;scrollbar-width:none}.rl-lado ul::-webkit-scrollbar{display:none}.rl-lado a{white-space:nowrap;min-height:44px;border:1.5px solid var(--lin);border-radius:calc(var(--r)*9);padding:6px 16px}
.rl-hist ul{gap:10px;padding:12px}.rl-hist li{flex-basis:76px}.rl-hist img{width:58px;height:58px}.rl-hist a{font-size:.77rem}.rl-app .rl-foto{height:min(40vh,320px)}.rl-app .rl-txt{display:block;padding:16px 14px 20px}.rl-app .rl-resto{margin-top:14px}}
@media (prefers-reduced-motion:reduce){.rl-f,.rl-panel>div{transition:none}}
@media print{.rl-n,.rl-tira,.rl-hist,.rl-barra{display:none}}
`.replace(/\n/g, '')
