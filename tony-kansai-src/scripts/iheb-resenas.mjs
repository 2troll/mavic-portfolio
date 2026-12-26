// Reseñas de Iheb en TODAS sus páginas (FR, AR, EN).
//
// Hasta el 1-12-2026 solo /fr/ y /fr/avis-clients/ las enseñaban: las ~40
// páginas en árabe e inglés no tenían sección, así que quien dejaba su reseña
// desde /ar/tokyo/taqyim/ o /en/tokyo-anime-guide/review/ no la veía en
// ningún sitio. Aquí se piden una vez al Worker durante el build (para que
// Google y las IAs las lean en el HTML) y un script pide en el navegador las
// que lleguen después del último despliegue.
import { pedirResenas } from './resenas-respaldo.mjs'
const API = 'https://tonykansaiguide.com/api/resenas/publicas?guia=iheb'

export let RESENAS_IHEB = []
try {
  const r = await pedirResenas('iheb', API)
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  RESENAS_IHEB = ((await r.json()).reviews ?? []).filter((y) => y?.id && y.text && y.stars)
} catch (e) {
  console.warn(`⚠ iheb-resenas: el Worker no contestó (${e.message}); las páginas piden las reseñas en el navegador`)
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Traducciones a mano de las reseñas publicadas (el texto original no se toca).
// Una reseña nueva sale en su idioma hasta que se añada aquí por su id.
const MESES = { January: ['janvier', 'يناير'], February: ['février', 'فبراير'], March: ['mars', 'مارس'], April: ['avril', 'أبريل'], May: ['mai', 'مايو'], June: ['juin', 'يونيو'], July: ['juillet', 'يوليو'], August: ['août', 'أغسطس'], September: ['septembre', 'سبتمبر'], October: ['octobre', 'أكتوبر'], November: ['novembre', 'نوفمبر'], December: ['décembre', 'ديسمبر'] }
const fechaEn = (d, lang) => !d || lang === 'en' ? d : d.replace(/^[A-Z][a-z]+/, (m) => MESES[m]?.[lang === 'fr' ? 0 : 1] ?? m)
const ORIGINAL = {
  fr: { ver: 'Voir l’original', ar: 'arabe', it: 'italien', fr: 'français' },
  ar: { ver: 'عرض النص الأصلي', ar: 'العربية', it: 'الإيطالية', fr: 'الفرنسية' },
  en: { ver: 'See original', ar: 'Arabic', it: 'Italian', fr: 'French' },
}
const TRADUCCIONES = {
  'mxlb80c3-7e14ac7c': { de: 'ar',
    fr: 'Belle expérience, très confortable. Iheb a un esprit unique, il est patient et serviable au-delà des mots. Se promener avec lui est un plaisir, l’expérience vaut le coup.',
    en: 'Lovely and comfortable. Iheb has a special spirit, and is patient and helpful beyond words. Touring with him is a pleasure and well worth it.',
    pie: { fr: 'Aliaa Mahmoud Abbas · Le Caire, Égypte · Tokyo', en: 'Aliaa Mahmoud Abbas · Cairo, Egypt · Tokyo' } },
  'mxcqzqpy-bc374431': { de: 'ar',
    fr: 'La visite était formidable. Iheb connaît beaucoup de choses sur l’histoire et la culture japonaises, et il m’a beaucoup aidé.',
    en: 'It was a wonderful tour. Iheb knows a lot about Japanese history and culture, and he helped me a great deal.',
    pie: { fr: 'Youssef · Égypte · Tokyo', en: 'Youssef · Egypt · Tokyo' } },
  'mx392z7l-8bddcecd': { de: 'ar',
    fr: 'Très bon contact, une personne gentille, des visites toujours dans les plus beaux endroits.',
    en: 'Great to deal with, a kind person, and tours always in the finest places.',
    pie: { fr: 'Razan · Palestine · Tokyo', en: 'Razan · Palestine · Tokyo' } },
  'mx3905pv-7012960f': { de: 'ar',
    fr: 'J’ai aimé le moment près du pont et de la statue de la Liberté. Iheb a été vraiment, vraiment très gentil avec nous et nous a fait nous sentir en sécurité.',
    en: 'I liked it by the bridge and the Statue of Liberty. Iheb was really, really kind to us and made us feel safe.',
    pie: { fr: 'Suleiman Mahamid · Umm al-Fahm, Palestine · Tokyo', en: 'Suleiman Mahamid · Umm al-Fahm, Palestine · Tokyo' } },
  'mx38lqhf-4f7a9554': { de: 'ar',
    fr: 'C’était une très belle journée. Je conseille à tout le monde de faire appel à lui.',
    en: 'It was a very beautiful day. I recommend him to everyone.',
    pie: { fr: 'Salim · Doha, Qatar · Tokyo', en: 'Salim · Doha, Qatar · Tokyo' } },
  'mw4fv26o-2837c365': { de: 'it',
    fr: 'Guide très disponible et sympathique.', en: 'Very helpful and friendly guide.', ar: 'مرشد متعاون جدا ولطيف.',
    pie: { fr: 'Massimo Marzolini · Serravalle Sesia, Italie · Mont Fuji', en: 'Massimo Marzolini · Serravalle Sesia, Italy · Mount Fuji', ar: 'Massimo Marzolini · إيطاليا · جبل فوجي' } },
  'mw4frmc6-eb151690': { de: 'it',
    fr: 'Guide sympathique et disponible. Même si le guide italien que nous avions réservé n’était pas là, ce fut une agréable journée.',
    en: 'Friendly and helpful guide. Although the Italian guide we had booked was not there, it was a pleasant day.',
    ar: 'مرشد لطيف ومتعاون. رغم غياب المرشد الإيطالي الذي حجزناه، كان يوما ممتعا.',
    pie: { fr: 'Campra Daniela · Italie · Mont Fuji', en: 'Campra Daniela · Italy · Mount Fuji', ar: 'Campra Daniela · إيطاليا · جبل فوجي' } },
  'mw3k2fng-78d250ca': { de: 'fr',
    en: 'Iheb is very nice and gave us a lovely day at Mount Fuji despite the poor weather. He also took some very beautiful photos of us.',
    ar: 'إيهاب لطيف جدا، وقضينا معه يوما جميلا عند جبل فوجي رغم أن الطقس لم يكن مناسبا. كما التقط لنا صورا جميلة جدا.',
    pie: { en: 'Lorella · Strassen, Luxembourg · Mount Fuji', ar: 'Lorella · لوكسمبورغ · جبل فوجي' } },
  'mw3j8o0t-98b6c1c8': { de: 'fr',
    en: 'Very interesting tour at a well-judged pace. Very friendly guide.',
    ar: 'جولة ممتعة جدا وبإيقاع مناسب. مرشد لطيف جدا.',
    pie: { en: 'Claudio · Strassen, Luxembourg · Mount Fuji', ar: 'Claudio · لوكسمبورغ · جبل فوجي' } },
}

const T = {
  fr: { h2: 'Avis des voyageurs sur Iheb', media: (n, m) => `${n} avis de voyageurs, moyenne ${m}/5`, vacio: 'Pas encore d’avis publiés. Vous avez voyagé avec Iheb ? Laissez le vôtre.', dejar: 'Laisser un avis à Iheb →', form: '/fr/avis/', todas: 'Voir tous les avis →', pagina: '/fr/avis-clients/', coma: ',' },
  ar: { h2: 'آراء المسافرين في إيهاب', media: (n, m) => `${n} من آراء المسافرين، المعدل ${m} من 5`, vacio: 'لا توجد آراء منشورة بعد. سافرت مع إيهاب؟ اكتب رأيك.', dejar: 'اكتب رأيك في إيهاب ←', form: '/ar/tokyo/taqyim/', coma: '.' },
  en: { h2: 'What travelers say about Iheb', media: (n, m) => `${n} traveler reviews, average ${m}/5`, vacio: 'No published reviews yet. Traveled with Iheb? Leave yours.', dejar: 'Leave a review for Iheb →', form: '/en/tokyo-anime-guide/review/', coma: '.' },
}

/** Tarjeta en el idioma de la página; si está traducida, el original queda a un toque. */
export function tarjetaIheb(y, lang = 'en') {
  const tr = TRADUCCIONES[y.id]
  const orig = tr?.de ?? y.lang ?? lang
  const texto = tr?.[lang]
  const pie = tr?.pie?.[lang] ?? [y.name, y.country, y.tour].filter(Boolean).join(' · ')
  const fecha = fechaEn(y.date, lang)
  const o = ORIGINAL[lang] ?? ORIGINAL.en
  return `<li data-id="${esc(y.id)}"><p class="yildizlar" aria-label="${y.stars}/5">${'★'.repeat(y.stars)}${'☆'.repeat(5 - y.stars)}</p>`
    + (texto ? `<p>${esc(texto)}</p>` : `<p lang="${esc(orig)}" dir="auto">${esc(y.text)}</p>`)
    + `<p class="kaynak" dir="auto">${esc(pie)}${fecha ? ` · ${esc(fecha)}` : ''}</p>`
    + (texto ? `<div class="rs-orig"><button type="button" aria-expanded="false" onclick="const p=this.nextElementSibling;p.hidden=!p.hidden;this.setAttribute('aria-expanded',String(!p.hidden))">${o.ver} (${o[orig]})</button><p lang="${orig}" dir="auto" hidden>${esc(y.text)}</p></div>` : '')
    + '</li>'
}

export const RESENAS_ORIG_CSS = `.rs-orig button{min-height:44px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:14px;text-decoration:underline;cursor:pointer}`
// Mismo aspecto que en /fr/ (ul.yorumlar); el borde «anime» lo pone iheb-estilo.mjs.
export const RESENAS_IHEB_CSS = `ul.yorumlar{list-style:none;padding:0;display:grid;gap:12px;max-width:760px}ul.yorumlar li{background:var(--kart);border-radius:12px;padding:14px 16px}ul.yorumlar p{margin:4px 0}@media(max-width:760px){ul.yorumlar:not(.todas){display:flex!important;overflow-x:auto;gap:12px!important;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;align-items:stretch;padding:4px 4px 12px!important}ul.yorumlar:not(.todas)>li{flex:0 0 84%;max-width:84%;scroll-snap-align:start;box-sizing:border-box;opacity:1!important}}.yildizlar{color:#e3a400;letter-spacing:2px}${RESENAS_ORIG_CSS}`

export function resenasIhebHTML(lang = 'en') {
  const t = T[lang] ?? T.en
  const n = RESENAS_IHEB.length
  const media = n ? (RESENAS_IHEB.reduce((s, y) => s + y.stars, 0) / n).toFixed(1).replace('.', t.coma) : ''
  // Las que llegan después del build se insertan sin repetir id y se oculta la línea de «aún no hay».
  const script = `<script>
fetch('/api/resenas/publicas?guia=iheb',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{
  const ul=document.getElementById('ihebResenas'); if(!d||!ul) return
  const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
  for(const y of d.reviews||[]){ if(!y.id||!y.text||!y.stars||ul.querySelector('[data-id="'+CSS.escape(y.id)+'"]')) continue
    ul.insertAdjacentHTML('afterbegin','<li data-id="'+e(y.id)+'"><p class="yildizlar">'+'★'.repeat(y.stars)+'☆'.repeat(5-y.stars)+'</p><p dir="auto">'+e(y.text)+'</p><p class="kaynak" dir="auto">'+e(y.name)+(y.country?' · '+e(y.country):'')+(y.tour?' · '+e(y.tour):'')+(y.date?' · '+e(y.date):'')+'</p></li>')
    const v=document.getElementById('ihebResenasVacio'); if(v) v.hidden=true }
}).catch(()=>{})
</script>`
  return `<section class="kap" id="opiniones" aria-labelledby="ihebResenasT">
<h2 id="ihebResenasT">${t.h2}</h2>
${n ? `<p class="yorum-ozet"><strong>${t.media(n, media)}</strong></p>` : ''}
<ul class="yorumlar" id="ihebResenas">${RESENAS_IHEB.map((y) => tarjetaIheb(y, lang)).join('')}</ul>
<p id="ihebResenasVacio"${n ? ' hidden' : ''}>${t.vacio}</p>
<p>${t.todas ? `<a href="${t.pagina}">${t.todas}</a> · ` : ''}<a href="${t.form}">${t.dejar}</a></p>
${script}
<script src="/resena-foto.js" data-guia="iheb" data-lista="ihebResenas" defer></script>
</section>`
}
