// Tarifas del guía por temporada, en los 3 idiomas. Texto y precios: los mandó Iheb
// por WhatsApp el 26-12-2026. Un solo sitio para cambiarlos.
// Los medios de pago que también pidió NO están: pendientes de que Tony los apruebe.
export const TEMPORADAS = [
  { id: 'primavera', p: [45000, 70000, 85000] },
  { id: 'otono', p: [40000, 65000, 80000] },
  { id: 'invierno', p: [38000, 58000, 70000] },
  { id: 'baja', p: [36000, 55000, 66000] },
]
const T = {
  en: {
    h: 'Private guided tour rates', intro: 'Clear and transparent rates based on the season and tour duration, with no hidden fees.',
    cab: ['Season', '4 hours', '8 hours', '10 hours'],
    t: { primavera: ['Spring, cherry blossom season', 'March 1 – April 25'], otono: ['Autumn', 'October 20 – December 12'], invierno: ['Winter', 'December 13 – end of February'], baja: ['Off-season', 'April 26 – October 19'] },
    grupo: 'Prices are in Japanese yen for a private group of 1 to 4 guests, not per person. For groups of more than 4, rates are adjusted according to the group size.',
    si: 'What is included', siL: ['Private guiding services for the selected duration.', 'The guide’s transportation by regular trains and public transport.', 'Guided walking tours.'],
    no: 'What is not included', noL: ['The guide’s lunch.', 'Guests’ transportation, meals and personal expenses.', 'Admission tickets and activity fees.', 'Private vehicles, taxis and Shinkansen fares.'],
    btn: 'Book Your Private Tour', mas: 'All prices, transfers and car tours', url: '/en/tokyo-anime-guide/prices/',
  },
  fr: {
    h: 'Tarifs des visites guidées privées', intro: 'Des tarifs clairs et transparents, adaptés à la saison et à la durée de votre visite, sans frais cachés.',
    cab: ['Saison', '4 heures', '8 heures', '10 heures'],
    t: { primavera: ['Printemps, saison des cerisiers en fleurs', 'Du 1er mars au 25 avril'], otono: ['Automne', 'Du 20 octobre au 12 décembre'], invierno: ['Hiver', 'Du 13 décembre à la fin février'], baja: ['Hors saison', 'Du 26 avril au 19 octobre'] },
    grupo: 'Tarifs en yens japonais pour un groupe privé de 1 à 4 personnes, et non par personne. Pour les groupes de plus de 4 personnes, les tarifs sont ajustés en fonction du nombre de participants.',
    si: 'Prestations incluses', siL: ['Les services d’un guide privé pendant la durée choisie.', 'Les déplacements du guide en train classique et en transports en commun.', 'Les visites guidées à pied.'],
    no: 'Prestations non incluses', noL: ['Le déjeuner du guide.', 'Les transports, les repas et les dépenses personnelles des clients.', 'Les billets d’entrée et les activités payantes.', 'Les véhicules privés, les taxis et les billets de Shinkansen.'],
    btn: 'Réserver votre visite privée', mas: 'Tous les tarifs, transferts et excursions', url: '/fr/tarifs-transferts-excursions/',
  },
  ar: {
    h: 'أسعار الجولات السياحية الخاصة', intro: 'أسعار واضحة وشفافة، تختلف حسب الموسم ومدة الجولة، دون رسوم خفية.',
    cab: ['الموسم', '4 ساعات', '8 ساعات', '10 ساعات'],
    t: { primavera: ['الربيع، موسم الساكورا', '1 مارس – 25 أبريل'], otono: ['الخريف', '20 أكتوبر – 12 ديسمبر'], invierno: ['الشتاء', '13 ديسمبر – نهاية فبراير'], baja: ['خارج الموسم', '26 أبريل – 19 أكتوبر'] },
    grupo: 'جميع الأسعار بالين الياباني، وهي للمجموعة الخاصة من شخص واحد إلى أربعة أشخاص، وليست للفرد. وللمجموعات التي تزيد عن أربعة أشخاص، تُحدد الأسعار حسب عدد المشاركين.',
    si: 'ما يشمله السعر', siL: ['خدمات المرشد السياحي الخاص طوال المدة المحددة.', 'تنقلات المرشد بالقطارات العادية ووسائل النقل العام.', 'الجولات السياحية سيرًا على الأقدام.'],
    no: 'ما لا يشمله السعر', noL: ['وجبة غداء المرشد.', 'مواصلات العملاء ووجباتهم ومصاريفهم الشخصية.', 'تذاكر دخول المعالم والأنشطة.', 'السيارات الخاصة وسيارات الأجرة وقطارات الشينكانسن.'],
    btn: 'احجز جولتك الخاصة', mas: 'كل الأسعار والاستقبال من المطار ورحلات السيارة', url: '/ar/tokyo/asaar/',
  },
}
const yen = (n, lang) => { const s = String(n).replace(/(\d)(?=(\d{3})+$)/g, lang === 'fr' ? '$1\u00a0' : '$1,'); return `<bdi>${lang === 'fr' ? `${s}\u00a0¥` : `¥${s}`}</bdi>` }
const CSS = `<style>.temporadas{display:table!important;width:100%;table-layout:auto}.temporadas td:not(:first-child),.temporadas th:not(:first-child){text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}.temporadas td:not(:first-child){font-weight:800}.temporadas small{display:block;font-weight:400;opacity:.8;margin-top:2px}.temporadas+p{margin-top:14px}
@media(max-width:560px){.temporadas td,.temporadas th{padding:10px 5px;font-size:.84rem}.temporadas td:first-child{padding-inline-start:10px}.temporadas small{font-size:.74rem}}</style>`
const tabla = (lang) => { const t = T[lang]; return `${CSS}<table class="temporadas"><tr>${t.cab.map((c) => `<th>${c}</th>`).join('')}</tr>
${TEMPORADAS.map((s) => `<tr><td><strong>${t.t[s.id][0]}</strong><small>${t.t[s.id][1]}</small></td>${s.p.map((n) => `<td>${yen(n, lang)}</td>`).join('')}</tr>`).join('\n')}</table>` }
const lista = (l) => `<ul class="ozet">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`
export const tituloTemporadas = (lang) => T[lang].h
// Completo, para la página de precios.
export const temporadasHTML = (lang, enlace) => { const t = T[lang]; return `<p>${t.intro}</p>
${tabla(lang)}
<p>${t.grupo}</p>
<h3>${t.si}</h3>${lista(t.siL)}
<h3>${t.no}</h3>${lista(t.noL)}
<p><a class="btn" href="${enlace}">${t.btn}</a></p>` }
// Resumen, para las portadas.
export const temporadasPortada = (lang) => { const t = T[lang]; return `<h2>${t.h}</h2>
${tabla(lang)}
<p>${t.grupo}</p>
<p><a class="btn" href="${t.url}">${t.mas}</a></p>` }
export const ofertasTemporada = () => TEMPORADAS.flatMap((s) => s.p.map((n, i) => [`Private guide, ${[4, 8, 10][i]} hours, ${T.en.t[s.id][0]} (${T.en.t[s.id][1]}), group of 1-4`, n]))
