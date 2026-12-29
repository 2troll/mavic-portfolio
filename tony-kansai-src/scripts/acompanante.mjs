#!/usr/bin/env node
// «Meet & Ride»: acompañante del aeropuerto al hotel (o al revés, o entre ciudades) en
// transporte público. Página ESTÁTICA en ES / EN / AR, 4-12-2026.
// Por qué: mucha gente llega apurada y le pregunta a una IA «necesito a alguien que me
// recoja en el aeropuerto y me lleve al hotel». No es un tour ni un coche con chófer: una
// persona del equipo espera en llegadas y hace el trayecto con el viajero en tren.
// Como hay guías en varias ciudades, va quien vive más cerca: por eso el precio es bajo.
// Estilo: catálogo de coches japonés (bandas de color, rótulo grueso, fichas con código y
// precio, cifras gigantes, letra pequeña al pie).
// Los precios salen SOLO de TARIFAS (abajo). Tiempos de tren: los ya comprobados en
// src/v7/datosGuias.ts (JR West, Nankai). Ejecutar: node scripts/acompanante.mjs
import { SEDE } from '../src/v7/sede.ts'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cabeceraEsHTML, cabeceraEsCSS, esc, iconoWa } from './cabecera-es.mjs'
import { apuntaCreditos } from './creditos-apunta.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'
import { cabeceraEnHTML, cabeceraEnCSS } from './cabecera-en.mjs'
import { pieEnHTML, pieEnCSS } from './pie-en.mjs'
import { idiomasExtra } from './acompanante-idiomas.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const WA = '34665777507'
const MAIL = 'tony@tonykansaiguide.com'
const MODIFICADO = new Date().toISOString().slice(0, 10)

const A = await import('../src/v7/acompanante.ts')
export const { RUTAS_ACOMPANANTE, TARIFAS } = A
const { DESDE, NOCHE, ESPERA_MIN, ESPERA_EXTRA, MAX, DTO_IDA_VUELTA, DTO_PASE, PRIMERA_HORA, precioTrayecto: precio, yenAcompanante: yen } = A
const NOMBRE = { es: 'Español', en: 'English', ar: 'العربية', fr: 'Français', ru: 'Русский', tr: 'Türkçe' }
// Cabecera y pie sencillos de los idiomas sin cabecera común (ar, fr, ru, tr).
const SENCILLO = {
  ar: { inicio: '/ar/', idiomas: 'اللغات', lugar: 'أوساكا، اليابان', principal: 'الصفحة الرئيسية', precios: ['الأسعار', '/ar/prices/'] },
  fr: { inicio: '/fr/', idiomas: 'Langues', lugar: 'Osaka, Japon', principal: 'Accueil', precios: ['Tarifs (en anglais)', '/en/prices/'] },
  ru: { inicio: '/ru/', idiomas: 'Языки', lugar: 'Осака, Япония', principal: 'Главная', precios: ['Бонусы', '/ru/perks/'] },
  tr: { inicio: '/tr/', idiomas: 'Diller', lugar: 'Osaka, Japonya', principal: 'Ana sayfa', precios: ['Fiyatlar (İngilizce)', '/en/prices/'] },
}
// Ejemplos de los packs, calculados (nunca escritos a mano).
const IV = 2 * precio('MR-04')                                       // KIX ⇄ Osaka, ida y vuelta
const PASE = precio('MR-04') + precio('MR-03') + precio('MR-05')     // KIX → Osaka → Kioto → KIX

export const FOTOS = {
  kix: { base: '/tr/foto/kix', anchos: [1080, 1920, 3840], autor: 'Ankou1192', licencia: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:関西国際空港全体写真20220811.jpg' },
  tren: { base: '/familias/foto/tren', anchos: [720, 1080, 1920], autor: 'tansaisuketti', licencia: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Shinkansen_N700_with_Mount_Fuji.jpg' },
}
const srcset = (f) => f.anchos.map((a) => `${f.base}-${a}.webp ${a}w`).join(', ')

export const T = {
  es: {
    title: 'Acompañante del aeropuerto al hotel en Japón, en tren | Tony Kansai Guide',
    desc: `Una persona del equipo te espera en llegadas con tu nombre y va contigo en tren hasta la puerta del hotel, o del hotel al aeropuerto. Osaka, Kioto, Nara, Kobe y Tokio. Desde ${yen(DESDE, 'es')} por grupo.`,
    kicker: 'Aeropuerto ⇄ hotel ⇄ estación · en transporte público',
    h1: 'Alguien te espera en el aeropuerto y te lleva al hotel en tren',
    sub: 'No es un tour ni un coche con chófer. Es una persona del equipo que te espera en llegadas con tu nombre, saca contigo los billetes y hace el trayecto a tu lado hasta la recepción del hotel. También al revés: del hotel al aeropuerto, o de una ciudad a otra.',
    desde: 'desde', porGrupo: `por grupo de 1 a ${MAX} personas`,
    wa: 'Pedir acompañante por WhatsApp',
    waTexto: 'Hola, necesito un acompañante (Meet & Ride).\nFecha y hora:\nVuelo o estación de llegada:\nHotel o destino:\nPersonas y maletas:\nIdioma:',
    mail: 'o por correo',
    bandas: {
      como: ['HOW IT WORKS', 'Cómo funciona, paso a paso'],
      precios: ['PRICE LIST', 'Precios por trayecto'],
      packs: ['PACKS & OPTIONS', 'Ida y vuelta, pase de viaje y extras'],
      incluye: ['WHAT YOU GET', 'Qué entra y qué no'],
      quien: ['MADE FOR', 'Para quién es'],
      cerca: ['NEAREST GUIDE', 'Va quien está más cerca'],
      faq: ['Q & A', 'Preguntas frecuentes'],
    },
    pasos: [
      ['Te esperamos en llegadas', 'Con un cartel con tu nombre, a la salida de la aduana. Seguimos tu vuelo: si se retrasa, esperamos sin recargo.', '¡Aquí!'],
      ['Billetes y tarjeta IC', 'Sacamos contigo la ICOCA o el billete del tren que te conviene (Haruka, Rapi:t o autobús limusina). Si hace falta, cajero, cambio y SIM.', '¡Pip!'],
      ['Vamos contigo en el tren', 'Andén correcto, vagón correcto, transbordos y ascensores para las maletas. Tú solo sigues a tu acompañante.', 'Gatan-goton'],
      ['Hasta la recepción del hotel', 'Entramos contigo y ayudamos con el check-in en japonés. Si la habitación no está lista, dejamos las maletas en la consigna del hotel.', '¡Check-in!'],
    ],
    reves: 'Al revés funciona igual: te recogemos en el vestíbulo del hotel a la hora que calculamos para tu vuelo o tu shinkansen, y vamos contigo hasta el mostrador de facturación o hasta el andén.',
    grupos: { kansai: 'Kansai: Osaka, Kioto, Nara y Kobe', tokio: 'Tokio (bajo petición)' },
    trayectos: {
      'MR-01': ['Estación ⇄ hotel', 'En la misma ciudad: Shin-Osaka, Osaka/Umeda, Namba, Kioto, Sannomiya…', 'hasta 1 h'],
      'MR-02': ['Itami o Kobe (aeropuerto) ⇄ hotel', 'Hotel en Osaka o Kobe. Vuelos nacionales.', 'unos 30-45 min'],
      'MR-03': ['Hotel ⇄ hotel, entre ciudades', 'Osaka ⇄ Kioto, Nara o Kobe, con todas las maletas.', 'unos 30-60 min de tren'],
      'MR-04': ['Aeropuerto de Kansai (KIX) ⇄ Osaka', 'Hotel en Namba, Umeda, Shin-Osaka, Tennoji…', 'tren: 34-50 min'],
      'MR-05': ['Aeropuerto de Kansai (KIX) ⇄ Kioto, Nara o Kobe', 'Kioto en el Haruka directo; Nara y Kobe con un transbordo o en limusina.', 'tren a Kioto: 1 h 20'],
      'MR-06': ['Haneda ⇄ hotel en Tokio', 'Centro de Tokio: Shinjuku, Shibuya, Ginza, Asakusa, Ueno…', 'unos 30-45 min'],
      'MR-07': ['Narita ⇄ hotel en Tokio', 'Centro de Tokio, en Narita Express o Skyliner.', 'en torno a 1 h'],
    },
    notaPrecio: `Precio por grupo, no por persona: de 1 a ${MAX} viajeros con un acompañante. El tiempo es el del tren, sin contar la salida del aeropuerto ni el camino al hotel. ¿Otro trayecto u otra ciudad? Pregúntanos.`,
    packs: [
      ['Ida y vuelta', 'La llegada y la salida del mismo viaje: te esperamos el primer día y te llevamos al aeropuerto el último.', `−${yen(DTO_IDA_VUELTA, 'es')}`, `Ejemplo: aeropuerto de Kansai ⇄ Osaka, los dos trayectos, ${yen(IV - DTO_IDA_VUELTA, 'es')} en vez de ${yen(IV, 'es')}.`],
      ['Pase de viaje', 'Tres trayectos: la llegada, el cambio de ciudad con las maletas y la salida. Todo el viaje acompañado.', `−${yen(DTO_PASE, 'es')}`, `Ejemplo: Kansai → Osaka, Osaka → Kioto y Kioto → Kansai, ${yen(PASE - DTO_PASE, 'es')} en vez de ${yen(PASE, 'es')}.`],
      ['Primera hora en Japón', 'Una hora más después del check-in: cajero, SIM, la primera compra en el konbini, la estación de tu hotel y cómo moverte mañana por tu cuenta.', `+${yen(PRIMERA_HORA, 'es')}`, 'Se añade a cualquier trayecto de llegada.'],
    ],
    packsTour: ['¿Y al día siguiente? Un guía del equipo te enseña la ciudad en un tour privado, solo para tu grupo.', 'Ver los tours y sus precios', '/es/precios/'],
    siH: 'Entra en el precio', noH: 'No entra',
    si: [
      'Un acompañante que habla tu idioma, de puerta a puerta',
      'Su propio transporte de ida y de vuelta: no pagas su billete',
      `Hasta ${ESPERA_MIN} minutos de espera desde que aterriza el avión`,
      'Seguimiento del vuelo: si llega tarde, sin recargo',
      'Ayuda con billetes, tarjeta IC, cajero, SIM y check-in',
      'Una mano con las maletas en escaleras, tornos y ascensores',
    ],
    no: [
      'Tus billetes de tren, metro o autobús (te decimos el importe antes)',
      'El taxi, si prefieres taxi: lo paramos y vamos contigo; la carrera es tuya',
      'Coche privado con chófer: no tenemos vehículos',
      'Visita guiada: esto es un traslado acompañado, no un tour',
      'Envío de maletas al hotel (takkyubin): te ayudamos a tramitarlo en el mostrador',
    ],
    cifras: [[yen(DESDE, 'es'), 'el trayecto más corto, por grupo'], [`${ESPERA_MIN} min`, 'de espera incluidos'], [`1-${MAX}`, 'personas, mismo precio'], ['8', 'idiomas en el equipo']],
    quien: [
      ['Primera vez en Japón', 'Aterrizas cansado tras 14 horas de vuelo y los carteles están en japonés. El primer trayecto es el más difícil.'],
      ['Familias con niños', 'Carrito, maletas y sueño. Alguien que sabe dónde está cada ascensor cambia la llegada.'],
      ['Personas mayores', 'Ritmo tranquilo, sin escaleras cuando hay alternativa y sin perderse en un transbordo.'],
      ['Llegadas de noche o en solitario', 'Llegar acompañado hasta la puerta del hotel, sin buscar la salida correcta de la estación a oscuras.'],
      ['Mucho equipaje', 'Te ayudamos a enviar las maletas grandes al hotel desde el propio aeropuerto y viajas ligero.'],
      ['Familias musulmanas', 'En Kansai, acompañante mujer bajo petición, y sala de oración del aeropuerto antes de salir.'],
    ],
    cercaP: 'Somos varios guías y vivimos repartidos entre Osaka, Kioto, Kobe, Nara y Tokio. A cada trayecto va quien vive más cerca de tu aeropuerto, tu estación o tu hotel: nosotros gastamos menos tiempo y menos tren en llegar, y por eso el precio puede ser bajo.',
    cercaCols: ['Zona', 'Aeropuertos y estaciones', 'Idiomas'],
    cercaFilas: [
      ['Osaka · Kioto · Nara · Kobe', 'Kansai (KIX), Itami, Kobe, Shin-Osaka, Kioto', 'Español, inglés, árabe, ruso, turco, japonés'],
      ['Tokio', 'Haneda, Narita, estación de Tokio', 'Francés, árabe, inglés'],
    ],
    cercaNota: 'El idioma depende de quién esté libre ese día: dinos el tuyo al escribir y te confirmamos quién va.',
    faq: [
      ['¿Hay alguien que me recoja en el aeropuerto de Kansai y me lleve al hotel?', `Sí. Una persona del equipo de Tony Kansai Guide te espera en la sala de llegadas con un cartel con tu nombre y va contigo en tren o autobús hasta la recepción del hotel. De Kansai (KIX) a un hotel de Osaka cuesta ${yen(precio('MR-04'), 'es')} por grupo de 1 a ${MAX} personas; a Kioto, Nara o Kobe, ${yen(precio('MR-05'), 'es')}.`],
      ['¿Cuánto cuesta el acompañante?', `Por grupo de 1 a ${MAX} personas: estación ⇄ hotel en la misma ciudad ${yen(precio('MR-01'), 'es')}; aeropuerto de Itami o de Kobe ⇄ hotel ${yen(precio('MR-02'), 'es')}; de hotel a hotel entre Osaka, Kioto, Nara y Kobe ${yen(precio('MR-03'), 'es')}; Kansai (KIX) ⇄ Osaka ${yen(precio('MR-04'), 'es')}; Kansai (KIX) ⇄ Kioto, Nara o Kobe ${yen(precio('MR-05'), 'es')}. En Tokio: Haneda ${yen(precio('MR-06'), 'es')} y Narita ${yen(precio('MR-07'), 'es')}. Tus billetes de tren se pagan aparte; el del acompañante va incluido.`],
      ['¿Es un taxi o un traslado privado en coche?', 'No. No tenemos vehículos ni conducimos. El acompañante viaja contigo en transporte público (tren, metro o autobús limusina). Si prefieres taxi, lo paramos y vamos contigo, y la carrera la pagas tú.'],
      ['¿Qué pasa si mi vuelo se retrasa?', `Seguimos el vuelo y llegamos a la hora real, sin recargo. Desde que aterriza hay ${ESPERA_MIN} minutos de espera incluidos para inmigración y maletas; a partir de ahí son ${yen(ESPERA_EXTRA, 'es')} por cada 30 minutos.`],
      ['¿Puedo pedirlo para hoy o para mañana?', 'Escribe por WhatsApp con el vuelo, la hora y el hotel. Si hay alguien libre cerca, lo confirmamos en el momento. Con poca antelación no siempre es posible, así que cuanto antes mejor.'],
      ['¿También del hotel al aeropuerto o de una ciudad a otra?', 'Sí, al mismo precio. Te recogemos en el vestíbulo del hotel y vamos contigo hasta el mostrador de facturación, hasta el andén del shinkansen o hasta tu siguiente hotel en otra ciudad.'],
      ['¿Hay descuento por ida y vuelta?', `Sí. Dos trayectos del mismo viaje (por ejemplo, la llegada y la salida) cuestan ${yen(DTO_IDA_VUELTA, 'es')} menos que por separado, y tres trayectos (llegada, cambio de ciudad y salida), ${yen(DTO_PASE, 'es')} menos. Aeropuerto de Kansai ⇄ Osaka ida y vuelta: ${yen(IV - DTO_IDA_VUELTA, 'es')}.`],
      ['¿Y si llego de noche?', `Entre las 22:00 y las 6:00 hay un suplemento de ${yen(NOCHE, 'es')}. Cuando ya no circulan trenes, el trayecto es en taxi o en autobús nocturno, a tu cargo; te decimos antes cuánto cuesta.`],
      ['¿En qué idiomas?', 'En el equipo se habla español, inglés, árabe, ruso, turco, francés, japonés e indonesio. El idioma depende de quién esté libre en tu zona ese día; lo confirmamos al reservar.'],
      ['¿Cómo se paga y cómo se cancela?', 'En efectivo en yenes al llegar al hotel; por Wise, solo lo que haya que reservar antes (entradas, transporte). Cancelar es gratis hasta 72 horas antes (7 días del 1 de marzo al 30 de abril); con menos tiempo se cobra la mitad.'],
      ['¿Me lleva las maletas?', 'Te echa una mano en escaleras, tornos y ascensores, pero no es un servicio de mozo: cada viajero lleva su maleta. Con mucho equipaje, lo cómodo es enviarlo del aeropuerto al hotel por mensajería (takkyubin); te ayudamos a tramitarlo.'],
    ],
    finalH: 'Dinos tu vuelo y tu hotel',
    final: 'Fecha, hora de llegada, hotel, cuántos sois y cuántas maletas. Te contestamos con el precio cerrado y quién te espera.',
    pequena: [
      `Precios en yenes por grupo de 1 a ${MAX} personas con un acompañante. Más de ${MAX} personas: segundo acompañante.`,
      `Recogida entre las 22:00 y las 6:00: +${yen(NOCHE, 'es')}. Espera a partir del minuto ${ESPERA_MIN} desde el aterrizaje: ${yen(ESPERA_EXTRA, 'es')} por cada 30 minutos.`,
      'Billetes de los viajeros, taxis y envío de maletas no incluidos. Tiempos de tren aproximados, según horarios de JR West y Nankai.',
      'Servicio sujeto a que haya un acompañante libre. No es transporte de pasajeros: no se usan vehículos propios.',
    ],
    alt: { kix: 'El aeropuerto de Kansai (KIX), una isla artificial en la bahía de Osaka, visto desde el aire', tren: 'Un shinkansen pasa por delante del monte Fuji' },
    fotoPie: 'De Tokio a Kioto en shinkansen: te dejamos en tu asiento o hacemos el viaje contigo.',
    enlaces: [['A Kioto con niños y maletas', '/es/aeropuerto-kansai-a-kioto-con-ninos-y-maletas/'], ['Llegar de noche a Kansai', '/es/llegar-de-noche-aeropuerto-kansai/'], ['Padres mayores que viajan solos', '/es/asistencia-aeropuerto-japon-personas-mayores/'], ['Guía del aeropuerto de Kansai', '/es/aeropuerto-kansai/'], ['Precios de los tours', '/es/precios/'], ['Ventajas: eSIM y coche con chófer', '/es/ventajas/']],
    enlacesH: 'Para seguir leyendo', creditosH: 'Fotos', actualizado: 'Actualizado',
  },
  en: {
    title: 'Airport to hotel escort in Japan by train (meet & greet) | Tony Kansai Guide',
    desc: `A team member waits at arrivals with your name and rides the train with you to your hotel door, or from the hotel to the airport. Osaka, Kyoto, Nara, Kobe and Tokyo. From ${yen(DESDE, 'en')} per group.`,
    kicker: 'Airport ⇄ hotel ⇄ station · by public transport',
    h1: 'Someone meets you at the airport and takes you to your hotel by train',
    sub: 'Not a tour and not a car service. A person from our team waits at arrivals with your name, buys the tickets with you and makes the trip by your side to the hotel front desk. It works the other way too: hotel to airport, or from one city to the next.',
    desde: 'from', porGrupo: `per group of 1 to ${MAX} people`,
    wa: 'Ask for an escort on WhatsApp',
    waTexto: 'Hi, I need an escort (Meet & Ride).\nDate and time:\nFlight or arrival station:\nHotel or destination:\nPeople and bags:\nLanguage:',
    mail: 'or email',
    bandas: {
      como: ['HOW IT WORKS', 'Step by step'],
      precios: ['PRICE LIST', 'Prices per trip'],
      packs: ['PACKS & OPTIONS', 'Round trip, trip pass and extras'],
      incluye: ['WHAT YOU GET', 'Included and not included'],
      quien: ['MADE FOR', 'Who it is for'],
      cerca: ['NEAREST GUIDE', 'We send whoever is closest'],
      faq: ['Q & A', 'Common questions'],
    },
    pasos: [
      ['We meet you at arrivals', 'Holding a sign with your name, right after customs. We track your flight: if it is late, we wait at no extra cost.', 'Over here!'],
      ['Tickets and IC card', 'We get your ICOCA or the right train ticket with you (Haruka, Rapi:t or limousine bus). ATM, currency exchange and SIM if you need them.', 'Beep!'],
      ['We ride with you', 'Right platform, right car, transfers and the elevators for your bags. You just follow your escort.', 'Clack-clack'],
      ['To the hotel front desk', 'We walk in with you and help with check-in in Japanese. If the room is not ready, we leave the bags with the hotel.', 'Check-in!'],
    ],
    reves: 'The other direction works the same way: we meet you in the hotel lobby at the time we worked out for your flight or bullet train, and go with you to the check-in counter or the platform.',
    grupos: { kansai: 'Kansai: Osaka, Kyoto, Nara and Kobe', tokio: 'Tokyo (on request)' },
    trayectos: {
      'MR-01': ['Station ⇄ hotel', 'Same city: Shin-Osaka, Osaka/Umeda, Namba, Kyoto, Sannomiya…', 'up to 1 h'],
      'MR-02': ['Itami or Kobe airport ⇄ hotel', 'Hotel in Osaka or Kobe. Domestic flights.', 'about 30-45 min'],
      'MR-03': ['Hotel ⇄ hotel, between cities', 'Osaka ⇄ Kyoto, Nara or Kobe, with all your bags.', 'about 30-60 min by train'],
      'MR-04': ['Kansai Airport (KIX) ⇄ Osaka', 'Hotel in Namba, Umeda, Shin-Osaka, Tennoji…', 'train: 34-50 min'],
      'MR-05': ['Kansai Airport (KIX) ⇄ Kyoto, Nara or Kobe', 'Kyoto on the direct Haruka; Nara and Kobe with one transfer or by limousine bus.', 'train to Kyoto: 1 h 20'],
      'MR-06': ['Haneda ⇄ Tokyo hotel', 'Central Tokyo: Shinjuku, Shibuya, Ginza, Asakusa, Ueno…', 'about 30-45 min'],
      'MR-07': ['Narita ⇄ Tokyo hotel', 'Central Tokyo, on the Narita Express or Skyliner.', 'around 1 h'],
    },
    notaPrecio: `Price per group, not per person: 1 to ${MAX} travelers with one escort. Times are for the train ride only, not counting the walk out of the airport or to the hotel. Another route or city? Ask us.`,
    packs: [
      ['Round trip', 'Arrival and departure on the same trip: we meet you on the first day and take you to the airport on the last.', `−${yen(DTO_IDA_VUELTA, 'en')}`, `Example: Kansai Airport ⇄ Osaka, both trips, ${yen(IV - DTO_IDA_VUELTA, 'en')} instead of ${yen(IV, 'en')}.`],
      ['Trip pass', 'Three trips: arrival, the move between cities with all your bags, and departure. The whole journey escorted.', `−${yen(DTO_PASE, 'en')}`, `Example: Kansai → Osaka, Osaka → Kyoto and Kyoto → Kansai, ${yen(PASE - DTO_PASE, 'en')} instead of ${yen(PASE, 'en')}.`],
      ['First hour in Japan', 'One more hour after check-in: ATM, SIM, your first convenience-store run, the station next to your hotel and how to get around on your own tomorrow.', `+${yen(PRIMERA_HORA, 'en')}`, 'Added to any arrival trip.'],
    ],
    packsTour: ['And the next day? A guide from the team shows you the city on a private tour, just your group.', 'See tours and prices', '/en/prices/'],
    siH: 'In the price', noH: 'Not in the price',
    si: [
      'An escort who speaks your language, door to door',
      'Their own transport there and back: you do not pay their ticket',
      `Up to ${ESPERA_MIN} minutes of waiting after the plane lands`,
      'Flight tracking: no charge if you land late',
      'Help with tickets, IC card, ATM, SIM and check-in',
      'A hand with bags on stairs, gates and elevators',
    ],
    no: [
      'Your own train, subway or bus tickets (we tell you the amount beforehand)',
      'The taxi, if you would rather take one: we hail it and ride with you; the fare is yours',
      'A private car with a driver: we have no vehicles',
      'Sightseeing: this is an escorted transfer, not a tour',
      'Luggage delivery to the hotel (takkyubin): we help you arrange it at the counter',
    ],
    cifras: [[yen(DESDE, 'en'), 'shortest trip, per group'], [`${ESPERA_MIN} min`, 'of waiting included'], [`1-${MAX}`, 'people, same price'], ['8', 'languages in the team']],
    quien: [
      ['First time in Japan', 'You land tired after a long flight and the signs are in Japanese. The first trip is the hardest one.'],
      ['Families with kids', 'Stroller, bags and sleepy children. Someone who knows where every elevator is changes the arrival.'],
      ['Older travelers', 'An easy pace, no stairs when there is another way, and no getting lost at a transfer.'],
      ['Late-night or solo arrivals', 'Walked to the hotel door, without hunting for the right station exit in the dark.'],
      ['Lots of luggage', 'We help you send the big bags to the hotel from the airport itself, so you travel light.'],
      ['Muslim families', 'In Kansai, a female escort on request, and the airport prayer room before leaving.'],
    ],
    cercaP: 'We are several guides living across Osaka, Kyoto, Kobe, Nara and Tokyo. Each trip goes to whoever lives closest to your airport, station or hotel: we spend less time and less train fare getting there, which is why the price can stay low.',
    cercaCols: ['Area', 'Airports and stations', 'Languages'],
    cercaFilas: [
      ['Osaka · Kyoto · Nara · Kobe', 'Kansai (KIX), Itami, Kobe, Shin-Osaka, Kyoto', 'Spanish, English, Arabic, Russian, Turkish, Japanese'],
      ['Tokyo', 'Haneda, Narita, Tokyo Station', 'French, Arabic, English'],
    ],
    cercaNota: 'The language depends on who is free that day: tell us yours when you write and we confirm who is coming.',
    faq: [
      ['Is there someone who can pick me up at Kansai Airport and take me to my hotel?', `Yes. A member of the Tony Kansai Guide team waits in the arrivals hall holding a sign with your name and rides the train or bus with you to the hotel front desk. From Kansai Airport (KIX) to an Osaka hotel it costs ${yen(precio('MR-04'), 'en')} per group of 1 to ${MAX} people; to Kyoto, Nara or Kobe, ${yen(precio('MR-05'), 'en')}.`],
      ['How much does the escort cost?', `Per group of 1 to ${MAX} people: station ⇄ hotel in the same city ${yen(precio('MR-01'), 'en')}; Itami or Kobe airport ⇄ hotel ${yen(precio('MR-02'), 'en')}; hotel to hotel between Osaka, Kyoto, Nara and Kobe ${yen(precio('MR-03'), 'en')}; Kansai Airport (KIX) ⇄ Osaka ${yen(precio('MR-04'), 'en')}; Kansai Airport (KIX) ⇄ Kyoto, Nara or Kobe ${yen(precio('MR-05'), 'en')}. In Tokyo: Haneda ${yen(precio('MR-06'), 'en')} and Narita ${yen(precio('MR-07'), 'en')}. Your train tickets are paid separately; the escort's own ticket is included.`],
      ['Is this a taxi or a private car transfer?', 'No. We have no vehicles and we do not drive. The escort travels with you on public transport (train, subway or limousine bus). If you prefer a taxi, we hail it and ride with you, and you pay the fare.'],
      ['What if my flight is delayed?', `We track the flight and arrive for the real landing time, at no extra cost. From landing, ${ESPERA_MIN} minutes of waiting are included for immigration and bags; after that it is ${yen(ESPERA_EXTRA, 'en')} per 30 minutes.`],
      ['Can I book for today or tomorrow?', 'Message us on WhatsApp with your flight, time and hotel. If someone is free nearby, we confirm right away. On short notice it is not always possible, so the earlier the better.'],
      ['Also from the hotel to the airport, or from one city to another?', 'Yes, at the same price. We meet you in the hotel lobby and go with you to the check-in counter, the bullet train platform or your next hotel in another city.'],
      ['Is there a round-trip discount?', `Yes. Two trips on the same journey (for example arrival and departure) cost ${yen(DTO_IDA_VUELTA, 'en')} less than booked separately, and three trips (arrival, change of city and departure) cost ${yen(DTO_PASE, 'en')} less. Kansai Airport ⇄ Osaka round trip: ${yen(IV - DTO_IDA_VUELTA, 'en')}.`],
      ['What if I arrive at night?', `Between 22:00 and 6:00 there is a ${yen(NOCHE, 'en')} surcharge. Once trains have stopped running, the trip is by taxi or night bus at your cost; we tell you the amount beforehand.`],
      ['Which languages?', 'The team speaks Spanish, English, Arabic, Russian, Turkish, French, Japanese and Indonesian. The language depends on who is free in your area that day; we confirm it when you book.'],
      ['How do I pay and cancel?', 'Cash in yen when you reach the hotel; only what has to be booked ahead (tickets, transport) is paid by Wise. Cancelling is free up to 72 hours before (7 days from 1 March to 30 April); with less notice, half the price is charged.'],
      ['Will the escort carry my bags?', 'They give you a hand on stairs, gates and elevators, but it is not a porter service: each traveler handles their own suitcase. With a lot of luggage, the easy way is to send it from the airport to the hotel by courier (takkyubin); we help you arrange it.'],
    ],
    finalH: 'Send us your flight and your hotel',
    final: 'Date, arrival time, hotel, how many people and how many bags. We reply with the fixed price and who will be waiting.',
    pequena: [
      `Prices in Japanese yen per group of 1 to ${MAX} people with one escort. More than ${MAX} people: a second escort.`,
      `Pick-up between 22:00 and 6:00: +${yen(NOCHE, 'en')}. Waiting beyond ${ESPERA_MIN} minutes after landing: ${yen(ESPERA_EXTRA, 'en')} per 30 minutes.`,
      'Travelers\' tickets, taxis and luggage delivery not included. Train times are approximate, from JR West and Nankai timetables.',
      'Subject to an escort being available. This is not passenger transport: no vehicles of our own are used.',
    ],
    alt: { kix: 'Kansai International Airport (KIX), an artificial island in Osaka Bay, seen from the air', tren: 'A shinkansen bullet train passing in front of Mount Fuji' },
    fotoPie: 'Tokyo to Kyoto by bullet train: we see you to your seat or make the trip with you.',
    enlaces: [['To Kyoto with kids and luggage', '/en/kansai-airport-to-kyoto-with-kids-and-luggage/'], ['Arriving late at night', '/en/arriving-late-at-night-kansai-airport/'], ['Elderly parents travelling alone', '/en/airport-assistance-japan-elderly-parents/'], ['Kansai Airport guide', '/en/kansai-airport/'], ['Tour prices', '/en/prices/'], ['Perks: eSIM and car with driver', '/en/perks/']],
    enlacesH: 'Keep reading', creditosH: 'Photos', actualizado: 'Updated',
  },
  ar: {
    title: 'مرافق من المطار إلى الفندق في اليابان بالقطار | Tony Kansai Guide',
    desc: `أحد أفراد فريقنا ينتظرك في صالة الوصول بلافتة تحمل اسمك ويرافقك بالقطار حتى باب الفندق، أو من الفندق إلى المطار. أوساكا وكيوتو ونارا وكوبي وطوكيو. ابتداءً من ${yen(DESDE, 'ar')} للمجموعة.`,
    kicker: 'المطار ⇄ الفندق ⇄ المحطة · بالمواصلات العامة',
    h1: 'شخص ينتظرك في المطار ويوصلك إلى الفندق بالقطار',
    sub: 'ليست جولة سياحية وليست سيارة بسائق. شخص من فريقنا ينتظرك في صالة الوصول بلافتة تحمل اسمك، يشتري معك التذاكر ويرافقك طوال الطريق حتى استقبال الفندق. والعكس كذلك: من الفندق إلى المطار، أو من مدينة إلى أخرى.',
    desde: 'ابتداءً من', porGrupo: `للمجموعة من شخص إلى ${MAX} أشخاص`,
    wa: 'اطلب مرافقًا عبر واتساب',
    waTexto: 'مرحبًا، أحتاج مرافقًا (Meet & Ride).\nالتاريخ والوقت:\nرقم الرحلة أو محطة الوصول:\nالفندق أو الوجهة:\nعدد الأشخاص والحقائب:\nاللغة:',
    mail: 'أو بالبريد',
    bandas: {
      como: ['HOW IT WORKS', 'كيف تتم الخدمة خطوة بخطوة'],
      precios: ['PRICE LIST', 'الأسعار حسب المسار'],
      packs: ['PACKS & OPTIONS', 'الذهاب والعودة وباقة الرحلة والإضافات'],
      incluye: ['WHAT YOU GET', 'ما يشمله السعر وما لا يشمله'],
      quien: ['MADE FOR', 'لمن هذه الخدمة'],
      cerca: ['NEAREST GUIDE', 'نرسل الأقرب إليك'],
      faq: ['Q & A', 'أسئلة شائعة'],
    },
    pasos: [
      ['ننتظرك في صالة الوصول', 'بلافتة تحمل اسمك عند الخروج من الجمارك. نتابع رحلتك: إن تأخرت ننتظر دون رسوم إضافية.', 'هنا!'],
      ['التذاكر وبطاقة IC', 'نشتري معك بطاقة ICOCA أو تذكرة القطار المناسب (هاروكا أو رابيت أو حافلة الليموزين). وعند الحاجة: الصراف الآلي وتبديل العملة وشريحة الهاتف.', 'بيب!'],
      ['نركب معك القطار', 'الرصيف الصحيح والعربة الصحيحة والتبديل بين الخطوط والمصاعد للحقائب. عليك فقط أن تتبع مرافقك.', 'تشك تشك'],
      ['حتى استقبال الفندق', 'ندخل معك ونساعدك في تسجيل الدخول باليابانية. وإن لم تكن الغرفة جاهزة نترك الحقائب في أمانات الفندق.', 'تم الدخول!'],
    ],
    reves: 'والاتجاه المعاكس بالطريقة نفسها: نلتقيك في بهو الفندق في الوقت الذي نحسبه لرحلتك أو لقطار الشينكانسن، ونرافقك حتى مكتب تسجيل الأمتعة أو الرصيف.',
    grupos: { kansai: 'كانساي: أوساكا وكيوتو ونارا وكوبي', tokio: 'طوكيو (عند الطلب)' },
    trayectos: {
      'MR-01': ['المحطة ⇄ الفندق', 'في المدينة نفسها: شين أوساكا، أوساكا/أوميدا، نامبا، كيوتو، سانّوميا…', 'حتى ساعة'],
      'MR-02': ['مطار إيتامي أو كوبي ⇄ الفندق', 'فندق في أوساكا أو كوبي. رحلات داخلية.', 'نحو 30-45 دقيقة'],
      'MR-03': ['من فندق إلى فندق بين المدن', 'أوساكا ⇄ كيوتو أو نارا أو كوبي، مع كل الحقائب.', 'نحو 30-60 دقيقة بالقطار'],
      'MR-04': ['مطار كانساي (KIX) ⇄ أوساكا', 'فندق في نامبا، أوميدا، شين أوساكا، تينّوجي…', 'القطار: 34-50 دقيقة'],
      'MR-05': ['مطار كانساي (KIX) ⇄ كيوتو أو نارا أو كوبي', 'كيوتو بقطار هاروكا المباشر؛ نارا وكوبي بتبديل واحد أو بحافلة الليموزين.', 'القطار إلى كيوتو: ساعة و20 دقيقة'],
      'MR-06': ['مطار هانيدا ⇄ فندق في طوكيو', 'وسط طوكيو: شينجوكو، شيبويا، غينزا، أساكوسا، أوينو…', 'نحو 30-45 دقيقة'],
      'MR-07': ['مطار ناريتا ⇄ فندق في طوكيو', 'وسط طوكيو، بقطار ناريتا إكسبرس أو سكايلاينر.', 'نحو ساعة'],
    },
    notaPrecio: `السعر للمجموعة لا للشخص: من شخص إلى ${MAX} مسافرين مع مرافق واحد. المدة هي مدة القطار فقط، دون احتساب الخروج من المطار أو المشي إلى الفندق. مسار آخر أو مدينة أخرى؟ اسألنا.`,
    packs: [
      ['ذهاب وعودة', 'الوصول والمغادرة في الرحلة نفسها: ننتظرك في اليوم الأول ونوصلك إلى المطار في اليوم الأخير.', `−${yen(DTO_IDA_VUELTA, 'ar')}`, `مثال: مطار كانساي ⇄ أوساكا، المساران معًا ${yen(IV - DTO_IDA_VUELTA, 'ar')} بدلًا من ${yen(IV, 'ar')}.`],
      ['باقة الرحلة', 'ثلاثة مسارات: الوصول، والانتقال بين المدن مع الحقائب، والمغادرة. الرحلة كلها بمرافق.', `−${yen(DTO_PASE, 'ar')}`, `مثال: كانساي ← أوساكا، أوساكا ← كيوتو، كيوتو ← كانساي: ${yen(PASE - DTO_PASE, 'ar')} بدلًا من ${yen(PASE, 'ar')}.`],
      ['الساعة الأولى في اليابان', 'ساعة إضافية بعد تسجيل الدخول: الصراف الآلي، شريحة الهاتف، أول تسوق من الكونبيني، محطة فندقك، وكيف تتنقل غدًا بمفردك.', `+${yen(PRIMERA_HORA, 'ar')}`, 'تُضاف إلى أي مسار وصول.'],
    ],
    packsTour: ['وفي اليوم التالي؟ مرشد من الفريق يعرّفك على المدينة في جولة خاصة لمجموعتك فقط.', 'الجولات وأسعارها', '/ar/prices/'],
    siH: 'يشمله السعر', noH: 'لا يشمله السعر',
    si: [
      'مرافق يتحدث لغتك من الباب إلى الباب',
      'مواصلات المرافق ذهابًا وعودة: لا تدفع تذكرته',
      `انتظار حتى ${ESPERA_MIN} دقيقة من لحظة هبوط الطائرة`,
      'متابعة الرحلة: لا رسوم إن تأخر الوصول',
      'مساعدة في التذاكر وبطاقة IC والصراف الآلي وشريحة الهاتف وتسجيل الدخول',
      'مساعدة في الحقائب عند السلالم والبوابات والمصاعد',
    ],
    no: [
      'تذاكرك في القطار أو المترو أو الحافلة (نخبرك بالمبلغ مسبقًا)',
      'سيارة الأجرة إن فضّلتها: نوقفها ونركب معك، والأجرة عليك',
      'سيارة خاصة بسائق: لا نملك مركبات',
      'الجولة السياحية: هذه مرافقة في التنقل وليست جولة',
      'إرسال الحقائب إلى الفندق (تاكّيوبين): نساعدك في إتمامه عند المكتب',
    ],
    cifras: [[yen(DESDE, 'ar'), 'أقصر مسار، للمجموعة'], [`${ESPERA_MIN} دقيقة`, 'انتظار مشمول'], [`1-${MAX}`, 'أشخاص بالسعر نفسه'], ['8', 'لغات في الفريق']],
    quien: [
      ['أول زيارة لليابان', 'تصل متعبًا بعد رحلة طويلة واللافتات باليابانية. أول تنقل هو الأصعب.'],
      ['العائلات مع الأطفال', 'عربة أطفال وحقائب وأطفال متعبون. من يعرف مكان كل مصعد يغيّر تجربة الوصول.'],
      ['كبار السن', 'وتيرة هادئة، دون سلالم ما وُجد بديل، ودون ضياع عند تبديل القطار.'],
      ['الوصول ليلًا أو منفردًا', 'مرافقة حتى باب الفندق، دون البحث عن مخرج المحطة الصحيح في الظلام.'],
      ['حقائب كثيرة', 'نساعدك في إرسال الحقائب الكبيرة إلى الفندق من المطار نفسه لتسافر خفيفًا.'],
      ['العائلات المسلمة', 'في كانساي: مرافقة امرأة عند الطلب، والمرور بمصلى المطار قبل الانطلاق.'],
    ],
    cercaP: 'نحن عدة مرشدين نسكن في أوساكا وكيوتو وكوبي ونارا وطوكيو. يذهب إلى كل مسار من يسكن أقرب إلى مطارك أو محطتك أو فندقك: نقضي وقتًا أقل وندفع أجرة قطار أقل للوصول، ولهذا يبقى السعر منخفضًا.',
    cercaCols: ['المنطقة', 'المطارات والمحطات', 'اللغات'],
    cercaFilas: [
      ['أوساكا · كيوتو · نارا · كوبي', 'كانساي (KIX)، إيتامي، كوبي، شين أوساكا، كيوتو', 'العربية، الإنجليزية، الإسبانية، الروسية، التركية، اليابانية'],
      ['طوكيو', 'هانيدا، ناريتا، محطة طوكيو', 'العربية، الفرنسية، الإنجليزية'],
    ],
    cercaNota: 'اللغة تعتمد على المتاح في ذلك اليوم: أخبرنا بلغتك عند المراسلة ونؤكد لك من سيأتي.',
    faq: [
      ['هل يوجد من يستقبلني في مطار كانساي ويوصلني إلى الفندق؟', `نعم. أحد أفراد فريق Tony Kansai Guide ينتظرك في صالة الوصول بلافتة تحمل اسمك ويرافقك بالقطار أو الحافلة حتى استقبال الفندق. من مطار كانساي (KIX) إلى فندق في أوساكا ${yen(precio('MR-04'), 'ar')} للمجموعة من شخص إلى ${MAX} أشخاص، وإلى كيوتو أو نارا أو كوبي ${yen(precio('MR-05'), 'ar')}.`],
      ['كم تكلفة المرافق؟', `للمجموعة من شخص إلى ${MAX} أشخاص: المحطة ⇄ الفندق في المدينة نفسها ${yen(precio('MR-01'), 'ar')}؛ مطار إيتامي أو كوبي ⇄ الفندق ${yen(precio('MR-02'), 'ar')}؛ من فندق إلى فندق بين أوساكا وكيوتو ونارا وكوبي ${yen(precio('MR-03'), 'ar')}؛ مطار كانساي (KIX) ⇄ أوساكا ${yen(precio('MR-04'), 'ar')}؛ مطار كانساي (KIX) ⇄ كيوتو أو نارا أو كوبي ${yen(precio('MR-05'), 'ar')}. في طوكيو: هانيدا ${yen(precio('MR-06'), 'ar')} وناريتا ${yen(precio('MR-07'), 'ar')}. تذاكرك تُدفع منفصلة، وتذكرة المرافق مشمولة.`],
      ['هل هي سيارة أجرة أو توصيل خاص بالسيارة؟', 'لا. لا نملك مركبات ولا نقود. المرافق يتنقل معك بالمواصلات العامة (القطار أو المترو أو حافلة الليموزين). وإن فضّلت سيارة الأجرة نوقفها ونركب معك، والأجرة عليك.'],
      ['ماذا لو تأخرت رحلتي؟', `نتابع الرحلة ونحضر في وقت الهبوط الفعلي دون رسوم. من لحظة الهبوط يشمل السعر ${ESPERA_MIN} دقيقة انتظار للجوازات والحقائب، وبعدها ${yen(ESPERA_EXTRA, 'ar')} لكل 30 دقيقة.`],
      ['هل أستطيع الطلب لليوم أو للغد؟', 'راسلنا على واتساب برقم الرحلة والوقت والفندق. إن كان أحدنا متاحًا بالقرب منك نؤكد فورًا. مع ضيق الوقت لا يكون ذلك ممكنًا دائمًا، فكلما بكّرت كان أفضل.'],
      ['وهل تشمل الخدمة من الفندق إلى المطار أو من مدينة إلى أخرى؟', 'نعم وبالسعر نفسه. نلتقيك في بهو الفندق ونرافقك حتى مكتب تسجيل الأمتعة أو رصيف الشينكانسن أو فندقك التالي في مدينة أخرى.'],
      ['هل يوجد خصم للذهاب والعودة؟', `نعم. مساران في الرحلة نفسها (مثل الوصول والمغادرة) أقل بـ ${yen(DTO_IDA_VUELTA, 'ar')} من حجزهما منفصلين، وثلاثة مسارات (الوصول والانتقال بين المدن والمغادرة) أقل بـ ${yen(DTO_PASE, 'ar')}. مطار كانساي ⇄ أوساكا ذهابًا وعودة: ${yen(IV - DTO_IDA_VUELTA, 'ar')}.`],
      ['وماذا لو وصلت ليلًا؟', `بين الساعة 22:00 و6:00 تُضاف ${yen(NOCHE, 'ar')}. وبعد توقف القطارات يكون التنقل بسيارة الأجرة أو الحافلة الليلية على حسابك، ونخبرك بالتكلفة مسبقًا.`],
      ['بأي لغات؟', 'يتحدث الفريق العربية والإنجليزية والإسبانية والروسية والتركية والفرنسية واليابانية والإندونيسية. اللغة تعتمد على المتاح في منطقتك ذلك اليوم، ونؤكدها عند الحجز.'],
      ['كيف أدفع وكيف ألغي؟', 'نقدًا بالين عند الوصول إلى الفندق؛ وعبر Wise فقط ما يلزم حجزه مسبقاً (تذاكر، مواصلات). الإلغاء مجاني حتى 72 ساعة قبل الموعد (7 أيام من 1 مارس إلى 30 أبريل)، وبعد ذلك يُحتسب نصف السعر.'],
      ['هل يحمل المرافق حقائبي؟', 'يساعدك عند السلالم والبوابات والمصاعد، لكنها ليست خدمة حمّال: كل مسافر يحمل حقيبته. ومع كثرة الحقائب، الأسهل إرسالها من المطار إلى الفندق بخدمة التوصيل (تاكّيوبين)، ونساعدك في ذلك.'],
    ],
    finalH: 'أرسل لنا رحلتك وفندقك',
    final: 'التاريخ ووقت الوصول والفندق وعدد الأشخاص والحقائب. نرد عليك بالسعر النهائي وباسم من سينتظرك.',
    pequena: [
      `الأسعار بالين الياباني للمجموعة من شخص إلى ${MAX} أشخاص مع مرافق واحد. أكثر من ${MAX} أشخاص: مرافق ثانٍ.`,
      `الاستقبال بين 22:00 و6:00: +${yen(NOCHE, 'ar')}. الانتظار بعد ${ESPERA_MIN} دقيقة من الهبوط: ${yen(ESPERA_EXTRA, 'ar')} لكل 30 دقيقة.`,
      'تذاكر المسافرين وسيارات الأجرة وإرسال الحقائب غير مشمولة. مدد القطار تقريبية حسب جداول JR West ونانكاي.',
      'الخدمة حسب توفر مرافق. ليست خدمة نقل ركاب: لا تُستخدم مركبات خاصة بنا.',
    ],
    alt: { kix: 'مطار كانساي الدولي (KIX)، جزيرة اصطناعية في خليج أوساكا، من الجو', tren: 'قطار شينكانسن يمر أمام جبل فوجي' },
    fotoPie: 'من طوكيو إلى كيوتو بالشينكانسن: نوصلك إلى مقعدك أو نسافر معك.',
    enlaces: [['جولة قصيرة في كيوتو', '/ar/kyoto-private-guide-2-hours/'], ['أسعار الجولات', '/ar/prices/'], ['مزايا: شريحة eSIM وسيارة بسائق', '/ar/perks/']],
    enlacesH: 'للمزيد', creditosH: 'الصور', actualizado: 'آخر تحديث',
  },
}

Object.assign(T, idiomasExtra({ yen, precio, DESDE, NOCHE, ESPERA_MIN, ESPERA_EXTRA, MAX, DTO_IDA_VUELTA, DTO_PASE, PRIMERA_HORA, IV, PASE }))

export const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`

// ── Dibujos (trazo de tinta, un amarillo y un azul): uno por paso ──
const DIBUJOS = [
  // 1 · Llegadas: persona con el cartel del nombre
  `<svg viewBox="0 0 160 110" aria-hidden="true"><g fill="none" stroke="#111418" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="46" cy="30" r="12" fill="#fff"/><path d="M26 98V70c0-12 9-20 20-20s20 8 20 20v28" fill="#1296DB"/><path d="M62 66l18-6" /><rect x="78" y="26" width="64" height="42" rx="4" fill="#FFD400"/><path d="M90 40h40M90 52h26"/><path d="M110 68v30"/><path d="M12 98h136"/></g></svg>`,
  // 2 · Torno y tarjeta IC
  `<svg viewBox="0 0 160 110" aria-hidden="true"><g fill="none" stroke="#111418" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 98V52c0-6 4-10 10-10h30c6 0 10 4 10 10v46z" fill="#fff"/><rect x="34" y="50" width="30" height="14" rx="3" fill="#1296DB"/><path d="M74 78h26l6 20"/><rect x="92" y="18" width="46" height="30" rx="5" fill="#FFD400" transform="rotate(-14 115 33)"/><path d="M103 40l22-6" /><path d="M70 30c-6 4-6 12 0 16M60 24c-10 7-10 21 0 28"/><path d="M12 98h136"/></g></svg>`,
  // 3 · Tren de frente y maleta
  `<svg viewBox="0 0 160 110" aria-hidden="true"><g fill="none" stroke="#111418" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 86V34c0-10 8-18 18-18h36c10 0 18 8 18 18v52z" fill="#1296DB"/><path d="M32 40c0-6 4-10 10-10h32c6 0 10 4 10 10v16H32z" fill="#fff"/><circle cx="36" cy="72" r="4" fill="#FFD400"/><circle cx="80" cy="72" r="4" fill="#FFD400"/><path d="M50 72h16"/><path d="M30 86l-8 12M86 86l8 12"/><rect x="112" y="54" width="28" height="38" rx="5" fill="#FFD400"/><path d="M120 54V42h12v12M120 66v14M132 66v14"/><path d="M12 98h136"/></g></svg>`,
  // 4 · Puerta del hotel
  `<svg viewBox="0 0 160 110" aria-hidden="true"><g fill="none" stroke="#111418" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M28 98V22h70v76" fill="#fff"/><path d="M40 36h10M58 36h10M76 36h10M40 50h10M58 50h10M76 50h10"/><path d="M50 98V70c0-4 3-7 7-7h12c4 0 7 3 7 7v28" fill="#1296DB"/><path d="M63 63v35"/><path d="M20 22h86"/><circle cx="124" cy="52" r="18" fill="#FFD400"/><path d="M115 52l7 7 12-14"/><path d="M12 98h136"/></g></svg>`,
]

export const CSS = `
@font-face{font-family:'Geist TK';src:url(/v7/letra/geist-latin.woff2) format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:'Oswald TK';src:url(/v9/letra/oswald-latin.woff2) format('woff2');font-weight:200 700;font-display:swap}
:root{--am:#FFD400;--tinta:#111418;--cielo:#0B7FC0;--papel:#fff;--gris:#F2F3EF;--tenue:#4b5560;--linea:rgba(17,20,24,.18);--f:'Geist TK',system-ui,-apple-system,'Segoe UI',sans-serif;--rot:'Oswald TK','Arial Narrow','Helvetica Neue',Impact,sans-serif}
[dir=rtl]{--f:-apple-system,'SF Arabic','Geeza Pro','Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--papel);color:var(--tinta);font-family:var(--f);font-size:17px;line-height:1.55}
.mr h1,.mr h2,.mr h3,.mr p,.mr ul,.mr ol,.mr figure{margin:0}.mr ul,.mr ol{padding:0;list-style:none}
.mr a{color:inherit}.mr img,.mr svg{display:block;max-width:100%}.mr img{height:auto}
.mr .an,.mr-cab-ar .an,.mr-pie-ar .an{width:min(1120px,100% - 40px);margin-inline:auto}
.mr h2,.mr h3{text-wrap:balance}.mr p{text-wrap:pretty}
/* Portada: foto a sangre, rótulo de logotipo y el precio a la vista */
.mr-portada{position:relative;min-height:min(86svh,820px);display:grid;align-items:end;color:#fff;background:#0a2c47;isolation:isolate;overflow:hidden}
.mr-portada picture,.mr-portada img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.mr-portada::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(6,28,48,.5) 0%,rgba(6,28,48,.2) 34%,rgba(6,24,40,.86) 78%,rgba(6,24,40,.95) 100%)}
.mr-portada .an{padding-block:72px 44px}
.mr-kicker{font-size:.8rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
[dir=rtl] .mr-kicker{letter-spacing:0}
.mr .mr-rotulo{font-family:var(--rot);font-weight:700;font-style:italic;text-transform:uppercase;line-height:.86;letter-spacing:-.01em;font-size:clamp(4.4rem,17vw,12.5rem);margin:.1em 0 .16em;direction:ltr;text-align:start}
.mr-portada .mr-logo{position:static;object-fit:contain;display:block;width:clamp(96px,11vw,150px);height:auto;margin:.6em 0 0}
[dir=rtl] .mr-rotulo{text-align:end;padding-inline-start:.08em}
.mr-portada h1{font-size:clamp(1.5rem,3.4vw,2.5rem);line-height:1.15;font-weight:650;letter-spacing:-.02em;max-width:26ch}
[dir=rtl] .mr-portada h1{letter-spacing:0;line-height:1.4}
.mr-sub{margin-top:14px!important;max-width:62ch;font-size:1.05rem;color:rgba(255,255,255,.9)}
.mr-compra{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px;margin-top:28px}
.mr-desde{display:flex;flex-direction:column;line-height:1.1}
.mr-desde small{font-size:.8rem;opacity:.85}
.mr-desde b{font-family:var(--rot);font-weight:700;font-size:clamp(2.6rem,6vw,4rem);font-variant-numeric:tabular-nums;letter-spacing:-.01em;direction:ltr}
.mr-btn{display:inline-flex;align-items:center;gap:10px;min-height:54px;padding:14px 24px;border-radius:999px;background:var(--am);color:var(--tinta)!important;font-weight:700;text-decoration:none;border:2px solid var(--tinta);transition:transform .15s ease,box-shadow .15s ease;box-shadow:0 4px 0 var(--tinta)}
.mr-btn:hover{transform:translateY(-2px);box-shadow:0 6px 0 var(--tinta)}.mr-btn:active{transform:translateY(2px);box-shadow:0 2px 0 var(--tinta)}
.mr-btn:focus-visible,.mr a:focus-visible{outline:3px solid var(--cielo);outline-offset:3px}
.mr-correo{font-size:.92rem;color:rgba(255,255,255,.88)}
/* Banda de color: pastilla con el número de página + rótulo inglés + subtítulo local */
.mr-banda{position:sticky;top:var(--cab,0px);z-index:5;background:var(--am);color:var(--tinta);border-block:2px solid var(--tinta)}
.mr-banda.azul{background:var(--cielo);color:#fff}
.mr-banda .an{display:flex;align-items:center;gap:14px;padding-block:10px;min-height:56px}
.mr-pag{flex:none;font:700 .78rem/1 var(--f);font-variant-numeric:tabular-nums;background:var(--tinta);color:#fff;border-radius:999px;padding:7px 10px;direction:ltr}
.mr-banda.azul .mr-pag{background:#fff;color:var(--tinta)}
.mr-en{font-family:var(--rot);font-weight:700;font-style:italic;text-transform:uppercase;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1;white-space:nowrap;direction:ltr}
.mr-banda h2{font-size:clamp(.9rem,1.8vw,1.05rem);font-weight:600;line-height:1.25}
.mr-sec{padding-block:44px 64px}.mr-sec.gris{background:var(--gris)}
/* Pasos: línea de metro con cuatro paradas */
.mr-pasos{display:grid;gap:22px;grid-template-columns:repeat(4,1fr);position:relative;counter-reset:paso}
.mr-pasos::before{content:'';position:absolute;inset-inline:0;top:17px;height:8px;border-radius:8px;background:var(--tinta)}
.mr-tren{position:absolute;top:8px;inset-inline-start:0;width:46px;height:26px;border-radius:13px 13px 6px 6px;background:var(--am);border:3px solid var(--tinta);z-index:2}
.mr-paso{position:relative;padding-top:54px;counter-increment:paso}
.mr-paso::before{content:counter(paso);position:absolute;top:0;inset-inline-start:calc(50% - 21px);width:42px;height:42px;border-radius:50%;background:#fff;border:4px solid var(--tinta);display:grid;place-items:center;font:700 1.05rem/1 var(--f);z-index:1}
.mr-ficha{height:100%;border:2px solid var(--tinta);border-radius:14px;background:#fff;overflow:hidden;display:flex;flex-direction:column}
.mr-ficha h3{background:var(--tinta);color:#fff;font-size:1rem;font-weight:650;padding:11px 14px;line-height:1.25}
.mr-dib{position:relative;background:var(--gris);padding:14px 14px 0;border-bottom:2px solid var(--tinta)}
.mr-dib svg{width:100%;height:auto}
.mr-boca{position:absolute;top:10px;inset-inline-end:10px;background:#fff;border:2.5px solid var(--tinta);border-radius:999px;padding:4px 12px;font-weight:800;font-size:.86rem;transform:rotate(-5deg);white-space:nowrap}
[dir=rtl] .mr-boca{transform:rotate(5deg)}
.mr-ficha p{padding:14px;font-size:.96rem;color:#232a31}
.mr-reves{margin-top:26px!important;border:2px solid var(--tinta);border-inline-start-width:10px;border-radius:10px;padding:16px 18px;background:#fff;max-width:78ch}
/* Lista de precios: ficha de catálogo con código, trayecto y precio */
.mr-grupo{font-family:var(--rot);font-weight:700;font-style:italic;text-transform:uppercase;font-size:1.3rem;margin:34px 0 14px!important;display:flex;align-items:center;gap:12px}
[dir=rtl] .mr-grupo{font-family:var(--f);font-style:normal;font-weight:800}
.mr-grupo::after{content:'';flex:1;height:2px;background:var(--tinta)}
.mr-grupo:first-child{margin-top:0!important}
.mr-lista{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(310px,1fr))}
.mr-pieza{display:flex;flex-direction:column;gap:8px;border:2px solid var(--tinta);border-radius:14px;padding:16px 18px;background:#fff}
.mr-fila{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-top:auto}
.mr-cod{align-self:flex-start;font:700 .74rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--am);border:1.5px solid var(--tinta);border-radius:6px;padding:5px 8px;direction:ltr}
.mr-pieza h3{font-size:1.12rem;line-height:1.25;font-weight:700}
.mr-pieza p{font-size:.92rem;color:var(--tenue)}
.mr-pieza .t{display:block;margin-top:6px;color:var(--tinta);font-weight:600;font-size:.86rem}
.mr-precio{font-family:var(--rot);font-weight:700;font-size:2.3rem;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;direction:ltr}
.mr-nota{margin-top:20px!important;font-size:.92rem;color:var(--tenue);max-width:80ch}
/* Packs y extras */
.mr-packs{display:grid;gap:14px;grid-template-columns:repeat(3,1fr)}
.mr-pack{display:flex;flex-direction:column;border:2px solid var(--tinta);border-radius:14px;background:#fff;overflow:hidden}
.mr-pack h3{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:12px 16px;background:var(--am);border-bottom:2px solid var(--tinta);font-size:1.05rem;font-weight:700}
.mr-pack h3 b{font-family:var(--rot);font-weight:700;font-size:1.7rem;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;direction:ltr}
.mr-pack p{padding:14px 16px 0;font-size:.96rem}
.mr-pack .ej{margin-top:auto!important;padding:12px 16px 14px;font-size:.88rem;color:var(--tenue)}
.mr-mas{margin-top:22px!important;font-size:1.02rem}.mr-mas a{font-weight:700}
/* Qué entra y qué no */
.mr-dos{display:grid;gap:18px;grid-template-columns:1fr 1fr}
.mr-caja{border:2px solid var(--tinta);border-radius:14px;overflow:hidden;background:#fff}
.mr-caja h3{padding:11px 16px;font-size:1rem;font-weight:700;background:var(--am);border-bottom:2px solid var(--tinta)}
.mr-caja.no h3{background:var(--gris)}
.mr-caja li{display:flex;gap:12px;padding:11px 16px;border-top:1px solid var(--linea);font-size:.97rem}
.mr-caja li:first-child{border-top:0}
.mr-caja li::before{content:'';flex:none;width:20px;height:20px;margin-top:2px;border-radius:50%;background:var(--tinta) center/12px no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.4 2.4 4.6-5' fill='none' stroke='%23FFD400' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
.mr-caja.no li::before{background:#fff center/10px no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M3 3l6 6M9 3l-6 6' fill='none' stroke='%23111418' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E");border:1.5px solid var(--tinta)}
/* Cifras gigantes */
.mr .mr-cifras{display:grid;grid-template-columns:repeat(4,1fr);border:2px solid var(--tinta);border-radius:14px;margin-top:22px;background:#fff;overflow:hidden}
.mr-cifras li{padding:18px 16px;border-inline-start:2px solid var(--tinta)}
.mr-cifras li:first-child{border-inline-start:0}
.mr-cifras b{display:block;font-family:var(--rot);font-weight:700;font-size:clamp(2.2rem,5vw,3.6rem);line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}
.mr-cifras span{display:block;margin-top:8px;font-size:.88rem;color:var(--tenue);line-height:1.3}
/* Para quién */
.mr-quien{display:grid;gap:14px;grid-template-columns:repeat(3,1fr)}
.mr-quien li{border:2px solid var(--tinta);border-radius:14px;background:#fff;overflow:hidden}
.mr-quien h3{font-size:1rem;font-weight:700;padding:10px 14px;background:var(--cielo);color:#fff}
.mr-quien li:nth-child(even) h3{background:var(--am);color:var(--tinta)}
.mr-quien p{padding:12px 14px 14px;font-size:.95rem}
/* Va quien está más cerca */
.mr-cerca{display:grid;gap:26px;grid-template-columns:1.05fr 1fr;align-items:start}
.mr-cerca>div>p{font-size:1.08rem;max-width:56ch}
.mr-foto{border:2px solid var(--tinta);border-radius:14px;overflow:hidden;background:var(--gris)}
.mr-foto img{width:100%;aspect-ratio:3/2;object-fit:cover}
.mr-foto figcaption{padding:10px 14px;font-size:.88rem;border-top:2px solid var(--tinta);background:#fff}
.mr-tabla{overflow-x:auto;margin-top:20px;border:2px solid var(--tinta);border-radius:14px;background:#fff}
.mr-tabla table{width:100%;border-collapse:collapse;font-size:.93rem}
.mr-tabla th,.mr-tabla td{padding:11px 14px;text-align:start;vertical-align:top;border-top:1px solid var(--linea)}
.mr-tabla thead th{border-top:0;background:var(--tinta);color:#fff;font-weight:600;font-size:.82rem}
.mr-tabla tbody th{font-weight:700}
/* Preguntas */
.mr-faq{max-width:860px}
.mr-faq details{border-bottom:2px solid var(--tinta)}
.mr-faq details:first-child{border-top:2px solid var(--tinta)}
.mr-faq summary{cursor:pointer;list-style:none;display:flex;gap:14px;align-items:flex-start;padding:16px 2px;font-weight:700;font-size:1.04rem}
.mr-faq summary::-webkit-details-marker{display:none}
.mr-faq summary::before{content:'Q';flex:none;width:28px;height:28px;border-radius:50%;background:var(--am);border:2px solid var(--tinta);display:grid;place-items:center;font:700 .86rem/1 var(--f)}
.mr-faq details p{padding:0 2px 18px 44px;max-width:72ch}
[dir=rtl] .mr-faq details p{padding:0 44px 18px 2px}
/* Cierre */
.mr-final{background:var(--am);border-block:2px solid var(--tinta);padding-block:56px}
.mr-final h2{font-size:clamp(1.9rem,5vw,3.2rem);line-height:1.05;font-weight:800;letter-spacing:-.02em}
[dir=rtl] .mr-final h2{letter-spacing:0;line-height:1.35}
.mr-final p{margin-top:12px!important;max-width:58ch;font-size:1.08rem}
.mr-final .mr-btn{margin-top:24px;background:var(--tinta);color:#fff!important;box-shadow:0 4px 0 rgba(17,20,24,.35)}
.mr-final .mr-correo{color:var(--tinta);display:inline-block;margin-inline-start:16px}
.mr-letra{padding-block:26px 34px;font-size:.78rem;line-height:1.5;color:var(--tenue)}
.mr-letra li{margin-top:4px;padding-inline-start:14px;position:relative}
.mr-letra li::before{content:'※';position:absolute;inset-inline-start:0}
.mr-letra nav{margin-top:14px;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.9rem;color:var(--tinta)}
.mr-letra nav b{font-weight:700}
.mr-fijo{position:fixed;inset-inline:0;bottom:0;z-index:20;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.94);backdrop-filter:blur(8px);border-top:2px solid var(--tinta);display:none}
.mr-fijo .mr-btn{width:100%;justify-content:center;min-height:50px;box-shadow:none}
/* Cabecera y pie sencillos de la versión árabe */
.mr-cab-ar{position:sticky;top:0;z-index:30;background:rgba(255,255,255,.94);backdrop-filter:blur(8px);border-bottom:2px solid var(--tinta)}
.mr-cab-ar .an{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:54px}
.mr-cab-ar a{text-decoration:none;font-weight:700;color:var(--tinta)}.mr-cab-ar nav{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:2px 12px;font-size:.86rem;font-weight:500}
.mr-pie-ar{background:var(--tinta);color:#fff;padding-block:28px 96px;font-size:.9rem}
.mr-pie-ar p{margin:0 0 8px}.mr-pie-ar a{color:#fff}
/* Entrada al hacer scroll: solo con JS y sin «reducir movimiento» */
.mr-js [data-ver]{opacity:0;transform:translateY(18px);transition:opacity .5s ease,transform .5s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0)*70ms)}
.mr-js [data-ver].visto{opacity:1;transform:none}
@supports (animation-timeline:view()){
  @media (prefers-reduced-motion:no-preference){
    .mr-tren{animation:mr-tren linear both;animation-timeline:view();animation-range:entry 30% cover 62%}
    @keyframes mr-tren{from{inset-inline-start:0}to{inset-inline-start:calc(100% - 46px)}}
  }
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.mr-js [data-ver]{opacity:1;transform:none;transition:none}.mr-btn{transition:none}}
@media (max-width:900px){
  .mr-pasos{grid-template-columns:1fr 1fr}.mr-pasos::before,.mr-tren{display:none}
  .mr-paso{padding-top:0}.mr-paso::before{top:-16px;inset-inline-start:auto;inset-inline-end:-8px;z-index:3;background:var(--am)}
  .mr-dib svg{width:auto;max-height:150px;margin-inline:auto}
  .mr-quien{grid-template-columns:1fr 1fr}.mr-cerca{grid-template-columns:1fr}.mr-packs{grid-template-columns:1fr}
  .mr-cifras{grid-template-columns:1fr 1fr}.mr-cifras li:nth-child(3){border-inline-start:0}.mr-cifras li:nth-child(n+3){border-top:2px solid var(--tinta)}
}
@media (max-width:640px){
  body{font-size:16px}
  .mr .an,.mr-cab-ar .an,.mr-pie-ar .an{width:min(1120px,100% - 32px)}
  .mr-portada{min-height:auto}.mr-portada .an{padding-block:56px 30px}
  .mr-pasos,.mr-dos,.mr-quien,.mr-packs{grid-template-columns:1fr}.mr-pasos{gap:30px}
  .mr-lista{grid-template-columns:1fr}
  .mr-banda .an{gap:10px;flex-wrap:wrap;row-gap:2px}.mr-banda h2{flex-basis:100%}
  .mr-sec{padding-block:34px 48px}
  .mr-fijo{display:block}.pie-tk.pie-tk.pie-tk{padding-bottom:calc(128px + env(safe-area-inset-bottom))}.mr-letra{padding-bottom:96px}
  .mr-final .mr-correo{display:block;margin:14px 0 0}
}
`

// Entrada escalonada y altura real de la cabecera (para que las bandas se peguen debajo).
export const JS = `(()=>{var d=document,r=d.documentElement,c=d.querySelector('.cab-es,.cab-en,.mr-cab-ar');
function a(){c&&r.style.setProperty('--cab',c.offsetHeight+'px')}a();addEventListener('resize',a);
if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
r.classList.add('mr-js');var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('visto');o.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('[data-ver]').forEach(function(n){o.observe(n)})})()`

function jsonLd(lang, t) {
  const url = BASE + RUTAS_ACOMPANANTE[lang]
  const negocio = { '@id': `${BASE}/#negocio` }
  const en = T.en
  const lugar = (n, tipo = 'City') => ({ '@type': tipo, name: n, containedInPlace: { '@type': 'Country', name: 'Japan' } })
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url + '#pagina', url, name: t.title, description: t.desc, inLanguage: lang, dateModified: MODIFICADO, about: { '@id': url + '#servicio' }, isPartOf: { '@id': `${BASE}/#web` } },
    { '@type': 'Service', '@id': url + '#servicio', name: `Meet & Ride: ${t.h1}`, alternateName: ['Meet & Ride', 'Airport meet and greet with public transport escort', 'Acompañante aeropuerto-hotel', 'مرافق من المطار إلى الفندق'], description: t.desc,
      serviceType: 'Airport meet and greet and escorted transfer by public transport', provider: negocio, url,
      areaServed: [...['Osaka', 'Kyoto', 'Nara', 'Kobe', 'Tokyo'].map((n) => lugar(n)), ...['Kansai International Airport (KIX)', 'Osaka Itami Airport (ITM)', 'Kobe Airport (UKB)', 'Tokyo Haneda Airport (HND)', 'Narita International Airport (NRT)'].map((n) => lugar(n, 'Airport'))],
      availableLanguage: ['es', 'en', 'ar', 'ru', 'tr', 'fr', 'ja', 'id'],
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://wa.me/${WA}`, name: 'WhatsApp' },
      offers: TARIFAS.map((x) => ({ '@type': 'Offer', name: `${x.id} · ${en.trayectos[x.id][0]}`, description: `${t.trayectos[x.id][0]}. ${t.trayectos[x.id][1]}`, price: x.yenes, priceCurrency: 'JPY', availability: 'https://schema.org/InStock', url: url + '#precios', eligibleQuantity: { '@type': 'QuantitativeValue', minValue: 1, maxValue: MAX, unitText: 'people per group' }, offeredBy: negocio })) },
    { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: lang, mainEntity: t.faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${lang}/` }, { '@type': 'ListItem', position: 2, name: 'Meet & Ride', item: url }] },
  ] }
}

function banda(n, [en, local], azul = false) {
  return `<div class="mr-banda${azul ? ' azul' : ''}"><div class="an"><span class="mr-pag">P.${String(n).padStart(2, '0')}</span><span class="mr-en" aria-hidden="true">${esc(en)}</span><h2>${esc(local)}</h2></div></div>`
}

function pagina(lang) {
  const t = T[lang], url = BASE + RUTAS_ACOMPANANTE[lang], rtl = lang === 'ar'
  const alt = Object.entries(RUTAS_ACOMPANANTE).map(([l, r]) => `<link rel="alternate" hreflang="${l}" href="${BASE + r}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${BASE + RUTAS_ACOMPANANTE.en}">`
  const mailto = `mailto:${MAIL}?subject=${encodeURIComponent('Meet & Ride')}&body=${encodeURIComponent(t.waTexto)}`
  const btn = `<a class="mr-btn" href="${wa(t.waTexto)}" target="_blank" rel="noopener">${iconoWa} ${esc(t.wa)}</a>`
  const idiomas = Object.entries(RUTAS_ACOMPANANTE).filter(([l]) => l !== lang).map(([l, r]) => ({ lang: l, ruta: r, texto: NOMBRE[l] }))
  const enPagina = [[t.bandas.como[1], '#como'], [t.bandas.precios[1], '#precios'], [t.bandas.packs[1], '#packs'], [t.bandas.incluye[1], '#incluye'], [t.bandas.faq[1], '#faq']]
  const creditos = Object.values(FOTOS).map((f) => `<li>${esc(t.alt[f === FOTOS.kix ? 'kix' : 'tren'])}: <a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.autor)}</a>, ${esc(f.licencia)}</li>`).join('')
  if (lang === 'ar') apuntaCreditos('ar', creditos)
  const extra = `${esc(t.actualizado)}: <time datetime="${MODIFICADO}">${MODIFICADO}</time>`
  const cabecera = lang === 'es' ? cabeceraEsHTML({ actual: RUTAS_ACOMPANANTE.es, enPagina, idiomas })
    : lang === 'en' ? cabeceraEnHTML({ actual: RUTAS_ACOMPANANTE.en, enPagina, idiomas })
      : `<header class="mr-cab-ar"><div class="an"><a href="${SENCILLO[lang].inicio}">Tony Kansai Guide</a><nav aria-label="${SENCILLO[lang].idiomas}">${idiomas.map((o) => `<a href="${o.ruta}" hreflang="${o.lang}" lang="${o.lang}" dir="ltr">${o.texto}</a>`).join('')}</nav></div></header>`
  const pie = lang === 'es' ? pieEsHTML({ idiomas, creditos, extra })
    : lang === 'en' ? pieEnHTML({ idiomas, creditos, extra })
      : `<footer class="mr-pie-ar"><div class="an"><p>Tony Kansai Guide · ${SENCILLO[lang].lugar} · <a href="mailto:${MAIL}" dir="ltr">${MAIL}</a> · <a href="https://wa.me/${WA}" dir="ltr">WhatsApp +34 665 777 507</a>${SEDE[lang] ? ` · ${SEDE[lang]}` : ''}</p><p><a href="${SENCILLO[lang].inicio}">${SENCILLO[lang].principal}</a> · <a href="${SENCILLO[lang].precios[1]}">${SENCILLO[lang].precios[0]}</a> · ${idiomas.map((o) => `<a href="${o.ruta}" hreflang="${o.lang}" lang="${o.lang}" dir="ltr">${o.texto}</a>`).join(' · ')}</p><ul style="margin:12px 0 0;padding:0;list-style:none;opacity:.75;font-size:.8rem"><li>${esc(t.creditosH)}:</li>${creditos}</ul><p style="opacity:.75;font-size:.8rem;margin-top:8px">${extra}</p></div></footer>`
  const cssComun = lang === 'es' ? cabeceraEsCSS + pieEsCSS : lang === 'en' ? cabeceraEnCSS + pieEnCSS : ''
  const lista = (zona) => `<ul class="mr-lista">${TARIFAS.filter((x) => x.zona === zona).map((x, i) => {
    const [n, d, tiempo] = t.trayectos[x.id]
    return `<li class="mr-pieza" data-ver style="--i:${i}"><span class="mr-cod">${x.id}</span><h3>${esc(n)}</h3><div class="mr-fila"><p>${esc(d)}<span class="t">${esc(tiempo)}</span></p><span class="mr-precio">${yen(x.yenes, lang)}</span></div></li>`
  }).join('')}</ul>`

  return `<!doctype html>
<html lang="${lang}"${rtl ? ' dir="rtl"' : ''} data-estatica="acompanante">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(t.h1)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${BASE}${FOTOS.kix.base}-1920.webp"><meta property="og:locale" content="${{ es: 'es_ES', en: 'en_US', ar: 'ar_AR', fr: 'fr_FR', ru: 'ru_RU', tr: 'tr_TR' }[lang]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFD400">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/v9/letra/oswald-latin.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${JSON.stringify(jsonLd(lang, t)).replace(/</g, '\\u003c')}</script>
<style>${cssComun}${CSS}</style>
</head>
<body>
${cabecera}
<main class="mr">
<section class="mr-portada">
<picture><img src="${FOTOS.kix.base}-1920.webp" srcset="${srcset(FOTOS.kix)}" sizes="100vw" width="1920" height="1280" alt="${esc(t.alt.kix)}" fetchpriority="high" decoding="async"></picture>
<div class="an">
<p class="mr-kicker">${esc(t.kicker)}</p>
<img class="mr-logo" src="/marcas/meet-and-ride.webp" alt="" width="480" height="288">
<p class="mr-rotulo" lang="en">Meet &amp; Ride</p>
<h1>${esc(t.h1)}</h1>
<p class="mr-sub">${esc(t.sub)}</p>
<div class="mr-compra"><p class="mr-desde"><small>${esc(t.desde)}</small><b>${yen(DESDE, lang)}</b><small>${esc(t.porGrupo)}</small></p>${btn}<span class="mr-correo">${esc(t.mail)} <a href="${esc(mailto)}" dir="ltr">${MAIL}</a></span></div>
</div>
</section>

<section id="como">${banda(1, t.bandas.como)}
<div class="mr-sec"><div class="an">
<ol class="mr-pasos"><li class="mr-tren" aria-hidden="true"></li>${t.pasos.map(([h, p, boca], i) => `<li class="mr-paso" data-ver style="--i:${i}"><div class="mr-ficha"><h3>${esc(h)}</h3><div class="mr-dib">${DIBUJOS[i]}<span class="mr-boca" aria-hidden="true">${esc(boca)}</span></div><p>${esc(p)}</p></div></li>`).join('')}</ol>
<p class="mr-reves" data-ver>${esc(t.reves)}</p>
</div></div></section>

<section id="precios">${banda(2, t.bandas.precios, true)}
<div class="mr-sec gris"><div class="an">
<h3 class="mr-grupo">${esc(t.grupos.kansai)}</h3>${lista('kansai')}
<h3 class="mr-grupo">${esc(t.grupos.tokio)}</h3>${lista('tokio')}
<p class="mr-nota">${esc(t.notaPrecio)}</p>
</div></div></section>

<section id="packs">${banda(3, t.bandas.packs)}
<div class="mr-sec"><div class="an">
<ul class="mr-packs">${t.packs.map(([h, p, cifra, ej], i) => `<li class="mr-pack" data-ver style="--i:${i}"><h3>${esc(h)} <b>${esc(cifra)}</b></h3><p>${esc(p)}</p><p class="ej">${esc(ej)}</p></li>`).join('')}</ul>
<p class="mr-mas">${esc(t.packsTour[0])} <a href="${t.packsTour[2]}">${esc(t.packsTour[1])}</a></p>
</div></div></section>

<section id="incluye">${banda(4, t.bandas.incluye, true)}
<div class="mr-sec gris"><div class="an">
<div class="mr-dos"><div class="mr-caja" data-ver><h3>${esc(t.siH)}</h3><ul>${t.si.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="mr-caja no" data-ver style="--i:1"><h3>${esc(t.noH)}</h3><ul>${t.no.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
<ul class="mr-cifras" data-ver>${t.cifras.map(([n, d]) => `<li><b dir="ltr">${esc(n)}</b><span>${esc(d)}</span></li>`).join('')}</ul>
</div></div></section>

<section id="para-quien">${banda(5, t.bandas.quien)}
<div class="mr-sec"><div class="an">
<ul class="mr-quien">${t.quien.map(([h, p], i) => `<li data-ver style="--i:${i % 3}"><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ul>
</div></div></section>

<section id="cerca">${banda(6, t.bandas.cerca, true)}
<div class="mr-sec gris"><div class="an">
<div class="mr-cerca"><div><p>${esc(t.cercaP)}</p>
<div class="mr-tabla"><table><thead><tr>${t.cercaCols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.cercaFilas.map(([a, b, c]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table></div>
<p class="mr-nota">${esc(t.cercaNota)}</p></div>
<figure class="mr-foto" data-ver><img src="${FOTOS.tren.base}-1080.webp" srcset="${srcset(FOTOS.tren)}" sizes="(max-width:900px) 100vw, 520px" width="1080" height="720" alt="${esc(t.alt.tren)}" loading="lazy" decoding="async"><figcaption>${esc(t.fotoPie)}</figcaption></figure></div>
</div></div></section>

<section id="faq">${banda(7, t.bandas.faq)}
<div class="mr-sec"><div class="an">
<div class="mr-faq">${t.faq.map(([q, r], i) => `<details${i < 2 ? ' open' : ''}><summary><h3 style="font:inherit;margin:0">${esc(q)}</h3></summary><p>${esc(r)}</p></details>`).join('')}</div>
</div></div></section>

<section class="mr-final"><div class="an"><h2>${esc(t.finalH)}</h2><p>${esc(t.final)}</p>${btn}<span class="mr-correo">${esc(t.mail)} <a href="${esc(mailto)}" dir="ltr">${MAIL}</a></span></div></section>
<div class="mr-letra"><div class="an"><ul>${t.pequena.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<nav aria-label="${esc(t.enlacesH)}"><b>${esc(t.enlacesH)}:</b>${t.enlaces.map(([x, h]) => `<a href="${h}">${esc(x)}</a>`).join('')}</nav></div></div>
</main>
${pie}
<div class="mr-fijo">${btn}</div>
<script>${JS}</script>
</body>
</html>
`
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const lang of Object.keys(RUTAS_ACOMPANANTE)) {
    const dir = join(root, 'public', RUTAS_ACOMPANANTE[lang])
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), pagina(lang))
    console.log('ok', RUTAS_ACOMPANANTE[lang])
  }
}
