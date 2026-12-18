#!/usr/bin/env node
// Página de Josef, guía marroquí en Kansai (6-12-2026, pedido de Tony).
// Compañero de Ferhat; Ferhat pasó su contacto y sus fotos por WhatsApp.
// Lo que consta (Tony, 6-12): es de Marruecos; guía en árabe (dariya marroquí y
// también otros dialectos), en francés y en inglés; los clientes le escriben
// DIRECTAMENTE a su WhatsApp (+81 80 9201 9192); SIN precios en la página (decisión
// de Tony, 11-12-2026: los precios se dan por WhatsApp). NO inventar apellido, años en
// Japón, licencias ni reseñas.
// 18-12-2026 (Tony): Josef vive en Japón (residente) y también habla japonés. No publicar más
// datos personales (pasaporte, familia).
// Formato «un objeto grande»: katana + koi + farolillos en 3D (public/josef/escena.js),
// la información aparece al bajar. Rutas: ar / fr / en. Ejecutar: node scripts/marruecos.mjs
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const WA_NUMERO = '818092019192'
const WA_VISIBLE = '+81 80 9201 9192'
const MODIFICADO = '2026-12-18'
const PRECIOS = JSON.parse(readFileSync(join(root, 'public/prices.json'), 'utf8'))

export const RUTAS_MARRUECOS = {
  ar: '/ar/murshid-maghribi-kansai/',
  fr: '/fr/guide-marocain-kansai/',
  en: '/en/moroccan-arabic-speaking-guide-kansai/',
  es: '/es/guia-marroqui-kansai/',
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const yen = (n, lang) => `<span dir="ltr">¥${n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US').replace(/ | /g, ' ')}</span>`
const temporada = (id) => PRECIOS.seasons.find((s) => s.id === id) ?? (() => { throw new Error(`marruecos: falta la temporada ${id} en prices.json`) })()
const ORDEN = ['otono', 'invierno', 'sakura', 'normal']

const T = {
  ar: {
    lang: 'ar', dir: 'rtl', palabra: 'كانساي', nombre: 'يوسف',
    title: 'مرشد سياحي مغربي في كانساي | كيوتو وأوساكا ونارا بالعربية والدارجة',
    desc: 'يوسف مرشد سياحي مغربي في كانساي: جولات خاصة في كيوتو وأوساكا ونارا وكوبي وهيميجي بالعربية (الدارجة المغربية وباقي اللهجات) وبالفرنسية والإنجليزية واليابانية. سعر واحد للمجموعة، والحجز مباشرة على واتساب.',
    marca: 'Tony Kansai Guide', menuPrecios: 'الأسعار', menuJosef: 'يوسف', menuReserva: 'الحجز',
    etiqueta: 'كيوتو، أوساكا، نارا',
    h1: 'مرشدكم المغربي في كانساي',
    sub: 'يوسف يرافقكم في جولة خاصة، بالعربية والدارجة المغربية، وبالفرنسية والإنجليزية واليابانية.',
    cta: 'راسلوا يوسف على واتساب', desde: (p) => `الجولة القصيرة من ${p} للمجموعة`, bajar: 'انزلوا للأسفل',
    caps: [
      { k: 'من هو', t: 'يوسف، من المغرب', p: 'مرشد سياحي مغربي يرشد في كانساي. يستقبلكم في بهو الفندق، يرافقكم طوال اليوم، ويشرح لكم كل مكان بلغتكم.' },
      { k: 'اللغات', t: 'بلغتكم، طوال اليوم', lista: ['العربية: الدارجة المغربية وباقي اللهجات', 'الفرنسية', 'الإنجليزية', 'اليابانية'] },
      { k: 'الأماكن', t: 'كيوتو، أوساكا، نارا، كوبي، هيميجي', p: 'جولة خاصة لمجموعتكم فقط، بالقطار والمشي، على إيقاعكم. يمكن ترتيب مطاعم حلال وأوقات للصلاة خلال اليوم.' },
      { k: 'اليوم', t: 'مسار مُعدّ خصيصًا لكم', p: () => 'يخطّط يوسف المسار، ويستقبلكم في بهو الفندق، ويساعدكم في القطارات والحافلات وبطاقات IC. مع اقتراحات للمطاعم، حلال أو نباتية.', enlace: 'كيف تحجزون' },
    ],
    preciosH: 'الأسعار حسب الموسم', preciosNota: 'للمجموعة الخاصة حتى 6 أشخاص، بالين الياباني. تاريخ الجولة هو الذي يحدّد الموسم.',
    colTour: 'الجولة',
    temporadas: { otono: ['الخريف', '20 أكتوبر - 12 ديسمبر'], invierno: ['الشتاء', '13 ديسمبر - 28 فبراير'], sakura: ['الساكورا', '1 مارس - 25 أبريل'], normal: ['باقي السنة', 'أواخر أبريل - منتصف أكتوبر'] },
    filas: { corto: ['جولة قصيرة في كيوتو', 'ساعتان'], medio: ['نصف يوم', '4 ساعات'], dia: ['يوم كامل', '8 ساعات'], largo: ['رحلة طويلة', 'كوياسان، أمانوهاشيداته، كومانو…'] },
    desdeCorto: 'من',
    incluye: 'يشمل السعر تخطيط المسار، الاستقبال في بهو الفندق، المساعدة في القطارات والحافلات وبطاقات IC، واقتراح المطاعم (حلال أو نباتية أيضًا). تذاكر القطار، رسوم الدخول، الوجبات والأنشطة تُدفع على حدة. المجموعات حتى 14 شخصًا عند الطلب.',
    quienH: 'يوسف', quienP: ['يوسف مرشد سياحي مغربي يعيش في اليابان ويعمل ضمن فريق Tony Kansai Guide. يرشد بالعربية طوال الوقت: بالدارجة المغربية مع أهل المغرب، وبباقي اللهجات العربية مع غيرهم. ويتكلم الفرنسية والإنجليزية واليابانية أيضًا.', 'تراسلونه مباشرة على رقمه في واتساب: هو من يجيبكم، وهو من يرافقكم يوم الجولة.'],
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
    desc: 'Josef, guide marocain au Kansai : visites privées à Kyoto, Osaka, Nara, Kobe et Himeji en français, en arabe (darija marocaine et autres dialectes), en anglais et en japonais. Un prix par groupe, réservation directe sur WhatsApp.',
    marca: 'Tony Kansai Guide', menuPrecios: 'Tarifs', menuJosef: 'Josef', menuReserva: 'Réserver',
    etiqueta: 'Kyoto, Osaka, Nara',
    h1: 'Votre guide marocain au Kansai',
    sub: 'Josef vous accompagne en visite privée, en français, en arabe (darija), en anglais et en japonais.',
    cta: 'Écrire à Josef sur WhatsApp', desde: (p) => `Visite courte dès ${p} par groupe`, bajar: 'Faites défiler',
    caps: [
      { k: 'Qui', t: 'Josef, du Maroc', p: 'Guide marocain au Kansai. Il vous retrouve dans le hall de votre hôtel, reste avec vous toute la journée et vous explique chaque lieu dans votre langue.' },
      { k: 'Langues', t: 'Dans votre langue, toute la journée', lista: ['Arabe : darija marocaine et autres dialectes', 'Français', 'Anglais', 'Japonais'] },
      { k: 'Lieux', t: 'Kyoto, Osaka, Nara, Kobe, Himeji', p: 'Une visite privée pour votre groupe seulement, en train et à pied, à votre rythme. Restaurants halal et pauses pour la prière possibles dans la journée.' },
      { k: 'La journée', t: 'Un itinéraire pensé pour vous', p: () => 'Josef prépare l’itinéraire, vous retrouve dans le hall de l’hôtel et vous aide avec les trains, les bus et les cartes IC. Des idées de restaurants aussi, halal ou végétariens.', enlace: 'Comment réserver' },
    ],
    preciosH: 'Tarifs par saison', preciosNota: 'Par groupe privé jusqu’à 6 personnes, en yens. La date de la visite décide de la saison.',
    colTour: 'Visite',
    temporadas: { otono: ['Automne', '20 oct. - 12 déc.'], invierno: ['Hiver', '13 déc. - 28 févr.'], sakura: ['Sakura', '1er mars - 25 avr.'], normal: ['Reste de l’année', 'fin avr. - mi-oct.'] },
    filas: { corto: ['Visite courte à Kyoto', '2 heures'], medio: ['Demi-journée', '4 heures'], dia: ['Journée complète', '8 heures'], largo: ['Grande excursion', 'Koyasan, Amanohashidate, Kumano…'] },
    desdeCorto: 'dès',
    incluye: 'Le prix comprend l’itinéraire préparé, le rendez-vous dans le hall de l’hôtel, l’aide pour les trains, les bus et les cartes IC, et des idées de restaurants (halal ou végétariens aussi). Les billets de train, les entrées, les repas et les activités se paient à part. Groupes jusqu’à 14 personnes sur demande.',
    quienH: 'Josef', quienP: ['Josef est un guide marocain qui vit au Japon et fait partie de l’équipe Tony Kansai Guide. Il guide en arabe toute la journée : en darija avec les Marocains, dans les autres dialectes avec les autres voyageurs arabophones. Il parle aussi français, anglais et japonais.', 'Vous lui écrivez directement sur son WhatsApp : c’est lui qui vous répond, et c’est lui qui vous accompagne le jour de la visite.'],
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
    desc: 'Josef is a Moroccan private guide in Kansai: private tours of Kyoto, Osaka, Nara, Kobe and Himeji in Arabic (Moroccan Darija and other dialects), French, English and Japanese. One price per group, booked directly on WhatsApp.',
    marca: 'Tony Kansai Guide', menuPrecios: 'Prices', menuJosef: 'Josef', menuReserva: 'Book',
    etiqueta: 'Kyoto, Osaka, Nara',
    h1: 'Your Moroccan guide in Kansai',
    sub: 'Josef takes you on a private tour in Arabic (Darija), French, English and Japanese.',
    cta: 'Message Josef on WhatsApp', desde: (p) => `Short tour from ${p} per group`, bajar: 'Scroll',
    caps: [
      { k: 'Who', t: 'Josef, from Morocco', p: 'A Moroccan guide in Kansai. He meets you in your hotel lobby, stays with you all day and explains every place in your language.' },
      { k: 'Languages', t: 'In your language, all day', lista: ['Arabic: Moroccan Darija and other dialects', 'French', 'English', 'Japanese'] },
      { k: 'Places', t: 'Kyoto, Osaka, Nara, Kobe, Himeji', p: 'A private tour for your party only, by train and on foot, at your pace. Halal restaurants and prayer breaks can be planned into the day.' },
      { k: 'The day', t: 'A route made for you', p: () => 'Josef plans the route, meets you in your hotel lobby and helps with trains, buses and IC cards. Restaurant ideas too, halal or vegetarian.', enlace: 'How to book' },
    ],
    preciosH: 'Prices by season', preciosNota: 'Per private group of up to 6 people, in yen. The date of the tour decides the season.',
    colTour: 'Tour',
    temporadas: { otono: ['Autumn', '20 Oct - 12 Dec'], invierno: ['Winter', '13 Dec - 28 Feb'], sakura: ['Sakura', '1 Mar - 25 Apr'], normal: ['Rest of the year', 'late Apr - mid Oct'] },
    filas: { corto: ['Short tour in Kyoto', '2 hours'], medio: ['Half day', '4 hours'], dia: ['Full day', '8 hours'], largo: ['Long day trip', 'Koyasan, Amanohashidate, Kumano…'] },
    desdeCorto: 'from',
    incluye: 'The price includes the planned route, meeting in your hotel lobby, help with trains, buses and IC cards, and restaurant ideas (halal or vegetarian too). Train tickets, admissions, meals and activities are paid separately. Groups of up to 14 on request.',
    quienH: 'Josef', quienP: ['Josef is a Moroccan guide who lives in Japan and is part of the Tony Kansai Guide team. He guides in Arabic all day: in Darija with Moroccans, and in other Arabic dialects with other Arabic-speaking travellers. He also speaks French, English and Japanese.', 'You message him directly on his own WhatsApp: he is the one who answers, and the one who walks with you on the day.'],
    fotoAlt: 'Josef in front of the Golden Pavilion, Kinkaku-ji, in Kyoto', fotoPie: 'Josef at the Golden Pavilion (Kinkaku-ji), Kyoto.',
    pasosH: 'How to book', pasos: [['Message Josef', 'On WhatsApp: your dates, how many people, your hotel or city.'], ['He suggests a route', 'He answers in your language with an idea for the day and the price for that season.'], ['He meets you at the hotel', 'On the day he waits in your lobby and you set off together.']],
    cierre: 'Welcome to Kansai.', cierreSub: 'Give Josef your dates and he prepares the route.',
    msg: 'Hello Josef, I found your page on Tony Kansai Guide.\nDates:\nPeople:\nHotel or city:\nWhat we would like to see:',
    equipo: 'The Tony Kansai Guide team', otros: 'Other languages', creditos: '3D models',
    ldJob: 'Private tour guide', aria3d: 'A katana with two lit lanterns behind it and a koi carp swimming around it',
  },
  es: {
    lang: 'es', dir: 'ltr', palabra: 'KANSAI', nombre: 'Josef',
    title: 'Guía marroquí en Kansai | Kioto, Osaka y Nara en árabe, francés, inglés y japonés',
    desc: 'Josef es un guía marroquí privado en Kansai: visitas privadas por Kioto, Osaka, Nara, Kobe y Himeji en árabe (dariya marroquí y otros dialectos), francés, inglés y japonés. Un precio por grupo, reserva directa por WhatsApp.',
    marca: 'Tony Kansai Guide', menuPrecios: 'Precios', menuJosef: 'Josef', menuReserva: 'Reservar',
    etiqueta: 'Kioto, Osaka, Nara',
    h1: 'Tu guía marroquí en Kansai',
    sub: 'Josef te acompaña en una visita privada en árabe (dariya), francés, inglés y japonés.',
    cta: 'Escribe a Josef por WhatsApp', desde: () => '', bajar: 'Desliza',
    caps: [
      { k: 'Quién', t: 'Josef, de Marruecos', p: 'Un guía marroquí en Kansai. Te recibe en el vestíbulo de tu hotel, te acompaña todo el día y te explica cada lugar en tu idioma.' },
      { k: 'Idiomas', t: 'En tu idioma, todo el día', lista: ['Árabe: dariya marroquí y otros dialectos', 'Francés', 'Inglés', 'Japonés'] },
      { k: 'Lugares', t: 'Kioto, Osaka, Nara, Kobe, Himeji', p: 'Una visita privada solo para tu grupo, en tren y a pie, a tu ritmo. Se pueden planificar restaurantes halal y pausas para rezar durante el día.' },
      { k: 'El día', t: 'Una ruta hecha para ti', p: () => 'Josef planifica la ruta, te recibe en el vestíbulo del hotel y te ayuda con trenes, autobuses y tarjetas IC. También con ideas de restaurantes, halal o vegetarianos.', enlace: 'Cómo reservar' },
    ],
    quienH: 'Josef', quienP: ['Josef es un guía marroquí que vive en Japón y forma parte del equipo de Tony Kansai Guide. Guía en árabe todo el día: en dariya con marroquíes y en otros dialectos árabes con otros viajeros que hablan árabe. También habla francés, inglés y japonés.', 'Le escribes directamente a su WhatsApp: él es quien responde y quien camina contigo el día de la visita.'],
    fotoAlt: 'Josef frente al Pabellón Dorado, Kinkaku-ji, en Kioto', fotoPie: 'Josef en el Pabellón Dorado (Kinkaku-ji), Kioto.',
    pasosH: 'Cómo reservar', pasos: [['Escribe a Josef', 'Por WhatsApp: tus fechas, cuántas personas viajan, tu hotel o tu ciudad.'], ['Te propone una ruta', 'Te responde en tu idioma con una idea para el día y el precio de esa temporada.'], ['Te espera en el hotel', 'El día de la visita te espera en el vestíbulo y empieza el recorrido contigo.']],
    cierre: 'Bienvenidos a Kansai.', cierreSub: 'Dale a Josef tus fechas y él prepara la ruta.',
    msg: 'Hola Josef, he visto tu página en Tony Kansai Guide.\nFechas:\nPersonas:\nHotel o ciudad:\nQué nos gustaría ver:',
    equipo: 'El equipo de Tony Kansai Guide', otros: 'Otros idiomas', creditos: 'Modelos 3D',
    ldJob: 'Guía turístico privado', aria3d: 'Una katana con dos farolillos encendidos detrás y una carpa koi nadando a su alrededor',
  },
}
const SONIDO = { ar: ['الصوت: متوقف', 'الصوت: يعمل'], fr: ['Son coupé', 'Son activé'], en: ['Sound off', 'Sound on'], es: ['Sonido apagado', 'Sonido activado'] }
const SALTO = { ar: 'انتقل إلى المحتوى', fr: 'Aller au contenu', en: 'Skip to content', es: 'Ir al contenido' }
const LOCALES = { ar: 'ar_AR', fr: 'fr_FR', en: 'en_US', es: 'es_ES' }
const NOMBRE_IDIOMA = { ar: 'العربية', fr: 'Français', en: 'English', es: 'Español' }
const INICIO = { ar: '/ar/', fr: '/fr/', en: '/en/', es: '/es/' }

const CSS = `
@font-face{font-family:'Zen Kaku Gothic New';font-style:normal;font-display:swap;font-weight:700;src:url(/josef/fonts/zen-kaku-kanji-700.woff2) format('woff2')}
@font-face{font-family:'Unbounded';font-style:normal;font-display:swap;font-weight:200 900;src:url(/josef/fonts/unbounded-latin-wght-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Geist';font-style:normal;font-display:swap;font-weight:100 900;src:url(/josef/fonts/geist-latin-wght-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Readex Pro';font-style:normal;font-display:swap;font-weight:160 700;src:url(/josef/fonts/readex-pro-latin-wght-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Readex Pro';font-style:normal;font-display:swap;font-weight:160 700;src:url(/josef/fonts/readex-pro-arabic-wght-normal.woff2) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC}
@font-face{font-family:'El Messiri';font-style:normal;font-display:swap;font-weight:600;src:url(/josef/fonts/el-messiri-arabic-600-normal.woff2) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC}
@font-face{font-family:'El Messiri';font-style:normal;font-display:swap;font-weight:600;src:url(/josef/fonts/el-messiri-latin-600-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'El Messiri';font-style:normal;font-display:swap;font-weight:700;src:url(/josef/fonts/el-messiri-arabic-700-normal.woff2) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC}
@font-face{font-family:'El Messiri';font-style:normal;font-display:swap;font-weight:700;src:url(/josef/fonts/el-messiri-latin-700-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
:root{--bg:#0e0d0c;--bg2:#161412;--tinta:#f2ede4;--tinta2:#d6cfc3;--tenue:#a0998d;--linea:rgba(242,237,228,.12);--farol:#ee6a3c;--farol2:#f4a47f;--alba:0;--amb:238,106,60;--rb-acento:#e8552b;--rb-acento2:#f4a47f;
--titulo:'Unbounded','Zen Kaku Gothic New','El Messiri',system-ui,sans-serif;--texto:'Geist','Readex Pro',system-ui,-apple-system,'Segoe UI',sans-serif;--esc:.66}
*{box-sizing:border-box}
html.lenis,html.lenis body{height:auto}
.lenis.lenis-smooth{scroll-behavior:auto!important}
html{background:var(--bg);-webkit-text-size-adjust:100%;scroll-behavior:smooth;-webkit-tap-highlight-color:transparent}
body{margin:0;color:var(--tinta);font-family:var(--texto);font-size:17px;line-height:1.65;overflow-x:clip;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-optical-sizing:auto;font-variant-numeric:tabular-nums;text-rendering:optimizeLegibility}
[dir=rtl]{--titulo:'El Messiri','Readex Pro',system-ui,sans-serif;--esc:1.08}
a{color:inherit}
a:focus-visible,button:focus-visible{outline:2px solid var(--farol2);outline-offset:3px;border-radius:4px}
.cab{position:absolute;z-index:10;inset:0 0 auto 0;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px clamp(18px,4vw,52px);font-size:14px}
.cab a{text-decoration:none}
.cab .marca{font-weight:600;letter-spacing:-.01em}
.cab nav{letter-spacing:.05em;display:flex;align-items:center;gap:clamp(14px,2.4vw,30px);color:var(--tinta2)}
.cab nav a:hover{color:var(--tinta)}
.etapa{position:relative}
.js .etapa{height:820vh;height:820svh}
.fija{position:relative;min-height:100vh;min-height:100svh;overflow:hidden;background:
 radial-gradient(120% 70% at 50% 108%,rgba(var(--amb),calc(.12 + var(--alba)*.22)),transparent 62%),
 radial-gradient(70% 60% at 14% 16%,rgba(var(--amb),.12),transparent 66%),
 radial-gradient(60% 50% at 88% 30%,rgba(var(--amb),.07),transparent 70%),
 radial-gradient(90% 55% at 50% -12%,rgba(255,236,214,.06),transparent 62%),var(--bg)}
.js .fija{position:sticky;top:0;height:100vh;height:100svh}
.palabra{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);margin:0;font-family:var(--titulo);font-weight:700;font-size:calc(clamp(84px,min(24.5vw,40vh),430px)*var(--esc));line-height:.9;letter-spacing:-.03em;white-space:nowrap;color:var(--tinta);user-select:none;pointer-events:none;will-change:transform,opacity}
[dir=rtl] .palabra{letter-spacing:0;font-weight:700;font-size:calc(clamp(84px,min(25vw,36vh),420px)*.78);line-height:1.1}
.rb-star>.rb-luz{opacity:.55}
.grano{position:fixed;inset:0;z-index:7;pointer-events:none;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.vineta{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(120% 95% at 50% 46%,transparent 58%,rgba(8,7,6,.55) 100%)}
.progreso{position:fixed;top:0;inset-inline:0;height:2px;z-index:11;pointer-events:none;transform-origin:left center;transform:scaleX(var(--prog,0));background:var(--farol);opacity:.9}
[dir=rtl] .progreso{transform-origin:right center}
html:not(.js) .grano,html:not(.js) .vineta,html:not(.js) .progreso{display:none}
@media (prefers-reduced-motion:reduce){.progreso{transition:none}}
.salto{position:fixed;top:-80px;inset-inline-start:14px;z-index:30;padding:12px 22px 12.7px;border-radius:42px;background:var(--tinta);color:#222;font-weight:600;font-size:14px;letter-spacing:.05em;text-decoration:none;transition:top .2s ease}
.salto:focus{top:14px}
.son{font:inherit;font-size:13px;letter-spacing:.05em;color:var(--tinta2);background:none;border:1px solid var(--linea);border-radius:42px;padding:6px 14px 6.7px;cursor:pointer;transition:color .2s ease,border-color .2s ease}
.son:hover{color:var(--tinta);border-color:var(--tenue)}
.son[aria-pressed=true]{color:var(--tinta);border-color:var(--farol2)}
html:not(.js) .son{display:none}
html.koi-hover{cursor:pointer}
.pre-t .cap.portada>*,.pre-t .palabra{visibility:hidden}
.ln-mask{padding-block:.12em;margin-block:-.12em}
.palabra .ch{font-variation-settings:'wght' 640}
.kj{position:absolute;top:50%;right:4vw;transform:translate3d(0,-50%,0);writing-mode:vertical-rl;text-orientation:upright;font-family:'Zen Kaku Gothic New','Hiragino Sans','Yu Gothic',sans-serif;font-weight:700;font-size:clamp(80px,13vw,200px);line-height:1.08;letter-spacing:.04em;color:rgba(var(--amb),.2);opacity:0;pointer-events:none;user-select:none;white-space:nowrap;will-change:opacity,transform}
.kj.lado{right:auto;left:4vw}
[dir=rtl] .kj{right:auto;left:4vw}
[dir=rtl] .kj.lado{left:auto;right:4vw}
html:not(.js) .kj{display:none}
.lienzo{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:0;transition:opacity 1.2s ease}
.con-3d .lienzo{opacity:1}
.cap{position:absolute;z-index:3;inset-inline:clamp(20px,6vw,96px);max-width:min(30em,calc(100vw - 40px));top:50%;margin-top:-9em}
.js .cap{opacity:0;will-change:opacity,transform}
.cap.otro{inset-inline-start:auto}
.cap.portada{top:auto;margin:0;bottom:clamp(30px,7vh,76px);inset-inline:0;max-width:none;display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 20px;gap:14px}
.apagon,.luz{position:absolute;inset:0;pointer-events:none;opacity:0}
.apagon{z-index:4;background:#0a0908}
.luz{z-index:5}
.cap.final{z-index:6;top:0;margin:0;inset-inline:0;max-width:none;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 20px;gap:18px}
.cap.final h2{font-size:calc(clamp(40px,7.5vw,110px)*var(--esc));max-width:11em;color:#fff;text-shadow:0 2px 24px rgba(40,10,0,.8),0 0 2px rgba(40,10,0,.6)}
.cap.final p{color:#fff6ea;text-shadow:0 1px 14px rgba(40,10,0,.9)}
.cap.final .tel{font-size:15px;color:var(--tinta2);text-decoration:none}
html:not(.js) .apagon,html:not(.js) .luz,html:not(.js) .cap.final{display:none}
.cap.centro{top:auto;margin:0;bottom:clamp(40px,10vh,110px);inset-inline:0;max-width:none;text-align:center;padding:0 20px}
.cap.centro h2,.cap.centro p{margin-inline:auto}
.etiqueta{margin:0;font-size:12.5px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--farol2)}
[dir=rtl] .etiqueta{letter-spacing:0;font-size:15px}
h1{margin:0;font-family:var(--titulo);font-weight:600;font-size:calc(clamp(26px,3.3vw,44px)*var(--esc)*1.3);line-height:1.15;letter-spacing:-.02em;max-width:12.5em}
[dir=rtl] h1{max-width:20em}
[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3{letter-spacing:0;line-height:1.35}
.sub{margin:0;max-width:34em;color:var(--tinta2);font-size:clamp(15px,1.25vw,18px)}
.cap h2{margin:.25em 0 .4em;font-family:var(--titulo);font-weight:600;font-size:calc(clamp(30px,4.2vw,62px)*var(--esc));line-height:1.1;letter-spacing:-.02em;max-width:13em;text-wrap:balance}
.cap p{margin:0;line-height:1.85;color:var(--tinta2);font-size:clamp(16px,1.3vw,19px);max-width:30em}
.cap ul{margin:0;padding:0;list-style:none;font-size:clamp(18px,1.7vw,24px);color:var(--tinta)}
.cap li{padding:.5em 0;border-top:1px solid var(--linea)}
.cap li:last-child{border-bottom:1px solid var(--linea)}
.retrato{display:block;width:92px;height:92px;border-radius:50%;object-fit:cover;object-position:68% 30%;margin-bottom:14px;border:2px solid rgba(255,178,107,.55)}
.btn{display:inline-flex;align-items:center;gap:10px;touch-action:manipulation;min-height:54px;padding:16px 36px 16.7px;border-radius:42px;border:1px solid var(--tinta);background:var(--tinta);color:#222;font-weight:600;font-size:15px;letter-spacing:.05em;text-decoration:none;transition:transform .2s ease,background .2s ease}
.btn:hover{background:#fff;transform:translateY(-2px)}
.btn svg{width:20px;height:20px;flex:none}
.btn.fino{background:transparent;color:var(--tinta);border:1px solid var(--linea);min-height:46px;padding:14px 28px 14.7px;font-size:14px;margin-top:18px}
.btn.fino:hover{background:rgba(244,239,230,.08)}
.nota{margin:0;font-size:14px;color:var(--tenue)}
.bajar{display:inline-flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--tenue)}
[dir=rtl] .bajar{letter-spacing:0;font-size:13px}
.bajar::after{content:'';width:1px;height:26px;background:linear-gradient(var(--tenue),transparent);animation:cae 2s ease-in-out infinite}
@keyframes cae{0%,100%{transform:translateY(-4px);opacity:.3}50%{transform:translateY(4px);opacity:1}}
main section{padding:clamp(72px,11vw,150px) clamp(20px,6vw,96px)}
.ancho{max-width:1320px;margin:0 auto}
.sec h2{margin:0 0 .35em;font-family:var(--titulo);font-weight:600;text-wrap:balance;font-size:calc(clamp(34px,5.6vw,84px)*var(--esc));line-height:1.05;letter-spacing:-.03em}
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
.quien p{margin:0 0 1em;color:var(--tinta2);max-width:32em;line-height:1.95}
.pasos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,44px);margin-top:clamp(28px,4vw,56px);padding:0;list-style:none;counter-reset:p}
.pasos li{counter-increment:p;border-top:1px solid var(--linea);padding-top:20px}
.pasos li::before{content:'0' counter(p);display:block;font-family:var(--titulo);font-size:14px;color:var(--farol2);margin-bottom:14px}
.pasos h3{margin:0 0 .4em;font-size:21px;font-weight:600;letter-spacing:-.01em}
.pasos p{margin:0;color:var(--tenue);font-size:16px;line-height:1.9}
.cierre{text-align:center;background:radial-gradient(80% 90% at 50% 110%,rgba(238,106,60,.26),transparent 65%)}
.cierre h2{font-size:calc(clamp(40px,8vw,120px)*var(--esc))}
.cierre p{margin:0 auto 28px;color:var(--tinta2);max-width:28em}
.cierre .tel{display:block;margin-top:18px;font-size:15px;color:var(--tenue);text-decoration:none}
footer{padding:36px clamp(20px,6vw,96px) 110px;border-top:1px solid var(--linea);font-size:13px;color:var(--tenue);display:grid;gap:10px}
footer a{color:var(--tinta2)}
.flota{position:fixed;z-index:9;touch-action:manipulation;margin-bottom:env(safe-area-inset-bottom);inset-inline-end:16px;bottom:16px;display:none;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.45)}
.flota svg{width:28px;height:28px}
.fuera .flota{display:flex}
html:not(.js) .cap{position:static;margin:0;padding:28px 0}
html:not(.js) .fija{padding:110px clamp(20px,6vw,96px) 60px}
html:not(.js) .palabra{position:static;transform:none;font-size:22vw}
html:not(.js) .lienzo,html:not(.js) .bajar{display:none}
@media (max-width:760px){
 body{font-size:16px}
 .js .etapa{height:700vh;height:700svh}
 .grano{display:none}
 .vineta{background:radial-gradient(120% 95% at 50% 46%,transparent 62%,rgba(8,7,6,.45) 100%)}
 .kj{will-change:auto}
 .cab nav a.sec2{display:none}
 .palabra{top:36%;font-size:calc(25.5vw*var(--esc))}
 .kj{font-size:24vw;top:27%;right:3vw;color:rgba(var(--amb),.14)}
 .kj.lado{right:auto;left:3vw;font-size:17vw}
 [dir=rtl] .kj{right:auto;left:2vw}
 [dir=rtl] .kj.lado{left:auto;right:2vw}
 [dir=rtl] .palabra{font-size:calc(27vw*.95)}
 .cap,.cap.otro{top:auto;margin:0;bottom:clamp(34px,7vh,64px);inset-inline:20px;max-width:none}
 .cap.portada,.cap.centro{inset-inline:0;bottom:clamp(22px,4.5vh,44px)}
 .cap h2{font-size:calc(clamp(28px,8.2vw,40px)*var(--esc))}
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
      { '@type': 'Person', '@id': `${BASE}${RUTAS_MARRUECOS.en}#josef`, name: 'Josef', jobTitle: t.ldJob, image: `${BASE}/josef/josef-1290.webp`, nationality: { '@type': 'Country', name: 'Morocco' }, knowsLanguage: ['ar', 'ary', 'fr', 'en', 'ja'], homeLocation: { '@type': 'Country', name: 'Japan' }, areaServed: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji'], worksFor: { '@type': 'LocalBusiness', '@id': `${BASE}/#negocio`, name: 'Tony Kansai Guide' }, contactPoint: { '@type': 'ContactPoint', telephone: `+${WA_NUMERO}`, contactType: 'customer service', availableLanguage: ['Arabic', 'French', 'English', 'Japanese'] } },
      { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: t.title, description: t.desc, inLanguage: lang, isPartOf: { '@type': 'WebSite', '@id': `${BASE}/#web`, name: 'Tony Kansai Guide', url: `${BASE}/` }, about: { '@id': `${BASE}${RUTAS_MARRUECOS.en}#josef` }, primaryImageOfPage: { '@id': `${url}#imagen` }, breadcrumb: { '@id': `${url}#migas` }, potentialAction: { '@type': 'ReadAction', target: [url] } },
      { '@type': 'ImageObject', '@id': `${url}#imagen`, url: `${BASE}/josef/josef-1290.webp`, contentUrl: `${BASE}/josef/josef-1290.webp`, width: 1290, height: 968, caption: t.h1, inLanguage: lang },
      { '@type': 'BreadcrumbList', '@id': `${url}#migas`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}${INICIO[lang]}` }, { '@type': 'ListItem', position: 2, name: t.h1, item: url }] },
      { '@type': 'Service', name: t.h1, description: t.desc, inLanguage: lang, url, provider: { '@id': `${BASE}${RUTAS_MARRUECOS.en}#josef` }, areaServed: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji'] },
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
<meta property="og:image" content="${BASE}/josef/og-${lang}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.h1)}">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:locale" content="${LOCALES[lang]}">
${Object.keys(RUTAS_MARRUECOS).filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LOCALES[l]}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.title)}">
<meta name="twitter:description" content="${esc(t.desc)}">
<meta name="twitter:image" content="${BASE}/josef/og-${lang}.jpg">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="alternate" type="text/plain" href="${BASE}/llms.txt" title="llms.txt">
<link rel="alternate" type="text/plain" href="${BASE}/ai/josef.txt" title="Josef FAQ">
<meta name="theme-color" content="#0e0d0c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${lang === 'ar' ? '<link rel="preload" href="/josef/fonts/el-messiri-arabic-700-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/josef/fonts/readex-pro-arabic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>' : '<link rel="preload" href="/josef/fonts/unbounded-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/josef/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>'}
<script>var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('pre-t');setTimeout(function(){d.classList.remove('pre-t')},3000)}</script>
<script type="importmap">{"imports":{"three":"/josef/lib/three.module.min.js"}}</script>
<link rel="stylesheet" href="/rb/rb.css">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-estatica="marruecos">
<a class="salto" href="#quien">${esc(SALTO[lang])}</a>
<div class="progreso" aria-hidden="true"></div>
<div class="grano" aria-hidden="true"></div>
<header class="cab">
<a class="marca" href="${INICIO[lang]}">${esc(t.marca)}</a>
<nav aria-label="${esc(t.nombre)}"><a class="sec2" href="#quien">${esc(t.menuJosef)}</a><a href="${wa}" data-wa>${esc(t.menuReserva)}</a><button class="son" type="button" data-sonido aria-pressed="false" data-off="${esc(SONIDO[lang][0])}" data-on="${esc(SONIDO[lang][1])}">${esc(SONIDO[lang][0])}</button></nav>
</header>
<main>
<div class="etapa" data-etapa>
<div class="fija">
<div class="vineta" aria-hidden="true"></div>
<p class="palabra" data-palabra aria-hidden="true">${esc(t.palabra)}</p>
<span class="kj" data-kj aria-hidden="true" lang="ja"></span>
<span class="kj" data-kj aria-hidden="true" lang="ja">旅</span>
<span class="kj lado" data-kj aria-hidden="true" lang="ja">京都<br>大阪<br>奈良</span>
<span class="kj" data-kj aria-hidden="true" lang="ja">道</span>
<span class="kj" data-kj aria-hidden="true" lang="ja">歓迎</span>
<canvas class="lienzo" data-lienzo role="img" aria-label="${esc(t.aria3d)}"></canvas>
<div class="cap portada" data-cap>
<p class="etiqueta">${esc(t.etiqueta)}</p>
<h1>${esc(t.h1)}</h1>
<p class="sub">${esc(t.sub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(t.cta)}</a>
</div>
<div class="cap" data-cap>
<img class="retrato" src="/josef/josef-480.webp" alt="" width="480" height="360" loading="lazy">
<h2>${esc(c1.t)}</h2>
<p>${esc(c1.p)}</p>
</div>
<div class="cap otro" data-cap>
<h2>${esc(c2.t)}</h2>
<ul>${c2.lista.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</div>
<div class="cap centro" data-cap>
<p class="etiqueta">${esc(c3.k)}</p>
<h2>${esc(c3.t)}</h2>
<p style="margin-inline:auto">${esc(c3.p)}</p>
</div>
<div class="cap" data-cap>
<h2>${esc(c4.t)}</h2>
<p>${c4.p()}</p>
<a class="btn fino" href="#reservar">${esc(c4.enlace)}</a>
</div>
<div class="apagon" data-apagon aria-hidden="true"></div>
<div class="luz" data-luz aria-hidden="true"></div>
<div class="cap final" data-final>
<h2>${esc(t.cierre)}</h2>
<p>${esc(t.cierreSub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(t.cta)}</a>
<a class="tel" href="${wa}" dir="ltr" data-wa>WhatsApp ${WA_VISIBLE}</a>
</div>
</div>
</div>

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
// Botón flotante de WhatsApp solo fuera de la escena.
(function(){var e=document.querySelector('[data-etapa]');if(e&&'IntersectionObserver'in window)new IntersectionObserver(function(x){document.documentElement.classList.toggle('fuera',!x[0].isIntersecting)}).observe(e);
})()
</script>
<script src="/josef/lib/gsap.min.js" defer></script>
<script src="/josef/lib/SplitText.min.js" defer></script>
<script src="/josef/lib/ScrambleTextPlugin.min.js" defer></script>
<script src="/josef/lib/lenis.min.js" defer></script>
<script src="/josef/rb.js" defer></script>
<script type="module" src="/josef/escena.js"></script>
<script type="module" src="/josef/texto.js"></script>
<script type="module" src="/josef/sonido.js"></script>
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
