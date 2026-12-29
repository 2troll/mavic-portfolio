// Portadas y fotos con esquinas recortadas de las páginas de Iheb (26-12-2026).
// Referencia que mandó Luigi: carrusel de @bee_ui.ux (instagram.com/p/DhFps5gjRD-), de donde
// sale la composición, no imágenes ni marcas:
//   · portada = visor grande con pestañas recortadas, índice 01-04 y panel de cristal
//   · demás páginas = foto en escalera con una muesca para la firma
//   · rejillas de la portada = galería con flechas
//   · tira de historias en círculo bajo la portada
// Colores, letra e iconos: los de Iheb (iheb-formato.mjs).

const FLECHA = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>'
const FT = '/fr/foto/'

const T = {
  fr: {
    datos: [['Dès 36\u00a0000\u00a0¥', 'par groupe'], ['3', 'langues'], ['1 à 4', 'personnes']],
    avis: 'Avis', avisH: '#avis', historias: 'Où aller avec Iheb', ver: 'Voir',
    accesos: [['/fr/tarifs-transferts-excursions/', 'japanese-yen', 'Tarifs'], ['/fr/guide-anime-tokyo/', 'gamepad-2', 'Anime'], ['/fr/halal-mosquees-tokyo/', 'moon-star', 'Halal']],
    panel: ['Le lac Kawaguchi et la montagne, en une journée depuis Tokyo.', 'Shibuya, Harajuku, Odaiba : la ville à votre rythme.', 'Figurines, jeux rétro et cartes, étage par étage.', 'Yokohama, le train Enoden et l’île d’Enoshima.'],
    h: [['iheb-cara', 'Iheb', '#votre-guide'], ['shibuya', 'Tokyo', '/fr/tokyo/'], ['iheb-fuji-lago', 'Mont Fuji', '/fr/hakone-mont-fuji/'], ['akihabara-rue', 'Akihabara', '/fr/akihabara-que-faire/'], ['kegon', 'Nikko', '/fr/nikko/'], ['enoshima', 'Enoshima', '/fr/kamakura/'], ['owakudani', 'Hakone', '/fr/hakone-onsen-prive/'], ['super-potato', 'Jeux rétro', '/fr/jeux-retro-figurines-akihabara/'], ['tokyo-camii', 'Halal', '/fr/halal-mosquees-tokyo/'], ['narita', 'Aéroport', '/fr/aeroport-narita-haneda-tokyo/']],
  },
  en: {
    datos: [['From ¥36,000', 'per group'], ['3', 'languages'], ['1 to 4', 'guests']],
    avis: 'Reviews', avisH: '#opiniones', historias: 'Where to go with Iheb', ver: 'See more',
    accesos: [['/en/tokyo-anime-guide/prices/', 'japanese-yen', 'Prices'], ['/en/tokyo-anime-guide/otaku-guide/', 'gamepad-2', 'Anime'], ['/en/muslim-guide-tokyo/', 'moon-star', 'Halal']],
    panel: ['Card towers, figures and retro games, floor by floor.', 'Lake Kawaguchi and the mountain, one day from Tokyo.', 'Yokohama, the Enoden train and Enoshima island.', 'Tokyo in 3, 5 or 7 days, at your pace.'],
    h: [['iheb-cara', 'Iheb', '#iheb'], ['akihabara-rue', 'Akihabara', '/en/tokyo-anime-guide/akihabara/'], ['nakano-broadway', 'Nakano', '/en/tokyo-anime-guide/nakano-broadway/'], ['sunshine-city', 'Ikebukuro', '/en/tokyo-anime-guide/ikebukuro/'], ['iheb-fuji-lago', 'Mt. Fuji', '/en/tokyo-anime-guide/day-trips/'], ['enoshima', 'Enoshima', '/en/tokyo-anime-guide/enoshima-kamakura/'], ['owakudani', 'Hakone', '/en/tokyo-anime-guide/hakone/'], ['shibuya', 'Itineraries', '/en/tokyo-anime-guide/tokyo-itinerary/'], ['tokyo-camii', 'Halal', '/en/muslim-guide-tokyo/'], ['narita', 'Airport', '/en/tokyo-anime-guide/prices/']],
  },
  ar: {
    datos: [['من 36,000 ين', 'للمجموعة'], ['3', 'لغات'], ['1 إلى 4', 'أشخاص']],
    avis: 'الآراء', avisH: '#opiniones', historias: 'أين تذهب مع إيهاب', ver: 'المزيد',
    accesos: [['/ar/tokyo/asaar/', 'japanese-yen', 'الأسعار'], ['/ar/tokyo/anime-pokemon/', 'gamepad-2', 'أنمي'], ['/ar/tokyo/halal-masajid/', 'moon-star', 'حلال']],
    panel: ['بحيرة كاواغوتشي والجبل، في يوم واحد من طوكيو.', 'مجسّمات وألعاب قديمة وبطاقات، طابقًا بعد طابق.', 'يوكوهاما وقطار إينودن وجزيرة إينوشيما.', 'طوكيو في 3 أو 5 أو 7 أيام، على إيقاعكم.'],
    h: [['iheb-cara', 'إيهاب', '#iheb'], ['akihabara-rue', 'أكيهابارا', '/ar/tokyo/anime-pokemon/'], ['iheb-fuji-lago', 'جبل فوجي', '/ar/tokyo/rihlat-min-tokyo/'], ['enoshima', 'إينوشيما', '/ar/tokyo/enoshima/'], ['owakudani', 'هاكوني', '/ar/tokyo/hakone/'], ['shibuya', 'البرنامج', '/ar/tokyo/barnamaj-tokyo/'], ['tokyo-camii', 'حلال', '/ar/tokyo/halal-masajid/'], ['yokohama', 'العائلات', '/ar/tokyo/anshita/'], ['narita', 'المطار', '/ar/tokyo/asaar/']],
  },
}

/** Portada de cada idioma. El párrafo largo sale de la foto y va debajo, con las historias. */
export function escenaIheb({ lang, fotos, dato, contenu, elegir, icono }) {
  const t = T[lang]
  const m = contenu.match(/<p class="alt">[\s\S]*?<\/p>/)
  const parrafo = m ? m[0] : ''
  const texto = contenu.replace(parrafo, '')
  const figuras = fotos.map((f, n) => {
    const d = dato(f.k)
    const img = n === 0
      ? `src="${d.src}" srcset="${d.srcset}" alt="${f.alt}" fetchpriority="high"`
      : `data-src="${d.src}" data-srcset="${d.srcset}" alt="${f.alt}" decoding="async"`
    return `<figure class="visor-f f-${f.k}" data-activa="${n === 0}"${n ? ' aria-hidden="true"' : ''}>${f.movil ? `<picture><source media="(max-width:900px) and (orientation:portrait)" srcset="${dato(f.movil).srcset}" sizes="75vw">` : ''}<img ${img} sizes="100vw" width="${d.w}" height="${d.h}">${f.movil ? '</picture>' : ''}</figure>`
  }).join('')
  const paneles = fotos.map((f, n) => `<div class="esc-p" data-activa="${n === 0}"><b>${f.lugar}</b><p>${t.panel[n]}</p><a href="${f.href}" aria-label="${t.ver} : ${f.lugar}">${t.ver}${FLECHA}</a></div>`).join('')
  return `<section class="kahraman escena"><div class="escena-m" data-visor>
<div class="visor-m">${figuras}</div>
<div class="ortu">${texto}</div>
<ol class="visor-i" aria-label="${elegir}">${fotos.map((f, n) => `<li><button type="button" aria-current="${n === 0}" aria-label="${f.lugar}">0${n + 1}</button></li>`).join('')}</ol>
<div class="esc-panel">${paneles}</div>
<div class="esc-t esc-ta">${t.accesos.map(([h, i, x]) => `<a class="esc-r" href="${h}" aria-label="${x}" title="${x}">${icono(i)}</a>`).join('')}<a class="esc-av" href="${t.avisH}"><span>${t.avis}</span><i>${FLECHA}</i></a></div>
<ul class="esc-t esc-tb">${t.datos.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>
</div>
<div class="escena-b">${parrafo}
<nav class="historias" aria-label="${t.historias}"><ul>${t.h.map(([k, x, h]) => `<li><a href="${h}"><span><img src="${FT}${k}-${k === 'iheb-cara' ? 160 : 'mini'}.webp" alt="" width="68" height="68" loading="lazy" decoding="async"></span>${x}</a></li>`).join('')}</ul></nav></div></section>`
}

const FIRMA = { fr: ['/fr/', 'Iheb', 'FR · AR · EN'], en: ['/en/tokyo-anime-guide/', 'Iheb', 'EN · FR · AR'], ar: ['/ar/tokyo/', 'إيهاب', 'AR · FR · EN'] }
/** Firma que ocupa la muesca de la foto en las páginas interiores. */
export const firmaIheb = (lang) => `<a class="firma" href="${FIRMA[lang][0]}"><img src="${FT}iheb-cara-160.webp" alt="" width="44" height="44"><span><b>${FIRMA[lang][1]}</b><small dir="ltr">${FIRMA[lang][2]}</small></span></a>`

const url = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`
const ESCALERA = url('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 400" preserveAspectRatio="none"><path d="M172 0H478A22 22 0 0 1 500 22V314A22 22 0 0 1 478 336H332A22 22 0 0 0 310 358V378A22 22 0 0 1 288 400H22A22 22 0 0 1 0 378V202A22 22 0 0 1 22 180H53A22 22 0 0 0 75 158V112A22 22 0 0 1 97 90H128A22 22 0 0 0 150 68V22A22 22 0 0 1 172 0Z"/></svg>')
const RAMPA = url('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 64" preserveAspectRatio="none"><path fill="#fff" d="M0 0h2c13 0 19 8 25 20l11 24c6 13 12 20 22 20H0z"/></svg>')

export const RECORTES_CSS = `
/* Portada: visor con pestañas recortadas */
.kahraman.escena{padding:10px 14px 0;max-width:1520px;margin-inline:auto}
.escena-m{position:relative;height:calc(100vh - 13.5rem);height:calc(100svh - 13.5rem);min-height:540px;max-height:820px;isolation:isolate}
.escena .visor-m{position:absolute;inset:0;aspect-ratio:auto;border-radius:28px;z-index:-1;background:#16132a}
.escena .visor-m::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(13,11,28,.82),rgba(13,11,28,.58) 38%,rgba(13,11,28,.08) 72%),linear-gradient(0deg,rgba(13,11,28,.5),rgba(13,11,28,0) 45%)}
[dir=rtl] .escena .visor-m::after{background:linear-gradient(270deg,rgba(13,11,28,.82),rgba(13,11,28,.58) 38%,rgba(13,11,28,.08) 72%),linear-gradient(0deg,rgba(13,11,28,.5),rgba(13,11,28,0) 45%)}
.escena .visor-f picture{display:contents}
@media(max-width:900px) and (orientation:portrait){.escena .etiket,.escena h1{text-shadow:0 1px 2px rgba(12,10,28,.95),0 0 14px rgba(12,10,28,.85)}}
.escena .visor-f[data-activa=true] img{animation:acerca 9s ease-out both}
@keyframes acerca{from{transform:scale(1.07)}to{transform:none}}
.escena .ortu{position:absolute;inset-inline-start:clamp(20px,4vw,60px);top:0;bottom:84px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;width:min(43rem,62%)}
.escena h1{color:#fff;font-size:clamp(1.95rem,1rem + 3.3vw,3.7rem);line-height:1.12;margin:10px 0 22px}
.escena .etiket,.escena .etiket.rb-shiny{color:var(--sol)}
.escena .ortu p{margin:0}
.esc-t{position:absolute;z-index:2;display:flex;align-items:center;height:64px;margin:0;list-style:none;background:#fff}
.esc-t::before,.esc-t::after{content:"";position:absolute;pointer-events:none}
.esc-t::before{width:26px;height:26px;background:radial-gradient(circle at 100% 0,rgba(255,255,255,0) 25.5px,#fff 26px)}
.esc-t::after{top:0;width:60px;height:100%;background:${RAMPA} 0 0/100% 100% no-repeat}
.esc-tb{bottom:-1px;inset-inline-start:-1px;gap:clamp(14px,2vw,30px);padding:8px 2px 0 10px}
[dir=rtl] .esc-tb{padding:8px 10px 0 2px}
.esc-tb::before{bottom:calc(100% - 1px);inset-inline-start:0}.esc-tb::after{inset-inline-start:calc(100% - 1px)}
.esc-ta{top:-1px;inset-inline-end:-1px;gap:8px;padding:0 0 8px}
.esc-ta::before{top:calc(100% - 1px);inset-inline-end:0;transform:rotate(180deg)}.esc-ta::after{inset-inline-end:calc(100% - 1px);transform:rotate(180deg)}
[dir=rtl] .esc-tb::before,[dir=rtl] .esc-tb::after{transform:scaleX(-1)}
[dir=rtl] .esc-ta::before,[dir=rtl] .esc-ta::after{transform:scaleY(-1)}
.corte .visor-m{border-radius:0!important}.corte .esc-t{background:none}.corte .esc-t::before,.corte .esc-t::after{display:none}
.esc-tb li{display:grid;line-height:1.2}
.esc-tb b{font:400 1.22rem/1.2 "Dela Gothic One",system-ui,sans-serif;white-space:nowrap}
.esc-tb span{font-size:.86rem;font-weight:800;color:var(--soluk);white-space:nowrap}
html[lang=ar] .esc-tb b,html[lang=ar] .esc-p b{font-family:Lalezar,Tajawal,system-ui,sans-serif}
.esc-r{display:grid;place-items:center;width:46px;height:46px;border:1.5px solid var(--cizgi);border-radius:50%;color:var(--fg);transition:background .15s,border-color .15s}
.esc-r:hover{background:var(--sol-claro);border-color:var(--sol)}
.esc-av{display:flex;align-items:center;gap:12px;height:46px;padding-inline:20px 5px;border:1.5px solid var(--cizgi);border-radius:999px;color:var(--fg);font-weight:800;text-decoration:none}
.esc-av i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--fg);color:#fff}
.esc-av:hover i{background:var(--kirmizi)}
[dir=rtl] .esc-av svg,[dir=rtl] .esc-p svg{transform:scaleX(-1)}
.escena .visor-i{position:absolute;z-index:1;inset-inline-end:16px;top:86px;flex-direction:column;gap:2px}
.escena .visor-i button{width:44px;height:44px;color:#fff;font:800 .95rem/1 "M PLUS Rounded 1c",system-ui,sans-serif;border-radius:50%;text-shadow:0 1px 6px rgba(0,0,0,.6);transition:background .2s,color .2s}
.escena .visor-i button::before{display:none}
.escena .visor-i button[aria-current=true]{background:var(--sol);color:var(--fg);text-shadow:none}
.escena :focus-visible{outline-color:var(--sol)}.esc-t :focus-visible,.escena-b :focus-visible{outline-color:var(--kirmizi)}
.esc-panel{position:absolute;z-index:1;inset-inline-end:20px;bottom:20px;width:290px;display:grid}
.esc-p{grid-area:1/1;padding:18px;border-radius:20px;background:rgba(20,17,38,.72);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.2);color:#fff;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .45s var(--ease),transform .45s var(--ease),visibility 0s .45s}
.esc-p[data-activa=true]{opacity:1;visibility:visible;transform:none;transition:opacity .45s var(--ease),transform .45s var(--ease)}
.esc-p b{font:400 1.2rem/1.2 "Dela Gothic One",system-ui,sans-serif}.esc-p p{margin:6px 0 14px;font-size:.96rem;line-height:1.5}
.esc-p a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border:1.5px solid rgba(255,255,255,.55);border-radius:999px;color:#fff;font-weight:800;text-decoration:none;transition:background .15s,color .15s}
.esc-p a:hover{background:#fff;color:var(--fg)}
.escena-b{max-width:1160px;margin:0 auto;padding-top:18px;display:flex;flex-direction:column}
.escena-b .alt{order:1;max-width:46rem;margin:14px 0 0}
.wa-sabit{transition:opacity .25s,visibility .25s}.con-botones .wa-sabit{opacity:0;visibility:hidden}
/* Historias */
.historias ul{display:flex;gap:16px;margin:0 -14px;padding:8px 14px 10px;list-style:none;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
.historias ul::-webkit-scrollbar{display:none}
.historias li{flex:1 0 78px;text-align:center}
.historias a{display:grid;justify-items:center;gap:7px;color:var(--fg);font-size:.88rem;font-weight:800;line-height:1.2;text-decoration:none;white-space:nowrap}
.historias span{display:block;padding:3px;border-radius:50%;background:conic-gradient(from 210deg,var(--sol),#ff9f1c,#e8325a,var(--sol));transition:transform .25s var(--ease)}
.historias img{display:block;width:68px;height:68px;object-fit:cover;border:3px solid #fff;border-radius:50%}
.historias a:hover span{transform:scale(1.07)}
/* Galerías de la portada */
.escena~.kap .izgara{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:4px 0 8px;overscroll-behavior-x:contain}
.escena~.kap .izgara::-webkit-scrollbar{display:none}
.escena~.kap .izgara>li{flex:0 0 clamp(200px,23.2%,270px);scroll-snap-align:start}
.escena~.kap .izgara>:last-child:nth-child(odd){grid-column:auto}
.escena~.kap .izgara .kf,.escena~.kap .izgara>:last-child:nth-child(odd) .kf{aspect-ratio:4/5;border-radius:24px}
.gal{position:relative}
.gal>button{position:absolute;z-index:3;top:0;display:grid;place-items:center;width:64px;height:48px;padding:0;border:0;border-radius:999px;background:#fff;color:var(--fg);box-shadow:var(--golge);cursor:pointer;transition:background .15s,opacity .2s}
.gal>button:hover{background:var(--sol)}
.gal>button[disabled]{opacity:0;pointer-events:none}
.gal .ant{inset-inline-start:-14px}.gal .sig{inset-inline-end:-14px}
.gal svg{width:24px;height:24px}
.gal .ant svg,[dir=rtl] .gal .sig svg{transform:scaleX(-1)}[dir=rtl] .gal .ant svg{transform:none}
/* Páginas interiores: foto en escalera con la firma en la muesca */
.visor.escalon{position:relative;margin-inline:0}
.escalon .visor-m{border-radius:0;background:none;-webkit-mask:${ESCALERA} 0 0/100% 100% no-repeat;mask:${ESCALERA} 0 0/100% 100% no-repeat}
[dir=rtl] .escalon .visor-m,[dir=rtl] .escalon .visor-m img{transform:scaleX(-1)}
.firma{position:absolute;inset-inline-end:0;bottom:0;width:36%;height:14%;display:flex;align-items:center;justify-content:center;gap:10px;color:var(--fg);text-decoration:none;line-height:1.15}
.firma img{width:44px;height:44px;border-radius:50%;object-fit:cover}
.firma b{display:block;font:400 1.1rem/1.2 "Dela Gothic One",system-ui,sans-serif}.firma small{font-size:.84rem;font-weight:800;color:var(--soluk);white-space:nowrap}
html[lang=ar] .firma b{font-family:Lalezar,Tajawal,system-ui,sans-serif}
.kahraman:not(.escena) .kap{padding-top:16px}
.kahraman .hero-precio{margin:0 0 6px;font-size:1rem;line-height:1.5}.hero-precio a{display:inline-flex;align-items:center;min-height:44px;color:inherit;font-weight:700;text-underline-offset:.2em}
/* Etiquetas finas, como las de la referencia */
.rozetler li{background:none;border:1.5px solid var(--cizgi)}
@media (min-width:62rem) and (max-width:75rem){.escena .ortu{width:56%}.esc-panel{width:250px}}
@media (max-width:61.99rem){.esc-panel{display:none}.escena .ortu{width:calc(100% - 84px)}}
@media (max-width:40rem){
.kahraman.escena{padding:8px 10px 0}
.escena-m{height:calc(100vh - 17.5rem);height:calc(100svh - 17.5rem);min-height:430px;max-height:640px}
.escena .visor-m{border-radius:24px}
.escena .visor-m::after,[dir=rtl] .escena .visor-m::after{background:linear-gradient(0deg,rgba(13,11,28,.88),rgba(13,11,28,.66) 48%,rgba(13,11,28,.2) 72%,rgba(13,11,28,.05))}
.escena .ortu{inset-inline:18px;width:auto;justify-content:flex-end;bottom:86px;top:64px}
.escena h1{font-size:clamp(1.65rem,1rem + 3.4vw,2.1rem);margin:6px 0 14px;padding-inline-end:40px}
.escena .ortu p,.escena .ortu .btn{width:100%}
.esc-r{display:none}.esc-ta{height:54px}.esc-av{height:44px}
.escena .visor-i{top:64px;inset-inline-end:8px}
.esc-tb{height:58px;gap:14px;padding:8px 0 0 4px}[dir=rtl] .esc-tb{padding:8px 4px 0 0}
.esc-tb b{font-size:1rem}.esc-tb span{font-size:.76rem}
.esc-tb::after{width:44px}
.escena-b{padding-top:12px}.escena-b .alt{margin:10px 4px 0}
.escena .f-kawaguchiko-fuji img{position:relative;top:-46%;height:147%;object-position:84% 50%}
.historias ul{margin-inline:-10px;padding-inline:14px;gap:12px}.historias li{flex-basis:70px}
.historias img{width:58px;height:58px}
.escena~.kap .izgara>li{flex-basis:62%}
.gal .ant{inset-inline-start:-8px}.gal .sig{inset-inline-end:-8px}
.firma{gap:7px}.firma img{width:36px;height:36px}.firma b{font-size:.98rem}.firma small{font-size:.75rem}
}
@media (max-width:339px){.escena-m{min-height:500px}}
@media (prefers-reduced-motion:reduce){.escena .visor-f img{animation:none!important}.esc-p{transition:none!important}}
`
