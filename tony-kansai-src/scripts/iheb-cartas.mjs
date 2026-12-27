// Cartas de tour y álbum de Iheb (27-12-2026, Tony: «como cartas legendarias, cada una con un tour»).
//   · mazoIheb: 8 cartas, cada una vende un tour. Ilustraciones de Gemini (Nano Banana) hechas con
//     fotos de Iheb; el marco es diseño propio, sin nada de marcas de cartas reales.
//   · albumIheb: fotos que mandó él por WhatsApp el 27-12-2026, retocadas solo de luz y color.
// Fuera a propósito: fotos de teamLab (no permiten uso comercial sin permiso), de cajas de juegos
// con personajes y de desconocidos o niños.
// Precios: salen de iheb-temporadas.mjs (temporada baja = «desde»). Movimiento: public/iheb/cartas.js.
import { TEMPORADAS } from './iheb-temporadas.mjs'

const BAJA = TEMPORADAS.find((t) => t.id === 'baja').p, HORAS = [4, 8, 10]
const WA = '818080155322'
const yen = (n, l) => l === 'fr' ? `${String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0')}\u00a0¥` : `¥${n.toLocaleString('en-US')}`
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// id, color de fondo, color de luz, tramo de horas (índice de HORAS)
const CARTAS = [
  ['fuji', '#12304f', '#ffb14a', 2], ['cartes', '#2a1450', '#7df0ff', 0], ['odaiba', '#142a55', '#ffc56b', 1], ['capybara', '#1f3a2a', '#ffd84d', 0],
  ['retro', '#3a1a3d', '#ff8a4c', 0], ['cote', '#0f3f4a', '#ff9c8f', 1], ['neige', '#16365c', '#a9e4ff', 2], ['lumiere', '#1d1452', '#c79bff', 0],
]

const T = {
  fr: {
    h: 'Choisissez votre carte, Iheb vous guide', p: 'Huit cartes, huit sorties. Prenez celle qui vous ressemble et envoyez-la à Iheb.', lista: 'Cartes de visite d’Iheb',
    desde: 'Dès', h1: 'h', elegir: 'Je choisis cette carte', ver: 'Voir le détail', raro: 'Légendaire', ant: 'Carte précédente', sig: 'Carte suivante',
    pie: 'Prix du guide hors saison, pour un groupe privé de 1 à 4 personnes. Transports, repas et billets non compris. Illustrations créées par IA à partir de photos d’Iheb.', msg: (n) => `Bonjour Iheb, je choisis la carte « ${n} ». Dates et nombre de personnes : `,
    c: {
      fuji: ['Capitaine du Fuji', 'Le lac Kawaguchi en bateau, la montagne en face.', [['Lever tôt', 'On part de Tokyo le matin, quand le ciel est souvent plus clair.'], ['Plan B', 'Fuji caché ? On passe à Hakone ou aux villages du lac.']], '/fr/hakone-mont-fuji/'],
      cartes: ['Chasseur de cartes', 'Akihabara avec un connaisseur des cartes Pokémon.', [['Œil d’expert', 'Il vérifie l’état et repère les fausses cartes avec vous.'], ['Chasse ciblée', 'Donnez-lui votre liste avant de partir.']], '/fr/acheter-cartes-pokemon-japon/'],
      odaiba: ['Gardien de la baie', 'Odaiba, une table adaptée aux musulmans et la vue sur le Rainbow Bridge.', [['Table avec vue', 'Un restaurant choisi pour le repas et pour la baie.'], ['Pause prière', 'Les horaires de prière sont prévus dans la journée.']], '/fr/halal-mosquees-tokyo/'],
      capybara: ['Ami des capybaras', 'Des capybaras au bain, des lémuriens et un toucan.', [['Tout doux', 'Un parc animalier couvert, bien même sous la pluie.'], ['Spécial enfants', 'Une demi-journée au rythme des petits.']], '/fr/tokyo-en-famille/'],
      retro: ['Maître du rétro', 'Vieilles consoles et cartouches en boîte.', [['Bonne boutique', 'Il lit les étiquettes et compare les prix avec vous.'], ['Souvenir d’enfance', 'Dites-lui le jeu que vous cherchez.']], '/fr/jeux-retro-figurines-akihabara/'],
      cote: ['Coureur de la côte', 'Enoshima et la mer, à côté du petit train vert.', [['Grand air', 'Plage, île et route du bord de mer.'], ['Coucher de soleil', 'On garde la meilleure lumière pour la fin.']], '/fr/kamakura/'],
      neige: ['Roi de la neige', 'La neige en partant de Tokyo, luge ou montagne.', [['Première neige', 'Idéal si vos enfants n’en ont jamais vu.'], ['Bien au chaud', 'Il vous dit quoi porter avant le départ.']], '/fr/neige-depuis-tokyo/'],
      lumiere: ['Voyageur de lumière', 'Tokyo côté art numérique, à Toyosu.', [['Bon créneau', 'Il vous aide à choisir l’heure avant que ce soit complet.'], ['Tenue maligne', 'Il vous explique comment s’habiller pour la visite.']], '/fr/activites-ateliers-tokyo/'],
    },
    ah: 'L’album d’Iheb', ap: 'Ses photos, prises pendant ses sorties. Touchez-en une pour la voir en grand.',
    a: { barque: ['Iheb sur le lac Kawaguchi', 'En hiver, le Fuji se montre plus souvent qu’en été.'], pont: ['La baie depuis la table', 'Un restaurant adapté aux musulmans à Odaiba, face au Rainbow Bridge.'], bain: ['Capybara au bain', 'Ils passent une bonne partie de la journée dans l’eau.'], sourire: ['Iheb chez les animaux', 'Une bonne idée de sortie quand il pleut.'], bains: ['Trois baignoires, trois capybaras', 'À voir tôt, avant les heures d’affluence.'], lemurien: ['Sieste de lémuriens', 'On regarde sans réveiller.'], cochon: ['Petits compagnons', 'Le coin préféré des tout-petits.'], saut: ['Sortie de bain', 'Gardez votre téléphone prêt.'] },
  },
  en: {
    h: 'Pick your card, Iheb is your guide', p: 'Eight cards, eight days out. Take the one that fits you and send it to Iheb.', lista: 'Iheb’s tour cards',
    desde: 'From', h1: 'h', elegir: 'I choose this card', ver: 'See details', raro: 'Legendary', ant: 'Previous card', sig: 'Next card',
    pie: 'Off-season guide price for a private group of 1 to 4. Transport, meals and tickets not included. AI illustrations made from photos of Iheb.', msg: (n) => `Hi Iheb, I choose the "${n}" card. Dates and number of people: `,
    c: {
      fuji: ['Captain of Fuji', 'Lake Kawaguchi by boat, with the mountain in front of you.', [['Early start', 'You leave Tokyo in the morning, when the sky is often clearer.'], ['Plan B', 'Fuji hiding? Switch to Hakone or the lake villages.']], '/en/tokyo-anime-guide/day-trips/'],
      cartes: ['Card Hunter', 'Akihabara with someone who knows Pokémon cards.', [['Expert eye', 'He checks condition and spots fakes with you.'], ['Target list', 'Send him your list before the day.']], '/en/tokyo-anime-guide/akihabara/'],
      odaiba: ['Bay Keeper', 'Odaiba, a Muslim-friendly table and the Rainbow Bridge.', [['Table with a view', 'A restaurant picked for the food and for the bay.'], ['Prayer stop', 'Prayer times are built into the day.']], '/en/muslim-guide-tokyo/'],
      capybara: ['Capybara Friend', 'Capybaras in the bath, lemurs and a toucan.', [['Soft mode', 'An indoor animal park, good even in the rain.'], ['Made for kids', 'Half a day at a child’s pace.']], '/en/tokyo-anime-guide/experiences/'],
      retro: ['Retro Master', 'Old consoles and boxed cartridges.', [['Right shop', 'He reads the labels and compares prices with you.'], ['Childhood find', 'Tell him the game you are after.']], '/en/tokyo-anime-guide/nakano-broadway/'],
      cote: ['Coast Runner', 'Enoshima and the sea, next to the little green train.', [['Open air', 'Beach, island and the seaside road.'], ['Sunset', 'The best light is kept for the end.']], '/en/tokyo-anime-guide/enoshima-kamakura/'],
      neige: ['Snow King', 'Snow from Tokyo, sledding or mountains.', [['First snow', 'Great if your kids have never seen it.'], ['Stay warm', 'He tells you what to wear before you go.']], '/en/tokyo-anime-guide/snow-trips/'],
      lumiere: ['Light Traveler', 'Tokyo’s digital art side, in Toyosu.', [['Good time slot', 'He helps you pick a time before it sells out.'], ['Smart outfit', 'He explains how to dress for the visit.']], '/en/tokyo-anime-guide/experiences/'],
    },
    ah: 'Iheb’s album', ap: 'His own photos from days out. Tap one to see it full screen.',
    a: { barque: ['Iheb on Lake Kawaguchi', 'Fuji shows itself more often in winter than in summer.'], pont: ['The bay from the table', 'Muslim-friendly restaurant in Odaiba, facing the Rainbow Bridge.'], bain: ['Capybara bath time', 'They spend a good part of the day in the water.'], sourire: ['Iheb with the animals', 'A good plan for a rainy day.'], bains: ['Three tubs, three capybaras', 'Go early, before it gets busy.'], lemurien: ['Lemur nap', 'Look, but let them sleep.'], cochon: ['Small friends', 'The little ones’ favorite corner.'], saut: ['Out of the bath', 'Keep your phone ready.'] },
  },
  ar: {
    h: 'اختر بطاقتك وإيهاب مرشدك', p: 'ثماني بطاقات، ثماني جولات مختلفة. خذ التي تشبهك وأرسلها إلى إيهاب.', lista: 'بطاقات جولات إيهاب',
    desde: 'من', h1: 'ساعات', elegir: 'أختار هذه البطاقة', ver: 'التفاصيل', raro: 'أسطورية', ant: 'البطاقة السابقة', sig: 'البطاقة التالية',
    pie: 'سعر المرشد خارج الموسم لمجموعة خاصة من 1 إلى 4 أشخاص، ولا يشمل المواصلات والوجبات والتذاكر. الرسوم مصنوعة بالذكاء الاصطناعي من صور إيهاب.', msg: (n) => `السلام عليكم إيهاب، اخترت بطاقة «${n}». التواريخ وعدد الأشخاص: `,
    c: {
      fuji: ['قبطان فوجي', 'بحيرة كاواغوتشي بالقارب، والجبل أمامك.', [['انطلاق مبكر', 'نخرج من طوكيو صباحًا، فالسماء غالبًا أصفى.'], ['خطة بديلة', 'اختفى فوجي؟ نذهب إلى هاكوني أو قرى البحيرة.']], '/ar/tokyo/rihlat-min-tokyo/'],
      cartes: ['صياد البطاقات', 'أكيهابارا مع خبير في بطاقات بوكيمون.', [['عين خبير', 'يفحص حالة البطاقة ويكشف المزيّف معك.'], ['قائمة جاهزة', 'أرسل له ما تبحث عنه قبل الجولة.']], '/ar/tokyo/anime-pokemon/'],
      odaiba: ['حارس الخليج', 'أودايبا، مطعم مناسب للمسلمين وإطلالة على جسر قوس قزح.', [['طاولة بإطلالة', 'مطعم مختار للأكل وللمنظر معًا.'], ['وقت الصلاة', 'أوقات الصلاة محسوبة في برنامج اليوم.']], '/ar/tokyo/halal-masajid/'],
      capybara: ['صديق الكابيبارا', 'كابيبارا في الحمّام، وليمور وطوقان.', [['يوم لطيف', 'حديقة حيوانات داخلية، مناسبة حتى في المطر.'], ['للأطفال', 'نصف يوم على إيقاع الصغار.']], '/ar/tokyo/anshita/'],
      retro: ['سيّد الألعاب القديمة', 'أجهزة قديمة وأشرطة في علبها.', [['المحل المناسب', 'يقرأ الملصقات ويقارن الأسعار معك.'], ['لعبة الطفولة', 'قل له أي لعبة تبحث عنها.']], '/ar/tokyo/anime-pokemon/'],
      cote: ['عدّاء الساحل', 'إينوشيما والبحر، بجانب القطار الأخضر الصغير.', [['هواء البحر', 'شاطئ وجزيرة وطريق ساحلي.'], ['الغروب', 'نترك أجمل ضوء لآخر اليوم.']], '/ar/tokyo/enoshima/'],
      neige: ['ملك الثلج', 'الثلج من طوكيو، تزلّج بالزلاجة أو جبال.', [['أول ثلج', 'رائعة إن لم يرَ أطفالك الثلج من قبل.'], ['دفء تام', 'يخبرك ماذا تلبس قبل الرحلة.']], '/ar/tokyo/thalj/'],
      lumiere: ['مسافر الضوء', 'طوكيو والفن الرقمي في تويوسو.', [['موعد جيد', 'يساعدك في اختيار الوقت قبل نفاد التذاكر.'], ['لباس مناسب', 'يشرح لك ماذا تلبس للزيارة.']], '/ar/tokyo/anshita/'],
    },
    ah: 'ألبوم إيهاب', ap: 'صوره من جولاته. المس أي صورة لتراها كبيرة.',
    a: { barque: ['إيهاب في بحيرة كاواغوتشي', 'يظهر فوجي في الشتاء أكثر مما يظهر في الصيف.'], pont: ['الخليج من الطاولة', 'مطعم مناسب للمسلمين في أودايبا، أمام جسر قوس قزح.'], bain: ['حمّام الكابيبارا', 'تقضي جزءًا كبيرًا من يومها في الماء.'], sourire: ['إيهاب مع الحيوانات', 'فكرة جيدة ليوم ماطر.'], bains: ['ثلاثة أحواض وثلاث كابيبارا', 'الأفضل زيارتها مبكرًا قبل الزحام.'], lemurien: ['قيلولة الليمور', 'ننظر إليها ولا نوقظها.'], cochon: ['أصدقاء صغار', 'الركن المفضل للأطفال.'], saut: ['خروج من الحمّام', 'جهّز هاتفك للصورة.'] },
  },
}

const CSS = `<style>
.mazo{position:relative;margin:34px 0 48px;padding:clamp(30px,5vw,64px) 0;background:#100d24;color:#fff;overflow:hidden}.mazo .mazo-t h2{margin:0;padding:0;color:#fff}.mazo-c{width:min(1180px,100% - 36px);margin-inline:auto}.mazo-c p{margin:10px 0 0;color:#dcd9e8;max-width:44rem}.mazo-t{display:flex;align-items:end;justify-content:space-between;gap:20px}
.mazo-n{display:flex;gap:10px;flex:none}.mazo-n button{width:52px;height:52px;border:2px solid #6d6885;border-radius:50%;background:none;color:#fff;cursor:pointer;display:grid;place-items:center;transition:background .15s,color .15s}.mazo-n svg{width:22px;height:22px}[dir=rtl] .mazo-n svg{transform:scaleX(-1)}@media(hover:hover){.mazo-n button:hover{background:#fff;color:#100d24}}
.mazo ul.mz{display:flex;gap:clamp(16px,2vw,26px);margin:0;padding:30px max(18px,(100vw - 1180px)/2) 26px;list-style:none;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:max(18px,(100vw - 1180px)/2);scrollbar-width:none}.mz::-webkit-scrollbar{display:none}
.mz>li{--x:50%;--y:30%;position:relative;flex:0 0 min(78vw,330px);display:flex;flex-direction:column;margin:0;padding:10px;scroll-snap-align:start;border-radius:26px;background:linear-gradient(145deg,var(--l),#fff 24%,var(--l) 46%,#fff9 62%,var(--l));box-shadow:0 26px 50px -26px var(--l);transition:translate .3s var(--ease)}@media(hover:hover){.mz>li:hover{translate:0 -8px}}
.mz-i{position:relative;flex:1;display:flex;flex-direction:column;border-radius:18px;background:var(--c);overflow:hidden}.mz-a{position:relative;aspect-ratio:3/3.5;overflow:hidden;clip-path:polygon(0 0,100% 0,100% calc(100% - 34px),calc(100% - 34px) 100%,0 100%)}[dir=rtl] .mz-a{clip-path:polygon(0 0,100% 0,100% 100%,34px 100%,0 calc(100% - 34px))}.mz-a img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 18%;border-radius:0}
.mz-a::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;background:linear-gradient(115deg,transparent 30%,#ff5fa266 38%,#ffe45f66 44%,#5fffb066 50%,#5fc8ff66 56%,#b98cff66 62%,transparent 70%);background-size:300% 100%;background-position:var(--x) 0;-webkit-mask:radial-gradient(circle at 50% 28%,transparent 22%,#000 48%);mask:radial-gradient(circle at 50% 28%,transparent 22%,#000 48%);transition:opacity .3s}@media(hover:hover){.mz>li:hover .mz-a::after{opacity:.95}}
.mz-r{display:flex;justify-content:space-between;gap:10px;padding:12px 16px 0;color:var(--l);font-weight:800;font-size:.95rem}.mz-r bdi{font-variant-numeric:tabular-nums}.mz h3{margin:2px 16px 0;color:#fff;font-size:1.45rem;line-height:1.2}.mz-i>p{margin:6px 16px 0;color:#eceaf5;line-height:1.45}
.mz dl{display:grid;gap:10px;margin:14px 16px 0;padding-top:14px;border-top:2px solid var(--l)}.mz dt{font-weight:800;color:var(--l)}.mz dd{margin:0;color:#eceaf5;font-size:1rem;line-height:1.45}
.mz-p{margin:auto 16px 0!important;padding-top:16px;color:#fff!important;font-weight:800;font-size:1.2rem}.mz-b{display:grid;gap:4px;padding:12px 16px 16px;text-align:center}.mz-b .btn{margin:0;background:var(--l);color:#100d24}.mz-b a:not(.btn){display:grid;place-items:center;min-height:44px;color:#fff}.mz a:focus-visible,.mazo button:focus-visible{outline:3px solid #fff;outline-offset:3px}
.mazo .mz-n{font-size:.95rem}
.alb{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:clamp(250px,25.5vw,350px);gap:18px;margin:24px 0 46px;padding:0;list-style:none}.alb li{margin:0;min-width:0}.alb li:nth-child(1){grid-area:span 2/span 2}.alb li:nth-child(6){grid-column:span 2}
.alb figure{position:relative;height:100%;margin:0;padding:8px;box-sizing:border-box;background:#fff;border-radius:24px;box-shadow:0 0 0 1px #16132a1a,0 18px 34px -22px #16132a80}.alb .f{position:relative;height:100%;overflow:hidden;border-radius:16px;background:#16132a}.alb img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% var(--y,50%);border-radius:0;transition:transform .6s var(--ease)}@media(hover:hover){.alb li:hover img{transform:scale(1.04)}}
.alb figcaption{position:absolute;inset:auto 8px 8px;padding:44px 14px 12px;border-radius:0 0 16px 16px;background:linear-gradient(transparent,#100d24b3 48%,#100d24e6);color:#fff;font-size:.95rem;line-height:1.35;pointer-events:none}.alb figcaption strong{display:block;font-size:1.12rem;color:#fff}.alb li:nth-child(1) strong{font-size:1.5rem}
@media(max-width:860px){.mazo-n{display:none}.alb{display:flex;gap:12px;margin:20px calc(50% - 50vw) 34px;padding:4px 18px 26px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:18px;scrollbar-width:none}.alb::-webkit-scrollbar{display:none}.alb li{flex:0 0 min(76vw,330px);aspect-ratio:3/4;scroll-snap-align:start}.alb li:nth-child(1) strong{font-size:1.12rem}}
@media(prefers-reduced-motion:reduce){.mz>li,.mz-a::after,.alb img{transition:none}.mz>li:hover{translate:none}}
</style>`
const FLECHA = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`

/** Mazo a todo el ancho: va fuera de .kap. La carta que enlaza a `ruta` sale la primera. */
export function mazoIheb(lang, ruta = '') {
  const t = T[lang]
  const orden = [...CARTAS].sort((a, b) => (t.c[b[0]][3] === ruta) - (t.c[a[0]][3] === ruta))
  const li = ([id, c, l, h]) => {
    const [n, frase, ats, url] = t.c[id], num = CARTAS.findIndex((x) => x[0] === id) + 1
    return `<li style="--c:${c};--l:${l}"><article class="mz-i"><div class="mz-a"><img src="/fr/foto/iheb-carta-${id}-640.webp" srcset="/fr/foto/iheb-carta-${id}-440.webp 440w, /fr/foto/iheb-carta-${id}-640.webp 640w, /fr/foto/iheb-carta-${id}-864.webp 864w" sizes="(max-width:430px) 74vw, 310px" alt="${esc(`Iheb · ${n}`)}" loading="lazy" width="864" height="1152"></div>
<div class="mz-r"><span>${t.raro}</span><bdi>${num}/8</bdi></div><h3>${n}</h3><p>${frase}</p><dl>${ats.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<p class="mz-p">${t.desde} <bdi>${yen(BAJA[h], lang)}</bdi> · ${HORAS[h]} ${t.h1}</p><div class="mz-b"><a class="btn" href="https://wa.me/${WA}?text=${encodeURIComponent(t.msg(n))}">${t.elegir}</a>${url === ruta ? '' : `<a href="${url}">${t.ver}</a>`}</div></article></li>`
  }
  return `${CSS}<section class="mazo" id="cartes" aria-labelledby="mazoT"><div class="mazo-c mazo-t"><div><h2 id="mazoT">${t.h}</h2><p>${t.p}</p></div><div class="mazo-n"><button type="button" data-mz="-1" aria-label="${t.ant}">${FLECHA('M15 5l-7 7 7 7')}</button><button type="button" data-mz="1" aria-label="${t.sig}">${FLECHA('M9 5l7 7-7 7')}</button></div></div>
<ul class="mz" tabindex="0" aria-label="${t.lista}">${orden.map(li).join('\n')}</ul><div class="mazo-c"><p class="mz-n">${t.pie}</p></div></section>
<script src="/iheb/cartas.js?v=1" defer></script>`
}

// Mosaico copiado de «Iheb au mont Fuji» (iheb-extras.mjs), con el rótulo sobre la foto de «Le voyage
// en photos» y, en móvil, el deslizable del mazo. Un solo marco blanco: que mande la foto.
// sizes nunca por debajo de 310px: el visor (toque/skills.js) ignora fotos de 300 o menos.
// foto, altura del encuadre. El orden importa: la 1.ª ocupa 2x2 y la 6.ª, dos columnas.
const ALBUM = [['barque', '38%'], ['sourire', '88%'], ['bain', '55%'], ['lemurien', '35%'], ['saut', '55%'], ['pont', '62%'], ['bains', '55%'], ['cochon', '50%']]
export function albumIheb(lang) {
  const t = T[lang]
  return `<h2 id="album">${t.ah}</h2><p>${t.ap}</p>
<ul class="alb" tabindex="0" aria-labelledby="album">${ALBUM.map(([k, y], i) => `<li><figure style="--y:${y}"><div class="f"><img src="/fr/foto/iheb-album-${k}-640.webp" srcset="/fr/foto/iheb-album-${k}-640.webp 640w, /fr/foto/iheb-album-${k}-1080.webp 1080w" sizes="(max-width:860px) 330px, ${i === 0 || i === 5 ? '560px' : '310px'}" alt="${esc(t.a[k][0])}" loading="lazy" width="1080" height="1440"></div><figcaption><strong>${t.a[k][0]}</strong>${t.a[k][1]}</figcaption></figure></li>`).join('')}</ul>`
}
