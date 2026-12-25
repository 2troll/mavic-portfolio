// Página «Manual de vida en Japón para estudiantes» (ES / EN / AR), HTML estático.
// Concepto: señalética de estación japonesa. Un panel de salidas en la cabecera, un
// mapa de líneas (capítulos numerados como paradas de un viaje de llegada a vida
// diaria), y cada capítulo con su color de línea. Sin precios (15-12-2026).
// Textos en scripts/manual-japon-datos.mjs. Fotos generadas con Gemini Pro (suscripción), sin texto legible.
//
// Uso: node scripts/manual-japon.mjs → public/es/manual-vida-en-japon/, public/en/japan-student-life-manual/, public/ar/japan-student-life-manual/
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { D } from './manual-japon-datos.mjs'
import { X } from './manual-japon-extra.mjs'
import { R } from './manual-japon-reg.mjs'
import { V } from './manual-japon-vida.mjs'
import { T } from './manual-japon-tips.mjs'

// Capítulos y preguntas añadidos: se suman a los base antes de validar.
for (const l of ['es', 'en', 'ar']) {
  D[l].caps.push(...X[l].caps, ...V[l].caps, ...T[l].caps, ...R[l].caps)
  D[l].faq.push(...X[l].faq, ...V[l].faq, ...T[l].faq)
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { WA_TONY, TG_TONY } = await import('../src/v7/contenido.ts')

const BASE = 'https://tonykansaiguide.com'
const LANGS = ['es', 'en', 'ar']
const RUTA = { es: '/es/manual-vida-en-japon/', en: '/en/japan-student-life-manual/', ar: '/ar/japan-student-life-manual/' }
const PACK = { es: '/es/estudiantes-en-japon/', en: '/en/international-students-japan/', ar: '/ar/international-students-japan/' }
const HOY = new Date().toISOString().slice(0, 10)
// Un color por capítulo, como las líneas de un mapa de metro (todos con texto blanco legible).
const LINEA = ['#0b5d4b', '#7a5c00', '#2f5d9e', '#8c2f6b', '#17696a', '#5b3a8c', '#1d5aa6', '#c8342b', '#a35a00', '#6a3fa0', '#007a8a', '#8a4b2d', '#2a7a2a', '#b0286b', '#3b4a54', '#0d6e8f', '#9a3b00', '#2b6a3d', '#7b2d8e', '#006b8f', '#a02c4a', '#3d5a1f', '#1f4e8c', '#8a5a00', '#5a2d82', '#0f6b5c', '#b0431f']

// Fotos generadas con Gemini Pro (app web, 15-12-2026); una por capítulo, con su texto alternativo.
const FOTO = {
  transporte: ['estacion', { es: 'Un estudiante y un guía local miran el mapa del móvil en una estación de tren de Osaka', en: 'A student and a local guide look at a phone map in an Osaka train station', ar: 'طالب ومرشد محلي ينظران إلى خريطة الهاتف في محطة قطار بأوساكا' }],
  basura: ['barrio', { es: 'Calle residencial japonesa con las bolsas de basura separadas bajo una red y bicicletas aparcadas', en: 'Japanese residential street with sorted trash bags under a net and parked bicycles', ar: 'شارع سكني ياباني فيه أكياس نفايات مفروزة تحت شبكة ودراجات متوقفة' }],
  papeleo: ['ayuntamiento', { es: 'Un estudiante entrega su pasaporte y su tarjeta de residencia en la ventanilla de un ayuntamiento japonés', en: 'A student hands over a passport and residence card at a Japanese city hall counter', ar: 'طالب يسلّم جواز سفره وبطاقة إقامته عند شباك بلدية يابانية' }],
  dinero: ['cajero', { es: 'Un estudiante saca yenes de un cajero automático dentro de un konbini', en: 'A student withdraws yen from an ATM inside a convenience store', ar: 'طالب يسحب الين من جهاز صراف داخل متجر صغير' }],
  casa: ['genkan', { es: 'La entrada (genkan) de un apartamento japonés con los zapatos ordenados', en: 'The genkan entrance of a Japanese apartment with shoes neatly placed', ar: 'مدخل (جينكان) شقة يابانية مع أحذية مرتّبة' }],
  zonas: ['calle-kioto', { es: 'Calle tranquila de Kioto con casas de madera y una bicicleta aparcada', en: 'Quiet Kyoto street with wooden houses and a parked bicycle', ar: 'شارع هادئ في كيوتو ببيوت خشبية ودراجة متوقفة' }],
  compras: ['tienda-100', { es: 'Un estudiante mira productos en una tienda japonesa de todo a 100 yenes', en: 'A student browses a Japanese 100-yen shop', ar: 'طالب يتصفح منتجات في متجر ياباني بسعر 100 ين' }],
  comida: ['supermercado', { es: 'Un estudiante lee la etiqueta de un producto en un supermercado japonés', en: 'A student reads a product label in a Japanese supermarket', ar: 'طالب يقرأ ملصق منتج في سوبرماركت ياباني' }],
}

const _t = (es, en, ar) => ({ es, en, ar })
const FOTO2 = {
  'calendario-basura': ['basura-calendario', _t('Kenji, guía del equipo, explica a Lucía el calendario de recogida de basura junto a un punto de recogida', 'Kenji, a team guide, explains the trash collection calendar to Lucía next to a collection point', 'كينجي، مرشد من الفريق، يشرح للوسيا تقويم جمع النفايات بجانب نقطة الجمع')],
  'trash-calendar': ['basura-calendario', _t('', 'Kenji, a team guide, explains the trash collection calendar to Lucía next to a collection point', 'كينجي، مرشد من الفريق، يشرح للوسيا تقويم جمع النفايات بجانب نقطة الجمع')],
  konbini: ['konbini', _t('Lucía usa la máquina de copias e impresión de un konbini mientras Kenji le muestra la pantalla', 'Lucía uses the copy and print machine in a konbini while Kenji shows her the screen', 'لوسيا تستخدم جهاز النسخ والطباعة في كونبيني بينما يريها كينجي الشاشة')],
  'papeles-fotos': ['ayuntamiento-lucia', _t('Lucía entrega su pasaporte y su tarjeta de residencia en la ventanilla de un ayuntamiento, acompañada por Kenji', 'Lucía hands over her passport and residence card at a city hall counter, accompanied by Kenji', 'لوسيا تسلّم جواز سفرها وبطاقة إقامتها عند شباك البلدية برفقة كينجي')],
  bicicleta: ['bicicleta', _t('Kenji enseña a Lucía la pegatina de registro antirrobo de una bicicleta en un aparcamiento junto a la estación', 'Kenji shows Lucía the anti-theft registration sticker on a bicycle at a station bike park', 'كينجي يُري لوسيا ملصق تسجيل مكافحة السرقة على دراجة في موقف بجانب المحطة')],
}
FOTO2['papers-photos'] = FOTO2['papeles-fotos']; FOTO2.bicycle = FOTO2.bicicleta

const P = {
  es: { h: 'Conoce a Lucía y a Kenji', p: 'Así es el programa: una estudiante que llega y un ayudante del equipo que la acompaña 3 o 4 días para que todo salga a la primera.', alt: 'Lucía y Kenji, junto a la máquina de copias de un konbini', a: ['Lucía', 'La estudiante recién llegada', 'Representa a tu hijo o hija: llega con maletas, dudas y ganas. No sabe aún cómo se tira la basura ni dónde imprimir un papel.'], b: ['Kenji', 'El ayudante del equipo', 'Guía local que siempre está a su lado: explica, acompaña a las ventanillas, enseña los trucos y se asegura de que nada se quede sin resolver.'], ia: 'Personajes ilustrativos; imágenes creadas con inteligencia artificial.' },
  en: { h: 'Meet Lucía and Kenji', p: 'This is how the program works: a student who has just arrived and a team helper who stays with her for 3 or 4 days so everything goes right the first time.', alt: 'Lucía and Kenji next to the copy machine of a konbini', a: ['Lucía', 'The newly arrived student', 'She stands for your son or daughter: arriving with suitcases, questions and enthusiasm. She does not yet know how trash works or where to print a form.'], b: ['Kenji', 'The team helper', 'A local guide who is always at her side: he explains, goes with her to the counters, shows the tricks and makes sure nothing is left unsolved.'], ia: 'Illustrative characters; images created with artificial intelligence.' },
  ar: { h: 'تعرّف على لوسيا وكينجي', p: 'هكذا يعمل البرنامج: طالبة وصلت للتو ومساعد من الفريق يرافقها 3 أو 4 أيام ليسير كل شيء من المرة الأولى.', alt: 'لوسيا وكينجي بجانب جهاز النسخ في كونبيني', a: ['لوسيا', 'الطالبة الوافدة حديثاً', 'تمثل ابنك أو ابنتك: تصل بحقائبها وأسئلتها وحماسها. لا تعرف بعد كيف تُرمى النفايات ولا أين تطبع ورقة.'], b: ['كينجي', 'مساعد الفريق', 'مرشد محلي بجانبها دائماً: يشرح ويرافقها إلى الشبابيك ويُريها الحيل ويتأكد ألا يبقى شيء دون حل.'], ia: 'شخصيات توضيحية؛ الصور أُنشئت بالذكاء الاصطناعي.' },
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const wa = (msg) => `https://wa.me/${WA_TONY}?text=${encodeURIComponent(msg)}`
const num = (lang, n) => (lang === 'ar' ? String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n))

// Reglas de contenido de Tony: halal, sin pagos no permitidos, sin hebreo.
const PROHIBIDO = /alcohol|sake|cerveza|beer|vino|wine|cerdo|pork|hebre|paypal|pagos? por transferencia/i
for (const l of LANGS) {
  const m = JSON.stringify(D[l], (k, v) => (typeof v === 'function' ? v(1, 2) : v)).match(PROHIBIDO)
  if (m) throw new Error(`manual-japon: palabra no permitida en ${l}: «${m[0]}»`)
  if (D[l].caps.length !== D.es.caps.length || D[l].list.length !== D.es.list.length) throw new Error(`manual-japon: ${l} no cuadra con es`)
}

const CSS = `
.reg{padding:56px 0;background:#fff}
.reg .k{display:grid;gap:28px}
@media (min-width:860px){.reg .k{grid-template-columns:1fr 1.2fr;align-items:start}}
.reg h2{font-size:clamp(26px,3.8vw,40px);margin-bottom:10px}
.reg p{color:var(--gris);max-width:56ch}
.reg form{display:grid;gap:14px;background:var(--b);border:1px solid var(--linea);border-radius:14px;padding:26px}
.pasos{margin-top:26px;display:grid;gap:16px}
.pasos li{display:flex;gap:14px;align-items:flex-start}
.pasos b{flex:none;width:36px;height:36px;border-radius:50%;background:var(--verde);color:#fff;display:grid;place-items:center;font:700 16px var(--disp)}
.pasos strong{display:block;font-weight:700}
.pasos span{color:var(--gris);font-size:15px}
.reg label{display:grid;gap:6px;font-weight:600;font-size:15px}
.reg input{font:inherit;padding:13px 14px;border:1.5px solid var(--linea);border-radius:8px;background:var(--b);color:var(--ink)}
.reg input:focus{border-color:var(--verde);outline:none;box-shadow:0 0 0 3px rgba(11,93,75,.2)}
.reg .bt{justify-self:start;border:0;cursor:pointer;font:700 16px var(--sans)}
.pago{padding:44px 0;background:var(--b2)}
.pago .k{border-inline-start:5px solid var(--sol);padding-inline-start:24px}
.pago h2{font-size:clamp(22px,3vw,30px);margin-bottom:8px}
.pago p{max-width:64ch;color:var(--gris)}
.bt2{display:inline-block;margin-top:16px;padding:12px 20px;border:1.5px solid var(--ink);border-radius:6px;font-weight:600;text-decoration:none}
html.lenis{scroll-behavior:auto}
.foto{will-change:transform}
@media print{.reg,.pago{display:none!important}}
.imp{margin-top:14px;margin-inline-start:12px;background:transparent;color:inherit;border:1.5px solid currentColor;border-radius:6px;padding:11px 18px;font:600 15px var(--sans);cursor:pointer}
.fuentes{padding:48px 0;background:var(--b2)}
.fuentes h2{font-size:clamp(24px,3.4vw,34px);margin-bottom:10px}
.fuentes p{max-width:64ch;color:var(--gris)}
.fuentes ul{margin:16px 0;display:grid;gap:8px}
.fuentes li a{font-weight:600}
.fuentes .rev{font-size:14px}
@media print{.cab,.mapa,.imp,.bt,.canales,.cierre,.panel{display:none!important}body{background:#fff;font-size:12pt}.cap,.plan,.lista,.faq,.fuentes{break-inside:avoid-page;padding:18px 0!important;background:#fff!important}.foto{max-height:240px;object-fit:cover}details>p{display:block!important}a{text-decoration:none}}
:root{--b:#f5f6f2;--b2:#e9ece5;--ink:#10201a;--noche:#08241d;--verde:#0b5d4b;--sol:#f4c430;--gris:#52615a;--linea:rgba(16,32,26,.16);--rojo:#b3261e;
--sans:'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif;--disp:'Bricolage Grotesque','Instrument Sans',system-ui,sans-serif}
html[dir=rtl]{--sans:'IBM Plex Sans Arabic',system-ui,sans-serif;--disp:'IBM Plex Sans Arabic',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
body{margin:0;background:var(--b);color:var(--ink);font:400 17px/1.65 var(--sans);overflow-x:hidden}
h1,h2,h3,p,ul,ol{margin:0}
ul,ol{padding:0;list-style:none}
a{color:inherit;text-underline-offset:3px}
[dir=ltr]{unicode-bidi:isolate}
:focus-visible{outline:3px solid var(--sol);outline-offset:2px}
.k{max-width:1180px;margin:0 auto;padding:0 18px}
@media (min-width:760px){.k{padding:0 32px}}
h1,h2,h3{font-family:var(--disp);letter-spacing:-.015em;line-height:1.08;text-wrap:balance}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:0;line-height:1.35}

/* Cabecera */
.cab{background:var(--noche);color:#fff}
.cab .k{display:flex;align-items:center;gap:14px;min-height:58px}
.marca{font:700 17px/1 var(--disp);text-decoration:none;margin-inline-end:auto}
.idiomas{display:flex;gap:4px}
.idiomas a{padding:6px 10px;border-radius:6px;font-size:14px;text-decoration:none;color:#cfe3da}
.idiomas a:hover{background:rgba(255,255,255,.1)}
.cab .bt{display:none}
@media (min-width:760px){.cab .bt{display:inline-flex}}

/* Botón */
.bt{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 22px;border-radius:8px;background:var(--sol);color:#1a1500;font:600 16px/1 var(--sans);text-decoration:none}
.bt:hover{background:#ffd54a}
.cab .bt{min-height:40px;padding:0 16px;font-size:14px}

/* Héroe */
.heroe{background:var(--noche);color:#fff;padding:34px 0 52px}
.heroe .k{display:grid;gap:36px}
@media (min-width:980px){.heroe{padding:70px 0 84px}.heroe .k{grid-template-columns:1.1fr .9fr;align-items:center;gap:56px}}
h1{font-size:clamp(38px,7vw,76px);font-weight:700}
html[dir=rtl] h1{font-size:clamp(34px,6vw,62px)}
.lead{margin-top:20px;font-size:18px;color:#cfe3da;max-width:60ch}
.heroe .bt{margin-top:28px}
.nota{margin-top:20px;font-size:14px;color:#9db8ad;max-width:60ch}

/* Portada tipo Apple: foto a lo grande, titular enorme y texto encima */
.heroe{position:relative;min-height:88vh;display:flex;align-items:center;padding:96px 0 72px;background:#0a1512 var(--h) 78% center/cover no-repeat;isolation:isolate}
.heroe::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(6,20,16,.92) 0%,rgba(6,20,16,.78) 34%,rgba(6,20,16,.12) 68%,rgba(6,20,16,0) 100%)}
html[dir=rtl] .heroe{background-position:22% center}
html[dir=rtl] .heroe::before{background:linear-gradient(270deg,rgba(6,20,16,.92) 0%,rgba(6,20,16,.78) 34%,rgba(6,20,16,.12) 68%,rgba(6,20,16,0) 100%)}
.heroe .k{display:block;width:100%}
.heroe .ht{max-width:620px}
.heroe h1{font-size:clamp(44px,8vw,96px);line-height:1.02;letter-spacing:-.035em;font-weight:700}
html[dir=rtl] .heroe h1{letter-spacing:0;font-size:clamp(38px,6.4vw,78px);line-height:1.15}
.heroe .lead{font-size:clamp(18px,2.1vw,24px);line-height:1.45;color:#e3efe9;max-width:34em}
@media (max-width:760px){.heroe{min-height:0;align-items:flex-end;padding:300px 0 40px;background-position:70% top;background-size:auto 340px}.heroe::before{background:linear-gradient(180deg,rgba(6,20,16,0) 0,rgba(6,20,16,.55) 220px,#0a1512 330px)}}
.salidas{background:var(--noche);padding:28px 0 36px}
.salidas .panel{max-width:760px;margin:0 auto;background:rgba(0,0,0,.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:18px}
.pers{padding:72px 0;background:var(--b)}
.pers .k{display:grid;gap:36px;align-items:center}
@media (min-width:980px){.pers .k{grid-template-columns:1.1fr .9fr;gap:64px}}
.pers-f img{display:block;width:100%;height:auto;border-radius:20px;box-shadow:0 30px 60px -30px rgba(8,36,29,.5)}
.pers-t h2{font-size:clamp(30px,4.4vw,52px);letter-spacing:-.03em;line-height:1.05}
html[dir=rtl] .pers-t h2{letter-spacing:0}
.pers-t>p{margin-top:14px;color:var(--gris);font-size:18px;max-width:44ch}
.pers-c{display:grid;gap:14px;margin-top:24px}
@media (min-width:600px){.pers-c{grid-template-columns:1fr 1fr}}
.pers-c article{background:#fff;border-radius:16px;padding:18px 20px;border:1px solid var(--linea)}
.pers-c h3{font-size:22px;letter-spacing:-.02em}
.pers-c b{display:block;margin:2px 0 8px;font-size:14px;color:var(--verde)}
.pers-c p{font-size:15.5px;color:var(--gris)}
.pers .ia{margin-top:16px;font-size:13px;color:var(--gris)}
.foto{border-radius:16px}

/* Panel de salidas: lo memorable de la página */
.panel{background:#000;border-radius:10px;border:2px solid #1b3a31;padding:16px 18px 10px;font-family:var(--sans)}
.panel h2{font:600 13px/1 var(--sans);color:#9db8ad;letter-spacing:.04em;margin-bottom:10px}
html[dir=rtl] .panel h2{letter-spacing:0}
.panel table{width:100%;border-collapse:collapse}
.panel th{font:500 12px/1 var(--sans);color:#6f8f82;text-align:start;padding:0 8px 8px 0;border-bottom:1px solid #1b3a31}
html[dir=rtl] .panel th{padding:0 0 8px 8px}
.panel td{padding:13px 8px 13px 0;border-bottom:1px solid #12251f;color:var(--sol);font:600 17px/1.3 var(--sans);vertical-align:top}
html[dir=rtl] .panel td{padding:13px 0 13px 8px}
.panel td:first-child{width:3.2em;font-family:var(--disp);font-size:24px}
.panel td:last-child{color:#5fe0a0;white-space:nowrap;font-size:14px;width:1%}
.panel tr{animation:fila .5s both}
.panel tr:nth-child(1){animation-delay:.2s}.panel tr:nth-child(2){animation-delay:.55s}.panel tr:nth-child(3){animation-delay:.9s}.panel tr:nth-child(4){animation-delay:1.25s}
@keyframes fila{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}

/* Mapa de capítulos */
.mapa{position:sticky;top:0;z-index:30;background:var(--b);border-bottom:1px solid var(--linea)}
.mapa ul{display:flex;gap:6px;overflow-x:auto;padding:10px 0;scrollbar-width:none}
.mapa ul::-webkit-scrollbar{display:none}
.mapa a{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px 0 6px;border-radius:999px;border:1px solid var(--linea);background:#fff;text-decoration:none;font-size:14px;white-space:nowrap}
html[dir=rtl] .mapa a{padding:0 6px 0 14px}
.mapa a b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;font:700 13px/1 var(--sans)}
.mapa a:hover{border-color:var(--ink)}
.mapa a[aria-current=true]{background:var(--ink);color:#fff;border-color:var(--ink)}

/* Capítulos */
.cap{padding:56px 0 52px;border-top:8px solid var(--c);scroll-margin-top:60px}
.cap:nth-of-type(even){background:var(--b2)}
.cap .k{display:grid;gap:28px}
@media (min-width:980px){.cap .k{grid-template-columns:.8fr 1.2fr;gap:64px}.cap-t{position:sticky;top:90px;align-self:start}}
.ins{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--c);color:#fff;font:700 22px/1 var(--disp);margin-bottom:16px}
.cap h2{font-size:clamp(28px,4vw,42px);font-weight:700}
.cap-t p{margin-top:14px;color:var(--gris);font-size:18px;max-width:44ch}
.foto{display:block;width:100%;height:auto;margin-top:22px;border-radius:6px}
.dos{display:grid;gap:22px}
@media (min-width:640px){.dos{grid-template-columns:1fr 1fr}}
.dos h3{font:700 15px/1 var(--sans);margin-bottom:12px;color:var(--c)}
.dos .ev h3{color:var(--rojo)}
.dos li{position:relative;padding-inline-start:26px;margin-bottom:12px}
.hz li::before{content:'';position:absolute;inset-inline-start:0;top:.55em;width:12px;height:12px;border-radius:50%;background:var(--c)}
.ev li::before{content:'×';position:absolute;inset-inline-start:2px;top:-.05em;font:700 22px/1.4 var(--sans);color:var(--rojo)}
.frase{grid-column:1/-1;margin-top:6px;padding:16px 20px;background:#fff;border-inline-start:6px solid var(--c);border-radius:4px}
.frase small{display:block;font-size:13px;color:var(--gris)}
.frase b{display:block;margin:2px 0;font:700 clamp(20px,2.6vw,26px)/1.25 var(--disp);color:var(--c)}
.frase span{color:var(--gris)}

/* Plan */
.plan{padding:64px 0;background:var(--noche);color:#fff}
.plan h2{font-size:clamp(30px,4.4vw,48px);font-weight:700}
.plan>.k>p{margin-top:12px;color:#cfe3da;max-width:62ch}
.dias{display:grid;gap:14px;margin-top:34px}
@media (min-width:760px){.dias{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1100px){.dias{grid-template-columns:repeat(4,1fr)}}
.dia{background:#0f3329;border-top:6px solid var(--sol);padding:20px 20px 22px;border-radius:0 0 8px 8px}
.dia small{font:700 14px/1 var(--sans);color:var(--sol)}
.dia h3{margin:8px 0 14px;font-size:22px}
.dia li{margin-bottom:9px;padding-inline-start:18px;position:relative;font-size:16px;color:#dbece4}
.dia li::before{content:'';position:absolute;inset-inline-start:0;top:.62em;width:7px;height:7px;background:var(--sol);border-radius:50%}
.dia p{margin-top:14px;padding-top:12px;border-top:1px solid #1d4a3c;font-weight:600;color:#fff;font-size:15px}

/* Lista de los padres */
.lista{padding:64px 0}
.lista .k{display:grid;gap:28px}
@media (min-width:980px){.lista .k{grid-template-columns:.8fr 1.2fr;gap:64px}}
.lista h2{font-size:clamp(28px,4vw,42px);font-weight:700}
.lista .k>div>p{margin-top:12px;color:var(--gris)}
progress{width:100%;height:12px;margin-top:20px;accent-color:var(--verde)}
#prog{margin-top:8px;font-weight:600}
.lista ul{display:grid;gap:8px}
.lista label{display:flex;gap:14px;align-items:flex-start;padding:14px 16px;background:#fff;border:1px solid var(--linea);border-radius:8px;cursor:pointer}
.lista input{width:22px;height:22px;margin:2px 0 0;accent-color:var(--verde);flex:none}
.lista input:checked+span{text-decoration:line-through;color:var(--gris)}

/* Preguntas */
.faq{padding:56px 0;background:var(--b2)}
.faq .k{max-width:860px}
.faq h2{font-size:clamp(28px,4vw,40px);margin-bottom:22px}
details{border-bottom:1px solid var(--linea)}
summary{cursor:pointer;padding:18px 0;font:600 18px/1.4 var(--sans);list-style:none;display:flex;justify-content:space-between;gap:16px}
summary::-webkit-details-marker{display:none}
summary::after{content:'+';font-size:24px;line-height:1;color:var(--verde)}
details[open] summary::after{content:'−'}
details p{padding:0 0 20px;color:var(--gris);max-width:68ch}

/* Cierre y pie */
.cierre{background:var(--verde);color:#fff;padding:64px 0}
.cierre h2{font-size:clamp(30px,4.6vw,52px);font-weight:700}
.cierre p{margin-top:14px;max-width:56ch;color:#e0f1ea;font-size:18px}
.cierre .bt{margin-top:26px}
.canales{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.canales a{display:inline-flex;gap:8px;align-items:center;min-height:44px;padding:0 16px;border:1px solid rgba(255,255,255,.4);border-radius:8px;text-decoration:none;font-size:15px}
.canales a:hover{background:rgba(255,255,255,.12)}
footer{background:var(--noche);color:#9db8ad;padding:36px 0;font-size:15px}
footer .k{display:grid;gap:16px}
footer nav{display:flex;flex-wrap:wrap;gap:6px 22px}
footer p{max-width:70ch}
`

const JS = `
(function(){
  var secs=[].slice.call(document.querySelectorAll('.cap')),links=[].slice.call(document.querySelectorAll('.mapa a'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){var on=a.getAttribute('href')==='#'+e.target.id;if(on){a.setAttribute('aria-current','true');a.scrollIntoView({block:'nearest',inline:'center'})}else a.removeAttribute('aria-current')})}})},{rootMargin:'-30% 0px -60% 0px'});
    secs.forEach(function(s){io.observe(s)});
  }
  var cks=[].slice.call(document.querySelectorAll('.lista input')),p=document.getElementById('prog'),bar=document.getElementById('bar'),key='manual-japon-'+document.documentElement.lang,txt=p.getAttribute('data-t').split('|');
  var st={};try{st=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  function pinta(){var n=cks.filter(function(c){return c.checked}).length;bar.value=n;p.textContent=txt[0]+n+txt[1]+cks.length+txt[2]}
  cks.forEach(function(c,i){c.checked=!!st[i];c.addEventListener('change',function(){st[i]=c.checked;try{localStorage.setItem(key,JSON.stringify(st))}catch(e){}pinta()})});
  pinta();
  var f=document.getElementById('regf');
  if(f)f.addEventListener('submit',function(ev){ev.preventDefault();var et=JSON.parse(f.getAttribute('data-et')),m=f.getAttribute('data-msg'),l=[];
    Object.keys(et).forEach(function(k){var v=(f.elements[k]&&f.elements[k].value||'').trim();if(v)l.push(et[k]+': '+v)});
    window.open(f.getAttribute('data-wa')+'?text='+encodeURIComponent(m+(l.length?'\\n'+l.join('\\n'):'')),'_blank','noopener')});
  // Movimiento: desplazamiento suave (Lenis) y las fotos se revelan al entrar (GSAP). Nada si el usuario pide menos movimiento.
  window.addEventListener('load',function(){
    if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap||!window.ScrollTrigger||!window.Lenis)return;
    gsap.registerPlugin(ScrollTrigger);
    var lenis=new Lenis({anchors:true,lerp:.1});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
    gsap.utils.toArray('.foto').forEach(function(img){
      gsap.fromTo(img,{scale:1.12,clipPath:'inset(8% 6% 8% 6% round 18px)'},{scale:1,clipPath:'inset(0% 0% 0% 0% round 6px)',ease:'none',scrollTrigger:{trigger:img,start:'top 92%',end:'top 38%',scrub:true}});
    });
  });
})();
`

function pagina(lang) {
  const t = D[lang]
  const rtl = lang === 'ar'
  const url = BASE + RUTA[lang]
  const desc = t.lead.slice(0, 300)
  const tp = t.progreso('\u0001', '\u0002').split(/\u0001|\u0002/) // [antes, entre, después]
  const nombre = (c) => c[1]

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: t.title, description: desc, inLanguage: lang, dateModified: HOY, publisher: { '@type': 'Organization', name: 'Tony Kansai Guide', url: BASE } },
      { '@type': 'ItemList', name: t.h1, itemListElement: t.caps.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: nombre(c), url: `${url}#${c[0]}` })) },
      { '@type': 'FAQPage', inLanguage: lang, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'Service', '@id': `${url}#servicio`, name: t.h1, description: desc, inLanguage: lang, serviceType: 'Student arrival and daily-life guidance in Japan', areaServed: { '@type': 'Country', name: 'Japan' }, audience: { '@type': 'Audience', audienceType: 'International students and their parents' }, provider: { '@type': 'Organization', name: 'Tony Kansai Guide', url: BASE } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: t.h1, item: url }] },
    ],
  }

  const fuentes = rtl
    ? 'family=IBM+Plex+Sans+Arabic:wght@400;500;600;700'
    : 'family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600;700'

  const capitulo = (c, i) => {
    const [id, h, intro, hazlo, evita, frase] = c
    return `<section class="cap" id="${id}" style="--c:${LINEA[i % LINEA.length]}"><div class="k">
<div class="cap-t"><div class="ins" aria-hidden="true">${num(lang, i + 1)}</div><h2>${esc(h)}</h2><p>${esc(intro)}</p>${(FOTO[id] || (FOTO2[id] && FOTO2[id][1][lang] ? FOTO2[id] : null)) ? (() => { const f = FOTO[id] || FOTO2[id]; const nueva = !FOTO[id]; return `<img class="foto" src="/manual-japon/${f[0]}.jpg" alt="${esc(f[1][lang])}" width="${nueva ? 1600 : 1400}" height="${nueva ? 900 : 933}" loading="lazy">` })() : ''}</div>
<div class="dos">
<div class="hz"><h3>${esc(t.ui.hazlo)}</h3><ul>${hazlo.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
<div class="ev"><h3>${esc(t.ui.evita)}</h3><ul>${evita.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
<div class="frase"><small>${esc(t.ui.frase)}</small><b dir="ltr">${esc(frase[0])}</b><span>${esc(frase[1])}</span></div>
</div></div></section>`
  }

  return `<!doctype html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}" data-estatica="manual-japon">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#08241d">
<link rel="canonical" href="${url}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${BASE}${RUTA[l]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${BASE}${RUTA.en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fuentes}&display=swap">
<style>${CSS}</style>
</head>
<body>
<header class="cab"><div class="k"><a class="marca" href="/${lang}/">Tony Kansai Guide</a>
<nav class="idiomas" aria-label="${esc(t.otros)}">${LANGS.filter((l) => l !== lang).map((l) => `<a href="${RUTA[l]}" hreflang="${l}" lang="${l}">${l === 'ar' ? 'العربية' : l === 'es' ? 'Español' : 'English'}</a>`).join('')}</nav>
<a class="bt" href="${esc(wa(t.msg))}" rel="noopener">${esc(t.cta)}</a></div></header>
<main>
<section class="heroe" style="--h:url(/manual-japon/portada.jpg)"><div class="k">
<div class="ht"><h1>${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p>
<a class="bt" href="${esc(wa(t.msg))}" rel="noopener">${esc(t.cta)}</a>
<button type="button" class="imp" onclick="window.print()">${esc(X[lang].imprimir)}</button>
<p class="nota">${esc(t.nota)}</p></div>
</div></section>
<section class="salidas"><div class="k"><div class="panel"><h2>${esc(t.boardH)}</h2><table><thead><tr>${t.boardCols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
<tbody>${t.board.map(([d, dest, est]) => `<tr><td>${esc(num(lang, d))}</td><td>${esc(dest)}</td><td>${esc(est)}</td></tr>`).join('')}</tbody></table></div>
</div></section>
<section class="pers"><div class="k"><div class="pers-f"><img src="/manual-japon/konbini.jpg" alt="${esc(P[lang].alt)}" width="1600" height="900" loading="lazy"></div>
<div class="pers-t"><h2>${esc(P[lang].h)}</h2><p>${esc(P[lang].p)}</p>
<div class="pers-c"><article><h3>${esc(P[lang].a[0])}</h3><b>${esc(P[lang].a[1])}</b><p>${esc(P[lang].a[2])}</p></article><article><h3>${esc(P[lang].b[0])}</h3><b>${esc(P[lang].b[1])}</b><p>${esc(P[lang].b[2])}</p></article></div>
<p class="ia">${esc(P[lang].ia)}</p></div></div></section>

<nav class="mapa" aria-label="${esc(t.mapa)}"><div class="k"><ul>${t.caps.map((c, i) => `<li><a href="#${c[0]}" style="--c:${LINEA[i % LINEA.length]}"><b aria-hidden="true">${num(lang, i + 1)}</b>${esc(c[1].split(':')[0])}</a></li>`).join('')}</ul></div></nav>

${t.caps.map(capitulo).join('\n')}

<section class="plan" id="plan"><div class="k"><h2>${esc(t.planH)}</h2><p>${esc(t.planP)}</p>
<div class="dias">${t.plan.map((p) => `<article class="dia"><small>${esc(p.d)}</small><h3>${esc(p.t)}</h3><ul>${p.i.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(p.r)}</p></article>`).join('')}</div></div></section>

<section class="lista" id="lista"><div class="k"><div><h2>${esc(t.listH)}</h2><p>${esc(t.listP)}</p>
<progress id="bar" max="${t.list.length}" value="0" aria-label="${esc(t.listH)}"></progress><p id="prog" data-t="${esc(tp.join('|'))}" aria-live="polite"></p></div>
<ul>${t.list.map((x) => `<li><label><input type="checkbox"><span>${esc(x)}</span></label></li>`).join('')}</ul></div></section>

<section class="faq" id="preguntas"><div class="k"><h2>${esc(t.faqH)}</h2>
${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>

<section class="reg" id="registro"><div class="k"><div><h2>${esc(R[lang].reg.h)}</h2><p>${esc(R[lang].reg.p)}</p><ol class="pasos">${R[lang].reg.pasos.map(([a, b], i) => `<li><b aria-hidden="true">${num(lang, i + 1)}</b><div><strong>${esc(a)}</strong><span>${esc(b)}</span></div></li>`).join('')}</ol></div>
<form id="regf" data-wa="${esc(`https://wa.me/${WA_TONY}`)}" data-msg="${esc(R[lang].reg.plantilla)}" data-et="${esc(JSON.stringify(R[lang].reg.etiquetas))}">
${R[lang].reg.campos.map(([n, l, ty]) => `<label><span>${esc(l)}</span><input name="${n}" type="${ty}" autocomplete="off"></label>`).join('')}
<button type="submit" class="bt">${esc(R[lang].reg.btn)}</button></form></div></section>

<section class="pago" id="pago"><div class="k"><h2>${esc(R[lang].pago.h)}</h2><p>${esc(R[lang].pago.p)}</p>
<a class="bt2" href="https://wa.me/34665777507" rel="noopener">${esc(R[lang].pago.btn)}</a></div></section>

<section class="fuentes" id="fuentes"><div class="k"><h2>${esc(X[lang].fuentesH)}</h2><p>${esc(X[lang].fuentesP)}</p>
<ul>${X[lang].fuentes.map(([n, u]) => `<li><a href="${u}" rel="noopener">${esc(n)}</a></li>`).join('')}</ul><p class="rev">${esc(X[lang].rev)}: <bdi dir="ltr">${HOY}</bdi></p></div></section>

<section class="cierre"><div class="k"><h2>${esc(t.cierreH)}</h2><p>${esc(t.cierreP)}</p>
<a class="bt" href="${esc(wa(t.msg))}" rel="noopener">${esc(t.cta)}</a>
<p>${esc(R[lang].contacto.p)} ${esc(R[lang].contacto.otros)}</p>
<ul class="canales">
<li><a href="https://www.instagram.com/tonykansaiguide/" rel="noopener">Instagram</a></li>
<li><a href="${esc(wa(t.msg))}" rel="noopener">WhatsApp</a></li>
<li><a href="https://t.me/${TG_TONY}" rel="noopener">Telegram</a></li>
<li><a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a></li></ul></div></section>
</main>
<footer><div class="k"><nav><a href="/${lang}/">${esc(t.nav.casa)}</a><a href="${PACK[lang]}">${esc(t.nav.pack)}</a>${LANGS.filter((l) => l !== lang).map((l) => `<a href="${RUTA[l]}" hreflang="${l}">${l === 'ar' ? 'العربية' : l === 'es' ? 'Español' : 'English'}</a>`).join('')}</nav>
<p>${esc(t.pie)}</p><p>${esc(t.act)}: <bdi dir="ltr">${HOY}</bdi></p></div></footer>
<script src="/manual-japon/vendor/gsap.min.js" defer></script><script src="/manual-japon/vendor/ScrollTrigger.min.js" defer></script><script src="/manual-japon/vendor/lenis.min.js" defer></script>
<script>${JS}</script>
</body>
</html>
`
}

for (const lang of LANGS) {
  const dir = join(root, 'public', RUTA[lang])
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), pagina(lang))
  console.log('manual-japon:', RUTA[lang])
}
