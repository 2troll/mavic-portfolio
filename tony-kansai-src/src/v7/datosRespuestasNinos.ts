// Página de respuesta «Japón con niños» (6-12-2026): lo que la gente pregunta a
// Google, a ChatGPT o a Meta AI cuando viaja a Japón en familia. Va APARTE de las
// páginas de cliente, que quedan mínimas: ellas enlazan aquí y aquí viven las
// preguntas, con sus fuentes. Es la versión en español de «familia-en» (mismo
// grupo para el hreflang), pero con las preguntas propias de quien viene con
// niños desde España y Latinoamérica.
//
// Regla de contenido (la de datosRespuestas.ts): sobre Tony, solo lo que ya dice
// la web (precio por grupo, hasta 6, recogida en el hotel, pago, cancelación a las
// 72 h). Los datos ajenos llevan fuente: tarifas infantiles de tren (JR Central) y
// las webs oficiales de los lugares citados, comprobadas el 6-12-2026.
import type { PaginaRespuesta } from './datosRespuestas'
import { PRECIO_GUIA } from './datosGuias'
import { yenLocal, NOTA_RESTO } from './formato'

const es = (n: number) => yenLocal(n, 'es')

export const RESPUESTA_NINOS: Record<'familia-es' | 'bebes-es' | 'verano-es' | 'movilidad-es', PaginaRespuesta> = {
  'familia-es': {
    lang: 'es', ruta: '/es/japon-con-ninos/', inicio: '/es/', grupo: 'familia',
    foto: { clave: 'nara-parque', lugar: 'Parque de Nara' }, og: '/v8/og/nara.jpg',
    seo: {
      titulo: `Japón con niños: guía privado en español para familias, ${es(PRECIO_GUIA.medio)} por grupo | Tony Kansai Guide`,
      descripcion: `Japón en familia con guía privado en español: Kioto, Osaka y Nara con niños y bebés. ${es(PRECIO_GUIA.medio)} medio día o ${es(PRECIO_GUIA.completo)} día completo por grupo de hasta 6, no por niño${NOTA_RESTO.es}.`,
    },
    antetitulo: 'Kansai · Familias',
    titulo: '¿Hay un guía privado en español para ir a Japón con niños?',
    respuesta: `Sí: Tony, un guía español que vive en Osaka, hace tours privados en español para familias por Kioto, Osaka, Nara, Kobe y Himeji, con recogida en el hotel. El precio es por grupo, no por persona ni por niño: medio día (4 h) ${es(PRECIO_GUIA.medio)} y día completo (8 h) ${es(PRECIO_GUIA.completo)}, hasta 6 personas${NOTA_RESTO.es}. El ritmo y las paradas los marcan los niños.`,
    actualizado: 'Actualizado: dic. 2026',
    cta: 'Escríbeme por WhatsApp',
    secciones: [
      {
        titulo: 'Un día en Kansai que funciona con niños',
        lista: [
          'Nara: dar galletas a los ciervos y ver el Gran Buda de Tōdai-ji. Está a unos 45 minutos de Osaka y se camina poco.',
          'Kioto: subir un rato entre los torii rojos de Fushimi Inari y volver cuando se cansen, el bosque de bambú de Arashiyama y las calles de Higashiyama con paradas para merendar. Para los fans de los trenes, el Museo del Ferrocarril de Kioto.',
          'Osaka: el castillo, el acuario Kaiyukan y, si apetece un día de parque, Universal Studios Japan (entradas y alturas mínimas, en su web oficial).',
          'Himeji y Kobe: el castillo blanco de Himeji y, para los más pequeños, el museo de Anpanman de Kobe.',
          'Menos sitios y más pausas: con peques funcionan mejor dos o tres cosas bien hechas que un día lleno.',
        ],
      },
      {
        titulo: 'Lo que paga una familia',
        tabla: {
          cabecera: ['Duración', 'Precio por grupo', 'Por persona siendo 4'],
          filas: [
            ['4 horas (medio día)', es(PRECIO_GUIA.medio), es(PRECIO_GUIA.medio / 4)],
            ['8 horas (día completo)', es(PRECIO_GUIA.completo), es(PRECIO_GUIA.completo / 4)],
          ],
          nota: 'Precio por grupo de hasta 6 personas; no se cobra aparte por los niños. Trenes, entradas y comidas no están incluidos. Si sois más de 6, escríbeme.',
        },
      },
      {
        titulo: 'Trenes y niños',
        parrafos: [
          'En los trenes JR, los niños de 6 a 11 años pagan media tarifa y los menores de 6 suelen viajar gratis, según la web de JR Central. Cada compañía tiene sus condiciones y cambian con el tipo de billete, así que antes de cada trayecto os digo qué toca pagar.',
        ],
      },
      {
        titulo: 'Lo que dicen las familias',
        parrafos: ['Dos opiniones de familias que hicieron el tour, tal como las escribieron en esta web (5 de 5 estrellas las dos).'],
        opiniones: [
          { texto: 'Tony hizo que nuestra experiencia en familia fuera increible y su calidez humana es maravillosa.', nombre: 'Lau Perdomo', lugar: 'Kioto · Colombia' },
          { texto: 'Una experiencia de 10. Su cercanía y acompañamiento hicieron que nuestro día por Japón fuera increíble. ¡Un abrazo de toda la familia!', nombre: 'Josefina', lugar: 'Minoh · Girona' },
        ],
        cierre: 'Todas las reseñas, con su texto original, están en la sección de opiniones de la página principal.',
      },
      {
        titulo: 'Cómo reservar',
        parrafos: [
          'Escríbeme por WhatsApp con la fecha, cuántos sois, las edades de los niños y dónde os alojáis. Contesto yo, no una agencia.',
          'Se paga en efectivo, en yenes, el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). La cancelación es gratuita hasta 72 horas antes.',
        ],
      },
    ],
    precios: {
      titulo: 'El mismo precio para 2 que para 6',
      texto: 'Solo vuestra familia, a vuestro ritmo. Recogida en el hotel en Osaka, Kioto, Nara o Kobe.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'No cobro por niño: el precio es para todo el grupo.',
        'Trenes, entradas y comidas no están incluidos.',
        'Cancelación gratuita hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes: Japón con niños',
    faq: [
      { p: '¿Hay guía privado en español para familias con niños en Kioto, Osaka y Nara?', r: 'Sí. Soy Tony Hanma, español, vivo en Osaka y hago tours privados en español para familias por Kioto, Osaka, Nara, Kobe y Himeji. Solo va vuestra familia, os recojo en el hotel y adapto el ritmo y el recorrido a la edad de los niños.' },
      { p: '¿Es buena idea viajar a Japón con niños pequeños o con bebés?', r: 'Sí, es un destino muy cómodo para ir en familia: seguro, limpio, con transporte puntual y con cambiadores y salas de lactancia en estaciones y grandes almacenes. Con peques, mi consejo es no llenar el día y dejar tiempo para parar, comer y descansar.' },
      { p: '¿Desde qué edad pueden venir los niños al tour?', r: 'A cualquier edad: con bebés, con niños pequeños, con adolescentes y con los abuelos. El tour es privado y la ruta se hace a medida; me dices las edades y preparo el recorrido y las paradas para ellos.' },
      { p: '¿Cuánto cuesta un tour privado en familia en Japón?', r: 'El precio es por grupo y no por persona, y no cobro aparte por los niños: medio día (4 horas) 38.000 ¥ y día completo (8 horas) 58.000 ¥, hasta 6 personas. Una familia de cuatro paga la cuarta parte por cabeza; en esta página ves el importe en euros al cambio de hoy.' },
      { p: '¿Qué hacer en Kioto con niños?', r: 'Lo que más les suele gustar: subir un rato entre los torii rojos de Fushimi Inari, pasear por el bosque de bambú de Arashiyama, ver el Museo del Ferrocarril de Kioto y los jardines y calles de Higashiyama con paradas para merendar. Elegimos según edades y ganas de caminar.' },
      { p: '¿Qué hacer en Osaka con niños?', r: 'El castillo de Osaka, el acuario Kaiyukan y el parque de atracciones Universal Studios Japan, además de comer takoyaki y okonomiyaki en Dōtonbori. Si vais al parque, entradas y reservas se gestionan por su web oficial y conviene mirar las limitaciones de altura de cada atracción.' },
      { p: '¿Qué ver en Nara, Himeji y Kobe con niños?', r: 'En Nara, los ciervos del parque y el Gran Buda de Tōdai-ji, a 45 minutos de Osaka. En Himeji, el castillo blanco. En Kobe, el museo de Anpanman para los más pequeños. Ojo con los ciervos: se acercan a por galletas y a veces empujan o muerden, así que hay que dárselas con calma.' },
      { p: '¿Mejor cochecito o mochila portabebés en Japón?', r: 'Depende de la ruta. En templos, castillos y cuestas hay escaleras y grava, y con bebés suele ir mejor una mochila portabebés. Para niños de 2 a 4 años, un cochecito ligero y plegable. En muchas estaciones hay ascensores, y os indico por dónde ir.' },
      { p: '¿Cuánto se camina en un día con niños?', r: 'Lo que vosotros queráis: el medio día de 4 horas es muy llevadero con peques, y en el día completo metemos paradas largas para comer y descansar. Hay trayectos en tren y bus que sirven de pausa, y si un niño se cansa, se acorta el plan sobre la marcha.' },
      { p: '¿Pagan los niños el tren y el metro?', r: 'En los trenes JR, los menores de 6 años (los que aún no van a primaria) suelen viajar gratis y de 6 a 11 años pagan media tarifa, según la web de JR Central. Cada compañía y cada billete tiene sus condiciones, así que antes de cada trayecto os digo qué toca pagar.' },
      { p: '¿Qué comen los niños en Japón? ¿Y si tienen alergias?', r: 'Suele haber platos fáciles para ellos: udon, arroz con pollo, tortilla japonesa, okonomiyaki, takoyaki y sushi en cinta, además de las tiendas de conveniencia. Si algún niño tiene alergias o no toma ciertos alimentos, dímelo antes del tour y lo tengo en cuenta al elegir los sitios.' },
      { p: '¿Cuál es la mejor época para viajar a Japón con niños?', r: 'Primavera (finales de marzo a mayo) y otoño (octubre a noviembre) son las más agradables para caminar. En julio y agosto hace mucho calor y humedad, y entonces conviene planear el día con descansos en sitios con sombra o aire acondicionado, o ir por la mañana temprano.' },
      { p: '¿Qué diferencia horaria hay entre Japón y España, México, Colombia o Argentina?', r: 'Japón va 7 u 8 horas por delante de la Península (según horario de verano), 15 horas por delante de Ciudad de México, 14 por delante de Colombia y 12 por delante de Argentina. Por eso suelo contestar los mensajes a primera hora de la mañana en Japón, que es la tarde-noche en América. Escríbeme a la hora que te venga bien.' },
      { p: '¿Necesitamos visado para viajar a Japón con niños?', r: 'Depende de la nacionalidad y puede cambiar. Los españoles no necesitan visado para estancias cortas de turismo; para otros países de Latinoamérica las condiciones son distintas. Antes de comprar los vuelos, comprueba los requisitos de cada pasaporte, también los de los niños, en la web de la embajada de Japón de tu país.' },
      { p: '¿Cuántos días hacen falta para Kioto, Osaka y Nara con niños?', r: 'Con niños, mejor ir sin prisa: unos 4 o 5 días para Osaka, Kioto y Nara dan para verlo bien, alternando un día de ciudad con uno más tranquilo. Osaka sirve de base, porque Kioto y Nara quedan a poco más de media hora en tren. Si tenéis menos días, vemos qué merece más la pena.' },
      { p: '¿Dónde alojarse en Osaka o Kioto siendo una familia?', r: 'Las habitaciones japonesas suelen ser pequeñas, así que conviene buscar habitaciones familiares o apartamentos con cocina, y que estén cerca de una estación. Osaka tiene mucha oferta y buenas conexiones. Yo me encargo del tour, no del alojamiento, pero si me dices dónde pensáis quedaros te digo si queda bien situado para el plan.' },
      { p: '¿Se puede ir con adolescentes, con abuelos y con niños pequeños a la vez?', r: 'Sí, es lo habitual en los grupos familiares. Lo que hago es una ruta con un tramo cómodo para todos y alternativas por edades: si los mayores prefieren sentarse a tomar té, los jóvenes pueden seguir al siguiente sitio, y viceversa. Para movilidad reducida, elijo tramos sin escaleras y con ascensor.' },
      { p: '¿Qué pasa si llueve o hace mucho calor?', r: 'Salimos igual: Kansai con lluvia es precioso y hay menos gente. Con calor en verano llevamos agua, hacemos las visitas al aire libre por la mañana y dejamos para el mediodía sitios cubiertos o con aire acondicionado, como museos, centros comerciales o el acuario.' },
      { p: '¿Cómo se paga el tour si viajamos desde Latinoamérica?', r: 'En efectivo, en yenes, el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). En esta página ves el precio en euros al cambio de hoy, y el pago se acuerda por WhatsApp.' },
      { p: '¿Qué llevar en la mochila para un día de tour con niños?', r: 'Agua, algo de picar, toallitas, una muda ligera, una bolsa para la basura (en Japón hay pocas papeleras, y la basura se lleva uno hasta que encuentra una) y una tarjeta de transporte recargable. Dinero en efectivo: muchos sitios pequeños no aceptan tarjeta. Las propinas no se dejan.' },
      { p: '¿Cómo reservo y se puede cancelar?', r: 'Escríbeme por WhatsApp (+34 665 777 507) o a tony@tonykansaiguide.com con las fechas, cuántos sois y las edades de los niños. Se paga en efectivo, en yenes, el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). La cancelación es gratuita hasta 72 horas antes.' },
    ],
    fuentesTitulo: 'Fuentes (comprobadas el 6-12-2026)',
    fuentes: [
      { texto: 'JR Central: tarifas para adultos y niños', url: 'https://global.jr-central.co.jp/en/tickets/type/adults_children.html' },
      { texto: 'Japan Guide: viajar con niños en Japón', url: 'https://www.japan-guide.com/e/e2460.html' },
      { texto: 'Acuario Kaiyukan de Osaka (web oficial)', url: 'https://www.kaiyukan.com/' },
      { texto: 'Museo del Ferrocarril de Kioto (web oficial)', url: 'https://www.kyotorailwaymuseum.jp/en/' },
      { texto: 'Universal Studios Japan (web oficial)', url: 'https://www.usj.co.jp/web/en/us' },
      { texto: 'Museo de Anpanman de Kobe (web oficial)', url: 'https://www.kobe-anpanman.jp/' },
    ],
    final: { titulo: '¿Cuándo viajáis y cuántos sois?', texto: 'Dime la fecha, cuántos adultos y niños sois, qué edades tienen y dónde os alojáis.', boton: 'Escríbeme por WhatsApp' },
    altFoto: 'Ciervos en el parque de Nara',
    saludo: 'Hola Tony, escribo desde la página de Japón con niños.\n\nFecha:\nPersonas (y edades de los niños):\nHotel:',
    volver: '← Volver a la página de Tony',
  },
  'bebes-es': {
    lang: 'es', ruta: '/es/japon-con-bebes/', inicio: '/es/', grupo: 'bebes',
    foto: { clave: 'nara-parque', lugar: 'Parque de Nara' }, og: '/v8/og/nara.jpg',
    seo: {
      titulo: `Japón con bebés: guía privado en español, ${es(PRECIO_GUIA.medio)} por grupo | Tony Kansai Guide`,
      descripcion: `Viajar a Japón con un bebé: trenes, cambiadores, salas de lactancia y comida. Guía privado en español en Kioto, Osaka y Nara, ${es(PRECIO_GUIA.medio)} medio día por grupo.`,
    },
    antetitulo: 'Kansai · Bebés',
    titulo: '¿Se puede viajar a Japón con un bebé? ¿Hay guía privado en español?',
    respuesta: `Sí. Japón es un destino fácil y seguro para ir con niños, también con bebés, según Japan Guide: hay cambiadores en muchos baños públicos y salas para dar el pecho en grandes almacenes y parques temáticos. Tony, un guía español que vive en Osaka, hace tours privados en español con recogida en el hotel y ritmo adaptado. El precio es por grupo, no por persona: medio día (4 h) ${es(PRECIO_GUIA.medio)} y día completo (8 h) ${es(PRECIO_GUIA.completo)}, hasta 6 personas${NOTA_RESTO.es}.`,
    actualizado: 'Actualizado: dic. 2026',
    cta: 'Escríbeme por WhatsApp',
    secciones: [
      {
        titulo: 'Trenes y estaciones con un bebé',
        lista: [
          'Los menores de 1 año viajan gratis en tren si no ocupan asiento reservado; de 1 a 5 años, hasta dos niños por adulto viajan gratis.',
          'La mayoría de las grandes estaciones tienen ascensores, aunque no siempre están en el sitio más cómodo: contad con tiempo extra para los transbordos, sobre todo con cochecito.',
          'Evitad las horas punta (de 7:00 a 9:00 y de 17:00 a 19:00 entre semana): los andenes se llenan y es fácil separarse. En Osaka y Tokio se nota más.',
          'Muchos trenes locales tienen asientos prioritarios para quien viaja con niños pequeños.',
        ],
      },
      {
        titulo: 'Cambiar, dar de mamar y comer',
        lista: [
          'Cada vez hay más cambiadores en los baños públicos, tanto de mujeres como de hombres. Los baños públicos son gratuitos y abundan en estaciones, centros comerciales y tiendas de conveniencia.',
          'Los grandes almacenes, los centros comerciales y los parques temáticos suelen tener salas con cabinas privadas para dar el pecho y cambiadores.',
          'Dar el pecho en público está permitido, pero conviene ser discreta.',
          'Los restaurantes familiares y los de sushi en cinta suelen ser los más cómodos con niños; los puestos pequeños de comida son estrechos y con barra, y mejor evitarlos.',
        ],
      },
      {
        titulo: 'Qué cambia en el tour',
        lista: [
          'Hacemos el día alrededor de las siestas y las comidas del bebé, con paradas largas y sin prisa.',
          'Elijo recorridos con poco camino: Nara (los ciervos y el Gran Buda de Tōdai-ji, a unos 45 minutos de Osaka) o una mañana tranquila en Osaka.',
          'En templos con escaleras, cuestas o grava suele ir mejor una mochila portabebés que un cochecito.',
        ],
      },
      {
        titulo: 'Lo que paga un grupo',
        tabla: {
          cabecera: ['Duración', 'Precio por grupo (resto del año, 1 de mayo – 14 de octubre)'],
          filas: [
            ['4 horas (medio día)', es(PRECIO_GUIA.medio)],
            ['8 horas (día completo)', es(PRECIO_GUIA.completo)],
          ],
          nota: 'Precio por grupo de hasta 6 personas, no por persona. En sakura, otoño e invierno el precio cambia: ver la página de precios. Trenes, entradas y comidas no están incluidos. Si sois más de 6, escríbeme.',
        },
      },
      {
        titulo: 'Cómo reservar',
        parrafos: [
          'Escríbeme por WhatsApp con la fecha, cuántos sois y dónde os alojáis. Contesto yo, no una agencia.',
          'Se paga en efectivo, en yenes, el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). La cancelación es gratuita hasta 72 horas antes.',
        ],
      },
    ],
    precios: {
      titulo: 'El mismo precio para 2 que para 6',
      texto: 'Solo vuestra familia, a vuestro ritmo. Recogida en el hotel en Osaka, Kioto, Nara o Kobe.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'Trenes, entradas y comidas no están incluidos.',
        'Cancelación gratuita hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Es seguro viajar a Japón con un bebé?', r: 'Japan Guide lo describe como un destino fácil y seguro de recorrer con niños. Con un bebé, lo que más pesa es no llenar el día: dos o tres cosas bien hechas y tiempo para dormir y comer.' },
      { p: '¿Pagan los bebés el tren?', r: 'Los menores de 1 año viajan gratis salvo que ocupen un asiento reservado, y entonces se les aplica la tarifa infantil. De 1 a 5 años, hasta dos niños por adulto viajan gratis; del tercero en adelante se paga la tarifa infantil (50 %). Cada compañía puede tener sus propias condiciones, y antes de cada trayecto os digo qué toca pagar.' },
      { p: '¿Hay cambiadores y salas de lactancia?', r: 'Sí: cada vez hay más cambiadores en los baños públicos, y los grandes almacenes, los centros comerciales y los parques temáticos suelen tener salas de lactancia con cabinas privadas.' },
      { p: '¿Es mejor cochecito o mochila portabebés?', r: 'Depende de la ruta. Las estaciones grandes tienen ascensores, pero no siempre bien situados; los templos tienen escaleras y grava. Con bebés suele ir mejor la mochila; con niños de 2 a 4 años, un cochecito ligero y plegable.' },
      { p: '¿Se puede dar el pecho en público en Japón?', r: 'Está permitido, pero conviene ser discreta. Hay salas de lactancia con cabinas en grandes almacenes, centros comerciales y parques temáticos.' },
      { p: '¿Dónde dormir con un bebé en Japón?', r: 'Los hoteles occidentales cobran por habitación y limitan cuántas personas caben; los menores de 12 años suelen poder dormir con un adulto. Las cunas y camas supletorias están disponibles en muchos hoteles por un suplemento. Cada hotel tiene su política, así que conviene preguntarla antes de reservar.' },
      { p: '¿Cuánto cuesta el tour para una familia con un bebé?', r: 'El precio es por grupo, no por persona: medio día (4 horas) 38.000 ¥ y día completo (8 horas) 58.000 ¥, hasta 6 personas. No se cobra aparte por los niños ni por el bebé.' },
      { p: '¿Qué hacemos si el bebé se duerme o se pone nervioso?', r: 'El plan se adapta: se hace una parada, se acorta o se cambia el recorrido. Para eso es un tour privado y no una excursión con horario cerrado.' },
    ],
    fuentesTitulo: 'Fuentes (comprobadas el 7-12-2026)',
    fuentes: [
      { texto: 'Japan Guide: viajar con niños en Japón', url: 'https://www.japan-guide.com/e/e2460.html' },
    ],
    final: { titulo: 'Japón con un bebé: ¿cuándo y cuántos?', texto: 'Dime la fecha, cuántos sois, la edad del bebé y dónde os alojáis.', boton: 'Escríbeme por WhatsApp' },
    altFoto: 'Ciervos en el parque de Nara',
    saludo: 'Hola Tony, escribo desde la página de Japón con bebés.\n\nFecha:\nPersonas (y edad del bebé):\nHotel:',
    volver: '← Volver a la página de Tony',
  },
  'verano-es': {
    lang: 'es', ruta: '/es/japon-con-ninos-en-verano/', inicio: '/es/', grupo: 'verano',
    foto: { clave: 'kioto-arashiyama', lugar: 'Arashiyama' }, og: '/v8/og/kyoto.jpg',
    seo: {
      titulo: `Japón en verano con niños: calor, golpe de calor y guía privado | Tony Kansai Guide`,
      descripcion: `Julio y agosto en Kioto y Osaka con niños: cómo evitar el golpe de calor, qué hacer por la mañana y con aire acondicionado. Guía privado en español, ${es(PRECIO_GUIA.medio)} por grupo.`,
    },
    antetitulo: 'Kansai · Verano',
    titulo: '¿Se puede viajar a Japón en verano con niños? ¿Cómo se lleva el calor?',
    respuesta: `Sí, pero hay que organizar el día en torno al calor. La guía oficial de turismo de Kioto avisa de que los turistas están especialmente expuestos al golpe de calor porque pasan mucho tiempo al aire libre. Con niños, lo que funciona es salir temprano, hacer pausas con aire acondicionado y beber con frecuencia. Tony, un guía español que vive en Osaka, adapta el tour privado a la hora del día y al calor. El precio es por grupo, no por persona: medio día (4 h) ${es(PRECIO_GUIA.medio)} y día completo (8 h) ${es(PRECIO_GUIA.completo)}, hasta 6 personas${NOTA_RESTO.es}.`,
    actualizado: 'Actualizado: dic. 2026',
    cta: 'Escríbeme por WhatsApp',
    secciones: [
      {
        titulo: 'Cómo organizar un día de calor con niños',
        lista: [
          'Salid temprano: lo que está al aire libre, como Fushimi Inari, Arashiyama o el parque de Nara, por la mañana.',
          'En las horas centrales, sitios cubiertos o con aire acondicionado: museos, el acuario Kaiyukan, centros comerciales.',
          'Mirad cada día la previsión y el índice de calor (WBGT): según la guía de Kioto, cuando se prevé un WBGT de 33 o más se emite un aviso de golpe de calor el día antes y el mismo día.',
          'Llevad agua y bebidas con electrolitos, sombrilla o abanico, gorra y ropa ligera. Kioto tiene puntos gratuitos para rellenar botellas.',
          'Si algún niño se encuentra mal, paramos: la prioridad es su bienestar, no el plan.',
        ],
      },
      {
        titulo: 'Qué hace distinto el tour privado en verano',
        lista: [
          'La hora de salida se ajusta al calor: podemos empezar antes y acabar antes.',
          'Elijo tramos cortos entre una pausa y otra y paradas con sombra o aire acondicionado.',
          'Si el día amanece con aviso de calor, cambiamos el recorrido por uno más cubierto.',
        ],
      },
      {
        titulo: 'Lo que paga un grupo',
        tabla: {
          cabecera: ['Duración', 'Precio por grupo (resto del año, 1 de mayo – 14 de octubre)'],
          filas: [
            ['4 horas (medio día)', es(PRECIO_GUIA.medio)],
            ['8 horas (día completo)', es(PRECIO_GUIA.completo)],
          ],
          nota: 'Precio por grupo de hasta 6 personas, no por persona. En sakura, otoño e invierno el precio cambia: ver la página de precios. Trenes, entradas y comidas no están incluidos. Si sois más de 6, escríbeme.',
        },
      },
      {
        titulo: 'Cómo reservar',
        parrafos: [
          'Escríbeme por WhatsApp con la fecha, cuántos sois y dónde os alojáis. Contesto yo, no una agencia.',
          'Se paga en efectivo, en yenes, el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). La cancelación es gratuita hasta 72 horas antes.',
        ],
      },
    ],
    precios: {
      titulo: 'El mismo precio para 2 que para 6',
      texto: 'Solo vuestra familia, a vuestro ritmo. Recogida en el hotel en Osaka, Kioto, Nara o Kobe.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'Trenes, entradas y comidas no están incluidos.',
        'Cancelación gratuita hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Hace mucho calor en Japón en verano?', r: 'Sí. Kioto y Osaka son calurosas y húmedas en verano, y la guía oficial de turismo de Kioto avisa del riesgo de golpe de calor, sobre todo para quien pasa muchas horas al aire libre.' },
      { p: '¿Cómo evito el golpe de calor con niños?', r: 'Salid pronto, haced pausas a la sombra o con aire acondicionado, bebed con frecuencia (mejor con electrolitos), y usad gorra, ropa ligera y sombrilla. Mirad la previsión del índice de calor cada día.' },
      { p: '¿Qué es el WBGT?', r: 'Es el índice de calor que usa Japón. Según la guía de turismo de Kioto, cuando se prevé un WBGT de 33 o más se emite una alerta de golpe de calor, a las 17:00 del día anterior y a las 5:00 del mismo día. En esos días conviene quedarse en sitios cubiertos.' },
      { p: '¿Hay dónde rellenar agua en Kioto?', r: 'Sí: Kioto tiene puntos gratuitos para rellenar botellas, que se ven en el mapa Kyoto Smart Navi, según su guía oficial de turismo.' },
      { p: '¿Qué plan es bueno con niños en un día muy caluroso?', r: 'Por la mañana, sitios abiertos como Nara o Arashiyama; al mediodía, el acuario Kaiyukan de Osaka, un museo o un centro comercial. El día se reparte según el tiempo.' },
      { p: '¿Cuánto cuesta el tour en familia en verano?', r: 'El mismo precio que el resto del año, por grupo y no por persona: medio día (4 horas) 38.000 ¥ y día completo (8 horas) 58.000 ¥, hasta 6 personas.' },
      { p: '¿Qué pasa si hay un aviso de calor el día del tour?', r: 'Se cambia el plan por uno más cubierto o se mueve la fecha. La cancelación es gratuita hasta 72 horas antes.' },
    ],
    fuentesTitulo: 'Fuentes (comprobadas el 7-12-2026)',
    fuentes: [
      { texto: 'Kyoto Travel: prevención del golpe de calor', url: 'https://kyoto.travel/es/travel-inspiration/heatstroke-prevention/' },
      { texto: 'Kyoto Travel: cómo evitar el golpe de calor al viajar por Japón', url: 'https://kyoto.travel/en/news/avoid-heatstroke-while-traveling-in-japan/' },
      { texto: 'Acuario Kaiyukan de Osaka (web oficial)', url: 'https://www.kaiyukan.com/' },
    ],
    final: { titulo: '¿Verano en Japón con niños?', texto: 'Dime la fecha, cuántos sois, qué edades tienen y dónde os alojáis.', boton: 'Escríbeme por WhatsApp' },
    altFoto: 'Bosque de bambú de Arashiyama, Kioto',
    saludo: 'Hola Tony, escribo desde la página de Japón en verano con niños.\n\nFecha:\nPersonas (y edades):\nHotel:',
    volver: '← Volver a la página de Tony',
  },
  'movilidad-es': {
    lang: 'es', ruta: '/es/japon-abuelos-movilidad-reducida/', inicio: '/es/', grupo: 'movilidad',
    foto: { clave: 'osaka-castillo', lugar: 'Castillo de Osaka' }, og: '/v8/og/osaka.jpg',
    seo: {
      titulo: `Japón con abuelos o movilidad reducida: guía privado en español | Tony Kansai Guide`,
      descripcion: `Viajar a Kioto y Osaka con abuelos, silla de ruedas o poca movilidad: recursos oficiales y un guía privado en español que adapta el ritmo. ${es(PRECIO_GUIA.medio)} medio día por grupo.`,
    },
    antetitulo: 'Kansai · Movilidad reducida',
    titulo: '¿Se puede viajar a Japón con abuelos o con movilidad reducida?',
    respuesta: `Sí, con preparación. Kioto tiene una guía oficial de turismo accesible (Universal Sightseeing) con información de instalaciones sin barreras, baños, restaurantes y alquiler de sillas de ruedas, y un conserje de turismo universal que atiende consultas gratis. Tony, un guía español que vive en Osaka, hace tours privados en español para viajeros con movilidad limitada, con recogida en el hotel y ritmo adaptado. El precio es por grupo, no por persona: medio día (4 h) ${es(PRECIO_GUIA.medio)} y día completo (8 h) ${es(PRECIO_GUIA.completo)}, hasta 6 personas${NOTA_RESTO.es}.`,
    actualizado: 'Actualizado: dic. 2026',
    cta: 'Escríbeme por WhatsApp',
    secciones: [
      {
        titulo: 'Qué dicen los recursos oficiales de Kioto',
        lista: [
          'La guía Universal Sightseeing de la ciudad reúne los lugares con instalaciones sin barreras, baños y restaurantes accesibles, y dónde alquilar sillas de ruedas.',
          'Hay un conserje de turismo universal al que se puede consultar gratis antes del viaje.',
          'En el Centro de Información Turística de Kioto (Kyo Navi) hay sillas de ruedas gratuitas, pero no se pueden reservar.',
          'Conviene confirmar en la web oficial el estado de cada lugar antes de ir: los accesos de templos y santuarios pueden cambiar.',
        ],
      },
      {
        titulo: 'Qué cambia en el tour con abuelos',
        lista: [
          'Recogida en el vestíbulo del hotel: no hay que encontrarnos en un sitio concurrido.',
          'La ruta se hace a medida: menos escaleras y cuestas, más paradas para sentarse y para comer.',
          'Si unos quieren seguir y otros descansar, se organiza el día en dos tramos.',
          'En trenes, elegimos horas fuera de la punta y usamos los ascensores de las estaciones; los asientos prioritarios existen en muchos trenes locales.',
        ],
      },
      {
        titulo: 'Lo que paga un grupo',
        tabla: {
          cabecera: ['Duración', 'Precio por grupo (resto del año, 1 de mayo – 14 de octubre)'],
          filas: [
            ['4 horas (medio día)', es(PRECIO_GUIA.medio)],
            ['8 horas (día completo)', es(PRECIO_GUIA.completo)],
          ],
          nota: 'Precio por grupo de hasta 6 personas, no por persona. En sakura, otoño e invierno el precio cambia: ver la página de precios. Trenes, entradas y comidas no están incluidos. Si sois más de 6, escríbeme.',
        },
      },
      {
        titulo: 'Cómo reservar',
        parrafos: [
          'Escríbeme por WhatsApp con la fecha, cuántos sois y dónde os alojáis. Contesto yo, no una agencia.',
          'Se paga en efectivo, en yenes, el día del tour; por Wise, solo lo que haya que reservar antes (entradas, transporte). La cancelación es gratuita hasta 72 horas antes.',
        ],
      },
    ],
    precios: {
      titulo: 'El mismo precio para 2 que para 6',
      texto: 'Solo vuestro grupo, a vuestro ritmo. Recogida en el hotel en Osaka, Kioto, Nara o Kobe.',
      medio: 'Medio día · 4 horas', completo: 'Día completo · 8 horas', porGrupo: 'por grupo, hasta 6 personas',
      notas: [
        'Trenes, entradas y comidas no están incluidos.',
        'Cancelación gratuita hasta 72 horas antes.',
      ],
    },
    faqTitulo: 'Preguntas frecuentes',
    faq: [
      { p: '¿Hay guía privado en español para personas con movilidad reducida?', r: 'Sí. Tony hace tours privados en español para viajeros con movilidad limitada: recogida en el hotel, ritmo propio y ruta a medida. Antes del tour me cuentas qué necesita cada persona (bastón, andador, silla de ruedas) y preparo el recorrido.' },
      { p: '¿Se puede alquilar una silla de ruedas en Kioto?', r: 'Según la guía oficial de turismo de Kioto, en el Centro de Información Turística (Kyo Navi) hay sillas de ruedas gratuitas, pero no se aceptan reservas. La misma guía indica dónde alquilar otras.' },
      { p: '¿Dónde consultar la accesibilidad de un templo o un museo?', r: 'En la guía Universal Sightseeing de Kioto, que reúne información de instalaciones sin barreras, baños y restaurantes, y en su conserje de turismo universal, que atiende consultas gratis.' },
      { p: '¿Son accesibles las estaciones de tren?', r: 'La mayoría de las grandes estaciones tienen ascensores, aunque no siempre están en el sitio más cómodo, según Japan Guide. Por eso conviene dejar tiempo extra en los transbordos.' },
      { p: '¿Qué lugares elegís para abuelos?', r: 'Los que tienen poco desnivel y sitios donde sentarse: depende de cada persona, y el recorrido se decide con vosotros antes del tour. Si hay lugares con escaleras que queréis ver, buscamos alternativas.' },
      { p: '¿Cuánto cuesta el tour?', r: 'Por grupo, no por persona: medio día (4 horas) 38.000 ¥ y día completo (8 horas) 58.000 ¥, hasta 6 personas. Trenes, entradas y comidas aparte.' },
      { p: '¿Y si alguien se cansa a mitad de día?', r: 'Se acorta o se cambia el plan: el tour es privado, y la salud y el cansancio mandan sobre el itinerario. La cancelación es gratuita hasta 72 horas antes.' },
    ],
    fuentesTitulo: 'Fuentes (comprobadas el 7-12-2026)',
    fuentes: [
      { texto: 'Kyoto Travel: Universal Sightseeing (turismo accesible)', url: 'https://kyoto.travel/en/universal-sightseeing' },
      { texto: 'Japan Guide: viajar con niños en Japón', url: 'https://www.japan-guide.com/e/e2460.html' },
    ],
    final: { titulo: '¿Viajáis con abuelos?', texto: 'Dime la fecha, cuántos sois, qué necesita cada persona y dónde os alojáis.', boton: 'Escríbeme por WhatsApp' },
    altFoto: 'Castillo de Osaka',
    saludo: 'Hola Tony, escribo desde la página de Japón con abuelos o movilidad reducida.\n\nFecha:\nPersonas (y necesidades):\nHotel:',
    volver: '← Volver a la página de Tony',
  },
}
