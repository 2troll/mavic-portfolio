// Tarifas del guía por temporada y formas de pago, en los 3 idiomas. Texto y precios: los
// mandó Iheb por WhatsApp el 26-12-2026, tal cual; Tony lo aprobó el mismo día («exactamente
// lo que él quiere»). Las formas de pago son SOLO de las páginas de Iheb.
import { icono } from './iheb-formato.mjs'
export const TEMPORADAS = [
  { id: 'primavera', p: [45000, 70000, 85000] },
  { id: 'otono', p: [40000, 65000, 80000] },
  { id: 'invierno', p: [38000, 58000, 70000] },
  { id: 'baja', p: [36000, 55000, 66000] },
]
const T = {
  en: {
    claro: 'Clear & Transparent Pricing', h: 'Private Guided Tour Rates', intro: 'Discover Japan through private guided tours with clear and transparent rates based on the season and tour duration, with no hidden fees.', hGrupo: 'Group Size',
    hPago: 'Payment Methods', iPago: 'We offer several convenient payment options:', pagos: ['Cash', 'Bank transfer', 'Credit cards', 'Apple Pay', 'Revolut', 'Wise'], nPago: 'An additional 3% fee may apply to certain online payments, depending on the payment method and where permitted. Any additional fees will be communicated before payment.', fin: 'Clear pricing, no surprises.',
    cab: ['Season', '4 hours', '8 hours', '10 hours'],
    t: { primavera: ['Spring – Cherry Blossom Season', 'March 1 – April 25'], otono: ['Autumn', 'October 20 – December 12'], invierno: ['Winter', 'December 13 – end of February'], baja: ['Off-season', 'April 26 – October 19'] },
    grupo: 'All prices are in Japanese yen (JPY) and apply to a private group of 1 to 4 guests, not per person. For groups of more than 4 guests, rates are adjusted according to the group size.',
    si: 'What is included', siL: ['Private guiding services for the selected duration.', 'The guide’s transportation by regular trains and public transport.', 'Guided walking tours.'],
    no: 'What is not included', noL: ['The guide’s lunch.', 'Guests’ transportation, meals and personal expenses.', 'Admission tickets and activity fees.', 'Private vehicles, taxis and Shinkansen fares.'],
    btn: 'Book Your Private Tour', mas: 'All prices, transfers and car tours', url: '/en/tokyo-anime-guide/prices/',
  },
  fr: {
    claro: 'Des tarifs clairs et transparents', h: 'Tarifs des visites guidées privées', hGrupo: 'Nombre de participants',
    hPago: 'Moyens de paiement', iPago: 'Nous proposons plusieurs moyens de paiement pour faciliter vos réservations :', pagos: ['Paiement en espèces', 'Virement bancaire', 'Carte bancaire', 'Apple Pay', 'Revolut', 'Wise'], nPago: 'Des frais supplémentaires de 3\u00a0% peuvent s’appliquer à certains paiements en ligne, selon le moyen de paiement utilisé et lorsque cela est autorisé. Tout supplément sera communiqué avant le paiement.', fin: 'Des tarifs clairs, sans mauvaises surprises.',
    intro: 'Découvrez le Japon à travers des visites guidées privées, à des tarifs clairs et transparents, adaptés à la saison et à la durée de votre visite, sans frais cachés.',
    cab: ['Saison', '4 heures', '8 heures', '10 heures'],
    t: { primavera: ['Printemps – Saison des cerisiers en fleurs', 'Du 1er mars au 25 avril'], otono: ['Automne', 'Du 20 octobre au 12 décembre'], invierno: ['Hiver', 'Du 13 décembre à la fin février'], baja: ['Hors saison', 'Du 26 avril au 19 octobre'] },
    grupo: 'Tous les tarifs sont exprimés en yens japonais (JPY) et s’appliquent à un groupe privé de 1 à 4 personnes, et non par personne. Pour les groupes de plus de 4 personnes, les tarifs sont ajustés en fonction du nombre de participants.',
    si: 'Prestations incluses', siL: ['Les services d’un guide privé pendant la durée choisie.', 'Les déplacements du guide en train classique et en transports en commun.', 'Les visites guidées à pied.'],
    no: 'Prestations non incluses', noL: ['Le déjeuner du guide.', 'Les transports, les repas et les dépenses personnelles des clients.', 'Les billets d’entrée et les activités payantes.', 'Les véhicules privés, les taxis et les billets de Shinkansen.'],
    btn: 'Réserver votre visite privée', mas: 'Tous les tarifs, transferts et excursions', url: '/fr/tarifs-transferts-excursions/',
  },
  ar: {
    claro: 'أسعار واضحة وشفافة', h: 'أسعار الجولات السياحية الخاصة', hGrupo: 'عدد المشاركين',
    hPago: 'طرق الدفع', iPago: 'نوفر عدة خيارات للدفع لتسهيل معاملاتكم:', pagos: ['الدفع النقدي', 'التحويل البنكي', 'البطاقات الائتمانية', 'Apple Pay', 'Revolut', 'Wise'], nPago: 'قد تُطبق رسوم إضافية بنسبة 3% على بعض عمليات الدفع الإلكتروني، حسب وسيلة الدفع المستخدمة وحيثما يُسمح بذلك. ويتم إبلاغكم بأي رسوم إضافية قبل الدفع.', fin: 'أسعار واضحة، دون مفاجآت.',
    intro: 'استمتعوا بجولات سياحية خاصة في اليابان بأسعار واضحة وشفافة، تختلف حسب الموسم ومدة الجولة، دون رسوم خفية.',
    cab: ['الموسم', '4 ساعات', '8 ساعات', '10 ساعات'],
    t: { primavera: ['الربيع – موسم الساكورا', '1 مارس – 25 أبريل'], otono: ['الخريف', '20 أكتوبر – 12 ديسمبر'], invierno: ['الشتاء', '13 ديسمبر – نهاية فبراير'], baja: ['خارج الموسم', '26 أبريل – 19 أكتوبر'] },
    grupo: 'جميع الأسعار بالين الياباني، وهي للمجموعة الخاصة من شخص واحد إلى أربعة أشخاص، وليست للفرد. بالنسبة للمجموعات التي تزيد عن أربعة أشخاص، تُحدد الأسعار حسب عدد المشاركين.',
    si: 'ما يشمله السعر', siL: ['خدمات المرشد السياحي الخاص طوال المدة المحددة.', 'تنقلات المرشد بالقطارات العادية ووسائل النقل العام.', 'الجولات السياحية سيرًا على الأقدام.'],
    no: 'ما لا يشمله السعر', noL: ['وجبة غداء المرشد.', 'مواصلات العملاء ووجباتهم ومصاريفهم الشخصية.', 'تذاكر دخول المعالم والأنشطة.', 'السيارات الخاصة وسيارات الأجرة وقطارات الشينكانسن.'],
    btn: 'احجز جولتك الخاصة', mas: 'كل الأسعار والاستقبال من المطار ورحلات السيارة', url: '/ar/tokyo/asaar/',
  },
}
const yen = (n, lang) => { const s = String(n).replace(/(\d)(?=(\d{3})+$)/g, lang === 'fr' ? '$1\u00a0' : '$1,'); return `<bdi>${lang === 'fr' ? `${s}\u00a0¥` : `¥${s}`}</bdi>` }
const CSS = `<style>.temporadas{display:table!important;width:100%;table-layout:auto;margin:18px 0}.temporadas td:not(:first-child),.temporadas th:not(:first-child){text-align:center!important;white-space:nowrap;font-variant-numeric:tabular-nums}.temporadas td{vertical-align:middle;padding-block:18px}.temporadas td:not(:first-child){font-weight:800;font-size:1.12rem}.temporadas small{display:block;font-weight:500;color:var(--soluk);margin-top:2px}.tmp-n{display:flex;align-items:center;gap:14px}.tmp-n .ico{width:36px;height:36px}
@media(max-width:560px){.temporadas td,.temporadas th{padding:14px 4px;font-size:.86rem}.temporadas td:not(:first-child){font-size:.92rem}.temporadas td:first-child,.temporadas th:first-child{padding-inline-start:0}.temporadas small{font-size:.76rem}.tmp-n{flex-direction:column;align-items:flex-start;gap:6px}.tmp-n .ico{width:26px;height:26px}}</style>`
const ICO = { primavera: 'flor', otono: 'hoja', invierno: 'snowflake', baja: 'sol' }
const tabla = (lang) => { const t = T[lang]; return `${CSS}<div class="tarifas"><table class="temporadas"><tr>${t.cab.map((c) => `<th>${c}</th>`).join('')}</tr>
${TEMPORADAS.map((s) => `<tr><td><div class="tmp-n">${icono(ICO[s.id])}<div><strong>${t.t[s.id][0]}</strong><small>${t.t[s.id][1]}</small></div></div></td>${s.p.map((n) => `<td>${yen(n, lang)}</td>`).join('')}</tr>`).join('\n')}</table></div>` }
const lista = (l, i) => `<ul class="ozet con-ico">${l.map((x) => `<li>${icono(i)}<span>${x}</span></li>`).join('')}</ul>`
const pagos = (lang) => { const t = T[lang]; return `<p>${t.iPago}</p>
<ul class="pagos">${t.pagos.map((x, n) => `<li>${icono(['efectivo', 'banco', 'tarjeta', 'applepay', 'revolut', 'wise'][n])}${x}</li>`).join('')}</ul>
<p>${t.nPago}</p>` }
export const tituloTemporadas = (lang) => T[lang].claro
// Completo, para la página de precios.
export const temporadasHTML = (lang, enlace) => { const t = T[lang]; return `<p>${t.intro}</p>
<h3>${t.h}</h3>
${tabla(lang)}
<h3>${t.hGrupo}</h3>
<p>${t.grupo}</p>
<h3>${t.si}</h3>${lista(t.siL, 'si')}
<h3>${t.no}</h3>${lista(t.noL, 'no')}
<h2>${t.hPago}</h2>
${pagos(lang)}
<p><strong>${t.fin}</strong></p>
<p><a class="btn" href="${enlace}">${t.btn}</a></p>` }
// Resumen, para las portadas.
export const temporadasPortada = (lang) => { const t = T[lang]; return `<h2>${t.h}</h2>
${tabla(lang)}
<p>${t.grupo}</p>
<h3>${t.hPago}</h3>
${pagos(lang)}
<p><a class="btn" href="${t.url}">${t.mas}</a></p>` }
export const ofertasTemporada = () => TEMPORADAS.flatMap((s) => s.p.map((n, i) => [`Private guide, ${[4, 8, 10][i]} hours, ${T.en.t[s.id][0]} (${T.en.t[s.id][1]}), group of 1-4`, n]))
