#!/usr/bin/env node
// Página para españoles que viajan a Tailandia, Camboya y Vietnam (9-12-2026, pedido de Tony):
// /es/viaje-tailandia-camboya-vietnam/. El contacto es SIEMPRE Antonio (WhatsApp +81 70 9050 8554,
// el mismo de /familias/ y /it/). Antonio habla español, inglés, japonés y catalán.
// Honestidad (regla 3 de Mi-contexto: nada inventado):
//   · NO hay precios publicados ni nombres de guías/operadores: no constan. Antonio presupuesta.
//   · Modelo real (llms.txt, Hanma Travel Partners): fuera de Japón se busca un operador local con
//     licencia al llegar la petición y se comprueba su licencia y referencias antes de presentarlo.
//   · Normas de entrada marcadas ⚠ con fecha: cambian a menudo; se remite a Exteriores y a las webs oficiales.
// Objeto central: globo 3D (cobe, MIT) que encadena las paradas con arcos; fuera foto de fondo y
// adornos dibujados a mano. Efectos de texto: React Bits gratuito (SplitText, ScrollReveal) ya en el repo.
// Ejecutar: node scripts/sudeste.mjs  (el JS de la isla: esbuild src/islas/sudeste.tsx, ver "build")
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
export const RUTA_SUDESTE = '/es/viaje-tailandia-camboya-vietnam/'
const URL_PAGINA = `${BASE}${RUTA_SUDESTE}`
const WA_NUMERO = '817090508554'
const WA_VISIBLE = '+81 70 9050 8554'
const MODIFICADO = '2026-12-09'
const REVISADO = '9 de diciembre de 2026'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const soloTexto = (h) => h.replace(/<[^>]+>/g, '')

const T = {
  title: 'Viaje a Tailandia, Camboya y Vietnam en español | Tony Kansai Guide',
  desc: 'Viaje privado a medida por Tailandia, Camboya y Vietnam, en español: rutas, mejor época, dudas frecuentes y trato directo con Antonio por WhatsApp.',
  h1: 'Tailandia, Camboya y Vietnam, en un solo viaje.',
  sub: 'Un recorrido privado que enlaza los tres países sin que tengas que coordinarlo todo tú. Antonio prepara contigo el itinerario, los guías y los servicios, en español, y te lo detalla por escrito.',
  cta: 'Escribe a Antonio por WhatsApp',
  msg: 'Hola Antonio, he visto la página de Tailandia, Camboya y Vietnam de Tony Kansai Guide.\nFechas aproximadas:\nPersonas (y edades si hay niños):\nPaíses o ciudades que nos gustaría ver:\nDías de viaje:\nDesde qué ciudad de España salimos:',
  manifiesto: 'Templos al amanecer. Mercados que huelen a hierbas y brasas. Ríos, bahías y arrozales. Tres países pegados que se recorren bien si el viaje está pensado de principio a fin: por eso te ayudamos a enlazarlos, de Bangkok a Hanói.',
}

// Paradas del globo, en orden de recorrido sur→norte para que los arcos enlacen sin cruzarse.
// lat/lng = coordenadas públicas de cada ciudad.
const PARADAS = [
  { id: 'bangkok', n: 'Bangkok', pais: 'Tailandia', lat: 13.7563, lng: 100.5018, d: 'Palacios, templos y el río Chao Phraya. La puerta de entrada más cómoda a la región.' },
  { id: 'siemreap', n: 'Siem Reap', pais: 'Camboya', lat: 13.3671, lng: 103.8448, d: 'Base para Angkor, el mayor conjunto de templos de la región (siglo 12), Patrimonio de la Humanidad.' },
  { id: 'saigon', n: 'Ho Chi Minh', pais: 'Vietnam', lat: 10.8231, lng: 106.6297, d: 'La ciudad más grande de Vietnam y puerta al delta del Mekong.' },
  { id: 'hoian', n: 'Hoi An', pais: 'Vietnam', lat: 15.8801, lng: 108.338, d: 'Casco antiguo de comerciantes, Patrimonio de la Humanidad, a un paso del mar.' },
  { id: 'hanoi', n: 'Hanói', pais: 'Vietnam', lat: 21.0285, lng: 105.8542, d: 'Barrio Antiguo, lagos y cocina callejera; desde aquí se llega a la bahía de Ha Long.' },
]
const EXTRA = [{ id: 'chiangmai', n: 'Chiang Mai', pais: 'Tailandia', lat: 18.7883, lng: 98.9853, d: 'El norte de Tailandia: templos entre montañas, mercados y naturaleza.' }]

const PAISES = [
  ['01', 'Tailandia', 'Bangkok · Ayutthaya · Chiang Mai', 'Bangkok mezcla palacios dorados, canales y mercados nocturnos. A unos 80 km al norte (entre 1 y 2 horas, según el tráfico) está Ayutthaya, la antigua capital, con ruinas de templos Patrimonio de la Humanidad. Si quieres montaña y calma, Chiang Mai y su norte.'],
  ['02', 'Camboya', 'Siem Reap · Angkor · Phnom Penh', 'Angkor Wat se levantó en el siglo 12 y es solo uno de los cientos de templos del complejo de Angkor, junto a Siem Reap. Phnom Penh, la capital, ofrece el Palacio Real y la historia reciente del país, contada con respeto.'],
  ['03', 'Vietnam', 'Hanói · Ha Long · Hoi An · Ho Chi Minh', 'Un país largo y estrecho: Hanói y su Barrio Antiguo al norte, la bahía de Ha Long (Patrimonio de la Humanidad), la ciudad de farolillos de Hoi An en el centro y el delta del Mekong cerca de Ho Chi Minh, al sur.'],
]

const RUTAS = [
  ['Clásico', '12-14 días', 'Bangkok → Siem Reap (Angkor) → Hoi An → Hanói y la bahía de Ha Long. El recorrido más equilibrado para un primer viaje.'],
  ['Templos y campo', '14-16 días', 'Bangkok → Ayutthaya → Chiang Mai → Siem Reap (Angkor) → Hanói. Más ritmo lento, menos ciudad.'],
  ['Mekong y Angkor', '10-12 días', 'Ho Chi Minh → delta del Mekong → Phnom Penh → Siem Reap (Angkor). Para recorrer la región por el río.'],
]

// Dudas reales de la gente (búsquedas 9-12-2026). Cifras solo si constan en fuentes; lo demás, orientativo ⚠.
// Todo lo que sea servicios, guías, precios y condiciones lo da Antonio por escrito (decisión de Tony, 9-12).
const DUDAS = [
  ['Planificar el viaje', [
    ['¿Cuántos días hacen falta para ver Tailandia, Camboya y Vietnam?', 'Para enlazar los tres países con calma, tres semanas es lo cómodo; con 10-16 días funciona si recortas ciudades. Orientativo ⚠: con unos 15 días suele ser mejor centrarse en Tailandia y sumar solo uno de los otros dos países. Antonio ajusta la ruta a tus días reales.'],
    ['¿Cuál es el mejor orden para recorrer los tres países?', 'Lo más natural es avanzar de sur a norte o de norte a sur sin deshacer camino: por ejemplo Bangkok, Siem Reap (Angkor), Ho Chi Minh, Hoi An y Hanói. Así los vuelos entre países encajan y no repites trayecto.'],
    ['¿Cuándo es la mejor época para viajar?', 'Orientativo ⚠: en Tailandia y Camboya la época seca va de noviembre a abril (la más cómoda, de noviembre a febrero). En Vietnam el clima cambia mucho entre el norte, el centro y el sur, así que la fecha ideal depende de la ruta. Antonio te la concreta según tus días.'],
    ['¿Se puede viajar en época de lluvias?', 'Sí. De mayo a octubre llueve, pero no todo el día: suelen ser chubascos de un rato. A cambio, hay menos gente y suele salir más barato. Conviene llevar chubasquero fino y dejar margen en el itinerario.'],
    ['¿Es mejor ver los tres países o solo dos?', 'Depende de tus días. Con menos de dos semanas, dos países se disfrutan más que tres. Con tres semanas, los tres encajan bien. Antonio te propone las dos versiones para que compares.'],
    ['¿Cuántas ciudades conviene visitar?', 'Menos de las que parecen: cada cambio de ciudad se come medio día entre aeropuerto, traslado y check-in. Lo habitual es 4-6 paradas en un viaje de dos o tres semanas.'],
  ]],
  ['Antes de salir de España', [
    ['¿Qué papeles necesito?', 'Pasaporte con validez suficiente y, según el país, el trámite de entrada que corresponda. Las normas cambian a menudo, así que Antonio te dice qué hacer con tus fechas y tú lo confirmas en la web del Ministerio de Asuntos Exteriores antes de reservar.'],
    ['¿Necesito vacunas?', 'La exigencia depende de dónde vengas: la fiebre amarilla solo se pide si llegas de un país con riesgo. Se suelen recomendar hepatitis A y B y fiebre tifoidea, y el centro valora además la rabia, la encefalitis japonesa o la malaria según tu ruta y tus actividades. Sobre la malaria: el riesgo está en zonas rurales o de selva, y en Angkor, Siem Reap, Phnom Penh, Hanói y Ho Chi Minh es nulo o mínimo. Esto no sustituye una consulta médica: pide cita en un centro de vacunación internacional al menos 4-6 semanas antes.'],
    ['¿Hace falta seguro de viaje?', 'Es muy recomendable, aunque el destino sea barato: una atención médica privada o una repatriación cuesta mucho más que el seguro. Revisa que cubra asistencia médica, cancelación y equipaje.'],
    ['¿Cómo llevo el dinero: tarjeta o efectivo?', 'Las tarjetas funcionan en hoteles y restaurantes de las ciudades, pero en mercados, taxis y zonas rurales hace falta efectivo en moneda local. Avisa a tu banco antes de salir y mira las comisiones por retirar y por cambio de divisa.'],
    ['¿Qué moneda se usa en cada país?', 'Tailandia usa el baht, Vietnam el dong y Camboya el riel, aunque en Camboya el dólar estadounidense se usa mucho en zonas turísticas. Antonio te explica cuánto cambiar y dónde.'],
    ['¿Necesito adaptador de enchufe?', 'Orientativo ⚠: en los tres países la corriente es de unos 220-240 V y hay varios tipos de enchufe. Lo más práctico es llevar un adaptador universal.'],
    ['¿Cómo tengo datos móviles en el viaje?', 'Lo más cómodo suele ser una eSIM antes de salir o una tarjeta local al llegar. Antonio te orienta según los países de tu ruta.'],
    ['¿Qué diferencia horaria hay con España?', 'Los tres países van a la misma hora (UTC+7): 6 horas más que en la España peninsular en invierno y 5 en verano.'],
  ]],
  ['Durante el viaje', [
    ['¿Es seguro viajar a Tailandia, Camboya y Vietnam?', 'En general sí para el turista que toma las precauciones habituales: cuidar el móvil y la cartera, no dejar objetos de valor en equipajes que se facturan en autobús y desconfiar de ofertas «demasiado buenas». Consulta siempre las recomendaciones de viaje actualizadas del Ministerio de Exteriores.'],
    ['¿Cuáles son las estafas más comunes?', 'Las más repetidas: taxis que se niegan a usar el taxímetro (usa Grab o exige taxímetro), el «templo cerrado» que te desvía a una tienda, tuk-tuks que ofrecen un tour gratis y luego cobran mucho, falsas agencias y guías en Vietnam, y confundir billetes parecidos de dong (los de 500.000 y 20.000). Con guía y traslados organizados, el riesgo se reduce mucho.'],
    ['¿Cómo hay que vestir en los templos?', 'Con respeto: hombros y rodillas cubiertos, y descalzo o sin zapatos en el interior de muchos templos. En Camboya, donde se es especialmente conservador, conviene llevar siempre una camisa ligera o un pañuelo a mano.'],
    ['¿Se puede beber el agua del grifo?', 'No, bebe agua embotellada y evita el hielo en sitios dudosos. ⚠ Orientativo: en restaurantes de zonas turísticas el hielo suele ser industrial, pero ante la duda, pregunta o pide la bebida sin hielo.'],
    ['¿Se habla inglés? ¿Y español?', 'En zonas turísticas el inglés funciona. El español es raro fuera de los servicios pensados para viajeros hispanos, y por eso lo más cómodo es contar con un guía que hable español y con alguien que te atienda en tu idioma, como Antonio.'],
    ['¿Hay que dar propina?', 'Orientativo ⚠: no es obligatoria en general, pero se agradece, sobre todo a guías y conductores tras un buen servicio. Antonio te dice qué es habitual en cada país.'],
  ]],
  ['Moverse entre países', [
    ['¿Cómo se va de Bangkok a Siem Reap?', 'Lo más sencillo y seguro es en avión. Los pasos terrestres entre Tailandia y Camboya han estado cerrados desde 2025 y Exteriores desaconseja la zona fronteriza: antes de plantearte la vía terrestre, confírmalo en su web. Además, en esa frontera abundan las falsas oficinas de visado y las tarifas infladas.'],
    ['¿Cómo se pasa de Camboya a Vietnam?', 'Lo más sencillo es volar: hay vuelos directos de Siem Reap a Ho Chi Minh y, según la temporada, a Hanói (si no hay directo, con escala). Los horarios cambian, así que Antonio te confirma los vigentes para tus fechas.'],
    ['¿Los vuelos internos están incluidos?', 'No reservamos vuelos, ni los internacionales ni los internos. Antonio te orienta sobre los tramos y los horarios para que el itinerario encaje, y los compras tú.'],
    ['¿Y los traslados al aeropuerto y entre ciudades?', 'Pueden organizarse con vehículo privado dentro de cada tramo. Antonio te dice qué traslados puede organizar y cuáles conviene que reserves tú.'],
  ]],
  ['Familias, mayores y comida', [
    ['¿Se puede ir con niños?', 'Sí. Se adapta el ritmo, con pausas y trayectos cortos, y se evitan las horas de más calor en los templos. Antonio te ayuda a elegir las ciudades más cómodas para ir con peques.'],
    ['¿Es un viaje apto para personas mayores?', 'Sí, con un ritmo más lento. Algunos templos tienen muchas escaleras o terreno irregular, por eso es importante decirle a Antonio las limitaciones de movilidad desde el principio.'],
    ['¿Se puede comer halal o vegetariano?', 'Se puede intentar planificar de antemano. Cuéntaselo a Antonio al pedir el viaje: él te dice qué puede garantizar en cada sitio, porque no en todos los restaurantes hay opciones certificadas.'],
    ['¿Hay problema con alergias alimentarias?', 'Hay que ir con cuidado: los platos suelen llevar cacahuete, marisco y salsa de pescado. Lleva por escrito tus alergias en el idioma local; Antonio te ayuda a prepararlas. Esto no sustituye el consejo de tu médico.'],
  ]],
  ['Contratar con Antonio', [
    ['¿Quién es Antonio y qué hace?', 'Antonio es el coordinador de viajes de nuestro equipo y vive en Japón desde hace 4 años. Habla español, inglés, japonés y catalán. Te explica los servicios y los guías disponibles en cada país, prepara el itinerario contigo y te lo da todo por escrito.'],
    ['¿Cuánto cuesta el viaje?', 'No publicamos precios cerrados porque dependen de las fechas, del número de personas, del hotel y de cuántas ciudades quieras enlazar. Antonio te manda una propuesta por escrito, con lo que incluye y lo que no, antes de que pagues nada.'],
    ['¿Qué incluye y qué no?', 'Antonio te lo detalla en cada propuesta: servicios, guías, traslados y comidas incluidas. Quedan fuera, en general, los vuelos, el seguro y los gastos personales. Todo queda por escrito para que lo revises con calma.'],
    ['¿Hay guía en español?', 'Antonio te confirma, para tus fechas y tus ciudades, qué guías hay y en qué idioma, antes de que reserves nada.'],
    ['¿Cómo se paga y qué pasa si cancelo?', 'Las condiciones de pago y de cancelación te las da Antonio por escrito junto con la propuesta. No tienes que pagar nada antes de aceptarla.'],
    ['¿Cómo contacto?', 'Escribiendo directamente a Antonio por WhatsApp. Responde desde Japón, así que hay unas 8 horas de diferencia con la España peninsular en invierno (7 en verano): escríbele cuando te venga bien y te contestará en su horario de Japón.'],
  ]],
]
const NUEVAS = [
 [
  "Antes de salir de España",
  "¿Puedo llevar un vapeador o cigarrillo electrónico a Tailandia?",
  "No. En Tailandia están prohibidos incluso para uso personal, y llevarlos en la maleta ya cuenta. A turistas se les ha multado en la calle (⚠ cifras variables, desde unos miles de baht hasta decenas de miles) y la ley contempla hasta 10 años de cárcel por importar. Déjalo en casa."
 ],
 [
  "Antes de salir de España",
  "¿Qué protección necesito contra los mosquitos y el dengue?",
  "Usa repelente autorizado durante todo el día, ropa que cubra y mosquiteras donde haga falta. Sanidad recomienda protección individual en zonas con dengue, y Camboya figura entre los países con aviso del CDC. Para la malaria, depende de la ruta: pregunta en un centro de vacunación internacional con 4-6 semanas de margen."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Cuántos días hacen falta para ver Angkor?",
  "Un día da para lo esencial (Angkor Wat, Bayon y Ta Prohm). Con dos o tres días ves el Gran Circuito, Banteay Srei y templos más lejanos sin ir a la carrera, y te cubres si el amanecer sale nublado. ⚠ Orientativo: por el calor, muchos viajeros prefieren repartir las visitas en vez de encadenar madrugones."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Merece la pena madrugar para el amanecer en Angkor Wat?",
  "Es un clásico y muy bonito, pero depende del cielo: con nubes o neblina el sol casi no se ve, y hay mucha gente. Angkor Wat abre a las 5:00. Si sales de madrugada, programa la siesta a mediodía; una alternativa es ver Angkor Wat con luz más tranquila por la tarde."
 ],
 [
  "Planificar el viaje",
  "¿Cuándo ir a las islas de Tailandia?",
  "Depende de la costa. Andamán (Phuket, Krabi, Phi Phi) está mejor de noviembre a abril; el golfo (Koh Samui, Koh Phangan, Koh Tao) tiene su mejor momento entre enero y septiembre, con octubre-diciembre lluvioso en esa costa ⚠ (las guías difieren). Febrero-abril suele funcionar bien en ambas."
 ],
 [
  "Planificar el viaje",
  "¿La temporada de lluvias afecta a los ferris entre islas?",
  "Sí. Con mal tiempo muchas rutas reducen frecuencias o paran, y el mar puede ponerse picado. Si viajas de mayo a octubre a Andamán, deja días de margen antes de un vuelo internacional y no encadenes un ferri el mismo día de la salida."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Cuántos días dedicar a Bangkok?",
  "Entre 2 y 3 días suelen bastar para palacios, templos, mercados y barrios, con calor y tráfico de por medio. ⚠ Orientativo: más tiempo solo compensa si quieres excursiones como Ayutthaya. Si vas con niños o llegas tras un vuelo largo, deja el primer día tranquilo."
 ],
 [
  "Durante el viaje",
  "¿Qué ropa llevar a Tailandia y Camboya?",
  "Ropa ligera y transpirable, pero que cubra hombros y rodillas para templos. Añade chubasquero fino, calzado cómodo que se quite fácil, gorra, protector solar y un pañuelo o camisa ligera. En aviones y centros comerciales el aire acondicionado es fuerte, así que una chaquetita viene bien."
 ],
 [
  "Durante el viaje",
  "¿Cuál es el código de vestimenta del Gran Palacio de Bangkok?",
  "Estricto: hombros y rodillas cubiertos, sin pantalones cortos, tops sin mangas ni ropa transparente. En la entrada se alquilan pareos si no cumples. El horario puede cambiar o cerrar por actos oficiales, así que míralo en royalgrandpalace.th antes de ir."
 ],
 [
  "Durante el viaje",
  "¿Cómo pillo un tuk tuk o taxi en Bangkok sin que me estafen?",
  "Usa Grab o Bolt, que enseñan el precio antes, o exige que el taxi ponga el taxímetro en cero. En tuk tuk, cierra el precio antes de subir. Desconfía de quien te ofrece un tour baratísimo o te lleva a tiendas de gemas o sastres: suele ser comisión. ⚠ Los precios cambian; compara con la app."
 ],
 [
  "Durante el viaje",
  "¿Qué debo evitar hacer en Tailandia por respeto?",
  "No toques la cabeza de nadie, no apuntes con los pies a personas ni a imágenes de Buda y no te subas a estatuas. Las mujeres no deben tocar a los monjes ni entregarles nada en mano. Trata con respeto la imagen del rey, también en los billetes: no los pises. Es un tema legal serio."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Cómo elijo un santuario de elefantes ético en Chiang Mai?",
  "Descarta cualquier sitio que ofrezca montar, shows o pintura, o que tenga animales encadenados. Busca lugares donde se vea a los elefantes moverse libres y que prohíban ganchos y trucos. Casi todas las guías son comerciales: revisa opiniones recientes y fotos de viajeros antes de reservar."
 ],
 [
  "Durante el viaje",
  "¿Qué hay que saber del dinero en Camboya: dólares o riel?",
  "El dólar se usa en la mayoría de precios turísticos y el riel sirve para el cambio y las compras pequeñas. Lleva billetes limpios y sin rotos. Casi todos los cajeros cobran comisión por retirada ⚠, así que sacar poco y a menudo sale caro. Lleva siempre algo de efectivo."
 ],
 [
  "Durante el viaje",
  "¿Es seguro alquilar una moto en Tailandia?",
  "Es una de las causas más comunes de accidentes de turistas. Si lo haces, necesitas carné adecuado y casco, y comprueba que tu seguro cubra motos. ⚠ Muchas aseguradoras lo excluyen sin permiso de conducir de moto. Alternativas más tranquilas: Grab, Bolt, taxis o un conductor privado."
 ],
 [
  "Familias, mayores y comida",
  "¿Qué ritmo conviene llevar con niños en Tailandia?",
  "Pocos cambios de alojamiento, actividades al aire libre a primera hora o al final de la tarde y pausa a mediodía por el calor y la humedad. Reserva con cancelación gratuita. En Bangkok, mejor taxi o app que tuk tuk con peques. Pregunta al pediatra por vacunas y repelente."
 ],
 [
  "Familias, mayores y comida",
  "¿Qué playas son más cómodas para familias en Tailandia?",
  "Las guías suelen destacar playas con servicios cerca, como Bang Tao en Phuket (supermercados y atención médica próximos). ⚠ Orientativo: con niños pequeños pesan más los servicios y el oleaje suave que la fama de la isla, y en temporada de lluvias puede haber bandera roja."
 ],
 [
  "Familias, mayores y comida",
  "¿Es difícil comer vegetariano en Tailandia y Camboya?",
  "Se puede, pero pide siempre «sin salsa de pescado» y «sin gambas», porque se usan en casi todo. Aprende la frase en tailandés o khmer y llévala escrita. Con alergias, mejor aún: tarjeta traducida y cautela en puestos de calle. ⚠ En zonas rurales hay menos opciones."
 ],
 [
  "Planificar el viaje",
  "¿Cuándo es mejor época para Vietnam si quiero ver norte, centro y sur?",
  "Las fuentes coinciden en que no hay mes perfecto para todo el país. Una ruta completa funciona mejor de noviembre a abril, y noviembre se cita como uno de los meses más equilibrados. Orientativo ⚠: el centro tiene riesgo de lluvias intensas en septiembre-noviembre y el sur entra en monzón desde mayo."
 ],
 [
  "Planificar el viaje",
  "¿Cuál es la mejor época para el norte de Vietnam (Hanói, Ha Long, Sapa)?",
  "Las guías apuntan a primavera (marzo-abril) y otoño (septiembre-noviembre) como los momentos más agradables. Hay discrepancias entre fuentes ⚠ (alguna propone diciembre-marzo o abril-junio). El invierno del norte puede ser fresco y gris, así que conviene llevar una capa de abrigo."
 ],
 [
  "Planificar el viaje",
  "¿Cuándo es mejor ir a Hoi An y Hue?",
  "La mayoría de fuentes recomiendan febrero-abril. Octubre y noviembre son los meses de lluvias fuertes e inundaciones, y un tifón puede dar varios días de mal tiempo. Diciembre es de transición: puede quedar algo de agua a principios de mes. Orientativo ⚠: son promedios y cada año varía."
 ],
 [
  "Planificar el viaje",
  "¿Qué es el Tet y afecta a mi viaje a Vietnam?",
  "Es el Año Nuevo lunar y la mayor fiesta del país. En 2027 cae el 6 de febrero, con cierres aproximados del 4 al 10-11 de febrero según la fuente ⚠. Cierran muchos negocios y trenes, buses y vuelos internos se llenan y suben de precio. Si coincides, reserva con semanas de antelación."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Qué ver en Vietnam en 10 días?",
  "Una ruta clásica de norte a sur: Hanói, bahía de Ha Long o Lan Ha, vuelo al centro para Hoi An (y Hue si hay tiempo) y final en Ho Chi Minh con el delta del Mekong. Orientativo ⚠: con 10 días conviene elegir dos regiones y no tres. Antonio te lo detalla según tus fechas."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Cuántos días dedicar a la bahía de Ha Long?",
  "La opción más habitual es crucero de 2 días y 1 noche, que cubre lo esencial. El de 3 días y 2 noches da más tiempo en el agua, más kayak y zonas más tranquilas de Lan Ha. Ojo ⚠: algunos barcos anunciados como Lan Ha pasan casi todo el tiempo en Ha Long; revisa el itinerario."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Sapa merece la pena y cuántos días hacen falta?",
  "Depende de lo que busques: paisaje de arrozales en terrazas, aldeas y senderismo. Desde Hanói son unos 380 km: tren nocturno de unas 8 h hasta Lao Cai más 45 min a Sapa, o 5,5-6 h en furgoneta. Orientativo ⚠: con menos de 3 días se va casi todo en el viaje."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Ninh Binh se hace en un día desde Hanói o es mejor dormir allí?",
  "Hay excursiones de día completo (8-13 h) que cubren Hoa Lu, Tam Coc o Trang An y la cueva de Mua. Si quieres ir con calma y evitar el madrugón y el tráfico, hay paquetes con una noche en la zona. Confirma qué tramos están abiertos antes de reservar, porque algunos cierran por obras."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Cuántas noches pasar en Hoi An?",
  "Con dos noches basta para el casco antiguo, una tarde de playa en An Bang y, si te apetece, probar un sastre. Algunas guías recomiendan al menos dos días completos. Si añades Hue y Da Nang, un mínimo razonable ⚠ para las tres ciudades son unos cinco días."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿Cómo se va de Hue a Hoi An y merece la pena el paso de Hai Van?",
  "Son unos 120-145 km. Por el túnel se tarda unas 3 horas; por el paso de Hai Van, con paradas en Lang Co y las Montañas de Mármol, entre 5 y 7. Es un tramo muy bonito y se puede hacer en coche privado con conductor. Antonio te orienta sobre cómo organizarlo."
 ],
 [
  "Qué ver, ciudad a ciudad",
  "¿El delta del Mekong se ve en un día o hace falta más?",
  "Para una primera toma de contacto sirve una excursión de un día desde Ho Chi Minh (unas 2 h de coche hasta Ben Tre, paseo en barca y bici). Existen tours que combinan Cu Chi y el delta en unas 10 horas. Las fuentes no permiten comparar bien con la opción de dos días ⚠."
 ],
 [
  "Moverse entre países",
  "¿Merece la pena el tren Hanói-Ho Chi Minh?",
  "El tren de la Reunificación tarda entre unos 33 y 41 horas según el servicio y pasa al menos una noche a bordo; el avión, unas 2 horas. Es una experiencia más que un ahorro de tiempo. Si lo haces, la litera blanda es la más cómoda. Mucha gente lo hace solo por tramos (por ejemplo Hue-Da Nang)."
 ],
 [
  "Moverse entre países",
  "¿Es mejor ir en tren, bus o avión dentro de Vietnam?",
  "Para tramos largos (Hanói-Da Nang, Da Nang-Ho Chi Minh) el avión ahorra días. El tren funciona bien en trayectos medios y nocturnos; los autobuses cama son baratos pero largos. Con niños o poco tiempo conviene priorizar vuelos nacionales. Orientativo ⚠: un vuelo directo Hanói-Ho Chi Minh ronda las 2 h."
 ],
 [
  "Moverse entre países",
  "¿Funciona Grab en Vietnam y cómo evito timos de taxi?",
  "Sí, Grab da tarifa conocida de antemano, pero a un turista le puede costar verificar la cuenta. Descarga la app y añade una tarjeta antes de aterrizar y evita el mostrador de taxi de tarifa fija del aeropuerto de Tan Son Nhat, que según una fuente cuesta hasta tres veces el taxímetro ⚠. Lleva la dirección del hotel en vietnamita."
 ],
 [
  "Moverse entre países",
  "¿Mejor eSIM o tarjeta SIM local en Vietnam?",
  "La eSIM evita colas y registro del pasaporte, aunque suele salir más cara por GB ⚠. La SIM física se compra en el aeropuerto, donde escanean el pasaporte, y la activación puede tardar. Comprueba que tu móvil esté liberado y sea compatible con eSIM."
 ],
 [
  "Planificar el viaje",
  "¿Cuál es una ruta típica de 3 semanas por Tailandia, Camboya y Vietnam?",
  "Una distribución habitual ⚠ es unos 10 días en Tailandia (Bangkok, Chiang Mai, playa), 4 en Camboya (Siem Reap y Angkor) y 7 en Vietnam (Hanói, Ha Long, Hoi An). Los tours de agencia suelen sumar vuelos internos y 3 vuelos internacionales entre países. Antonio te ajusta el reparto a tus fechas."
 ],
 [
  "Planificar el viaje",
  "¿Qué ruta de 15 días combina los tres países sin ir con prisas?",
  "Las rutas de 15 días suelen ir de Bangkok a Siem Reap y luego a Vietnam por Ho Chi Minh, Hue, Hoi An y Ha Long, o al revés. Hay que recortar ciudades. Algunos viajeros dedican dos días a los templos de Angkor en lugar de tres. Orientativo ⚠: con tantos vuelos, quizá sea mejor quedarse con dos países."
 ],
 [
  "Familias, mayores y comida",
  "¿Es buena idea Vietnam con niños y cuántos destinos conviene visitar?",
  "Sí, con ritmo suave. Las guías aconsejan como máximo tres destinos en dos semanas y al menos tres noches por ciudad, y priorizar vuelos nacionales frente a trenes largos. Con menores de 2 años se recomienda evitar verduras crudas y hierbas frescas ⚠. Lleva un seguro que cubra a los niños."
 ],
 [
  "Familias, mayores y comida",
  "¿Qué planes funcionan bien con niños en Vietnam?",
  "Se citan el Templo de la Literatura en Hanói, clases de cocina en Hoi An, la playa y el teleférico de Phu Quoc. Los mercados flotantes del Mekong abren muy temprano y pueden ser poco prácticos con peques. Antonio te ayuda a montar una ruta cómoda según la edad."
 ],
 [
  "Contratar con Antonio",
  "¿Conviene ir por libre o con una agencia local en el Sudeste Asiático?",
  "Las fuentes son blogs y foros ⚠: por libre es fácil y barato en Vietnam y Tailandia, pero implica más tiempo de preparación. La agencia ahorra gestión y ayuda sobre todo con grupos, fechas ajustadas o fronteras. Muchos viajeros mezclan ambas cosas: traslados y primeras noches contratados y el resto libre."
 ],
 [
  "Contratar con Antonio",
  "¿Puede ayudarme Antonio solo con una parte del viaje?",
  "Antonio te cuenta qué parte puede coordinar para tus fechas, por ejemplo guías, traslados o alguna ciudad concreta, y qué conviene que reserves tú. Se lo cuentas por WhatsApp y te responde con lo que puede hacer, por escrito."
 ]
]
// Une las preguntas nuevas a su tema; los temas que no existían se añaden antes de «Contratar con Antonio».
for (const [tema, q, a] of NUEVAS) {
  let g = DUDAS.find(([t]) => t === tema)
  if (!g) { g = [tema, []]; DUDAS.splice(DUDAS.length - 1, 0, g) }
  g[1].push([q, a])
}
const FAQ = DUDAS.flatMap(([, qs]) => qs)

const CSS = `
:root{--arena:#f2ebdb;--arena2:#e8dfc9;--laguna:#0b2d2c;--laguna2:#123d3b;--tinta:#14201f;--tenue:#4f5c58;--lt:#9a4521;--linea:rgba(20,32,31,.16);--laterita:#b4532a;--lat2:#e08a5e;
--serif:'Fraunces','Iowan Old Style',Georgia,serif;--sans:'Hanken Grotesk',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}
html{background:var(--arena);-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;color:var(--tinta);font-family:var(--sans);font-size:18px;line-height:1.65}
a{color:inherit}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--lat2);outline-offset:3px;border-radius:4px}
.cab{position:absolute;z-index:6;inset:0 0 auto 0;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px clamp(20px,5vw,64px);color:var(--arena)}
.cab a{text-decoration:none}
.marca{font-family:var(--serif);font-weight:600;font-size:20px}
.cab .mini{font-size:15px;font-weight:600;border:1px solid rgba(242,235,219,.6);border-radius:999px;padding:9px 18px;transition:background .2s,color .2s}
.cab .mini:hover{background:var(--arena);color:var(--laguna)}
.hero{position:relative;min-height:100vh;min-height:100svh;display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);align-items:center;gap:clamp(16px,3vw,48px);padding:120px clamp(20px,5vw,64px) clamp(36px,6vh,64px);background:radial-gradient(120% 90% at 78% 45%,var(--laguna2) 0%,var(--laguna) 62%);color:var(--arena);overflow:hidden}
.et{margin:0 0 20px;font-size:13px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--lat2)}
h1,.titular{margin:0;max-width:10.5em;padding-bottom:.06em;font-family:var(--serif);font-weight:500;font-size:clamp(46px,7.4vw,118px);line-height:1.04;letter-spacing:-.025em;text-wrap:balance}
.sub{margin:26px 0 30px;max-width:33em;font-size:clamp(18px,1.5vw,21px);color:#d6dccf}
.btn{display:inline-flex;align-items:center;gap:12px;min-height:60px;padding:0 32px;border-radius:999px;background:var(--laterita);color:#fff;font-weight:700;font-size:17px;text-decoration:none;transition:background .2s,transform .2s}
.btn:hover{background:#a24a24;transform:translateY(-2px)}
.btn svg{width:24px;height:24px;flex:none}
.btn.claro{background:var(--arena);color:var(--laguna)}.btn.claro:hover{background:#fff;color:var(--laterita)}
.num{display:block;margin-top:16px;font-size:16px;font-weight:600}
.num small{display:block;font-weight:500;font-size:15px;opacity:.78;margin-top:2px}
.globo{position:relative;display:grid;gap:18px;justify-items:center}
.globo .lienzo{position:relative;width:min(100%,640px);aspect-ratio:1/1}
.globo canvas{width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y;contain:layout paint size;opacity:0;transition:opacity 1s}
.globo.listo canvas{opacity:1}
.globo .respaldo{position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#1c5a56,#0e3a38 60%,#082220);box-shadow:0 0 90px rgba(224,138,94,.18)}
.globo.listo .respaldo{opacity:0}
.paradas{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.paradas button{font:inherit;font-size:15px;font-weight:600;color:var(--arena);background:rgba(242,235,219,.08);border:1px solid rgba(242,235,219,.28);border-radius:999px;padding:9px 16px;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.paradas button:hover{background:rgba(242,235,219,.18)}
.paradas button[aria-pressed=true]{background:var(--arena);color:var(--laguna);border-color:var(--arena)}
.ficha{min-height:5.6em;max-width:30em;text-align:center;font-size:16px;color:#d6dccf}
.ficha b{display:block;font-family:var(--serif);font-weight:500;font-size:26px;color:var(--arena);line-height:1.1;margin-bottom:4px}
.ficha b small{font-family:var(--sans);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--lat2);margin-left:10px}
main section:not(.hero):not(.rapida){padding:clamp(72px,10vw,140px) clamp(20px,5vw,64px)}
.larg{max-width:1100px;margin:0 auto}
.rapida{padding:clamp(36px,5vw,64px) clamp(20px,5vw,64px);background:var(--arena2)}
.rapida p{margin:0;max-width:52em;font-size:clamp(17px,1.5vw,20px)}
.manifiesto{padding-block:clamp(90px,13vw,190px)!important}
.manifiesto .scroll-reveal{margin:0}
.manifiesto .scroll-reveal-text{font-family:var(--serif);font-weight:500;font-size:clamp(30px,4.4vw,64px);line-height:1.18;letter-spacing:-.02em}
.scroll-reveal-word,.scroll-reveal-piece{display:inline-block}
.manifiesto p.fb{margin:0;font-family:var(--serif);font-weight:500;font-size:clamp(30px,4.4vw,64px);line-height:1.18;letter-spacing:-.02em}
h2{margin:0 0 .6em;font-family:var(--serif);font-weight:500;font-size:clamp(34px,5vw,64px);line-height:1.04;letter-spacing:-.02em}
.fila{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:clamp(20px,5vw,72px);padding:clamp(28px,4vw,48px) 0;border-top:1px solid var(--linea)}
.fila:last-child{border-bottom:1px solid var(--linea)}
.fila .n{font-size:14px;font-weight:700;color:var(--lt);letter-spacing:.1em}
.fila h3{margin:6px 0 0;font-family:var(--serif);font-weight:500;font-size:clamp(30px,3.6vw,50px);line-height:1.05}
.fila .lug{display:block;margin-top:8px;font-size:15px;font-weight:600;color:var(--tenue)}
.fila p{margin:0;color:#2c3a38;max-width:34em}
.rutas{background:var(--laguna);color:var(--arena)}
.rutas h2{color:var(--arena)}.rutas .et{color:var(--lat2)}
.rutas .fila{border-color:rgba(242,235,219,.22)}.rutas .fila p{color:#d6dccf}.rutas .fila .n{color:var(--lat2)}
.rutas .fila .lug{color:#b9c6bf}
.peq{margin:18px 0 0;max-width:56em;font-size:15px;color:var(--tenue)}
.rutas .peq{color:#b9c6bf}
.entrada{background:var(--arena2)}
.tabla{margin-top:clamp(24px,3vw,40px);border-top:1px solid var(--linea)}
.tabla>div{display:grid;grid-template-columns:minmax(0,.55fr) minmax(0,1.6fr) minmax(0,.7fr);gap:clamp(14px,3vw,40px);padding:22px 0;border-bottom:1px solid var(--linea)}
.tabla b{font-family:var(--serif);font-weight:500;font-size:clamp(24px,2.6vw,34px)}
.tabla p{margin:0;font-size:16.5px}
.tabla em{font-style:normal;font-size:14px;font-weight:600;color:var(--lt);word-break:break-word}
.como ol{margin:clamp(24px,3vw,40px) 0 0;padding:0;list-style:none;counter-reset:p;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.como li{counter-increment:p;border-top:2px solid var(--laterita);padding-top:16px}
.como li::before{content:'0' counter(p);display:block;font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--lt);margin-bottom:6px}
.como li b{display:block;font-family:var(--serif);font-weight:500;font-size:24px;line-height:1.1;margin-bottom:6px}
.como li span{font-size:15.5px;color:#2c3a38}
.contacto{background:var(--laguna);color:var(--arena);text-align:center}
.contacto h2{margin-inline:auto;max-width:11em;color:var(--arena)}
.contacto p{margin:0 auto 30px;max-width:31em;color:#d6dccf}
.contacto ul{display:inline-block;margin:0 0 32px;padding:0;list-style:none;text-align:left;color:#d6dccf;font-size:16px}
.contacto li::before{content:'→ ';color:var(--lat2)}
.faq h2{font-size:clamp(30px,4vw,52px)}
.indice{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px}
.indice a{font-size:15px;font-weight:600;text-decoration:none;border:1px solid var(--linea);border-radius:999px;padding:8px 16px;transition:background .2s}
.indice a:hover{background:var(--arena2)}
.tema{margin:clamp(36px,5vw,64px) 0 10px;font-family:var(--serif);font-weight:500;font-size:clamp(26px,3vw,40px);scroll-margin-top:24px}
details.q{border-top:1px solid var(--linea);padding:18px 0}
details.q:last-of-type{border-bottom:1px solid var(--linea)}
details.q summary{display:flex;justify-content:space-between;align-items:baseline;gap:16px;cursor:pointer;font-family:var(--serif);font-size:clamp(20px,2vw,27px);font-weight:500;list-style:none}
details.q summary::-webkit-details-marker{display:none}
details.q summary::after{content:'+';flex:none;color:var(--lt)}
details.q[open] summary::after{content:'–'}
details.q p{margin:.7em 0 0;color:#2c3a38;max-width:46em}
footer{padding:34px clamp(20px,5vw,64px) 120px;font-size:13px;color:var(--tenue);display:grid;gap:8px}
footer a{color:var(--tinta)}
.barra{position:fixed;z-index:9;left:12px;right:12px;bottom:12px;display:none}
.barra .btn{width:100%;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.28)}
.fuera .barra{display:block}
@media (min-width:821px){.fuera .barra{left:auto;right:20px;width:auto}.barra .btn{width:auto}}
@media (max-width:980px){.hero{grid-template-columns:1fr;padding-top:104px}.globo{order:2}.como ol{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:820px){body{font-size:17px}.fila{grid-template-columns:1fr;gap:12px}.btn{width:100%;justify-content:center}.cab .mini{display:none}.tabla>div{grid-template-columns:1fr;gap:8px}}
@media (max-width:520px){.como ol{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn,.globo canvas{transition:none}}
`

const ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.43c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.76 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43l-.48-.01Z"/></svg>'

const NUMERO = `<span class="num" dir="ltr">WhatsApp ${WA_VISIBLE}<small>Antonio escribe en español, inglés, japonés y catalán</small></span>`

function pagina() {
  const wa = `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(T.msg)}`
  const todas = [...PARADAS, ...EXTRA]
  const datosGlobo = JSON.stringify({ ruta: PARADAS.map((p) => p.id), paradas: todas.map(({ id, n, pais, lat, lng, d }) => ({ id, n, pais, lat, lng, d })) })
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${URL_PAGINA}#antonio`, name: 'Antonio', jobTitle: 'Coordinador de viajes del equipo Tony Kansai Guide', knowsLanguage: ['es', 'en', 'ja', 'ca'], worksFor: { '@type': 'LocalBusiness', '@id': `${BASE}/#negocio`, name: 'Tony Kansai Guide' }, sameAs: [`${BASE}/familias/`], contactPoint: { '@type': 'ContactPoint', telephone: `+${WA_NUMERO}`, contactType: 'customer service', availableLanguage: ['Spanish', 'English', 'Japanese', 'Catalan'] } },
      { '@type': 'Service', '@id': `${URL_PAGINA}#servicio`, name: 'Viaje privado a medida por Tailandia, Camboya y Vietnam, en español', serviceType: 'Viaje privado a medida', description: T.desc, inLanguage: 'es', url: URL_PAGINA, provider: { '@id': `${URL_PAGINA}#antonio` }, audience: { '@type': 'Audience', audienceType: 'Viajeros de España', geographicArea: { '@type': 'Country', name: 'España' } }, areaServed: ['Thailand', 'Cambodia', 'Vietnam', 'Bangkok', 'Chiang Mai', 'Siem Reap', 'Hanoi', 'Hoi An', 'Ho Chi Minh City'] },
      { '@type': 'WebPage', '@id': `${URL_PAGINA}#pagina`, url: URL_PAGINA, name: T.title, description: T.desc, inLanguage: 'es', dateModified: MODIFICADO, isPartOf: { '@id': `${BASE}/#sitio` }, about: { '@id': `${URL_PAGINA}#servicio` }, mainEntity: { '@id': `${URL_PAGINA}#faq` }, breadcrumb: { '@id': `${URL_PAGINA}#migas` } },
      { '@type': 'FAQPage', '@id': `${URL_PAGINA}#faq`, inLanguage: 'es', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: soloTexto(a) } })) },
      { '@type': 'BreadcrumbList', '@id': `${URL_PAGINA}#migas`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/es/` }, { '@type': 'ListItem', position: 2, name: 'Viaje a Tailandia, Camboya y Vietnam', item: URL_PAGINA }] },
    ],
  }
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(T.title)}</title>
<meta name="description" content="${esc(T.desc)}">
<link rel="canonical" href="${URL_PAGINA}">
<link rel="alternate" hreflang="es" href="${URL_PAGINA}">
<link rel="alternate" hreflang="x-default" href="${URL_PAGINA}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(T.title)}">
<meta property="og:description" content="${esc(T.desc)}">
<meta property="og:url" content="${URL_PAGINA}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#0b2d2c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-estatica="sudeste">
<header class="cab">
<a class="marca" href="/es/">Tony Kansai Guide</a>
<a class="mini" href="${wa}" data-wa>Escribe a Antonio</a>
</header>
<main>
<section class="hero" data-hero>
<div class="texto">
<p class="et">Viaje a Tailandia, Camboya y Vietnam en español</p>
<div data-split data-text="${esc(T.h1)}"><h1>${esc(T.h1)}</h1></div>
<p class="sub">${esc(T.sub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
${NUMERO}
</div>
<div class="globo" data-globo data-datos='${esc(datosGlobo)}'>
<div class="lienzo"><div class="respaldo" aria-hidden="true"></div><canvas aria-label="Globo con la ruta Bangkok, Siem Reap, Ho Chi Minh, Hoi An y Hanói, y Chiang Mai" role="img"></canvas></div>
<div class="paradas" role="group" aria-label="Paradas del viaje">${todas.map((p, i) => `<button type="button" data-p="${p.id}" aria-pressed="${i === 0}">${esc(p.n)}</button>`).join('')}</div>
<p class="ficha" aria-live="off"><b>${esc(PARADAS[0].n)}<small>${esc(PARADAS[0].pais)}</small></b>${esc(PARADAS[0].d)}</p>
</div>
</section>

<section class="rapida"><div class="larg"><p><strong>En pocas palabras:</strong> un viaje privado de 10 a 16 días que enlaza Tailandia, Camboya y Vietnam (por ejemplo Bangkok, Angkor, Hoi An y Hanói), con itinerario a medida, guías y servicios coordinados por Antonio en español. No hay precios cerrados: recibes una propuesta por escrito antes de pagar nada. Los vuelos no se reservan.</p></div></section>

<section class="manifiesto"><div class="larg">
<div data-reveal data-text="${esc(T.manifiesto)}"><p class="fb">${esc(T.manifiesto)}</p></div>
</div></section>

<section><div class="larg">
<h2>Tres países, un hilo.</h2>
${PAISES.map(([n, t, lug, p]) => `<div class="fila"><div><span class="n">${n}</span><h3>${esc(t)}</h3><span class="lug">${esc(lug)}</span></div><p>${esc(p)}</p></div>`).join('\n')}
</div></section>

<section class="rutas"><div class="larg">
<p class="et">Tres formas de encadenarlo</p>
<h2>Rutas para empezar a pensar.</h2>
${RUTAS.map(([t, d, p], i) => `<div class="fila"><div><span class="n">0${i + 1}</span><h3>${esc(t)}</h3><span class="lug">${esc(d)}</span></div><p>${esc(p)}</p></div>`).join('\n')}
<p class="peq">Son ideas orientativas, no paquetes cerrados: Antonio las ajusta a tus fechas, a tu ritmo y a quién viaja contigo.</p>
</div></section>

<section class="como"><div class="larg">
<h2>Cómo lo hacemos.</h2>
<ol>
<li><b>Hablas con Antonio</b><span>Le cuentas fechas, quién viaja y qué te apetece ver. En español, por WhatsApp.</span></li>
<li><b>Guías y servicios</b><span>Antonio coordina contigo y con los proveedores locales de cada país: te explica quién presta cada servicio, para tus fechas, y te presenta lo que mejor encaja.</span></li>
<li><b>Propuesta por escrito</b><span>Itinerario, qué incluye y qué no, y precio. No pagas nada hasta tenerlo claro y aceptado por escrito.</span></li>
<li><b>Tú decides</b><span>Si te encaja, se confirma por escrito. Si no, no pasa nada.</span></li>
</ol>
</div></section>

<section class="contacto" id="contacto"><div class="larg">
<h2>Escribe directamente a Antonio.</h2>
<p>Antonio es el coordinador de viajes de nuestro equipo y vive en Japón desde hace 4 años. Habla español, inglés, japonés y catalán. Cuéntale:</p>
<ul><li>las fechas aproximadas</li><li>cuántos sois (y si hay niños)</li><li>qué países o ciudades te atraen</li><li>desde qué ciudad de España salís</li></ul><br>
<a class="btn claro" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
${NUMERO}
</div></section>

<section class="faq"><div class="larg">
<p class="et">Todas las dudas, en un sitio</p>
<h2>Lo que más se pregunta sobre estos tres países.</h2>
<nav class="indice" aria-label="Temas">${DUDAS.map(([t], i) => `<a href="#d${i}">${esc(t)}</a>`).join('')}</nav>
${DUDAS.map(([t, qs], i) => `<h3 class="tema" id="d${i}">${esc(t)}</h3>\n${qs.map(([q, a]) => `<details class="q"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}`).join('\n')}
<p class="peq">⚠ Los datos marcados como orientativos y las normas de entrada cambian con el tiempo: confírmalos con Antonio y en la web del <a href="https://www.exteriores.gob.es" rel="noopener">Ministerio de Asuntos Exteriores</a>. Última revisión: ${esc(REVISADO)}.</p>
</div></section>
</main>
<footer>
<span><a href="/es/">Tony Kansai Guide</a> · <a href="/familias/">Viajes por Japón en español</a> · <a href="/es/destinos/">Más destinos fuera de Japón</a></span>
<span>Última revisión: ${esc(REVISADO)}. Globo: COBE (MIT) · Texto animado: React Bits (MIT + Commons Clause), © David Haz · GSAP.</span>
</footer>
<div class="barra"><a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a></div>
<script>
// Barra de WhatsApp fija fuera del hero y del bloque de contacto.
(function(){var h=document.querySelector('[data-hero]'),c=document.getElementById('contacto'),v={h:1,c:0};
function r(){document.documentElement.classList.toggle('fuera',!v.h&&!v.c)}
if('IntersectionObserver'in window){[[h,'h'],[c,'c']].forEach(function(p){if(p[0])new IntersectionObserver(function(x){v[p[1]]=x[0].isIntersecting?1:0;r()}).observe(p[0])})}})()
</script>
<script src="/es/viaje-tailandia-camboya-vietnam/sudeste.js" defer></script>
</body>
</html>
`
}

function escribir() {
  const dir = join(root, 'public', RUTA_SUDESTE)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), pagina())
  console.log(`sudeste: 1 página (${RUTA_SUDESTE}) · modificado ${MODIFICADO}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) escribir()
