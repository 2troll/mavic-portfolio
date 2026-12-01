// Reseñas de Iheb en TODAS sus páginas (FR, AR, EN).
//
// Hasta el 1-12-2026 solo /fr/ y /fr/avis-clients/ las enseñaban: las ~40
// páginas en árabe e inglés no tenían sección, así que quien dejaba su reseña
// desde /ar/tokyo/taqyim/ o /en/tokyo-anime-guide/review/ no la veía en
// ningún sitio. Aquí se piden una vez al Worker durante el build (para que
// Google y las IAs las lean en el HTML) y un script pide en el navegador las
// que lleguen después del último despliegue.
const API = 'https://tonykansaiguide.com/api/resenas/publicas?guia=iheb'

export let RESENAS_IHEB = []
try {
  const r = await fetch(API, { signal: AbortSignal.timeout(15000) })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  RESENAS_IHEB = ((await r.json()).reviews ?? []).filter((y) => y?.id && y.text && y.stars)
} catch (e) {
  console.warn(`⚠ iheb-resenas: el Worker no contestó (${e.message}); las páginas piden las reseñas en el navegador`)
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const T = {
  fr: { h2: 'Avis des voyageurs sur Iheb', media: (n, m) => `${n} avis de voyageurs, moyenne ${m}/5`, vacio: 'Pas encore d’avis publiés. Vous avez voyagé avec Iheb ? Laissez le vôtre.', dejar: 'Laisser un avis à Iheb →', form: '/fr/avis/', todas: 'Voir tous les avis →', pagina: '/fr/avis-clients/', coma: ',' },
  ar: { h2: 'آراء المسافرين في إيهاب', media: (n, m) => `${n} من آراء المسافرين، المعدل ${m} من 5`, vacio: 'لا توجد آراء منشورة بعد. سافرت مع إيهاب؟ اكتب رأيك.', dejar: 'اكتب رأيك في إيهاب ←', form: '/ar/tokyo/taqyim/', coma: '.' },
  en: { h2: 'What travelers say about Iheb', media: (n, m) => `${n} traveler reviews, average ${m}/5`, vacio: 'No published reviews yet. Traveled with Iheb? Leave yours.', dejar: 'Leave a review for Iheb →', form: '/en/tokyo-anime-guide/review/', coma: '.' },
}

const tarjeta = (y) => `<li data-id="${esc(y.id)}"><p class="yildizlar" aria-label="${y.stars}/5">${'★'.repeat(y.stars)}${'☆'.repeat(5 - y.stars)}</p><p dir="auto">${esc(y.text)}</p><p class="kaynak" dir="auto">${esc(y.name)}${y.country ? ` · ${esc(y.country)}` : ''}${y.tour ? ` · ${esc(y.tour)}` : ''}${y.date ? ` · ${esc(y.date)}` : ''}</p></li>`

// Mismo aspecto que en /fr/ (ul.yorumlar); el borde «anime» lo pone iheb-estilo.mjs.
export const RESENAS_IHEB_CSS = `ul.yorumlar{list-style:none;padding:0;display:grid;gap:12px;max-width:760px}ul.yorumlar li{background:var(--kart);border-radius:12px;padding:14px 16px}ul.yorumlar p{margin:4px 0}.yildizlar{color:#e3a400;letter-spacing:2px}`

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
<ul class="yorumlar" id="ihebResenas">${RESENAS_IHEB.map(tarjeta).join('')}</ul>
<p id="ihebResenasVacio"${n ? ' hidden' : ''}>${t.vacio}</p>
<p>${t.todas ? `<a href="${t.pagina}">${t.todas}</a> · ` : ''}<a href="${t.form}">${t.dejar}</a></p>
${script}
<script src="/resena-foto.js" data-guia="iheb" data-lista="ihebResenas" defer></script>
</section>`
}
