// Guía local por ciudad (20-12-2026): texto propio de cada página para que Kobe y
// Himeji no repitan la misma plantilla (Google: «scaled content abuse»). Solo datos
// comprobados en fuentes oficiales o de prensa a 20-12-2026; nada inventado sobre
// los guías ni sobre clientes. Si cambia un precio o un horario, cambiarlo aquí.
// Fuentes: himejicastle.jp (precios desde el 1-3-2026), mt-shosha.info (bus 8),
// hyogo-tourism.jp, kobe-port-tower.com (reapertura 26-4-2024), gltjp.com (trenes).

import type { CiudadId, Lengua } from './ciudades'

type T = Record<Lengua, string>
const t = (es: string, en: string, ar: string, ru: string): T => ({ es, en, ar, ru })

export interface Bloque { h: T; p: T }
export interface GuiaLocal { titulo: T; bloques: Bloque[] }

export const GUIA_LOCAL: Partial<Record<CiudadId, GuiaLocal>> = {
  kobe: {
    titulo: t('Kobe, explicada por partes', 'Kobe, piece by piece', 'كوبي، جزءاً جزءاً', 'Кобе по частям'),
    bloques: [
      {
        h: t('Cómo llegar desde Osaka', 'Getting there from Osaka', 'الوصول من أوساكا', 'Как добраться из Осаки'),
        p: t(
          'Desde la estación JR de Osaka, el tren Special Rapid llega a Sannomiya en unos 21 minutos por 420 ¥. Hankyu y Hanshin salen de Umeda y cuestan 330 ¥, con unos minutos más de viaje. El tren bala de Shin-Osaka a Shin-Kobe tarda 13 minutos, pero deja lejos del puerto. Ojo: el Special Rapid no para en Motomachi, la estación del barrio chino.',
          'From JR Osaka Station, the Special Rapid reaches Sannomiya in about 21 minutes for ¥420. Hankyu and Hanshin leave from Umeda for ¥330 and take a few minutes longer. The bullet train from Shin-Osaka to Shin-Kobe takes 13 minutes but leaves you far from the harbour. Note that the Special Rapid does not stop at Motomachi, the Chinatown station.',
          'من محطة أوساكا التابعة لـJR يصل قطار Special Rapid إلى سانّوميا في نحو ٢١ دقيقة مقابل ٤٢٠ ين. قطارات هانكيو وهانشين تنطلق من أوميدا بـ٣٣٠ يناً وتستغرق دقائق أكثر. القطار السريع من شين-أوساكا إلى شين-كوبي يستغرق ١٣ دقيقة لكنه يتركك بعيداً عن الميناء. انتبه: قطار Special Rapid لا يتوقف في موتوماتشي، محطة الحي الصيني.',
          'От станции JR Осака скорый Special Rapid идёт до Санномии около 21 минуты и стоит 420 иен. Поезда Hankyu и Hanshin отправляются из Умэды за 330 иен и едут чуть дольше. Синкансэн от Син-Осаки до Син-Кобе идёт 13 минут, но высаживает далеко от порта. Важно: Special Rapid не останавливается в Мотомати, у Чайнатауна.',
        ),
      },
      {
        h: t('Una ciudad entre el monte y el mar', 'A city between mountain and sea', 'مدينة بين الجبل والبحر', 'Город между горами и морем'),
        p: t(
          'Kobe es estrecha: los montes Rokko quedan al norte y el puerto al sur, así que todo es cuesta arriba o cuesta abajo. Lo práctico es empezar arriba, en Kitano, y bajar andando hacia el mar a lo largo del día. Así las piernas cansadas van siempre en bajada.',
          'Kobe is a narrow strip: the Rokko mountains rise to the north and the port lies to the south, so every walk is uphill or downhill. The practical plan is to start high, in Kitano, and walk down towards the sea as the day goes on, so tired legs always go downhill.',
          'كوبي مدينة ضيّقة: جبال روكّو في الشمال والميناء في الجنوب، فكل مشي إما صعود أو نزول. الخطة العملية أن نبدأ من الأعلى في كيتانو ثم ننزل مشياً نحو البحر مع مرور اليوم، فتكون الأرجل المتعبة دائماً في النزول.',
          'Кобе вытянут узкой полосой: горы Рокко на севере, порт на юге, поэтому любая прогулка идёт либо в гору, либо под гору. Удобнее начинать наверху, в Китано, и в течение дня спускаться к морю, чтобы уставшие ноги шли вниз.',
        ),
      },
      {
        h: t('La mezquita de 1935', 'The 1935 mosque', 'مسجد عام ١٩٣٥', 'Мечеть 1935 года'),
        p: t(
          'La Mezquita de Kobe se abrió en 1935 y fue la primera de Japón. Aguantó los bombardeos de 1945 y el gran terremoto de Hanshin de 1995 casi sin daños. Se puede visitar fuera de las horas de oración, con ropa que cubra brazos y piernas; las mujeres entran con pañuelo. En nuestras rutas se hace hueco para rezar aquí.',
          'Kobe Mosque opened in 1935 and was the first mosque in Japan. It came through the 1945 air raids and the 1995 Great Hanshin earthquake almost undamaged. Visitors are welcome outside prayer times, with arms and legs covered; women wear a headscarf. Our routes leave time to pray here.',
          'افتُتح مسجد كوبي عام ١٩٣٥ وكان أول مسجد في اليابان. صمد أمام غارات ١٩٤٥ وزلزال هانشين الكبير عام ١٩٩٥ دون أضرار تُذكر. تُتاح الزيارة خارج أوقات الصلاة بلباس يغطي الذراعين والساقين، وتدخل النساء بحجاب. في جولاتنا نترك وقتاً للصلاة هنا.',
          'Мечеть Кобе открылась в 1935 году и стала первой мечетью Японии. Она пережила бомбардировки 1945 года и Великое землетрясение Хансин 1995 года почти без повреждений. Посетить её можно вне времени намаза, в одежде, закрывающей руки и ноги; женщины входят в платке. В наших маршрутах есть время на молитву здесь.',
        ),
      },
      {
        h: t('Kitano y el puerto de 1868', 'Kitano and the 1868 port', 'كيتانو وميناء ١٨٦٨', 'Китано и порт 1868 года'),
        p: t(
          'El puerto de Kobe se abrió al comercio extranjero en 1868. Los comerciantes europeos y americanos se construyeron casas en la ladera de Kitano, y varias de esas mansiones de madera y ladrillo siguen abiertas como museos. Es el único barrio de Kansai donde una calle japonesa parece de otro continente.',
          'The port of Kobe opened to foreign trade in 1868. European and American merchants built their homes on the Kitano hillside, and several of those wooden and brick mansions are still open as museums. It is the one neighbourhood in Kansai where a Japanese street looks like another continent.',
          'فُتح ميناء كوبي للتجارة الخارجية عام ١٨٦٨. بنى التجار الأوروبيون والأمريكيون بيوتهم على منحدر كيتانو، وما زالت عدة قصور خشبية وطوبية منها مفتوحة كمتاحف. إنه الحي الوحيد في كانساي الذي يبدو فيه شارع ياباني وكأنه في قارة أخرى.',
          'Порт Кобе открылся для иностранной торговли в 1868 году. Европейские и американские купцы строили дома на склоне Китано, и несколько этих особняков из дерева и кирпича до сих пор работают как музеи. Это единственный район Кансая, где японская улица похожа на другой континент.',
        ),
      },
      {
        h: t('El puerto, la torre y el muelle del terremoto', 'The harbour, the tower and the earthquake pier', 'الميناء والبرج ورصيف الزلزال', 'Гавань, башня и причал землетрясения'),
        p: t(
          'La Port Tower, roja y de 108 metros, es de 1963. Reabrió el 26 de abril de 2024 tras su reforma, con una terraza nueva en lo alto; la entrada va con hora fijada. Al lado, en el parque Meriken, se conserva tal cual quedó un tramo del muelle roto por el terremoto de 1995. Es el mejor sitio para entender qué le pasó a la ciudad.',
          'The red, 108-metre Port Tower dates from 1963. It reopened on 26 April 2024 after renovation, with a new rooftop deck; entry is by timed ticket. Next to it in Meriken Park, a stretch of the pier broken by the 1995 earthquake has been left exactly as it was. It is the best place to understand what happened to the city.',
          'برج الميناء الأحمر بارتفاع ١٠٨ أمتار يعود إلى عام ١٩٦٣. أُعيد افتتاحه في ٢٦ أبريل ٢٠٢٤ بعد التجديد مع سطح علوي جديد، والدخول بتذكرة ذات موعد محدد. بجانبه في حديقة ميريكن جزء من الرصيف حطّمه زلزال ١٩٩٥ تُرك كما هو. إنه أفضل مكان لفهم ما حدث للمدينة.',
          'Красная портовая башня высотой 108 метров построена в 1963 году. После реконструкции она вновь открылась 26 апреля 2024 года с новой смотровой площадкой на крыше; вход по билетам на определённое время. Рядом, в парке Мэрикэн, участок причала, разрушенный землетрясением 1995 года, оставлен как есть. Лучшее место, чтобы понять, что пережил город.',
        ),
      },
      {
        h: t('Si sobra medio día: Arima o Maya', 'With half a day more: Arima or Maya', 'إن بقي نصف يوم: أريما أو مايا', 'Если есть ещё полдня: Арима или Мая'),
        p: t(
          'Al otro lado del Rokko está Arima Onsen, una de las aguas termales más antiguas de Japón, con dos tipos de agua: la «de oro», marrón por el hierro, y la «de plata», transparente. Si preferís vistas, desde el monte Maya se ve de noche toda la bahía; es una de las tres vistas nocturnas más famosas del país.',
          'On the far side of Rokko lies Arima Onsen, one of the oldest hot springs in Japan, with two kinds of water: "gold", brown with iron, and "silver", clear. If you prefer views, Mount Maya shows the whole bay lit up at night; it is one of the three most famous night views in the country.',
          'خلف جبال روكّو تقع أريما أونسن، من أقدم الينابيع الحارة في اليابان، بنوعين من الماء: «الذهبي» البنّي بسبب الحديد، و«الفضي» الشفاف. ولمن يفضّل المناظر، يُظهر جبل مايا الخليج كله مضاءً ليلاً، وهو من أشهر ثلاثة مناظر ليلية في البلاد.',
          'По ту сторону Рокко находится Арима Онсэн, один из старейших горячих источников Японии, с двумя видами воды: «золотой», бурой от железа, и «серебряной», прозрачной. Если хочется видов, с горы Мая ночью виден весь залив; это один из трёх самых известных ночных видов страны.',
        ),
      },
    ],
  },
  himeji: {
    titulo: t('Himeji, lo que conviene saber antes de ir', 'Himeji: what to know before you go', 'هيميجي: ما يجب معرفته قبل الذهاب', 'Химэдзи: что знать до поездки'),
    bloques: [
      {
        h: t('Cómo llegar y cuánto se tarda', 'Getting there and how long it takes', 'الوصول والمدة', 'Как добраться и сколько ехать'),
        p: t(
          'El tren bala de Shin-Osaka a Himeji tarda entre 23 y 30 minutos. El Special Rapid de JR desde la estación de Osaka tarda alrededor de una hora y cuesta menos de la mitad. Desde la estación al castillo hay un kilómetro en línea recta por la avenida Ōtemae: 15 o 20 minutos andando, con el castillo delante todo el rato.',
          'The bullet train from Shin-Osaka to Himeji takes 23 to 30 minutes. The JR Special Rapid from Osaka Station takes about an hour and costs less than half. From the station to the castle it is one straight kilometre along Ōtemae Avenue: 15 to 20 minutes on foot, with the castle in front of you the whole way.',
          'القطار السريع من شين-أوساكا إلى هيميجي يستغرق بين ٢٣ و٣٠ دقيقة. قطار Special Rapid من محطة أوساكا يستغرق نحو ساعة بأقل من نصف السعر. من المحطة إلى القلعة كيلومتر واحد مستقيم عبر شارع أوتيماي: ١٥ إلى ٢٠ دقيقة مشياً والقلعة أمامك طوال الطريق.',
          'Синкансэн от Син-Осаки до Химэдзи идёт от 23 до 30 минут. Special Rapid от станции JR Осака идёт около часа и стоит меньше половины. От вокзала до замка ровно километр по прямой улице Отэмаэ: 15–20 минут пешком, и замок всё время перед глазами.',
        ),
      },
      {
        h: t('Las entradas desde marzo de 2026', 'Tickets since March 2026', 'التذاكر منذ مارس ٢٠٢٦', 'Билеты с марта 2026 года'),
        p: t(
          'Desde el 1 de marzo de 2026 la entrada cuesta 2.500 ¥ para mayores de 18 años que no viven en Himeji; los menores de 18 entran gratis. La entrada combinada con el jardín Kōko-en cuesta 2.600 ¥, así que compensa casi siempre. Es la entrada de castillo más cara de Japón, y el dinero va a reforzar los muros de piedra.',
          'Since 1 March 2026 admission is ¥2,500 for anyone 18 or over who does not live in Himeji; under-18s enter free. The combined ticket with Kōko-en Garden is ¥2,600, so it is almost always worth it. It is now the most expensive castle ticket in Japan, and the money goes into reinforcing the stone walls.',
          'منذ ١ مارس ٢٠٢٦ أصبحت التذكرة ٢٥٠٠ ين لمن عمره ١٨ عاماً فأكثر ولا يسكن في هيميجي، ويدخل من هم دون ١٨ مجاناً. التذكرة المشتركة مع حديقة كوكو-إن بـ٢٦٠٠ ين، لذا تستحق في أغلب الأحيان. إنها الآن أغلى تذكرة قلعة في اليابان، وتذهب الأموال لتقوية الأسوار الحجرية.',
          'С 1 марта 2026 года вход стоит 2500 иен для всех от 18 лет, кто не живёт в Химэдзи; до 18 лет вход бесплатный. Совмещённый билет с садом Кокоэн стоит 2600 иен, так что почти всегда выгоден. Теперь это самый дорогой вход в замок в Японии, а деньги идут на укрепление каменных стен.',
        ),
      },
      {
        h: t('Por qué este castillo es distinto', 'Why this castle is different', 'لماذا هذه القلعة مختلفة', 'Чем этот замок отличается'),
        p: t(
          'La torre principal que se ve hoy la terminó el señor Ikeda Terumasa en 1609. Nunca ardió ni la destruyó una guerra: sobrevivió incluso a los bombardeos de 1945, cuando la ciudad de alrededor quedó arrasada. En 1993 fue, junto con Hōryū-ji, el primer Patrimonio de la Humanidad de Japón. Por su color blanco la llaman «la garza blanca».',
          'The main keep you see today was completed by the lord Ikeda Terumasa in 1609. It never burned and was never destroyed in a war; it even survived the 1945 bombing that flattened the city around it. In 1993 it became, together with Hōryū-ji, Japan\'s first World Heritage Site. Its white walls earned it the name "White Egret Castle".',
          'أكمل اللورد إيكيدا تيروماسا البرج الرئيسي الحالي عام ١٦٠٩. لم يحترق قط ولم تدمّره حرب، بل نجا حتى من قصف ١٩٤٥ الذي سوّى المدينة حوله بالأرض. في عام ١٩٩٣ أصبح مع معبد هوريو-جي أول موقع تراث عالمي في اليابان. ولونه الأبيض أكسبه اسم «قلعة البلشون الأبيض».',
          'Главную башню, которую мы видим сегодня, завершил князь Икэда Тэрумаса в 1609 году. Она никогда не горела и не была разрушена войной: пережила даже бомбардировку 1945 года, сравнявшую с землёй город вокруг. В 1993 году вместе с Хорю-дзи замок стал первым объектом Всемирного наследия в Японии. За белые стены его называют «Замком белой цапли».',
        ),
      },
      {
        h: t('Dentro: descalzos y escaleras empinadas', 'Inside: shoes off and steep stairs', 'في الداخل: بلا أحذية وسلالم شديدة', 'Внутри: без обуви и крутые лестницы'),
        p: t(
          'En la torre se sube sin zapatos, con los zapatos en una bolsa, por seis pisos de escaleras de madera muy empinadas. Conviene llevar calcetines gruesos y no llevar mochila grande. En días de mucha gente se hace cola dentro, por eso compensa llegar a la apertura, a las 9:00, y subir a la torre lo primero.',
          'You climb the keep in socks, carrying your shoes in a bag, up six floors of very steep wooden stairs. Bring thick socks and leave big backpacks behind. On busy days there is a queue inside, so it pays to arrive at the 9:00 opening and climb the keep first.',
          'نصعد البرج بالجوارب ونحمل الأحذية في كيس، عبر ستة طوابق من سلالم خشبية شديدة الانحدار. يُستحسن ارتداء جوارب سميكة وعدم حمل حقيبة ظهر كبيرة. في أيام الزحام يكون هناك طابور في الداخل، لذلك من الأفضل الوصول عند الافتتاح في الساعة ٩:٠٠ والبدء بالبرج.',
          'В башню поднимаются без обуви, неся её в пакете, по шести этажам очень крутых деревянных лестниц. Лучше взять толстые носки и не брать большой рюкзак. В людные дни внутри очередь, поэтому лучше прийти к открытию в 9:00 и начать с башни.',
        ),
      },
      {
        h: t('Kōko-en, al lado del foso', 'Kōko-en, next to the moat', 'كوكو-إن بجانب الخندق', 'Кокоэн у крепостного рва'),
        p: t(
          'El jardín Kōko-en se abrió en 1992 donde vivían los samuráis del castillo. Son nueve jardines distintos separados por muros, con estanques de carpas, bambú y una casa de té. Después de las escaleras del castillo es el sitio para sentarse un rato, y desde algunos rincones se ve la torre por encima de los árboles.',
          'Kōko-en Garden opened in 1992 on the land where the castle\'s samurai once lived. It is nine separate gardens divided by walls, with carp ponds, bamboo and a teahouse. After the castle stairs it is the place to sit down for a while, and from some corners you see the keep above the trees.',
          'افتُتحت حديقة كوكو-إن عام ١٩٩٢ على الأرض التي سكنها ساموراي القلعة. هي تسع حدائق منفصلة تفصلها أسوار، فيها برك أسماك الكوي والخيزران وبيت شاي. بعد سلالم القلعة هي المكان المناسب للجلوس قليلاً، ومن بعض الزوايا يظهر البرج فوق الأشجار.',
          'Сад Кокоэн открылся в 1992 году там, где когда-то жили самураи замка. Это девять отдельных садов, разделённых стенами, с прудами с карпами, бамбуком и чайным домиком. После лестниц замка здесь можно посидеть, а из некоторых уголков видна башня над деревьями.',
        ),
      },
      {
        h: t('Engyō-ji, el monte de «El último samurái»', 'Engyō-ji, the "Last Samurai" mountain', 'إنغيو-جي، جبل «الساموراي الأخير»', 'Энгё-дзи, гора «Последнего самурая»'),
        p: t(
          'El templo de Engyō-ji lo fundó el monje Shōkū en el año 966, en la cima del monte Shosha. Se llega en el autobús número 8 desde la parada 10 de la estación (unos 28 minutos, 280 ¥) y luego en teleférico, unos 4 minutos. Arriba quedan unos 25 minutos andando por el bosque hasta los edificios grandes, donde se rodó «El último samurái». Con castillo y templo, el día se llena entero.',
          'Engyō-ji was founded by the monk Shōkū in 966 at the top of Mount Shosha. You get there on bus number 8 from stop 10 at the station (about 28 minutes, ¥280) and then a ropeway of about 4 minutes. At the top it is some 25 minutes on foot through the forest to the large halls where "The Last Samurai" was filmed. Castle plus temple fills the whole day.',
          'أسّس الراهب شوكو معبد إنغيو-جي عام ٩٦٦ على قمة جبل شوشا. نصل إليه بالحافلة رقم ٨ من الموقف ١٠ في المحطة (نحو ٢٨ دقيقة، ٢٨٠ يناً) ثم بالتلفريك نحو ٤ دقائق. في الأعلى نحو ٢٥ دقيقة مشياً في الغابة حتى القاعات الكبيرة التي صُوّر فيها فيلم «الساموراي الأخير». القلعة مع المعبد تملأ اليوم كله.',
          'Храм Энгё-дзи основал монах Сёку в 966 году на вершине горы Сёся. Туда едут на автобусе № 8 с остановки 10 у вокзала (около 28 минут, 280 иен), затем на канатной дороге около 4 минут. Наверху ещё около 25 минут пешком через лес до больших залов, где снимали «Последнего самурая». Замок и храм занимают весь день.',
        ),
      },
    ],
  },
}
