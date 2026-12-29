// Página «ESTUDIANTES INTERNACIONALES EN JAPÓN» (ES / EN / AR), HTML estático y
// solo texto para Google y las IAs. Pack de primeros días: transporte, comida,
// trámites y consejos, para estudiantes que llegan a Japón y para sus padres.
//
// Reglas (11-12-2026):
//   · Precios propuestos por Claude por encargo de Tony («pon el precio que un
//     padre pagaría»), basados en la tarifa publicada (media jornada 38.000 y día
//     58.000 en temporada normal; el pack de 3 jornadas = 150.000, ⚠ cifra nueva a
//     confirmar por Tony). Todo está en la constante PRECIO: se cambia ahí.
//   · Nunca «Tony es el guía» ni «Tony traduce»: guía de nuestro equipo que acompaña
//     y explica qué pedir en cada ventanilla. No es asesoría legal ni de visados.
//   · Pagos solo Efectivo, en yenes, el mismo día. Texto halal, sin alcohol.
//
// Uso: node scripts/estudiantes.mjs → public/es/estudiantes-en-japon/, public/en/international-students-japan/, public/ar/international-students-japan/
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { navHTML, pieHTML, menuCSS } from './menu-estatico.mjs'
import { equipoHTML, equipoCSS } from './equipo-estatico.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { WA_TONY, TG_TONY } = await import('../src/v7/contenido.ts')

const BASE = 'https://tonykansaiguide.com'
const LANGS = ['es', 'en', 'ar']
const RUTA = { es: '/es/estudiantes-en-japon/', en: '/en/international-students-japan/', ar: '/ar/international-students-japan/' }
const PRECIOS = { es: '/es/precios/', en: '/en/prices/', ar: '/ar/prices/' }
const COMODO = { es: '/es/viaje-comodo/', en: '/en/comfortable-tours/', ar: '/ar/comfortable-tours/' }
const HOY = new Date().toISOString().slice(0, 10)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Precios en yenes, «desde» (temporada normal). Se cambian solo aquí.
const PRECIO = { orienta: 38000, dia: 58000, pack: 150000 }
const PAQUETES = [
  { id: 'orienta', horas: 4 },
  { id: 'dia', horas: 8 },
  { id: 'pack', dias: 3 },
]
const yen = (lang, n) => (lang === 'es' ? `Desde ¥${n.toLocaleString('de-DE')}` : lang === 'ar' ? `ابتداءً من ¥${n.toLocaleString('en-US')}` : `From ¥${n.toLocaleString('en-US')}`)

const EXTRAS = ['casa', 'bici', 'policia', 'medico', 'trabajo', 'halal', 'escapadas', 'familia']

const T = {
  es: {
    title: 'Estudiantes internacionales en Japón: primeros días, trenes, comida y papeleo | Tony Kansai Guide',
    ceja: 'Para estudiantes que llegan a Japón y para sus padres',
    h1: 'Primeros días en Japón: guía para estudiantes internacionales',
    respuesta: 'Llegar a Japón como estudiante es emocionante y desconcertante: trenes con muchas líneas, carteles que no se entienden, trámites en el ayuntamiento y normas que nadie explica. Nuestro pack de primeros días acompaña al estudiante en persona: le enseñamos a moverse en tren, a comer bien y a hacer los trámites en el orden correcto, y le dejamos una ficha propia para defenderse solo. Los padres saben que su hijo o hija está bien ubicado desde el primer día. Vamos a buscarlo donde esté, en cualquier ciudad de Japón.',
    indice: 'Packs', porGrupo: 'por persona o grupo de hasta 6',
    dur: (p) => (p.dias ? `${p.dias} jornadas` : `${p.horas} h`),
    reservar: 'Pedir este pack por WhatsApp', msg: (n) => `Hola, Tony. Quiero información del pack «${n}» para un estudiante que llega a Japón.`,
    p: {
      orienta: { n: 'Orientación de 4 horas', d: 'Media jornada', pasos: [
        'Quedamos en la estación, el aeropuerto o la residencia del estudiante.',
        'Compramos y cargamos la tarjeta de transporte (ICOCA en Kansai, Suica o Pasmo en Tokio) y la dejamos lista también en el móvil.',
        'Hacemos juntos un trayecto real con trasbordo hasta la universidad o la escuela.',
        'Instalamos las apps imprescindibles: mapa de trenes, traductor y avisos de terremoto.',
        'Paseo por el barrio: supermercado, tienda de conveniencia (konbini), farmacia, lavandería y cajero.',
        'Le dejamos por escrito las direcciones útiles y los teléfonos de emergencia (110 policía, 119 ambulancia y bomberos).',
      ] },
      dia: { n: 'Día completo de instalación', d: 'Jornada completa', pasos: [
        'Todo lo de la orientación de 4 horas.',
        'Acompañamiento a los trámites del día: registro de domicilio en el ayuntamiento (se hace en los 14 días siguientes a fijar la dirección), seguro nacional de salud y tarjeta My Number cuando corresponda. Explicamos qué documentos llevar y qué pedir en cada ventanilla.',
        'Móvil: cómo elegir SIM o eSIM según el contrato y la duración de la estancia.',
        'Banco y correo: qué suelen pedir para abrir una cuenta y cómo recibir paquetes. Los requisitos cambian según el banco, así que se confirman en la ventanilla.',
        'Comida: almuerzo en un restaurante de menú del día, cómo pedir con la máquina de tickets y qué hay halal o vegetariano.',
        'Consejos: normas del tren, separación de basura, ruido en el edificio, que no se deja propina y qué hacer si hay un terremoto.',
      ] },
      pack: { n: 'Pack primeros días', d: 'Tres jornadas', pasos: [
        'Día 1: recogida a la llegada, transporte, móvil y primera comida.',
        'Día 2: trámites en el ayuntamiento, banco y seguro, con las explicaciones paso a paso.',
        'Día 3: descubrir la ciudad: barrios, restaurantes, supermercados baratos, tiendas de segunda mano y rincones que no salen en las guías.',
        'Mensajes de seguimiento por WhatsApp durante el primer mes para dudas rápidas.',
        'Resumen para la familia con lo que se hizo y lo que queda pendiente.',
      ], nota: 'Es la opción que más tranquilidad da a los padres: el estudiante sale de la primera semana con todo en orden.' },
    },
    faqH: "Preguntas de los padres", faq: [["¿Mi hijo no habla japonés, se las arreglará?", "Los primeros días son los más difíciles. Con un guía a su lado aprende lo básico (tren, tienda, ayuntamiento) y sale con una ficha escrita. Después lo resuelve solo y nos escribe si tiene una duda."], ["¿En qué ciudades trabajan y pueden ir a buscarlo?", "Sobre todo en Osaka, Kioto, Kobe y Nara, y en otras ciudades de Japón con un guía de nuestro equipo, según la disponibilidad. Vamos a buscarlo al aeropuerto, a la estación, a la residencia o adonde él quiera. Si lleva tiempo en Japón y está perdido, también."], ["¿Qué incluye y qué no incluye?", "Incluye el acompañamiento de un guía de nuestro equipo y una ficha escrita con lo que se hizo: registro de domicilio, seguro de salud, banco, móvil, compra de bicicleta y su registro antirrobo, y qué hacer en la policía (koban) si pierde algo o necesita ayuda. Lo acompañamos y le explicamos qué pedir en cada ventanilla. No incluye traducciones oficiales, asesoría legal ni gestión de visados."], ["¿En qué idiomas lo pueden ayudar?", "Con Tony, en español, inglés y árabe. Con el resto del equipo, también en francés, ruso y turco, según la ciudad y la disponibilidad."], ["¿Cómo reservamos?", "Escribidnos por WhatsApp al +34 665 777 507 con la ciudad, la fecha de llegada y la universidad. Os respondemos con el plan y el precio, y la fecha y el precio se confirman por WhatsApp antes de reservar."], ["¿Los padres podemos seguir el plan y saber que está bien?", "Sí. Os mandamos un resumen de lo que se hizo y, si queréis, seguimos en contacto por WhatsApp durante el primer mes."], ["¿Qué pasa si el vuelo se retrasa?", "Avisadnos en cuanto lo sepáis y reajustamos la hora de recogida o el plan del día. Depende de la disponibilidad del guía ese día, así que cuanto antes nos aviséis, mejor."], ["¿Cuánto cuesta y cómo se paga?", "Desde 38.000 ¥ la orientación de 4 horas, desde 58.000 ¥ el día completo y desde 150.000 ¥ el pack de 3 jornadas, en temporada normal. Se paga en efectivo, en yenes, el mismo día; por Wise, solo lo que haya que reservar antes (entradas, transporte)."]],
    extrasH: 'Con qué más podemos ayudar', extrasP: 'Todo lo que hace falta para que no se pierda en Japón. Lo vemos con vosotros antes de reservar.',
    x: {
      casa: ['Compras para el piso: tiendas de 100 yenes, muebles y electrodomésticos baratos', ''],
      bici: ["Comprar la bicicleta y registrarla contra robos, que es obligatorio", ''],
      policia: ["Policía y objetos perdidos: cómo funciona el koban y qué decir", ''],
      medico: ['Qué hacer si se encuentra mal: clínicas, hospitales con atención en inglés y cómo usar el seguro', ''],
      trabajo: ['Trabajo a tiempo parcial: hace falta un permiso especial y hay un límite de horas por semana', ''],
      halal: ['Comida halal y sitios para rezar cerca de la universidad', ''],
      escapadas: ['Escapadas de fin de semana para conocer Japón y hacer amigos', ''],
      familia: ['Visitas de los padres: tours privados y rutas cómodas para vuestra llegada', ''],
    },
    incH: 'Qué incluye y cómo se paga',
    inc: [
      ['Incluido', 'Un guía privado de nuestro equipo, acompañamiento a pie y en tren, y una ficha por escrito con lo importante.'],
      ['No incluido', 'Billetes y tarjeta de transporte, comidas, tasas de los trámites y traducciones oficiales de documentos.'],
      ['Pago', 'Efectivo, en yenes, el mismo día. Tony confirma fecha y precio por WhatsApp antes de reservar.'],
    ],
    consulta: 'Precio', actualizado: 'Precios en yenes por jornada, en temporada normal. En abril (sakura) y en otoño se aplica la tarifa de temporada de la página de precios. Los trámites cambian: los contrastamos con el ayuntamiento y con las fuentes oficiales, y no sustituyen el consejo de un abogado ni de un tramitador de visados.',
    ctaH: '¿Tu hijo o hija llega pronto a Japón?', ctaP: 'Escríbenos con la ciudad, la fecha de llegada y la universidad, y te respondemos con el plan y el precio.', ctaB: 'Escribir por WhatsApp',
    msgGeneral: 'Hola, Tony. Vengo de la página de estudiantes internacionales en Japón.',
    nav: { etiqueta: 'Secciones', abrir: 'Abrir menú', g1: 'Packs', g2: 'Tours', g3: 'Más', cta: 'WhatsApp', tours: [['Todos los precios', PRECIOS.es], ['Rutas por ciudad', '/es/rutas/'], ['Viaje cómodo', COMODO.es]], mas: [['Manual de vida en Japón', '/es/manual-vida-en-japon/'], ['Página de Tony', '/es/'], ['Ventajas para tu viaje', '/es/ventajas/']] },
    extrasNav: 'Más ayuda', incNav: 'Qué incluye',
    pie: { intro: 'Tony Hanma es guía privado en español, inglés y árabe en Kansai, con guías del equipo en todo Japón. Entradas y comidas aparte.', c1: 'Tours', c2: 'Contacto', act: 'Actualizado', mas: 'Ver todo' },
  },
  en: {
    title: 'International students in Japan: first days, trains, food and paperwork | Tony Kansai Guide',
    ceja: 'For students arriving in Japan and for their parents',
    h1: 'First days in Japan: a guide for international students',
    respuesta: 'Arriving in Japan as a student is exciting and bewildering: trains with many lines, signs you cannot read, paperwork at the city office and rules nobody explains. Our first-days pack goes with the student in person: we teach them to get around by train, eat well and do the paperwork in the right order, and we leave them a written sheet of their own so they can manage alone. Parents know their son or daughter is settled from day one. We come to meet them wherever they are, in any city in Japan.',
    indice: 'Packs', porGrupo: 'per person or group of up to 6',
    dur: (p) => (p.dias ? `${p.dias} days` : `${p.horas} h`),
    reservar: 'Ask for this pack on WhatsApp', msg: (n) => `Hi Tony, I would like information about the “${n}” pack for a student arriving in Japan.`,
    p: {
      orienta: { n: '4-hour orientation', d: 'Half day', pasos: [
        'We meet at the station, the airport or the student’s residence.',
        'We buy and top up the transport card (ICOCA in Kansai, Suica or Pasmo in Tokyo) and set it up on the phone too.',
        'We travel a real route together, with a change of train, to the university or school.',
        'We install the essential apps: train map, translator and earthquake alerts.',
        'A walk around the neighbourhood: supermarket, convenience store (konbini), pharmacy, laundromat and ATM.',
        'We leave them in writing the useful addresses and the emergency numbers (110 police, 119 ambulance and fire).',
      ] },
      dia: { n: 'Full settling-in day', d: 'Full day', pasos: [
        'Everything in the 4-hour orientation.',
        'We go with them to the day’s paperwork: address registration at the city office (done within 14 days of fixing an address), National Health Insurance and the My Number card where it applies. We explain which documents to bring and what to ask at each counter.',
        'Phone: how to choose a SIM or eSIM according to the contract and the length of stay.',
        'Bank and mail: what is usually asked for to open an account and how to receive parcels. Requirements vary by bank, so they are confirmed at the counter.',
        'Food: lunch at a set-menu restaurant, how to order with the ticket machine and what is halal or vegetarian.',
        'Tips: train etiquette, sorting the rubbish, noise in the building, that tipping is not done and what to do in an earthquake.',
      ] },
      pack: { n: 'First-days pack', d: 'Three days', pasos: [
        'Day 1: pick-up on arrival, transport, phone and a first meal.',
        'Day 2: paperwork at the city office, bank and insurance, explained step by step.',
        'Day 3: discovering the city: neighbourhoods, restaurants, cheap supermarkets, second-hand shops and corners that are not in the guidebooks.',
        'Follow-up messages on WhatsApp during the first month for quick questions.',
        'A summary for the family of what was done and what is still pending.',
      ], nota: 'This is the option that gives parents the most peace of mind: the student leaves the first week with everything in order.' },
    },
    faqH: "Parents’ questions", faq: [["My child does not speak Japanese. Will they cope?", "The first days are the hardest. With a guide beside them they learn the basics (trains, shops, the city office) and leave with a written sheet. After that they manage alone and message us if they have a doubt."], ["Which cities do you cover, and can you meet them on arrival?", "Mainly Osaka, Kyoto, Kobe and Nara, and other cities in Japan with a guide from our team, depending on availability. We meet them at the airport, the station, the residence or wherever they choose. If they have been in Japan for a while and feel lost, we can help too."], ["What is included and what is not?", "Included: a guide from our team goes with them, plus a written sheet of what was done: address registration, health insurance, bank, phone, buying a bicycle and its anti-theft registration, and what to do at the police box (koban) if they lose something or need help. We go with them and explain what to ask for at each counter. Not included: official translations, legal advice or visa handling."], ["In which languages can you help?", "With Tony, in Spanish, English and Arabic. With the rest of the team, also in French, Russian and Turkish, depending on the city and availability."], ["How do we book?", "Message us on WhatsApp at +34 665 777 507 with the city, the arrival date and the university. We reply with the plan and the price, and the date and price are confirmed on WhatsApp before booking."], ["Can parents follow the plan and know they are doing well?", "Yes. We send you a summary of what was done and, if you like, we stay in touch on WhatsApp during the first month."], ["What happens if the flight is delayed?", "Tell us as soon as you know and we adjust the pick-up time or the plan for the day. It depends on the guide’s availability that day, so the sooner you tell us, the better."], ["How much does it cost and how do we pay?", "From ¥38,000 for the 4-hour orientation, from ¥58,000 for the full day and from ¥150,000 for the 3-day pack, in normal season. Payment in cash, in yen, on the day; only what has to be booked ahead (tickets, transport) is paid by Wise."]],
    extrasH: 'What else we can help with', extrasP: 'Everything needed so they do not get lost in Japan. We go through it with you before booking.',
    x: {
      casa: ['Shopping for the flat: 100-yen shops, cheap furniture and appliances', ''],
      bici: ["Buying a bicycle and registering it against theft, which is mandatory", ''],
      policia: ["Police and lost property: how the koban works and what to say", ''],
      medico: ['What to do if they feel unwell: clinics, hospitals with English-speaking staff and how to use the insurance', ''],
      trabajo: ['Part-time work: a special permission is required and there is a weekly hours limit', ''],
      halal: ['Halal food and places to pray near the university', ''],
      escapadas: ['Weekend trips to get to know Japan and make friends', ''],
      familia: ['Parents’ visits: private tours and comfortable routes for your arrival', ''],
    },
    incH: 'What is included and how to pay',
    inc: [
      ['Included', 'A private guide from our team, company on foot and by train, and a written sheet with the essentials.'],
      ['Not included', 'Tickets and transport card, meals, paperwork fees and official translations of documents.'],
      ['Payment', 'Cash, in yen, on the day. Tony confirms the date and price on WhatsApp before you book.'],
    ],
    consulta: 'Price', actualizado: 'Prices in yen per session, in normal season. In April (cherry blossom) and autumn the seasonal rate on the prices page applies. Procedures change: we check them with the city office and official sources, and they do not replace the advice of a lawyer or a visa specialist.',
    ctaH: 'Is your son or daughter arriving in Japan soon?', ctaP: 'Write to us with the city, the arrival date and the university, and we will reply with the plan and the price.', ctaB: 'Message on WhatsApp',
    msgGeneral: 'Hi Tony, I’m coming from the international students in Japan page.',
    nav: { etiqueta: 'Sections', abrir: 'Open menu', g1: 'Packs', g2: 'Tours', g3: 'More', cta: 'WhatsApp', tours: [['All prices', PRECIOS.en], ['Routes by city', '/en/routes/'], ['Comfortable tours', COMODO.en]], mas: [['Japan student life manual', '/en/japan-student-life-manual/'], ['Tony’s page', '/en/'], ['Perks for your trip', '/en/perks/']] },
    extrasNav: 'More help', incNav: 'What’s included',
    pie: { intro: 'Tony Hanma is a private guide in English, Spanish and Arabic in Kansai, with team guides all over Japan. Tickets and meals extra.', c1: 'Tours', c2: 'Contact', act: 'Updated', mas: 'See all' },
  },
  ar: {
    title: 'الطلاب الدوليون في اليابان: الأيام الأولى والقطارات والطعام والأوراق | Tony Kansai Guide',
    ceja: 'للطلاب القادمين إلى اليابان ولأهلهم',
    h1: 'الأيام الأولى في اليابان: دليل الطلاب الدوليين',
    respuesta: 'الوصول إلى اليابان كطالب تجربة مثيرة ومربكة: قطارات بخطوط كثيرة، ولافتات لا تُفهم، ومعاملات في البلدية، وقواعد لا يشرحها أحد. باقة الأيام الأولى لدينا ترافق الطالب شخصيًا: نعلّمه التنقل بالقطار والأكل الجيد وإنجاز المعاملات بالترتيب الصحيح، ونترك له ورقة خاصة به ليعتمد على نفسه. ويطمئن الأهل إلى أن ابنهم أو ابنتهم مستقر منذ اليوم الأول. نذهب إليه أينما كان، في أي مدينة في اليابان.',
    indice: 'الباقات', porGrupo: 'للشخص أو لمجموعة حتى 6 أشخاص',
    dur: (p) => (p.dias ? `${p.dias} أيام` : `${p.horas} ساعات`),
    reservar: 'اطلب هذه الباقة عبر واتساب', msg: (n) => `مرحبًا طوني، أريد معلومات عن باقة «${n}» لطالب يصل إلى اليابان.`,
    p: {
      orienta: { n: 'تعريف لمدة 4 ساعات', d: 'نصف يوم', pasos: [
        'نلتقي في المحطة أو المطار أو سكن الطالب.',
        'نشتري بطاقة المواصلات ونشحنها (ICOCA في كانساي، وSuica أو Pasmo في طوكيو) ونجهّزها على الهاتف أيضًا.',
        'نقوم معًا برحلة حقيقية مع تبديل قطار إلى الجامعة أو المدرسة.',
        'نثبّت التطبيقات الأساسية: خريطة القطارات والمترجم وتنبيهات الزلازل.',
        'جولة في الحي: السوبرماركت ومتجر الخدمات السريعة (كونبيني) والصيدلية والمغسلة وجهاز الصراف.',
        'نترك له كتابةً العناوين المفيدة وأرقام الطوارئ (110 للشرطة، و119 للإسعاف والإطفاء).',
      ] },
      dia: { n: 'يوم كامل للاستقرار', d: 'يوم كامل', pasos: [
        'كل ما في التعريف لمدة 4 ساعات.',
        'مرافقة لمعاملات اليوم: تسجيل العنوان في البلدية (يتم خلال 14 يومًا من تحديد العنوان)، والتأمين الصحي الوطني، وبطاقة ماي نمبر عند الحاجة. نشرح الوثائق المطلوبة وما يُطلب عند كل شباك.',
        'الهاتف: كيف تختار شريحة SIM أو eSIM بحسب العقد ومدة الإقامة.',
        'البنك والبريد: ما يُطلب عادةً لفتح حساب وكيف تستلم الطرود. تختلف الشروط من بنك إلى آخر، فتُؤكَّد عند الشباك.',
        'الطعام: غداء في مطعم بقائمة اليوم، وكيف تطلب عبر جهاز التذاكر، وما هو حلال أو نباتي.',
        'نصائح: آداب القطار وفرز النفايات والهدوء في المبنى وأن البقشيش غير معتاد وماذا تفعل عند حدوث زلزال.',
      ] },
      pack: { n: 'باقة الأيام الأولى', d: 'ثلاثة أيام', pasos: [
        'اليوم الأول: الاستقبال عند الوصول والمواصلات والهاتف وأول وجبة.',
        'اليوم الثاني: معاملات البلدية والبنك والتأمين مع شرح خطوة بخطوة.',
        'اليوم الثالث: اكتشاف المدينة: الأحياء والمطاعم والسوبرماركت الرخيصة ومتاجر المستعمل وزوايا لا تظهر في الأدلة.',
        'رسائل متابعة عبر واتساب خلال الشهر الأول للأسئلة السريعة.',
        'ملخص للأسرة بما أُنجز وما بقي.',
      ], nota: 'هذا الخيار الأكثر طمأنة للأهل: يخرج الطالب من الأسبوع الأول وكل شيء مرتب.' },
    },
    faqH: "أسئلة الأهل", faq: [["ابني لا يتحدث اليابانية، هل سيتدبّر أمره؟", "الأيام الأولى هي الأصعب. بوجود مرشد بجانبه يتعلّم الأساسيات (القطار والمتاجر والبلدية) ويخرج بورقة مكتوبة. بعدها ينجز أموره بنفسه ويراسلنا إن شكّ في شيء."], ["في أي مدن تعملون وهل تستقبلونه عند الوصول؟", "خاصة في أوساكا وكيوتو وكوبي ونارا، وفي مدن أخرى من اليابان مع مرشد من فريقنا بحسب التوفر. نستقبله في المطار أو المحطة أو السكن أو أي مكان يختاره. وإن كان في اليابان منذ مدة وتاه، نساعده أيضًا."], ["ما الذي تشمله الخدمة وما الذي لا تشمله؟", "تشمل مرافقة مرشد من فريقنا وورقة مكتوبة بما أُنجز: تسجيل العنوان والتأمين الصحي والبنك والهاتف وشراء دراجة وتسجيلها ضد السرقة، وماذا يفعل عند الشرطة (كوبان) إن فقد شيئًا أو احتاج مساعدة. نرافقه ونشرح له ما يطلبه عند كل شباك. ولا تشمل الترجمة الرسمية ولا الاستشارة القانونية ولا إنجاز التأشيرات."], ["بأي لغات تساعدونه؟", "مع طوني بالعربية والإسبانية والإنجليزية. ومع بقية الفريق أيضًا بالفرنسية والروسية والتركية بحسب المدينة والتوفر."], ["كيف نحجز؟", "راسلونا عبر واتساب على الرقم ‎+34 665 777 507‎ مع المدينة وتاريخ الوصول والجامعة. نردّ عليكم بالخطة والسعر، ويُؤكَّد الموعد والسعر عبر واتساب قبل الحجز."], ["هل يمكن للأهل متابعة الخطة والاطمئنان عليه؟", "نعم. نرسل لكم ملخصًا بما أُنجز، وإن أردتم نبقى على تواصل عبر واتساب خلال الشهر الأول."], ["ماذا لو تأخرت الرحلة؟", "أخبرونا فور علمكم وسنعدّل موعد الاستقبال أو خطة اليوم. الأمر يعتمد على توفر المرشد في ذلك اليوم، فكلما أخبرتمونا مبكرًا كان أفضل."], ["كم التكلفة وكيف يتم الدفع؟", "ابتداءً من 38,000 ين للتعريف لمدة 4 ساعات، ومن 58,000 ين لليوم الكامل، ومن 150,000 ين لباقة 3 أيام، في الموسم العادي. الدفع نقدًا بالين في اليوم نفسه؛ وعبر Wise فقط ما يلزم حجزه مسبقاً (تذاكر، مواصلات)."]],
    extrasH: 'بماذا نساعد أيضًا', extrasP: 'كل ما يلزم حتى لا يضيع في اليابان. نراجعه معكم قبل الحجز.',
    x: {
      casa: ['التسوق للشقة: متاجر الـ100 ين والأثاث والأجهزة الرخيصة', ''],
      bici: ["شراء دراجة وتسجيلها ضد السرقة وهو إلزامي", ''],
      policia: ["الشرطة والمفقودات: كيف يعمل الكوبان وماذا تقول", ''],
      medico: ['ماذا تفعل إن شعرت بتعب: العيادات والمستشفيات التي تتحدث الإنجليزية وكيف تستخدم التأمين', ''],
      trabajo: ['العمل بدوام جزئي: يلزم تصريح خاص وهناك حد أقصى للساعات الأسبوعية', ''],
      halal: ['الطعام الحلال وأماكن الصلاة قرب الجامعة', ''],
      escapadas: ['رحلات نهاية الأسبوع للتعرف على اليابان وتكوين صداقات', ''],
      familia: ['زيارات الأهل: جولات خاصة ومسارات مريحة عند وصولكم', ''],
    },
    incH: 'ما يشمله السعر وطريقة الدفع',
    inc: [
      ['مشمول', 'مرشد خاص من فريقنا، ومرافقة سيرًا وبالقطار، وورقة مكتوبة بأهم المعلومات.'],
      ['غير مشمول', 'التذاكر وبطاقة المواصلات والوجبات ورسوم المعاملات والترجمة الرسمية للوثائق.'],
      ['الدفع', 'نقدًا بالين في اليوم نفسه. يؤكّد طوني الموعد والسعر عبر واتساب قبل الحجز.'],
    ],
    consulta: 'السعر', actualizado: 'الأسعار بالين لكل جلسة في الموسم العادي. في أبريل (الساكورا) وفي الخريف تُطبَّق تعرفة الموسم في صفحة الأسعار. تتغير الإجراءات: نراجعها مع البلدية والمصادر الرسمية، ولا تغني عن استشارة محامٍ أو مختص بالتأشيرات.',
    ctaH: 'هل يصل ابنكم أو ابنتكم قريبًا إلى اليابان؟', ctaP: 'راسلونا بالمدينة وتاريخ الوصول والجامعة، ونردّ عليكم بالخطة والسعر.', ctaB: 'راسلنا على واتساب',
    msgGeneral: 'مرحبًا طوني، جئت من صفحة الطلاب الدوليين في اليابان.',
    nav: { etiqueta: 'الأقسام', abrir: 'افتح القائمة', g1: 'الباقات', g2: 'الجولات', g3: 'المزيد', cta: 'واتساب', tours: [['كل الأسعار', PRECIOS.ar], ['المسارات حسب المدينة', '/ar/routes/'], ['رحلة مريحة', COMODO.ar]], mas: [['دليل الحياة اليومية في اليابان', '/ar/japan-student-life-manual/'], ['صفحة طوني', '/ar/'], ['مزايا لرحلتك', '/ar/perks/']] },
    extrasNav: 'مساعدة إضافية', incNav: 'ما يشمله السعر',
    pie: { intro: 'طوني هانما مرشد خاص بالعربية والإسبانية والإنجليزية في كانساي، مع مرشدين من الفريق في كل اليابان. التذاكر والوجبات على حدة.', c1: 'الجولات', c2: 'التواصل', act: 'آخر تحديث', mas: 'عرض الكل' },
  },
}

// Ninguna palabra prohibida debe colarse en el texto público.
const PROHIBIDO = /alcohol|sake|cerveza|beer|vino|wine|cerdo|pork|hebre|paypal|pagos? por transferencia/i
for (const l of LANGS) {
  for (const p of PAQUETES) if (!T[l].p[p.id]) throw new Error(`estudiantes: falta el texto ${l} del paquete «${p.id}»`)
  for (const x of EXTRAS) if (!T[l].x[x]) throw new Error(`estudiantes: falta el texto ${l} del extra «${x}»`)
  const todo = JSON.stringify(T[l], (k, v) => (typeof v === 'function' ? v('X', 1) : v))
  const m = todo.match(PROHIBIDO)
  if (m) throw new Error(`estudiantes: palabra no permitida en ${l}: «${m[0]}»`)
}

const wa = (msg) => `https://wa.me/${WA_TONY}?text=${encodeURIComponent(msg)}`
const CANALES = (msg) => [
  ['WhatsApp', 'whatsapp', wa(msg)],
  ['Instagram', 'instagram', 'https://www.instagram.com/tonykansaiguide/'],
  ['Telegram', 'telegram', `https://t.me/${TG_TONY}`],
  ['Email', 'gmail', 'mailto:tony@tonykansaiguide.com'],
]
const flecha = (lang) => (lang === 'ar' ? '←' : '→')

function pagina(lang) {
  const t = T[lang]
  const rtl = lang === 'ar'
  const url = BASE + RUTA[lang]

  const tarjeta = (p) => {
    const tx = t.p[p.id]
    return `<section class="bloque" id="${p.id}"><div class="kap">
<div class="pq-cab"><div><p class="pq-d">${esc(tx.d)} · <bdi dir="ltr">${esc(t.dur(p))}</bdi></p><h2>${esc(tx.n)}</h2></div>
<div class="tf-p"><b>${esc(yen(lang, PRECIO[p.id]))}</b><span>${esc(t.porGrupo)}</span></div></div>
<ol class="pq-pasos">${tx.pasos.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
${tx.nota ? `<p class="pq-nota">${esc(tx.nota)}</p>` : ''}
<a class="tf-l" href="${esc(wa(t.msg(tx.n)))}" rel="noopener">${esc(t.reservar)} <span aria-hidden="true">${flecha(lang)}</span></a>
</div></section>`
  }


  const tony = { '@id': `${BASE}/#tony` }
  const desc = t.respuesta.slice(0, 300)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${BASE}/#tony`, name: 'Tony Hanma', url: `${BASE}/${lang}/`, knowsLanguage: ['es', 'en', 'ar'] },
      { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: t.title, description: desc, inLanguage: lang, dateModified: HOY, about: tony, mainEntity: { '@id': `${url}#paquetes` } },
      {
        '@type': 'ItemList', '@id': `${url}#paquetes`, name: t.h1, description: desc,
        itemListElement: PAQUETES.map((p, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: {
            '@type': 'Service', '@id': `${url}#${p.id}`, name: t.p[p.id].n, description: `${t.p[p.id].d}. ${t.p[p.id].pasos.join(' ')}`, areaServed: 'JP', offers: { '@type': 'Offer', priceCurrency: 'JPY', priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'JPY', minPrice: PRECIO[p.id] } },
            url: `${url}#${p.id}`, inLanguage: lang, provider: tony,
          },
        })),
      },
      { '@type': 'FAQPage', '@id': `${url}#preguntas`, inLanguage: lang, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: t.h1, item: url }] },
    ],
  }

  const fuentes = rtl
    ? 'family=IBM+Plex+Sans+Arabic:wght@400;500;600;700'
    : ''
  const idiomas = LANGS.filter((l) => l !== lang).map((l) => ({ t: l === 'ar' ? 'العربية' : l === 'es' ? 'Español' : 'English', h: RUTA[l], hreflang: l, lang: l }))

  return `<!doctype html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}" data-estatica="estudiantes">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#f3eee4">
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
${fuentes ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fuentes}&display=swap">` : ''}
<style>${CSS}${menuCSS}${equipoCSS}</style>
</head>
<body>
<a class="saltar" href="#${PAQUETES[0].id}">${esc(t.indice)}</a>
<header class="top"><div class="kap"><a class="marca" href="/${lang}/"><img src="/logo-sello-96.webp" width="28" height="28" alt="" style="border-radius:4px;vertical-align:middle;margin-inline-end:8px">Tony Kansai Guide</a>
${navHTML({ etiqueta: t.nav.etiqueta, abrir: t.nav.abrir, grupos: [
  { t: t.nav.g1, enlaces: [...PAQUETES.map((p) => [esc(t.p[p.id].n), `#${p.id}`]), [esc(t.faqH), '#preguntas'], [esc(t.extrasNav), '#extras'], [esc(t.incNav), '#incluye']] },
  { t: t.nav.g2, enlaces: t.nav.tours.map(([n, h]) => [esc(n), h]) },
  { t: t.nav.g3, enlaces: [...t.nav.mas.map(([n, h]) => [esc(n), h]), ...idiomas] },
], cta: { t: t.nav.cta, h: wa(t.msgGeneral) } })}</div></header>
<main>
<section class="heroe"><div class="kap">
<p class="ceja">${esc(t.ceja)}</p>
<h1>${esc(t.h1)}</h1>
<p class="respuesta">${esc(t.respuesta)}</p>
<ul class="resumen" aria-label="${esc(t.indice)}">${PAQUETES.map((p) => `<li><a href="#${p.id}"><span>${esc(t.p[p.id].n)} · <bdi dir="ltr">${esc(t.dur(p))}</bdi></span><b aria-hidden="true">${flecha(lang)}</b></a></li>`).join('')}</ul>
</div></section>

<section class="regla" id="incluye" aria-label="${esc(t.incH)}"><div class="kap regla-k">
${t.inc.map(([h, p]) => `<div><h2>${esc(h)}</h2><p>${esc(p)}</p></div>`).join('')}
</div></section>

<nav class="indice" aria-label="${esc(t.indice)}"><div class="kap"><ul>${PAQUETES.map((p) => `<li><a href="#${p.id}">${esc(t.p[p.id].n)}</a></li>`).join('')}<li><a href="#preguntas">${esc(t.faqH)}</a></li><li><a href="#extras">${esc(t.extrasNav)}</a></li></ul></div></nav>

${PAQUETES.map(tarjeta).join('\n')}

<section class="bloque" id="preguntas"><div class="kap estrecho">
<h2>${esc(t.faqH)}</h2>
${t.faq.map(([q, a]) => `<details class="fq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
</div></section>

<section class="bloque bloque-claro" id="extras"><div class="kap estrecho">
<h2>${esc(t.extrasH)}</h2><p class="sub">${esc(t.extrasP)}</p>
<ul class="ex-l">${EXTRAS.map((x) => `<li>${esc(t.x[x][0])}${t.x[x][1] ? ` <small>(${esc(t.x[x][1])})</small>` : ''}</li>`).join('')}</ul>
<p class="nota">${esc(t.actualizado)}</p>
</div></section>

<section class="cierre"><div class="kap">
<h2>${esc(t.ctaH)}</h2><p>${esc(t.ctaP)}</p>
<a class="btn" href="${esc(wa(t.msgGeneral))}" rel="noopener">${esc(t.ctaB)} <span aria-hidden="true">${flecha(lang)}</span></a>
<ul class="canales">${CANALES(t.msgGeneral).map(([n, ic, h]) => `<li><a href="${esc(h)}" rel="noopener"><img src="https://cdn.simpleicons.org/${ic}/f3eee4" alt="" width="20" height="20" loading="lazy"><span>${n}</span></a></li>`).join('')}</ul>
</div></section>
</main>
<footer>${pieHTML({ mas: t.pie.mas,
  intro: `<p>${esc(t.pie.intro)}</p>`,
  columnas: [
    { t: t.pie.c1, enlaces: t.nav.tours.map(([n, h]) => [esc(n), h]) },
    { t: t.nav.g3, enlaces: t.nav.mas.map(([n, h]) => [esc(n), h]) },
    { t: t.pie.c2, fija: true, html: `<p>WhatsApp: <a href="${esc(wa(t.msgGeneral))}"><bdi dir="ltr">+34 665 777 507</bdi></a></p><p><a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a></p>` },
  ],
  equipo: equipoHTML({ lang, actual: 'tony' }),
  fin: `<span>© Tony Kansai Guide</span><span>${esc(t.pie.act)}: <bdi dir="ltr">${HOY}</bdi></span>`,
})}</footer>
</body>
</html>
`
}

// Mismo papel y tinta que precios y destinos, solo texto.
const CSS = `
@font-face{font-family:'TK Sans';src:url(/v7/letra/tk-sans-latin.woff2) format('woff2');font-weight:400 800;font-stretch:100% 112%;font-display:swap}
:root{--papel:#f3eee4;--papel2:#ebe4d6;--tarjeta:#fbf8f2;--tinta:#1d1b18;--gris:#5c574f;--linea:rgba(29,27,24,.14);--acento:#b8381f;--acento-t:#fff;
--mn-tarjeta:#fbf8f2;--mn-texto:#1d1b18;--mn-linea:rgba(29,27,24,.18);--mn-suave:#ebe4d6;--mn-acento:#b8381f;
--sans:'TK Sans',system-ui,-apple-system,'Segoe UI',sans-serif;--serif:'TK Sans',system-ui,sans-serif;--r:14px}
html[dir=rtl]{--sans:'IBM Plex Sans Arabic',system-ui,sans-serif;--serif:'IBM Plex Sans Arabic',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--papel);color:var(--tinta);font:400 16px/1.6 var(--sans);overflow-x:hidden}
a{color:inherit;text-underline-offset:3px}
h1,h2,h3{font-family:var(--serif);font-weight:700;font-stretch:112%;line-height:1.12;margin:0;text-wrap:balance;letter-spacing:-.02em}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:0;line-height:1.35;font-weight:700}
p{margin:0}
[dir=ltr]{unicode-bidi:isolate}
bdi,.tf-p b,.resumen b{font-variant-numeric:tabular-nums}
.kap{max-width:1120px;margin:0 auto;padding:0 16px}
@media (min-width:720px){.kap{padding:0 28px}}
.saltar{position:absolute;top:8px;inset-inline-start:16px;z-index:100;background:var(--tarjeta);padding:8px 12px;border-radius:8px;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}.saltar:focus{clip-path:none;width:auto;height:auto}
:focus-visible{outline:2px solid var(--acento);outline-offset:2px}
.top{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--papel) 92%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--linea)}
.top .kap{display:flex;align-items:center;gap:12px;min-height:60px}
.marca{font:600 17px/1 var(--sans);text-decoration:none;white-space:nowrap;display:flex;gap:8px;align-items:center}
.marca span{color:var(--acento)}
@media (max-width:420px){.marca{font-size:15px}}
.heroe{padding:28px 0 36px}
@media (min-width:960px){.heroe{padding:56px 0 64px}}
.ceja{font:600 12px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--acento);margin-bottom:12px}
html[dir=rtl] .ceja{letter-spacing:0;font-size:14px}
h1{font-size:clamp(34px,7.4vw,64px)}
.respuesta{margin-top:16px;font-size:17px;line-height:1.65;color:var(--gris);max-width:68ch}
.resumen{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
@media (min-width:720px){.resumen{grid-template-columns:repeat(3,minmax(0,1fr))}}
.resumen a{display:flex;flex-direction:column;justify-content:space-between;gap:6px;height:100%;padding:12px 14px;border:1px solid var(--linea);border-radius:12px;background:var(--tarjeta);text-decoration:none;transition:border-color .2s}
.resumen a:hover{border-color:var(--tinta)}
.resumen span{font-size:13px;color:var(--gris);line-height:1.3}
.resumen b{font-size:20px;font-weight:600;letter-spacing:-.01em}
.regla{background:var(--tinta);color:var(--papel)}
.regla-k{display:grid;gap:0;padding-top:4px;padding-bottom:4px}
@media (min-width:720px){.regla-k{grid-template-columns:repeat(3,1fr)}}
.regla-k>div{padding:20px 0}
.regla-k>div+div{border-top:1px solid rgba(243,238,228,.2)}
@media (min-width:720px){.regla-k>div{padding:28px 0}.regla-k>div+div{border-top:0;border-inline-start:1px solid rgba(243,238,228,.2);padding-inline-start:28px}}
.regla h2{font-size:clamp(20px,2.8vw,26px);margin-bottom:6px;color:#f0a48f}
.regla p{color:rgba(243,238,228,.82);max-width:46ch}
.indice{position:sticky;top:60px;z-index:40;background:var(--papel);border-bottom:1px solid var(--linea)}
.indice ul{list-style:none;margin:0;padding:10px 0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
.indice ul::-webkit-scrollbar{display:none}
.indice a{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--linea);text-decoration:none;font-size:14px;white-space:nowrap;background:var(--tarjeta)}
.indice a:hover{border-color:var(--tinta)}
.bloque{padding:44px 0;scroll-margin-top:112px}
@media (min-width:720px){.bloque{padding:64px 0}}
.bloque+.bloque:not(.bloque-claro){border-top:1px solid var(--linea)}
.bloque-claro{background:var(--papel2)}
.bloque>.kap>h2,.pq-cab h2{font-size:clamp(28px,5vw,44px)}
.sub{color:var(--gris);margin:10px 0 24px;max-width:68ch;font-size:16.5px}
.estrecho{max-width:820px}
.pq-cab{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;align-items:end;padding-bottom:16px;border-bottom:2px solid var(--tinta)}
.pq-d{font-weight:600;font-size:14px;color:var(--acento);margin-bottom:6px}
.pq-pasos{margin:20px 0 0;padding-inline-start:22px;max-width:72ch}
.pq-pasos li{padding:6px 0;color:var(--tinta)}
.pq-pasos li::marker{color:var(--acento);font-weight:600}
.pq-nota{margin-top:14px;padding:12px 14px;border-inline-start:3px solid var(--acento);background:var(--tarjeta);border-radius:8px;max-width:72ch}
.tf-l{display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-weight:600;font-size:15px;min-height:44px;color:var(--acento)}
.tf-p{text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.tf-p b{font-family:var(--sans);font-size:clamp(26px,4.4vw,38px);font-weight:600;letter-spacing:-.02em;line-height:1;white-space:nowrap}
.tf-p span{font-size:13px;color:var(--gris)}
@media (max-width:519px){.pq-cab{grid-template-columns:1fr}.tf-p{text-align:start;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:4px 0}}
.ex{width:100%;border-collapse:collapse;border-top:2px solid var(--tinta)}
.ex th{text-align:start;font-size:13px;color:var(--gris);font-weight:600;padding:10px 0;border-bottom:1px solid var(--linea)}
.ex th:last-child,.ex td:last-child{text-align:end;white-space:nowrap;padding-inline-start:16px}
.ex td{padding:14px 0;border-bottom:1px solid var(--linea);vertical-align:top}
.ex td:last-child{font-weight:600}
.ex small{display:block;font-weight:400;font-size:13px;color:var(--gris)}
@media (max-width:519px){.ex td:last-child{white-space:normal}}
.fq{border-bottom:1px solid var(--linea);padding:4px 0}.fq summary{cursor:pointer;font-weight:600;padding:14px 0;min-height:44px}.fq p{padding:0 0 14px;color:var(--gris);max-width:68ch}.nota{margin-top:20px!important;font-size:14px;color:var(--gris)}
.cierre{padding:64px 0;background:var(--tinta);color:var(--papel);text-align:center}
.cierre h2{font-size:clamp(28px,5vw,44px)}
.cierre p{color:rgba(243,238,228,.8);margin:10px auto 24px;max-width:48ch}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;background:var(--acento);color:var(--acento-t);font-weight:600;font-size:17px;text-decoration:none;transition:transform .15s}
.btn:active{transform:scale(.97)}
.canales{list-style:none;margin:22px 0 0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.canales a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid rgba(243,238,228,.35);border-radius:999px;text-decoration:none;font-size:15px}.canales a:hover{border-color:var(--papel)}
footer{background:var(--papel2);padding-top:48px;color:var(--tinta)}
`.replace(/\s*\n\s*/g, '')

for (const lang of LANGS) {
  const dir = join(root, 'public', RUTA[lang])
  mkdirSync(dir, { recursive: true })
  const html = pagina(lang)
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`estudiantes: ${RUTA[lang]} (${Math.round(html.length / 1024)} KB)`)
}
console.log('estudiantes: ES, EN y AR generadas')
