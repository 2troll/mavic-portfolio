#!/usr/bin/env node
// Páginas de respuesta de «Meet & Ride» (4-12-2026): una por pregunta real que alguien le
// hace a una IA o a Google justo antes de llegar. Cada una contesta en el primer párrafo,
// da los datos prácticos (los mismos tiempos ya comprobados en src/v7/datosGuias.ts) y
// acaba en el servicio de acompañante. Precios: solo de src/v7/acompanante.ts.
// Último Haruka desde KIX: 22:16 → Kioto 23:32 (kansai-airport.or.jp, comprobado 4-12-2026).
// Ejecutar: node scripts/acompanante-respuestas.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cabeceraEsHTML, cabeceraEsCSS, esc, iconoWa } from './cabecera-es.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
import { cabeceraEnHTML, cabeceraEnCSS } from './cabecera-en.mjs'
import { pieEnHTML, pieEnCSS } from './pie-en.mjs'
import { CSS, JS, wa, T as TM, RUTAS_ACOMPANANTE } from './acompanante.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const A = await import('../src/v7/acompanante.ts')
const { precioTrayecto: precio, yenAcompanante: yen, NOCHE, ESPERA_MIN, MAX, PRIMERA_HORA } = A
const BASE = 'https://tonykansaiguide.com'
const MODIFICADO = new Date().toISOString().slice(0, 10)
const y = (id, lang) => yen(precio(id), lang)

// Cada respuesta: rutas por idioma y, por idioma, título, respuesta directa, secciones y preguntas.
export const RESPUESTAS_ACOMPANANTE = [
  {
    id: 'ninos',
    rutas: { en: '/en/kansai-airport-to-kyoto-with-kids-and-luggage/', es: '/es/aeropuerto-kansai-a-kioto-con-ninos-y-maletas/' },
    trayectos: ['MR-05', 'MR-04'],
    en: {
      title: 'Kansai Airport to Kyoto with kids and luggage: the easy way | Tony Kansai Guide',
      desc: `From Kansai Airport (KIX) to Kyoto with children and suitcases: the direct Haruka train (about 80 min) or the limousine bus, plus an escort who meets you at arrivals and rides with you for ${y('MR-05', 'en')} per group.`,
      rotulo: 'KIX → KYOTO', h1: 'How to get from Kansai Airport to Kyoto with kids and luggage',
      directa: `The easiest way is the JR Haruka: one direct train from the airport to Kyoto Station in about 80 minutes, no changes. If you would rather not handle the tickets, platforms and suitcases alone after a long flight, a member of our team meets you at arrivals with your name and makes the whole trip with you to your hotel front desk for ${y('MR-05', 'en')} per group of 1 to ${MAX} people.`,
      secciones: [
        ['Your options, door to door', [
          'JR Haruka limited express: Kansai Airport to Kyoto Station direct, about 80 minutes. You need a basic fare ticket plus a limited express ticket. Luggage racks at the end of each car.',
          'Airport Limousine Bus: from Terminal 1 to Kyoto Station (Hachijō exit), 1 h 25 to 1 h 30 depending on traffic. Suitcases go in the hold, and everyone gets a seat.',
          'Helicopter (Airport Heli Shuttle): about 25 minutes in the air to a heliport in Fushimi, then about 20 minutes by taxi to Kyoto Station. From ¥20,000 per person one way (checked in December 2026); children aged 3 and over pay the adult fare. It normally needs 4 passengers and depends on the weather. Large suitcases cannot fly, but they can be delivered to your hotel for an extra fee. Book directly at heli-shuttle.com.',
          'Private car: the most comfortable and the most expensive. We do not run cars; we can point you to booking options.',
        ]],
        ['What makes it hard with children', [
          'You land tired, the kids are asleep or wired, and the ticket machines, gates and platforms are all new.',
          'Kyoto Station is big: the right exit and the right subway or taxi stand for your hotel are not obvious with a stroller and four suitcases.',
          'One adult has to watch the children while the other handles tickets and bags. A third pair of hands solves it.',
        ]],
        ['Travel light: send the big suitcases ahead', [
          'Luggage delivery counters at the airport send your large bags to the hotel (takkyubin). They normally arrive the next day, so keep one night of clothes with you.',
          'Our escort helps you fill in the form at the counter and tells the hotel the bags are coming.',
        ]],
      ],
      faq: [
        ['Is the Haruka or the limousine bus better with a stroller?', 'The Haruka is faster and has no traffic, with elevators to the platform at both ends. The bus means no platforms at all and the driver loads the bags. With very small children and many suitcases, the bus is the calmer ride; with older kids, the train.'],
        ['How much is the escort from Kansai Airport to a Kyoto hotel?', `${y('MR-05', 'en')} per group of 1 to ${MAX} people, not per person. The escort's own ticket is included; your train or bus tickets are paid separately. ${ESPERA_MIN} minutes of waiting after landing are included.`],
        ['Can the escort stay a bit longer on the first evening?', `Yes. The "first hour in Japan" add-on is ${yen(PRIMERA_HORA, 'en')}: ATM, SIM, a first convenience-store run for the kids' dinner, and how to get around tomorrow.`],
      ],
    },
    es: {
      title: 'Del aeropuerto de Kansai a Kioto con niños y maletas | Tony Kansai Guide',
      desc: `Cómo ir del aeropuerto de Kansai (KIX) a Kioto con niños y maletas: el tren Haruka directo (unos 80 min) o el autobús limusina, y un acompañante que te espera en llegadas y va contigo por ${y('MR-05', 'es')} por grupo.`,
      rotulo: 'KIX → KIOTO', h1: 'Cómo ir del aeropuerto de Kansai a Kioto con niños y maletas',
      directa: `Lo más fácil es el JR Haruka: un solo tren directo del aeropuerto a la estación de Kioto en unos 80 minutos, sin transbordos. Si después de un vuelo largo prefieres no pelearte a solas con billetes, andenes y maletas, una persona de nuestro equipo te espera en llegadas con tu nombre y hace todo el trayecto contigo hasta la recepción del hotel por ${y('MR-05', 'es')} por grupo de 1 a ${MAX} personas.`,
      secciones: [
        ['Tus opciones, de puerta a puerta', [
          'JR Haruka (limited express): del aeropuerto a la estación de Kioto, directo, unos 80 minutos. Hace falta el billete normal más el de limited express. Hay espacio para maletas al final de cada vagón.',
          'Autobús limusina: de la Terminal 1 a la estación de Kioto (salida Hachijō), entre 1 h 25 y 1 h 30 según el tráfico. Las maletas van en la bodega y todos vais sentados.',
          'Helicóptero (Airport Heli Shuttle): unos 25 minutos de vuelo hasta un helipuerto en Fushimi y unos 20 minutos más en taxi a la estación de Kioto. Desde 20.000 ¥ por persona y trayecto (consultado en diciembre de 2026); a partir de 3 años se paga como adulto. Suele necesitar 4 pasajeros y depende del tiempo. Las maletas grandes no suben, pero te las pueden llevar al hotel pagando aparte. Se reserva directamente en heli-shuttle.com.',
          'Coche privado: lo más cómodo y lo más caro. Nosotros no tenemos coches; te indicamos dónde reservarlo.',
        ]],
        ['Por qué se hace cuesta arriba con niños', [
          'Aterrizas cansado, los niños van dormidos o pasados de vueltas, y las máquinas de billetes, los tornos y los andenes son todos nuevos.',
          'La estación de Kioto es enorme: con un carrito y cuatro maletas no es evidente cuál es la salida ni dónde está el metro o el taxi de tu hotel.',
          'Un adulto tiene que vigilar a los niños mientras el otro se ocupa de billetes y maletas. Un tercer par de manos lo arregla.',
        ]],
        ['Viaja ligero: manda antes las maletas grandes', [
          'En el aeropuerto hay mostradores de envío de equipaje (takkyubin) que llevan las maletas grandes al hotel. Lo normal es que lleguen al día siguiente, así que quédate con ropa para una noche.',
          'Nuestro acompañante te ayuda a rellenar el impreso en el mostrador y avisa al hotel de que llegan las maletas.',
        ]],
      ],
      faq: [
        ['¿Con carrito es mejor el Haruka o el autobús limusina?', 'El Haruka es más rápido y no depende del tráfico, con ascensor al andén en los dos extremos. En el autobús no hay andenes y el conductor carga las maletas. Con niños muy pequeños y muchas maletas, el autobús es más tranquilo; con niños mayores, el tren.'],
        ['¿Cuánto cuesta el acompañante del aeropuerto de Kansai a un hotel de Kioto?', `${y('MR-05', 'es')} por grupo de 1 a ${MAX} personas, no por persona. El billete del acompañante va incluido; vuestros billetes de tren o autobús se pagan aparte. Entran ${ESPERA_MIN} minutos de espera desde el aterrizaje.`],
        ['¿Puede quedarse un rato más la primera tarde?', `Sí. El extra «primera hora en Japón» cuesta ${yen(PRIMERA_HORA, 'es')}: cajero, SIM, la primera compra en el konbini para la cena de los niños y cómo moveros al día siguiente.`],
      ],
    },
  },
  {
    id: 'noche',
    rutas: { en: '/en/arriving-late-at-night-kansai-airport/', es: '/es/llegar-de-noche-aeropuerto-kansai/' },
    trayectos: ['MR-04', 'MR-05'],
    en: {
      title: 'Arriving late at night at Kansai Airport: how to reach your hotel | Tony Kansai Guide',
      desc: 'Landing at Kansai Airport (KIX) in the evening: the last direct Haruka to Kyoto leaves at 22:16, trains to Osaka run later, and what to do after that. Or have someone waiting for you at arrivals.',
      rotulo: 'LATE ARRIVAL', h1: 'Arriving late at night at Kansai Airport: how to get to your hotel',
      directa: `If you are through arrivals before about 22:00, you can still take the train: the last direct JR Haruka to Kyoto leaves Kansai Airport at 22:16 (Kyoto 23:32), and trains to Osaka keep running later in the evening. After the last trains, the way to the city is a taxi or a night bus. If you do not want to work that out alone at midnight, a member of our team can wait for you at arrivals and go with you to the hotel door: ${y('MR-04', 'en')} per group to Osaka plus a ${yen(NOCHE, 'en')} night surcharge between 22:00 and 6:00.`,
      secciones: [
        ['Work out your real time', [
          'Count from landing, not from the schedule: immigration, bags and customs usually take 45 to 90 minutes.',
          'A flight landing at 20:30 normally still makes the Haruka to Kyoto. One landing at 21:30 probably does not: plan for Osaka trains or a taxi.',
          'Timetables change. Check the last trains for your date on the JR West and Nankai websites the day before.',
        ]],
        ['If you miss the last direct train to Kyoto', [
          'Go to Osaka by train first and continue to Kyoto from there, if the connection still runs that night.',
          'Or sleep the first night in Osaka or near the airport and move to Kyoto in the morning. With children it is often the better plan.',
          'A taxi from the airport to Kyoto is possible but expensive: ask the fare before getting in.',
        ]],
        ['With an escort waiting', [
          `We track the flight and are at arrivals when you actually land, with ${ESPERA_MIN} minutes of waiting included.`,
          'We already know which train you can still catch and buy the tickets with you. If trains have stopped, we get the taxi or night bus with you; that fare is yours and we tell you the amount beforehand.',
          'We walk you into the hotel and help with a late check-in in Japanese.',
        ]],
      ],
      faq: [
        ['What time is the last train from Kansai Airport to Kyoto?', 'The last direct JR Haruka leaves Kansai Airport at 22:16 and reaches Kyoto Station at 23:32 (airport timetable checked in December 2026). Later trains go to Osaka only. Always confirm for your date.'],
        ['Is it safe to arrive at night in Osaka?', 'Yes, Osaka is safe at night. The difficulty is practical, not safety: finding the right train, the right station exit and a hotel door on an unlit side street, tired and with bags.'],
        ['How much is a night pick-up?', `The normal price for the route (${y('MR-04', 'en')} to an Osaka hotel, ${y('MR-05', 'en')} to Kyoto, Nara or Kobe, per group of 1 to ${MAX}) plus ${yen(NOCHE, 'en')} when the pick-up is between 22:00 and 6:00.`],
      ],
    },
    es: {
      title: 'Llegar de noche al aeropuerto de Kansai: cómo ir al hotel | Tony Kansai Guide',
      desc: 'Si aterrizas de noche en el aeropuerto de Kansai (KIX): el último Haruka directo a Kioto sale a las 22:16, los trenes a Osaka siguen más tarde, y qué hacer después. O que alguien te espere en llegadas.',
      rotulo: 'LATE ARRIVAL', h1: 'Llegar de noche al aeropuerto de Kansai: cómo ir al hotel',
      directa: `Si sales a la sala de llegadas antes de las 22:00 más o menos, aún puedes ir en tren: el último JR Haruka directo a Kioto sale del aeropuerto de Kansai a las 22:16 (Kioto, 23:32), y los trenes a Osaka siguen circulando más tarde. Cuando ya no hay trenes, a la ciudad se va en taxi o en autobús nocturno. Si no quieres resolverlo a solas a medianoche, una persona de nuestro equipo te espera en llegadas y va contigo hasta la puerta del hotel: ${y('MR-04', 'es')} por grupo hasta Osaka, más ${yen(NOCHE, 'es')} de suplemento nocturno entre las 22:00 y las 6:00.`,
      secciones: [
        ['Calcula tu hora real', [
          'Cuenta desde el aterrizaje, no desde el horario: inmigración, maletas y aduana suelen llevar entre 45 y 90 minutos.',
          'Un vuelo que aterriza a las 20:30 normalmente llega al Haruka de Kioto. Uno que aterriza a las 21:30, probablemente no: cuenta con los trenes a Osaka o con un taxi.',
          'Los horarios cambian. Mira el último tren de tu fecha en las webs de JR West y de Nankai el día antes.',
        ]],
        ['Si pierdes el último tren directo a Kioto', [
          'Ve primero a Osaka en tren y sigue desde allí a Kioto, si esa noche todavía hay conexión.',
          'O duerme la primera noche en Osaka o junto al aeropuerto y sube a Kioto por la mañana. Con niños suele ser el mejor plan.',
          'El taxi del aeropuerto a Kioto existe, pero es caro: pregunta el precio antes de subir.',
        ]],
        ['Con un acompañante esperando', [
          `Seguimos el vuelo y estamos en llegadas cuando aterrizas de verdad, con ${ESPERA_MIN} minutos de espera incluidos.`,
          'Ya sabemos qué tren alcanzas todavía y sacamos contigo los billetes. Si ya no hay trenes, cogemos contigo el taxi o el autobús nocturno; ese gasto es tuyo y te decimos antes cuánto es.',
          'Entramos contigo al hotel y ayudamos con el check-in tardío en japonés.',
        ]],
      ],
      faq: [
        ['¿A qué hora sale el último tren del aeropuerto de Kansai a Kioto?', 'El último JR Haruka directo sale del aeropuerto de Kansai a las 22:16 y llega a la estación de Kioto a las 23:32 (horario del aeropuerto comprobado en diciembre de 2026). Los trenes posteriores solo llegan a Osaka. Confírmalo siempre para tu fecha.'],
        ['¿Es seguro llegar de noche a Osaka?', 'Sí, Osaka es segura de noche. La dificultad es práctica, no de seguridad: encontrar el tren, la salida correcta de la estación y la puerta del hotel en una calle poco iluminada, cansado y con maletas.'],
        ['¿Cuánto cuesta una recogida de noche?', `El precio normal del trayecto (${y('MR-04', 'es')} hasta un hotel de Osaka, ${y('MR-05', 'es')} hasta Kioto, Nara o Kobe, por grupo de 1 a ${MAX}) más ${yen(NOCHE, 'es')} cuando la recogida es entre las 22:00 y las 6:00.`],
      ],
    },
  },
  {
    id: 'mayores',
    rutas: { en: '/en/airport-assistance-japan-elderly-parents/', es: '/es/asistencia-aeropuerto-japon-personas-mayores/' },
    trayectos: ['MR-04', 'MR-05', 'MR-01'],
    en: {
      title: 'Airport assistance in Japan for elderly parents: someone to meet them | Tony Kansai Guide',
      desc: `Your parents are flying to Japan on their own? A member of our team meets them at arrivals with their name and takes them to the hotel by train at an easy pace. From ${y('MR-04', 'en')} per group from Kansai Airport.`,
      rotulo: 'EASY PACE', h1: 'Airport assistance in Japan for elderly parents travelling alone',
      directa: `Yes, you can book someone to meet your parents at the airport in Japan and take them to their hotel. A member of our team waits in the arrivals hall holding a sign with their name, speaks their language, handles tickets and elevators, rides the train with them at their pace and stays until they are checked in. From Kansai Airport to an Osaka hotel it is ${y('MR-04', 'en')} per group of 1 to ${MAX} people; to Kyoto, Nara or Kobe, ${y('MR-05', 'en')}. You can book and pay it from abroad.`,
      secciones: [
        ['What we do, and what the airline does', [
          'Inside the airport, before customs: wheelchair and boarding assistance belongs to the airline. Ask for it when you book the flight; it is free.',
          'From the arrivals hall on: that is us. We are waiting at the exit after customs and take over from there.',
          'We are escorts, not nurses: we do not give medical care or lift a person. For a traveler who cannot walk short distances, tell us first so we plan a taxi.',
        ]],
        ['An easy pace', [
          'Elevators and escalators instead of stairs wherever the station has them, and seats on the train.',
          'No rushing for a connection: we take the next train if the first one is tight.',
          'If they prefer a taxi from the station to the hotel, we hail it and ride along; the fare is paid by the traveler.',
        ]],
        ['Peace of mind for you at home', [
          'We message you on WhatsApp when we meet them and again when they are in their room.',
          `With the "first hour in Japan" add-on (${yen(PRIMERA_HORA, 'en')}) we also sort out cash, the phone SIM and the nearest shop, and show them the way around the hotel.`,
          'On the way back we collect them in the hotel lobby and go with them to the airline check-in counter.',
        ]],
      ],
      faq: [
        ['Can I book it for my parents from another country?', 'Yes. Write to us on WhatsApp with their flight, hotel and the language they speak. Nothing is paid beforehand: you pay in cash, in yen, on arrival at the hotel.'],
        ['What languages do the escorts speak?', 'Spanish, English, Arabic, Russian, Turkish, French, Japanese and Indonesian across the team. It depends on who is free in the area that day; we confirm the language when you book.'],
        ['What about short trips, like the train station to the hotel?', `Station to hotel in the same city is ${y('MR-01', 'en')} per group. It is the same service: we wait on the platform or at the exit and walk them to the front desk.`],
      ],
    },
    es: {
      title: 'Asistencia en el aeropuerto de Japón para personas mayores | Tony Kansai Guide',
      desc: `¿Tus padres viajan solos a Japón? Una persona de nuestro equipo los espera en llegadas con su nombre y los lleva al hotel en tren, a su ritmo. Desde ${y('MR-04', 'es')} por grupo desde el aeropuerto de Kansai.`,
      rotulo: 'EASY PACE', h1: 'Asistencia en el aeropuerto de Japón para padres mayores que viajan solos',
      directa: `Sí, se puede contratar a alguien que espere a tus padres en el aeropuerto en Japón y los lleve al hotel. Una persona de nuestro equipo los espera en la sala de llegadas con un cartel con su nombre, habla su idioma, se ocupa de billetes y ascensores, hace el trayecto en tren con ellos a su ritmo y se queda hasta que tienen la habitación. Del aeropuerto de Kansai a un hotel de Osaka son ${y('MR-04', 'es')} por grupo de 1 a ${MAX} personas; a Kioto, Nara o Kobe, ${y('MR-05', 'es')}. Puedes reservarlo y pagarlo tú desde tu país.`,
      secciones: [
        ['Qué hacemos nosotros y qué hace la aerolínea', [
          'Dentro del aeropuerto, antes de la aduana: la silla de ruedas y la asistencia para embarcar son de la aerolínea. Pídela al comprar el vuelo; es gratis.',
          'A partir de la sala de llegadas: eso somos nosotros. Esperamos a la salida de la aduana y desde ahí nos ocupamos.',
          'Somos acompañantes, no personal sanitario: no damos atención médica ni cargamos con una persona. Si alguien no puede caminar tramos cortos, dínoslo antes para organizar un taxi.',
        ]],
        ['A un ritmo tranquilo', [
          'Ascensores y escaleras mecánicas en vez de escaleras siempre que la estación los tenga, y asiento en el tren.',
          'Sin carreras por un transbordo: si el primer tren va justo, cogemos el siguiente.',
          'Si prefieren taxi de la estación al hotel, lo paramos y vamos con ellos; la carrera la paga el viajero.',
        ]],
        ['Tranquilidad para ti, desde casa', [
          'Te escribimos por WhatsApp cuando los encontramos y otra vez cuando ya están en la habitación.',
          `Con el extra «primera hora en Japón» (${yen(PRIMERA_HORA, 'es')}) dejamos resuelto también el efectivo, la SIM del móvil y la tienda más cercana, y les enseñamos los alrededores del hotel.`,
          'A la vuelta los recogemos en el vestíbulo del hotel y vamos con ellos hasta el mostrador de facturación.',
        ]],
      ],
      faq: [
        ['¿Puedo reservarlo para mis padres desde otro país?', 'Sí. Escríbenos por WhatsApp con el vuelo, el hotel y el idioma que hablan. No se paga nada antes: se paga en efectivo, en yenes, al llegar al hotel.'],
        ['¿Qué idiomas hablan los acompañantes?', 'En el equipo: español, inglés, árabe, ruso, turco, francés, japonés e indonesio. Depende de quién esté libre en la zona ese día; confirmamos el idioma al reservar.'],
        ['¿Y trayectos cortos, como de la estación al hotel?', `De la estación al hotel en la misma ciudad son ${y('MR-01', 'es')} por grupo. Es el mismo servicio: esperamos en el andén o en la salida y los acompañamos hasta recepción.`],
      ],
    },
  },
]

const UI = {
  en: { servicio: 'Meet & Ride: all routes, prices and what is included', precios: 'Prices for this trip', mas: 'More answers', faq: 'Common questions', actualizado: 'Updated', inicio: '/en/' },
  es: { servicio: 'Meet & Ride: todos los trayectos, precios y qué incluye', precios: 'Precios de este trayecto', mas: 'Más respuestas', faq: 'Preguntas frecuentes', actualizado: 'Actualizado', inicio: '/es/' },
}
const CSS_R = `.mr-r-cab{background:var(--am);border-bottom:2px solid var(--tinta);padding-block:40px 34px}
.mr-r-cab .mr-rotulo{font-size:clamp(3rem,11vw,7rem);margin:0 0 .12em}
.mr-r-cab h1{font-size:clamp(1.6rem,3.6vw,2.6rem);line-height:1.12;font-weight:750;letter-spacing:-.02em;max-width:24ch;text-wrap:balance}
.mr-r-directa{font-size:1.14rem;line-height:1.6;max-width:70ch;border:2px solid var(--tinta);border-inline-start-width:10px;border-radius:12px;padding:18px 20px;background:#fff}
.mr-r-sec{max-width:820px}.mr-r-sec h2{font-size:1.4rem;font-weight:750;margin:34px 0 12px!important;letter-spacing:-.01em}
.mr-r-sec li{position:relative;padding:9px 0 9px 26px;border-top:1px solid var(--linea)}.mr-r-sec li:first-child{border-top:0}
.mr-r-sec li::before{content:'';position:absolute;left:2px;top:18px;width:12px;height:12px;border-radius:50%;background:var(--am);border:2px solid var(--tinta)}
.mr-r-cta{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-top:24px}
.mr-r-mas{display:flex;flex-direction:column;gap:8px;margin-top:10px}.mr-r-mas a{font-weight:650}`

function pagina(r, lang) {
  const t = r[lang], u = UI[lang], m = TM[lang], url = BASE + r.rutas[lang]
  const alt = Object.entries(r.rutas).map(([l, x]) => `<link rel="alternate" hreflang="${l}" href="${BASE + x}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${BASE + r.rutas.en}">`
  const idiomas = Object.entries(r.rutas).filter(([l]) => l !== lang).map(([l, x]) => ({ lang: l, ruta: x, texto: l === 'es' ? 'Español' : 'English' }))
  const btn = `<a class="mr-btn" href="${wa(m.waTexto)}" target="_blank" rel="noopener">${iconoWa} ${esc(m.wa)}</a>`
  const otras = RESPUESTAS_ACOMPANANTE.filter((x) => x !== r).map((x) => [x[lang].h1, x.rutas[lang]])
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url + '#pagina', url, name: t.title, description: t.desc, inLanguage: lang, dateModified: MODIFICADO, isPartOf: { '@id': `${BASE}/#web` }, about: { '@id': BASE + RUTAS_ACOMPANANTE[lang] + '#servicio' }, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.mr-r-directa'] } },
    { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: lang, mainEntity: [[t.h1, t.directa], ...t.faq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: BASE + u.inicio }, { '@type': 'ListItem', position: 2, name: 'Meet & Ride', item: BASE + RUTAS_ACOMPANANTE[lang] }, { '@type': 'ListItem', position: 3, name: t.h1, item: url }] },
  ] }
  const extra = `${u.actualizado}: <time datetime="${MODIFICADO}">${MODIFICADO}</time>`
  const cab = lang === 'es' ? cabeceraEsHTML({ actual: r.rutas.es, idiomas }) : cabeceraEnHTML({ actual: r.rutas.en, idiomas })
  const pie = lang === 'es' ? pieEsHTML({ idiomas, extra }) : pieEnHTML({ idiomas, extra })
  return `<!doctype html>
<html lang="${lang}" data-estatica="acompanante-respuesta">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${alt}
<meta property="og:type" content="article"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(t.h1)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${BASE}/tr/foto/kix-1920.webp">
<meta name="theme-color" content="#FFD400">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>${lang === 'es' ? cabeceraEsCSS + pieEsCSS : cabeceraEnCSS + pieEnCSS}${CSS}${CSS_R}</style>
</head>
<body>
${cab}
<main class="mr">
<section class="mr-r-cab"><div class="an"><p class="mr-rotulo" lang="en" aria-hidden="true">${esc(t.rotulo)}</p><h1>${esc(t.h1)}</h1></div></section>
<div class="mr-sec"><div class="an">
<p class="mr-r-directa">${esc(t.directa)}</p>
<div class="mr-r-cta">${btn}<a href="${RUTAS_ACOMPANANTE[lang]}">${esc(u.servicio)}</a></div>
<div class="mr-r-sec">${t.secciones.map(([h, items]) => `<h2>${esc(h)}</h2><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}
<h2>${esc(u.precios)}</h2></div>
<ul class="mr-lista">${r.trayectos.map((id) => { const [n, d, tiempo] = m.trayectos[id]; return `<li class="mr-pieza"><span class="mr-cod">${id}</span><h3>${esc(n)}</h3><div class="mr-fila"><p>${esc(d)}<span class="t">${esc(tiempo)}</span></p><span class="mr-precio">${y(id, lang)}</span></div></li>` }).join('')}</ul>
<p class="mr-nota">${esc(m.notaPrecio)}</p>
</div></div>
<section id="faq"><div class="mr-banda azul"><div class="an"><span class="mr-pag">Q&amp;A</span><h2>${esc(u.faq)}</h2></div></div>
<div class="mr-sec gris"><div class="an"><div class="mr-faq">${t.faq.map(([q, a]) => `<details open><summary><h3 style="font:inherit;margin:0">${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('')}</div>
<div class="mr-r-sec"><h2>${esc(u.mas)}</h2><nav class="mr-r-mas"><a href="${RUTAS_ACOMPANANTE[lang]}">${esc(u.servicio)}</a>${otras.map(([h, x]) => `<a href="${x}">${esc(h)}</a>`).join('')}</nav></div>
</div></div></section>
<section class="mr-final"><div class="an"><h2>${esc(m.finalH)}</h2><p>${esc(m.final)}</p>${btn}</div></section>
<div class="mr-letra"><div class="an"><ul>${m.pequena.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
</main>
${pie}
<div class="mr-fijo">${btn}</div>
<script>${JS}</script>
</body>
</html>
`
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const r of RESPUESTAS_ACOMPANANTE) for (const lang of Object.keys(r.rutas)) {
    const dir = join(root, 'public', r.rutas[lang])
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), pagina(r, lang))
    console.log('ok', r.rutas[lang])
  }
}
