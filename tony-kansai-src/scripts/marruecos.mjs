#!/usr/bin/env node
// Página de Josef, guía marroquí en Kansai (6-12-2026, pedido de Tony).
// Compañero de Ferhat; Ferhat pasó su contacto y sus fotos por WhatsApp.
// Lo que consta (Tony, 6-12): es de Marruecos; guía en árabe (dariya marroquí y
// también otros dialectos), en francés y en inglés; los clientes le escriben
// DIRECTAMENTE a su WhatsApp (+81 80 9201 9192); precios = los de todos, por
// temporada (public/prices.json, fuente única). NO inventar apellido, años en
// Japón, licencias ni reseñas.
// Formato «un objeto grande»: katana + koi + farolillos en 3D (public/josef/escena.js),
// la información aparece al bajar. Rutas: ar / fr / en. Ejecutar: node scripts/marruecos.mjs
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const WA_NUMERO = '818092019192'
const WA_VISIBLE = '+81 80 9201 9192'
const MODIFICADO = '2026-12-06'
const PRECIOS = JSON.parse(readFileSync(join(root, 'public/prices.json'), 'utf8'))

export const RUTAS_MARRUECOS = {
  ar: '/ar/murshid-maghribi-kansai/',
  fr: '/fr/guide-marocain-kansai/',
  en: '/en/moroccan-arabic-speaking-guide-kansai/',
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const yen = (n, lang) => `<span dir="ltr">¥${n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US').replace(/ | /g, ' ')}</span>`
const temporada = (id) => PRECIOS.seasons.find((s) => s.id === id) ?? (() => { throw new Error(`marruecos: falta la temporada ${id} en prices.json`) })()
const ORDEN = ['otono', 'invierno', 'sakura', 'normal']

const T = {
  ar: {
    lang: 'ar', dir: 'rtl', palabra: 'كانساي', nombre: 'يوسف',
    title: 'مرشد سياحي مغربي في كانساي | كيوتو وأوساكا ونارا بالعربية والدارجة',
    desc: 'يوسف مرشد سياحي مغربي في كانساي: جولات خاصة في كيوتو وأوساكا ونارا وكوبي وهيميجي بالعربية (الدارجة المغربية وباقي اللهجات) وبالفرنسية والإنجليزية. سعر واحد للمجموعة، والحجز مباشرة على واتساب.',
    marca: 'Tony Kansai Guide', menuPrecios: 'الأسعار', menuJosef: 'يوسف', menuReserva: 'الحجز',
    etiqueta: 'كيوتو · أوساكا · نارا',
    h1: 'مرشدكم المغربي في كانساي',
    sub: 'يوسف يرافقكم في جولة خاصة، بالعربية والدارجة المغربية، وبالفرنسية والإنجليزية.',
    cta: 'راسلوا يوسف على واتساب', desde: (p) => `الجولة القصيرة من ${p} للمجموعة`, bajar: 'انزلوا للأسفل',
    caps: [
      { k: 'من هو', t: 'يوسف، من المغرب', p: 'مرشد سياحي مغربي يرشد في كانساي. يستقبلكم في بهو الفندق، يرافقكم طوال اليوم، ويشرح لكم كل مكان بلغتكم.' },
      { k: 'اللغات', t: 'بلغتكم، طوال اليوم', lista: ['العربية: الدارجة المغربية وباقي اللهجات', 'الفرنسية', 'الإنجليزية'] },
      { k: 'الأماكن', t: 'كيوتو، أوساكا، نارا، كوبي، هيميجي', p: 'جولة خاصة لمجموعتكم فقط، بالقطار والمشي، على إيقاعكم. يمكن ترتيب مطاعم حلال وأوقات للصلاة خلال اليوم.' },
      { k: 'الأسعار', t: 'سعر واحد للمجموعة، لا للشخص', p: (m, d) => `نصف يوم (4 ساعات) من ${m}، ويوم كامل (8 ساعات) من ${d}، لمجموعة حتى 6 أشخاص. السعر يتغيّر حسب الموسم.`, enlace: 'جدول الأسعار حسب الموسم' },
    ],
    preciosH: 'الأسعار حسب الموسم', preciosNota: 'للمجموعة الخاصة حتى 6 أشخاص، بالين الياباني. تاريخ الجولة هو الذي يحدّد الموسم.',
    colTour: 'الجولة',
    temporadas: { otono: ['الخريف', '20 أكتوبر – 12 ديسمبر'], invierno: ['الشتاء', '13 ديسمبر – 28 فبراير'], sakura: ['الساكورا', '1 مارس – 25 أبريل'], normal: ['باقي السنة', 'أواخر أبريل – منتصف أكتوبر'] },
    filas: { corto: ['جولة قصيرة في كيوتو', 'ساعتان'], medio: ['نصف يوم', '4 ساعات'], dia: ['يوم كامل', '8 ساعات'], largo: ['رحلة طويلة', 'كوياسان، أمانوهاشيداته، كومانو…'] },
    desdeCorto: 'من',
    incluye: 'يشمل السعر تخطيط المسار، الاستقبال في بهو الفندق، المساعدة في القطارات والحافلات وبطاقات IC، واقتراح المطاعم (حلال أو نباتية أيضًا). تذاكر القطار، رسوم الدخول، الوجبات والأنشطة تُدفع على حدة. المجموعات حتى 14 شخصًا عند الطلب.',
    quienH: 'يوسف', quienP: ['يوسف مرشد سياحي مغربي يعمل ضمن فريق Tony Kansai Guide. يرشد بالعربية طوال الوقت: بالدارجة المغربية مع أهل المغرب، وبباقي اللهجات العربية مع غيرهم. ويتكلم الفرنسية والإنجليزية أيضًا.', 'تراسلونه مباشرة على رقمه في واتساب: هو من يجيبكم، وهو من يرافقكم يوم الجولة.'],
    fotoAlt: 'يوسف أمام المعبد الذهبي كينكاكو-جي في كيوتو', fotoPie: 'يوسف أمام المعبد الذهبي (كينكاكو-جي)، كيوتو.',
    pasosH: 'كيف تحجزون', pasos: [['راسلوا يوسف', 'اكتبوا له على واتساب: التواريخ، عدد الأشخاص، والفندق أو المدينة.'], ['يقترح عليكم المسار', 'يجيبكم بلغتكم باقتراح لليوم وبالسعر حسب الموسم.'], ['يلتقي بكم في الفندق', 'يوم الجولة ينتظركم في بهو الفندق، وتنطلقون معًا.']],
    cierre: 'مرحبا بيكم فكانساي.', cierreSub: 'أخبروا يوسف بتواريخكم، وهو يجهّز لكم المسار.',
    msg: 'السلام عليكم يوسف، وجدت صفحتك في موقع Tony Kansai Guide.\nالتواريخ:\nعدد الأشخاص:\nالفندق أو المدينة:\nماذا نريد أن نرى:',
    equipo: 'فريق Tony Kansai Guide', otros: 'بلغات أخرى', creditos: 'نماذج ثلاثية الأبعاد',
    ldJob: 'Private tour guide', aria3d: 'كاتانا يابانية مع فانوسين مضيئين في الخلف وسمكة كوي تسبح حولها',
  },
  fr: {
    lang: 'fr', dir: 'ltr', palabra: 'KANSAI', nombre: 'Josef',
    title: 'Guide privé marocain au Kansai | Kyoto, Osaka, Nara en français et en arabe',
    desc: 'Josef, guide marocain au Kansai : visites privées à Kyoto, Osaka, Nara, Kobe et Himeji en français, en arabe (darija marocaine et autres dialectes) et en anglais. Un prix par groupe, réservation directe sur WhatsApp.',
    marca: 'Tony Kansai Guide', menuPrecios: 'Tarifs', menuJosef: 'Josef', menuReserva: 'Réserver',
    etiqueta: 'Kyoto · Osaka · Nara',
    h1: 'Votre guide marocain au Kansai',
    sub: 'Josef vous accompagne en visite privée, en français, en arabe (darija) et en anglais.',
    cta: 'Écrire à Josef sur WhatsApp', desde: (p) => `Visite courte dès ${p} par groupe`, bajar: 'Faites défiler',
    caps: [
      { k: 'Qui', t: 'Josef, du Maroc', p: 'Guide marocain au Kansai. Il vous retrouve dans le hall de votre hôtel, reste avec vous toute la journée et vous explique chaque lieu dans votre langue.' },
      { k: 'Langues', t: 'Dans votre langue, toute la journée', lista: ['Arabe : darija marocaine et autres dialectes', 'Français', 'Anglais'] },
      { k: 'Lieux', t: 'Kyoto, Osaka, Nara, Kobe, Himeji', p: 'Une visite privée pour votre groupe seulement, en train et à pied, à votre rythme. Restaurants halal et pauses pour la prière possibles dans la journée.' },
      { k: 'Tarifs', t: 'Un prix par groupe, pas par personne', p: (m, d) => `Demi-journée (4 h) dès ${m}, journée complète (8 h) dès ${d}, pour un groupe jusqu’à 6 personnes. Le prix varie selon la saison.`, enlace: 'Voir les tarifs par saison' },
    ],
    preciosH: 'Tarifs par saison', preciosNota: 'Par groupe privé jusqu’à 6 personnes, en yens. La date de la visite décide de la saison.',
    colTour: 'Visite',
    temporadas: { otono: ['Automne', '20 oct. – 12 déc.'], invierno: ['Hiver', '13 déc. – 28 févr.'], sakura: ['Sakura', '1er mars – 25 avr.'], normal: ['Reste de l’année', 'fin avr. – mi-oct.'] },
    filas: { corto: ['Visite courte à Kyoto', '2 heures'], medio: ['Demi-journée', '4 heures'], dia: ['Journée complète', '8 heures'], largo: ['Grande excursion', 'Koyasan, Amanohashidate, Kumano…'] },
    desdeCorto: 'dès',
    incluye: 'Le prix comprend l’itinéraire préparé, le rendez-vous dans le hall de l’hôtel, l’aide pour les trains, les bus et les cartes IC, et des idées de restaurants (halal ou végétariens aussi). Les billets de train, les entrées, les repas et les activités se paient à part. Groupes jusqu’à 14 personnes sur demande.',
    quienH: 'Josef', quienP: ['Josef est un guide marocain de l’équipe Tony Kansai Guide. Il guide en arabe toute la journée : en darija avec les Marocains, dans les autres dialectes avec les autres voyageurs arabophones. Il parle aussi français et anglais.', 'Vous lui écrivez directement sur son WhatsApp : c’est lui qui vous répond, et c’est lui qui vous accompagne le jour de la visite.'],
    fotoAlt: 'Josef devant le Pavillon d’or, Kinkaku-ji, à Kyoto', fotoPie: 'Josef devant le Pavillon d’or (Kinkaku-ji), Kyoto.',
    pasosH: 'Comment réserver', pasos: [['Écrivez à Josef', 'Sur WhatsApp : vos dates, le nombre de personnes, votre hôtel ou votre ville.'], ['Il vous propose un parcours', 'Il vous répond dans votre langue avec une idée de journée et le prix selon la saison.'], ['Rendez-vous à l’hôtel', 'Le jour de la visite, il vous attend dans le hall et vous partez ensemble.']],
    cierre: 'Bienvenue au Kansai.', cierreSub: 'Donnez vos dates à Josef, il prépare le parcours.',
    msg: 'Bonjour Josef, j’ai trouvé votre page sur Tony Kansai Guide.\nDates :\nNombre de personnes :\nHôtel ou ville :\nCe que nous aimerions voir :',
    equipo: 'L’équipe Tony Kansai Guide', otros: 'Autres langues', creditos: 'Modèles 3D',
    ldJob: 'Guide privé', aria3d: 'Un katana avec deux lanternes allumées au fond et une carpe koï qui nage autour',
  },
  en: {
    lang: 'en', dir: 'ltr', palabra: 'KANSAI', nombre: 'Josef',
    title: 'Moroccan Arabic-Speaking Private Guide in Kansai | Kyoto, Osaka, Nara',
    desc: 'Josef is a Moroccan private guide in Kansai: private tours of Kyoto, Osaka, Nara, Kobe and Himeji in Arabic (Moroccan Darija and other dialects), French and English. One price per group, booked directly on WhatsApp.',
    marca: 'Tony Kansai Guide', menuPrecios: 'Prices', menuJosef: 'Josef', menuReserva: 'Book',
    etiqueta: 'Kyoto · Osaka · Nara',
    h1: 'Your Moroccan guide in Kansai',
    sub: 'Josef takes you on a private tour in Arabic (Darija), French and English.',
    cta: 'Message Josef on WhatsApp', desde: (p) => `Short tour from ${p} per group`, bajar: 'Scroll',
    caps: [
      { k: 'Who', t: 'Josef, from Morocco', p: 'A Moroccan guide in Kansai. He meets you in your hotel lobby, stays with you all day and explains every place in your language.' },
      { k: 'Languages', t: 'In your language, all day', lista: ['Arabic: Moroccan Darija and other dialects', 'French', 'English'] },
      { k: 'Places', t: 'Kyoto, Osaka, Nara, Kobe, Himeji', p: 'A private tour for your party only, by train and on foot, at your pace. Halal restaurants and prayer breaks can be planned into the day.' },
      { k: 'Prices', t: 'One price per group, not per person', p: (m, d) => `Half day (4 hours) from ${m}, full day (8 hours) from ${d}, for a group of up to 6. The price changes with the season.`, enlace: 'See prices by season' },
    ],
    preciosH: 'Prices by season', preciosNota: 'Per private group of up to 6 people, in yen. The date of the tour decides the season.',
    colTour: 'Tour',
    temporadas: { otono: ['Autumn', '20 Oct – 12 Dec'], invierno: ['Winter', '13 Dec – 28 Feb'], sakura: ['Sakura', '1 Mar – 25 Apr'], normal: ['Rest of the year', 'late Apr – mid Oct'] },
    filas: { corto: ['Short tour in Kyoto', '2 hours'], medio: ['Half day', '4 hours'], dia: ['Full day', '8 hours'], largo: ['Long day trip', 'Koyasan, Amanohashidate, Kumano…'] },
    desdeCorto: 'from',
    incluye: 'The price includes the planned route, meeting in your hotel lobby, help with trains, buses and IC cards, and restaurant ideas (halal or vegetarian too). Train tickets, admissions, meals and activities are paid separately. Groups of up to 14 on request.',
    quienH: 'Josef', quienP: ['Josef is a Moroccan guide on the Tony Kansai Guide team. He guides in Arabic all day: in Darija with Moroccans, and in other Arabic dialects with other Arabic-speaking travellers. He also speaks French and English.', 'You message him directly on his own WhatsApp: he is the one who answers, and the one who walks with you on the day.'],
    fotoAlt: 'Josef in front of the Golden Pavilion, Kinkaku-ji, in Kyoto', fotoPie: 'Josef at the Golden Pavilion (Kinkaku-ji), Kyoto.',
    pasosH: 'How to book', pasos: [['Message Josef', 'On WhatsApp: your dates, how many people, your hotel or city.'], ['He suggests a route', 'He answers in your language with an idea for the day and the price for that season.'], ['He meets you at the hotel', 'On the day he waits in your lobby and you set off together.']],
    cierre: 'Welcome to Kansai.', cierreSub: 'Give Josef your dates and he prepares the route.',
    msg: 'Hello Josef, I found your page on Tony Kansai Guide.\nDates:\nPeople:\nHotel or city:\nWhat we would like to see:',
    equipo: 'The Tony Kansai Guide team', otros: 'Other languages', creditos: '3D models',
    ldJob: 'Private tour guide', aria3d: 'A katana with two lit lanterns behind it and a koi carp swimming around it',
  },
}
const NOMBRE_IDIOMA = { ar: 'العربية', fr: 'Français', en: 'English' }
const INICIO = { ar: '/ar/', fr: '/fr/', en: '/en/' }

const CSS = `
:root{--bg:#0b0a0f;--bg2:#12101a;--tinta:#f4efe6;--tinta2:#d9d2c6;--tenue:#a39c92;--linea:rgba(244,239,230,.13);--farol:#f0683f;--farol2:#ffb26b;--alba:0;
--titulo:'Bricolage Grotesque','Readex Pro',system-ui,sans-serif;--texto:'Readex Pro',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}
html{background:var(--bg);-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;color:var(--tinta);font-family:var(--texto);font-size:17px;line-height:1.6;overflow-x:clip}
[dir=rtl]{--titulo:'Readex Pro',system-ui,sans-serif}
a{color:inherit}
a:focus-visible,button:focus-visible{outline:2px solid var(--farol2);outline-offset:3px;border-radius:4px}
.cab{position:absolute;z-index:10;inset:0 0 auto 0;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px clamp(18px,4vw,52px);font-size:14px}
.cab a{text-decoration:none}
.cab .marca{font-weight:600;letter-spacing:-.01em}
.cab nav{display:flex;gap:clamp(14px,2.4vw,30px);color:var(--tinta2)}
.cab nav a:hover{color:var(--tinta)}
.etapa{position:relative}
.js .etapa{height:520vh;height:520svh}
.fija{position:relative;min-height:100vh;min-height:100svh;overflow:hidden;background:
 radial-gradient(120% 70% at 50% 108%,rgba(240,104,63,calc(.10 + var(--alba)*.26)),transparent 62%),
 radial-gradient(90% 60% at 50% -10%,rgba(86,96,190,.20),transparent 60%),var(--bg)}
.js .fija{position:sticky;top:0;height:100vh;height:100svh}
.palabra{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);margin:0;font-family:var(--titulo);font-weight:800;font-size:clamp(84px,min(24.5vw,40vh),430px);line-height:.82;letter-spacing:-.045em;white-space:nowrap;color:var(--tinta);user-select:none;pointer-events:none;will-change:transform,opacity}
[dir=rtl] .palabra{letter-spacing:0;font-weight:700;font-size:clamp(84px,min(25vw,36vh),420px);line-height:1.1}
.lienzo{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:0;transition:opacity 1.2s ease}
.con-3d .lienzo{opacity:1}
.cap{position:absolute;z-index:3;inset-inline:clamp(20px,6vw,96px);max-width:min(30em,calc(100vw - 40px));top:50%;margin-top:-9em}
.js .cap{opacity:0;will-change:opacity,transform}
.cap.otro{inset-inline-start:auto}
.cap.portada{top:auto;margin:0;bottom:clamp(30px,7vh,76px);inset-inline:0;max-width:none;display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 20px;gap:14px}
.cap.centro{top:auto;margin:0;bottom:clamp(40px,10vh,110px);inset-inline:0;max-width:none;text-align:center;padding:0 20px}
.cap.centro h2{margin-inline:auto}
.etiqueta{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--farol2)}
[dir=rtl] .etiqueta{letter-spacing:0;font-size:15px}
h1{margin:0;font-family:var(--titulo);font-weight:700;font-size:clamp(26px,3.3vw,44px);line-height:1.12;letter-spacing:-.025em;max-width:18em}
[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3{letter-spacing:0;line-height:1.35}
.sub{margin:0;max-width:34em;color:var(--tinta2);font-size:clamp(15px,1.25vw,18px)}
.cap h2{margin:.25em 0 .4em;font-family:var(--titulo);font-weight:700;font-size:clamp(30px,4.2vw,62px);line-height:1.06;letter-spacing:-.02em;max-width:13em;text-wrap:balance}
.cap p{margin:0;color:var(--tinta2);font-size:clamp(16px,1.3vw,19px);max-width:30em}
.cap ul{margin:0;padding:0;list-style:none;font-size:clamp(18px,1.7vw,24px);color:var(--tinta)}
.cap li{padding:.5em 0;border-top:1px solid var(--linea)}
.cap li:last-child{border-bottom:1px solid var(--linea)}
.retrato{display:block;width:92px;height:92px;border-radius:50%;object-fit:cover;object-position:68% 30%;margin-bottom:14px;border:2px solid rgba(255,178,107,.55)}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:54px;padding:0 26px;border-radius:999px;background:var(--tinta);color:#14110f;font-weight:600;font-size:16px;text-decoration:none;transition:transform .2s ease,background .2s ease}
.btn:hover{background:#fff;transform:translateY(-2px)}
.btn svg{width:20px;height:20px;flex:none}
.btn.fino{background:transparent;color:var(--tinta);border:1px solid var(--linea);min-height:46px;font-size:15px;margin-top:18px}
.btn.fino:hover{background:rgba(244,239,230,.08)}
.nota{margin:0;font-size:14px;color:var(--tenue)}
.bajar{display:inline-flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--tenue)}
[dir=rtl] .bajar{letter-spacing:0;font-size:13px}
.bajar::after{content:'';width:1px;height:26px;background:linear-gradient(var(--tenue),transparent);animation:cae 2s ease-in-out infinite}
@keyframes cae{0%,100%{transform:translateY(-4px);opacity:.3}50%{transform:translateY(4px);opacity:1}}
main section{padding:clamp(72px,11vw,150px) clamp(20px,6vw,96px)}
.ancho{max-width:1180px;margin:0 auto}
.sec h2{margin:0 0 .35em;font-family:var(--titulo);font-weight:700;font-size:clamp(34px,5.6vw,84px);line-height:1;letter-spacing:-.04em}
[dir=rtl] .sec h2{line-height:1.3;letter-spacing:0}
.sec .nota{max-width:46em;font-size:15px}
.tabla{margin-top:clamp(28px,4vw,52px);border-top:1px solid var(--linea)}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th,td{padding:18px 10px;text-align:end;border-bottom:1px solid var(--linea);white-space:nowrap}
th:first-child{text-align:start;padding-inline-start:0;white-space:normal}
thead th{font-weight:500;font-size:14px;color:var(--tinta2);vertical-align:bottom}
thead small,tbody small{display:block;font-weight:400;font-size:12.5px;color:var(--tenue);margin-top:3px}
tbody th{font-weight:600;font-size:17px}
tbody td{font-size:17px;color:var(--tinta2)}
td.hoy,th.hoy{color:var(--farol2)}
.incluye{margin:26px 0 0;max-width:62em;font-size:15px;color:var(--tenue)}
.quien{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(28px,5vw,80px);align-items:center}
.quien figure{margin:0}
.quien img{display:block;width:100%;height:auto;border-radius:6px}
.quien figcaption{margin-top:10px;font-size:13px;color:var(--tenue)}
.quien p{margin:0 0 1em;color:var(--tinta2);max-width:32em}
.pasos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,44px);margin-top:clamp(28px,4vw,56px);padding:0;list-style:none;counter-reset:p}
.pasos li{counter-increment:p;border-top:1px solid var(--linea);padding-top:20px}
.pasos li::before{content:'0' counter(p);display:block;font-family:var(--titulo);font-size:14px;color:var(--farol2);margin-bottom:14px}
.pasos h3{margin:0 0 .4em;font-size:21px;font-weight:600;letter-spacing:-.01em}
.pasos p{margin:0;color:var(--tenue);font-size:16px}
.cierre{text-align:center;background:radial-gradient(80% 90% at 50% 110%,rgba(240,104,63,.3),transparent 65%)}
.cierre h2{font-size:clamp(40px,8vw,120px)}
.cierre p{margin:0 auto 28px;color:var(--tinta2);max-width:28em}
.cierre .tel{display:block;margin-top:18px;font-size:15px;color:var(--tenue);text-decoration:none}
footer{padding:36px clamp(20px,6vw,96px) 110px;border-top:1px solid var(--linea);font-size:13px;color:var(--tenue);display:grid;gap:10px}
footer a{color:var(--tinta2)}
.flota{position:fixed;z-index:9;inset-inline-end:16px;bottom:16px;display:none;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.45)}
.flota svg{width:28px;height:28px}
.fuera .flota{display:flex}
html:not(.js) .cap{position:static;margin:0;padding:28px 0}
html:not(.js) .fija{padding:110px clamp(20px,6vw,96px) 60px}
html:not(.js) .palabra{position:static;transform:none;font-size:22vw}
html:not(.js) .lienzo,html:not(.js) .bajar{display:none}
@media (max-width:760px){
 body{font-size:16px}
 .cab nav a.sec2{display:none}
 .palabra{top:36%;font-size:25.5vw}
 [dir=rtl] .palabra{font-size:27vw}
 .cap,.cap.otro{top:auto;margin:0;bottom:clamp(34px,7vh,64px);inset-inline:20px;max-width:none}
 .cap.portada,.cap.centro{inset-inline:0;bottom:clamp(22px,4.5vh,44px)}
 .cap h2{font-size:clamp(28px,8.2vw,40px)}
 .retrato{width:72px;height:72px}
 .btn{width:100%;max-width:360px;justify-content:center}
 .btn.fino{width:auto}
 .tabla{overflow-x:auto;margin-inline:-20px;padding-inline:20px}
 table{min-width:560px}
 th,td{padding:15px 8px}
 .quien{grid-template-columns:1fr}
 .pasos{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.bajar::after{animation:none}.btn{transition:none}}
`

const ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.43c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.76 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43l-.48-.01Z"/></svg>'

function pagina(lang) {
  const t = T[lang]
  const ruta = RUTAS_MARRUECOS[lang]
  const url = `${BASE}${ruta}`
  const wa = `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(t.msg)}`
  const base = PRECIOS.base_prices_jpy
  const precio = (id, clave) => temporada(id).prices_jpy[clave] ?? base[clave]
  const minimo = (clave) => Math.min(...ORDEN.map((id) => precio(id, clave)))
  const fila = (clave, k, desde = false) => `<tr><th scope="row">${esc(t.filas[k][0])}<small>${esc(t.filas[k][1])}</small></th>${ORDEN.map((id) => `<td data-t="${id}">${desde ? `${esc(t.desdeCorto)} ` : ''}${yen(precio(id, clave), lang)}</td>`).join('')}</tr>`
  const alternas = Object.entries(RUTAS_MARRUECOS).map(([l, r]) => `<link rel="alternate" hreflang="${l}" href="${BASE}${r}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${BASE}${RUTAS_MARRUECOS.en}">`
  const [c1, c2, c3, c4] = t.caps
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${BASE}${RUTAS_MARRUECOS.en}#josef`, name: 'Josef', jobTitle: t.ldJob, image: `${BASE}/josef/josef-1290.webp`, nationality: { '@type': 'Country', name: 'Morocco' }, knowsLanguage: ['ar', 'ary', 'fr', 'en'], areaServed: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji'], worksFor: { '@type': 'LocalBusiness', '@id': `${BASE}/#negocio`, name: 'Tony Kansai Guide' }, contactPoint: { '@type': 'ContactPoint', telephone: `+${WA_NUMERO}`, contactType: 'customer service', availableLanguage: ['Arabic', 'French', 'English'] } },
      { '@type': 'Service', name: t.h1, description: t.desc, inLanguage: lang, url, provider: { '@id': `${BASE}${RUTAS_MARRUECOS.en}#josef` }, areaServed: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji'],
        offers: [['kyoto_short_tour_2h', 'corto'], ['half_day_4h', 'medio'], ['full_day_8h', 'dia']].map(([clave, k]) => ({ '@type': 'AggregateOffer', name: `${t.filas[k][0]} (${t.filas[k][1]})`, priceCurrency: 'JPY', lowPrice: minimo(clave), highPrice: Math.max(...ORDEN.map((id) => precio(id, clave))) })) },
    ],
  }
  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
${alternas}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}/josef/josef-1290.webp">
<meta name="theme-color" content="#0b0a0f">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Readex+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add('js')</script>
<script type="importmap">{"imports":{"three":"/josef/lib/three.module.min.js"}}</script>
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-estatica="marruecos">
<header class="cab">
<a class="marca" href="${INICIO[lang]}">${esc(t.marca)}</a>
<nav aria-label="${esc(t.nombre)}"><a class="sec2" href="#quien">${esc(t.menuJosef)}</a><a href="#precios">${esc(t.menuPrecios)}</a><a href="${wa}" data-wa>${esc(t.menuReserva)}</a></nav>
</header>
<main>
<div class="etapa" data-etapa>
<div class="fija">
<p class="palabra" data-palabra aria-hidden="true">${esc(t.palabra)}</p>
<canvas class="lienzo" data-lienzo role="img" aria-label="${esc(t.aria3d)}"></canvas>
<div class="cap portada" data-cap>
<p class="etiqueta">${esc(t.etiqueta)}</p>
<h1>${esc(t.h1)}</h1>
<p class="sub">${esc(t.sub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(t.cta)}</a>
<p class="nota">${t.desde(yen(base.kyoto_short_tour_2h, lang))}</p>
<span class="bajar" aria-hidden="true">${esc(t.bajar)}</span>
</div>
<div class="cap" data-cap>
<img class="retrato" src="/josef/josef-480.webp" alt="" width="480" height="360" loading="lazy">
<p class="etiqueta">${esc(c1.k)}</p>
<h2>${esc(c1.t)}</h2>
<p>${esc(c1.p)}</p>
</div>
<div class="cap otro" data-cap>
<p class="etiqueta">${esc(c2.k)}</p>
<h2>${esc(c2.t)}</h2>
<ul>${c2.lista.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</div>
<div class="cap centro" data-cap>
<p class="etiqueta">${esc(c3.k)}</p>
<h2>${esc(c3.t)}</h2>
<p style="margin-inline:auto">${esc(c3.p)}</p>
</div>
<div class="cap" data-cap>
<p class="etiqueta">${esc(c4.k)}</p>
<h2>${esc(c4.t)}</h2>
<p>${c4.p(yen(minimo('half_day_4h'), lang), yen(minimo('full_day_8h'), lang))}</p>
<a class="btn fino" href="#precios">${esc(c4.enlace)}</a>
</div>
</div>
</div>

<section class="sec" id="precios"><div class="ancho">
<h2>${esc(t.preciosH)}</h2>
<p class="nota">${esc(t.preciosNota)}</p>
<div class="tabla"><table>
<thead><tr><th scope="col">${esc(t.colTour)}</th>${ORDEN.map((id) => `<th scope="col" data-t="${id}">${esc(t.temporadas[id][0])}<small>${esc(t.temporadas[id][1])}</small></th>`).join('')}</tr></thead>
<tbody>
${fila('kyoto_short_tour_2h', 'corto')}
${fila('half_day_4h', 'medio')}
${fila('full_day_8h', 'dia')}
${fila('long_day_trip_from', 'largo', true)}
</tbody></table></div>
<p class="incluye">${esc(t.incluye)}</p>
</div></section>

<section class="sec" id="quien"><div class="ancho quien">
<figure><img src="/josef/josef-960.webp" srcset="/josef/josef-480.webp 480w, /josef/josef-960.webp 960w, /josef/josef-1290.webp 1290w" sizes="(max-width:760px) 100vw, 560px" alt="${esc(t.fotoAlt)}" width="1290" height="968" loading="lazy"><figcaption>${esc(t.fotoPie)}</figcaption></figure>
<div><h2>${esc(t.quienH)}</h2>${t.quienP.map((p) => `<p>${esc(p)}</p>`).join('')}<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(t.cta)}</a></div>
</div></section>

<section class="sec" id="reservar"><div class="ancho">
<h2>${esc(t.pasosH)}</h2>
<ol class="pasos">${t.pasos.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
</div></section>

<section class="sec cierre"><div class="ancho">
<h2>${esc(t.cierre)}</h2>
<p>${esc(t.cierreSub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(t.cta)}</a>
<a class="tel" href="${wa}" dir="ltr" data-wa>WhatsApp ${WA_VISIBLE}</a>
</div></section>
</main>
<footer>
<span><a href="${INICIO[lang]}">${esc(t.equipo)}</a> · ${esc(t.otros)}: ${Object.entries(RUTAS_MARRUECOS).filter(([l]) => l !== lang).map(([l, r]) => `<a href="${r}" lang="${l}" hreflang="${l}">${NOMBRE_IDIOMA[l]}</a>`).join(' · ')}</span>
<span dir="ltr">${esc(t.creditos)}: «Antique Katana 01», Tal Swicegood / Poly Haven (CC0) · «Japanese Lamp / Chōchin», <a href="https://sketchfab.com/3d-models/japanese-lamp-chochin-f6c153fe21ad490c916bb94c04290d0a" rel="nofollow">Juan Milanese</a> (CC BY 4.0) · «Koi Fish», <a href="https://sketchfab.com/3d-models/koi-fish-56a26daef7474604bd8f83cb022af701" rel="nofollow">MAXDESIGN-3D</a> (CC BY 4.0) · three.js (MIT)</span>
</footer>
<a class="flota" href="${wa}" data-wa aria-label="${esc(t.cta)}">${ICONO_WA}</a>
<script>
// Botón flotante de WhatsApp solo fuera de la escena, y temporada de hoy resaltada en la tabla.
(function(){var e=document.querySelector('[data-etapa]');if(e&&'IntersectionObserver'in window)new IntersectionObserver(function(x){document.documentElement.classList.toggle('fuera',!x[0].isIntersecting)}).observe(e);
var d=new Date(),n=(d.getMonth()+1)*100+d.getDate(),t=n>=301&&n<=425?'sakura':n>=1020&&n<=1212?'otono':(n>=1213||n<=228)?'invierno':'normal';
document.querySelectorAll('[data-t="'+t+'"]').forEach(function(c){c.classList.add('hoy')})})()
</script>
<script type="module" src="/josef/escena.js"></script>
</body>
</html>
`
}

function escribir() {
  for (const lang of Object.keys(T)) {
    const dir = join(root, 'public', RUTAS_MARRUECOS[lang])
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), pagina(lang))
  }
  console.log(`marruecos: ${Object.keys(T).length} páginas (${Object.values(RUTAS_MARRUECOS).join(' · ')}) · modificado ${MODIFICADO}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) escribir()
