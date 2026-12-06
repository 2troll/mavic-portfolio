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
import { yenLocal } from './formato'

const es = (n: number) => yenLocal(n, 'es')

export const RESPUESTA_NINOS: Record<'familia-es', PaginaRespuesta> = {
  'familia-es': {
    lang: 'es', ruta: '/es/japon-con-ninos/', inicio: '/es/', grupo: 'familia',
    foto: { clave: 'nara-parque', lugar: 'Parque de Nara' }, og: '/v8/og/nara.jpg',
    seo: {
      titulo: `Japón con niños: guía privado en español para familias, ${es(PRECIO_GUIA.medio)} por grupo | Tony Kansai Guide`,
      descripcion: `Japón en familia con guía privado en español: Kioto, Osaka y Nara con niños y bebés. ${es(PRECIO_GUIA.medio)} medio día o ${es(PRECIO_GUIA.completo)} día completo por grupo de hasta 6, no por niño.`,
    },
    antetitulo: 'Kansai · Familias',
    titulo: '¿Hay un guía privado en español para ir a Japón con niños?',
    respuesta: `Sí: Tony, un guía español que vive en Osaka, hace tours privados en español para familias por Kioto, Osaka, Nara, Kobe y Himeji, con recogida en el hotel. El precio es por grupo, no por persona ni por niño: medio día (4 h) ${es(PRECIO_GUIA.medio)} y día completo (8 h) ${es(PRECIO_GUIA.completo)}, hasta 6 personas. El ritmo y las paradas los marcan los niños.`,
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
        titulo: 'Cómo reservar',
        parrafos: [
          'Escríbeme por WhatsApp con la fecha, cuántos sois, las edades de los niños y dónde os alojáis. Contesto yo, no una agencia.',
          'Se paga en efectivo, en yenes, el día del tour, o por adelantado. La cancelación es gratuita hasta 72 horas antes.',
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
      { p: '¿Cómo se paga el tour si viajamos desde Latinoamérica?', r: 'En efectivo, en yenes, el día del tour; o por adelantado por PayPal, Wise o enlace de pago con tarjeta una vez confirmada la fecha. En esta página ves el precio en euros al cambio de hoy, y el pago se acuerda por WhatsApp.' },
      { p: '¿Qué llevar en la mochila para un día de tour con niños?', r: 'Agua, algo de picar, toallitas, una muda ligera, una bolsa para la basura (en Japón hay pocas papeleras, y la basura se lleva uno hasta que encuentra una) y una tarjeta de transporte recargable. Dinero en efectivo: muchos sitios pequeños no aceptan tarjeta. Las propinas no se dejan.' },
      { p: '¿Cómo reservo y se puede cancelar?', r: 'Escríbeme por WhatsApp (+34 634 193 106) o a tony@tonykansaiguide.com con las fechas, cuántos sois y las edades de los niños. Se paga en efectivo, en yenes, el día del tour, o por adelantado por PayPal, Wise o enlace de pago cuando la fecha esté confirmada. La cancelación es gratuita hasta 72 horas antes.' },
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
}
