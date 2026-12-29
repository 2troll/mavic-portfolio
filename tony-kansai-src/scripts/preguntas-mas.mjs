// Más preguntas para /es/preguntas/, /en/questions/ y /ar/questions/ (29-12-2026, Tony:
// «a tope de preguntas»). Son preguntas y datos YA publicados en otras páginas de la web
// (r = la página de origen); los precios del guía salen de P, como en preguntas-datos.mjs.
// Formato: [es, en, ar] pregunta, [es, en, ar] respuesta, [es, en, ar] página donde se amplía.
const ESCOLTA = ['/es/acompanante-aeropuerto-hotel-japon/', '/en/airport-to-hotel-escort-japan/', '/ar/airport-to-hotel-escort-japan/']
const TRENES = ['/es/herramientas/transporte-kansai/', '/en/tools/kansai-train-times-fares/', '/ar/tools/kansai-trains/']
const COMIDA = ['/es/herramientas/tarjeta-comida-japones/', '/en/tools/japanese-food-card/', '/ar/tools/halal-food-card/']
const TAXI = ['/es/herramientas/tarjeta-taxi-japones/', '/en/tools/japanese-taxi-card/', '/ar/tools/taxi-card-japanese/']
const PLAN = ['/es/herramientas/planificador-kansai/', '/en/tools/kansai-itinerary-planner/', '/ar/tools/kansai-itinerary-planner/']
const MUSULMANA = ['/es/guia-musulmana-japon/', '/en/muslim-female-guide-japan/', '/ar/murshida-muslima-yaban/']
const CALCULA = ['/es/calculadora-guia/', '/en/private-guide-calculator/', '/ar/private-guide-calculator/']
const TOKIO = ['/es/tokio/', '/en/tokyo/']
const NOCHE = ['/es/llegar-de-noche-aeropuerto-kansai/', '/en/arriving-late-at-night-kansai-airport/']
const PRECIOS = ['/es/precios/', '/en/prices/', '/ar/prices/']

export const mas = (P) => ({
  precio: [
    [['¿El precio es por persona?', 'Is the price per person?', 'هل السعر للشخص الواحد؟'],
      [`No, es por grupo. Un día completo cuesta lo mismo si venís dos que si venís cinco: desde ${P.es.normal.completo}.`, `No, it is per group. A full day costs the same for two as for five: from ${P.en.normal.completo}.`, `لا، السعر للمجموعة. اليوم الكامل بالسعر نفسه لشخصين أو لخمسة: ابتداءً من ${P.ar.normal.completo}.`], PRECIOS],
    [['¿Hay que dejar propina al guía?', 'Do I need to tip the guide?', 'هل يجب إعطاء بقشيش للمرشد؟'],
      ['No. En Japón no se da propina y el precio que te damos es el total del guía.', 'No. There is no tipping in Japan, and the price we give you is the guide’s total.', 'لا. لا يُعطى البقشيش في اليابان، والسعر الذي نعطيك إياه هو كامل أجر المرشد.']],
    [['¿Cuándo compensa un guía privado?', 'When is a private guide worth it?', 'متى يستحق المرشد الخاص؟'],
      ['Cuando tienes uno o dos días en Kioto, viajas con niños o personas mayores, es tu primera vez en Japón o quieres ver Kioto y Nara en un día.', 'When you have one or two days in Kyoto, travel with children or older people, it is your first time in Japan, or you want Kyoto and Nara in one day.', 'عندما يكون لديك يوم أو يومان في كيوتو، أو تسافر مع أطفال أو كبار سن، أو تزور اليابان لأول مرة، أو تريد رؤية كيوتو ونارا في يوم واحد.'], CALCULA],
    [['¿Y cuándo no hace falta guía?', 'And when do I not need a guide?', 'ومتى لا أحتاج إلى مرشد؟'],
      ['Con tres días o más, sin prisas y sin necesidades especiales, puedes ir por tu cuenta con una buena guía de viaje.', 'With three days or more, no rush and no special needs, you can go on your own with a good guidebook.', 'مع ثلاثة أيام أو أكثر، دون استعجال أو احتياجات خاصة، يمكنك التجول بنفسك مع دليل سفر جيد.'], CALCULA],
    [['¿Cuánto cuestan el kimono o la ceremonia del té?', 'How much are the kimono or the tea ceremony?', 'كم تكلفة الكيمونو أو حفل الشاي؟'],
      ['Lo que cobre cada tienda en su web: se paga aparte, directamente a ellos. Con algunas tienes descuento si vienes con nosotros.', 'Whatever each shop charges on its website: you pay them directly, separately. Some give you a discount if you come with us.', 'السعر الذي يحدده كل محل في موقعه، وتدفعه لهم مباشرة. وبعضهم يمنحك خصماً إذا أتيت معنا.'], PRECIOS],
  ],
  reserva: [
    [['¿Con cuánta antelación reservo para el sakura?', 'How far ahead should I book for cherry blossom?', 'متى أحجز لموسم الساكورا؟'],
      ['Cuanto antes. Finales de marzo y principios de abril es la época más llena del año en Kioto.', 'As early as you can. Late March and early April is the busiest time of the year in Kyoto.', 'في أقرب وقت ممكن. أواخر مارس وأوائل أبريل هي أكثر فترات السنة ازدحاماً في كيوتو.']],
    [['¿Qué días conviene ir con guía?', 'Which days are best with a guide?', 'أي الأيام أفضل مع مرشد؟'],
      ['El primero en Kioto, el de Nara y los días largos, como Hiroshima y Miyajima o Kōyasan. Arashiyama, Uji y Osaka se hacen bien por libre.', 'Your first day in Kyoto, Nara, and the long days such as Hiroshima and Miyajima or Kōyasan. Arashiyama, Uji and Osaka are easy on your own.', 'اليوم الأول في كيوتو، ويوم نارا، والأيام الطويلة مثل هيروشيما ومياجيما أو كوياسان. أما أراشياما وأوجي وأوساكا فزيارتها سهلة بمفردك.'], PLAN],
    [['¿Puedo reservar para mis padres desde otro país?', 'Can I book for my parents from another country?', 'هل يمكنني الحجز لوالديّ من بلد آخر؟'],
      ['Sí. Escríbenos por WhatsApp con sus fechas, el hotel y el idioma que hablan. Ellos pagan en efectivo, en yenes, el mismo día.', 'Yes. Message us on WhatsApp with their dates, hotel and the language they speak. They pay in cash, in yen, on the day.', 'نعم. راسلنا على واتساب مع التواريخ والفندق واللغة التي يتحدثانها. ويدفعان نقداً بالين في اليوم نفسه.']],
  ],
  lugares: [
    [['¿Cuántos días necesito en Kansai?', 'How many days do I need in Kansai?', 'كم يوماً أحتاج في كانساي؟'],
      ['Con 1 día, Kioto. Con 2, Kioto y Nara. Con 3 ves lo esencial: Kioto, Nara y Osaka. Con 5 añades Himeji y también Hiroshima con Miyajima.', 'With 1 day, Kyoto. With 2, Kyoto and Nara. With 3 you see the essentials: Kyoto, Nara and Osaka. With 5 you add Himeji, and Hiroshima with Miyajima.', 'يوم واحد: كيوتو. يومان: كيوتو ونارا. ثلاثة أيام تكفي للأساسيات: كيوتو ونارا وأوساكا. ومع خمسة أيام تضيف هيميجي، وهيروشيما مع مياجيما.'], PLAN],
    [['¿Se ve siempre el monte Fuji?', 'Can you always see Mount Fuji?', 'هل يُرى جبل فوجي دائماً؟'],
      ['No. Las mañanas despejadas de otoño e invierno son las mejores; en verano suele taparse con nubes. Conviene tener un plan alternativo.', 'No. Clear autumn and winter mornings are best; in summer it is often hidden by clouds. Have a plan B.', 'لا. أفضل الأوقات صباحات الخريف والشتاء الصافية، وفي الصيف تغطيه الغيوم غالباً. من الأفضل أن تكون لديك خطة بديلة.'], TOKIO],
    [['¿Se puede ir a Hakone en un día desde Tokio?', 'Can I visit Hakone in a day from Tokyo?', 'هل يمكن زيارة هاكوني في يوم واحد من طوكيو؟'],
      ['Sí. El tren Romancecar tarda cerca de una hora y media desde Shinjuku. Si puedes, duerme una noche en un ryokan con baños termales.', 'Yes. The Romancecar train takes about an hour and a half from Shinjuku. If you can, stay one night in a ryokan with hot springs.', 'نعم. يستغرق قطار رومانس كار نحو ساعة ونصف من شينجوكو. وإن أمكن، اقضِ ليلة في نُزل ياباني بمياه ساخنة طبيعية.'], TOKIO],
    [['¿Cómo se llega a Kanazawa desde Tokio?', 'How do I get to Kanazawa from Tokyo?', 'كيف أصل إلى كانازاوا من طوكيو؟'],
      ['En tren bala directo, en unas dos horas y media. Con una o dos noches se ve con calma y se combina con Shirakawa-go y Takayama.', 'By direct bullet train, in about two and a half hours. One or two nights is comfortable, and you can add Shirakawa-go and Takayama.', 'بالقطار السريع المباشر في نحو ساعتين ونصف. ليلة أو ليلتان تكفيان، ويمكن إضافة شيراكاواغو وتاكاياما.'], TOKIO],
    [['¿Cómo se llega a Kōyasan?', 'How do I get to Kōyasan?', 'كيف أصل إلى كوياسان؟'],
      ['Desde Namba, con el tren Nankai hasta Gokurakubashi y el funicular hasta Kōyasan: ¥1.430 y casi dos horas. Desde la estación, un autobús sube al pueblo.', 'From Namba, take the Nankai train to Gokurakubashi and the cable car up to Kōyasan: ¥1,430 and almost two hours. A bus runs from the station to the village.', 'من نامبا بقطار نانكاي إلى غوكوراكوباشي ثم القطار المعلّق إلى كوياسان: 1,430 ين ونحو ساعتين. ومن المحطة حافلة إلى البلدة.'], TRENES],
  ],
  halal: [
    [['¿Podéis organizar un tour en Ramadán?', 'Can you organise a tour during Ramadan?', 'هل يمكن تنظيم جولة في رمضان؟'],
      ['Sí. Hacemos días más cortos, con descanso por la tarde e iftar en un restaurante halal cerca de una mezquita.', 'Yes. We plan shorter days, with a rest in the afternoon and iftar at a halal restaurant near a mosque.', 'نعم. نجعل الأيام أقصر، مع راحة بعد الظهر وإفطار في مطعم حلال قرب مسجد.'], MUSULMANA],
    [['¿Podemos rezar el yumu’a un viernes?', 'Can we attend Friday prayer?', 'هل يمكننا أداء صلاة الجمعة؟'],
      ['Sí. Avísanos al reservar y la ruta incluirá la oración del viernes en una mezquita, por ejemplo la de Kobe o la de Ibaraki, en Osaka.', 'Yes. Tell us when you book and the route will include Friday prayer at a mosque, for example Kobe or Ibaraki, in Osaka.', 'نعم. أخبرنا عند الحجز وستشمل الجولة صلاة الجمعة في مسجد، مثل مسجد كوبي أو مسجد إيباراكي في أوساكا.'], MUSULMANA],
    [['¿Hay que participar en algo en los templos?', 'Do we have to take part in anything at the temples?', 'هل علينا المشاركة في شيء داخل المعابد؟'],
      ['No. En templos y santuarios el guía solo explica la historia y la cultura.', 'No. At temples and shrines the guide only explains the history and culture.', 'لا. في المعابد والأضرحة يكتفي المرشد بشرح التاريخ والثقافة.'], MUSULMANA],
    [['¿Cómo se dice «halal» en japonés?', 'How do you say “halal” in Japanese?', 'كيف تُقال كلمة «حلال» باليابانية؟'],
      ['Se dice «harāru» y se escribe ハラール. Tenemos una tarjeta gratis que explica al camarero, en japonés, que no comes cerdo ni nada con alcohol.', 'You say “harāru”, written ハラール. Our free card tells the waiter, in Japanese, that you do not eat pork or anything with alcohol.', 'تُنطق «هارارو» وتُكتب ハラール. ولدينا بطاقة مجانية تشرح للنادل باليابانية أنك لا تأكل لحم الخنزير ولا أي شيء فيه كحول.'], COMIDA],
    [['¿La salsa de soja es halal?', 'Is soy sauce halal?', 'هل صلصة الصويا حلال؟'],
      ['No siempre: la fermentada tiene algo de alcohol y muchas recetas llevan mirin o sake. Hay salsa de soja con certificado halal; si comes halal estricto, elige un restaurante certificado.', 'Not always: fermented soy sauce contains a little alcohol, and many recipes add mirin or sake. Halal-certified soy sauce exists; if you are strict, choose a certified restaurant.', 'ليس دائماً: المخمّرة فيها قليل من الكحول، وتضيف وصفات كثيرة الميرين أو الساكي. توجد صلصة بشهادة حلال؛ وإن كنت ملتزماً بدقة فاختر مطعماً معتمداً.'], COMIDA],
  ],
  transporte: [
    [['¿Qué pasa si mi vuelo se retrasa?', 'What if my flight is delayed?', 'ماذا لو تأخرت رحلتي؟'],
      ['Seguimos tu vuelo y llegamos a la hora real, sin recargo. Desde que aterriza hay 90 minutos de espera incluidos para inmigración y maletas.', 'We follow your flight and arrive at the real time, at no extra cost. 90 minutes of waiting after landing are included for immigration and luggage.', 'نتابع رحلتك ونصل في وقت الهبوط الفعلي دون رسوم إضافية. وتشمل الخدمة انتظار 90 دقيقة بعد الهبوط للجوازات والحقائب.'], ESCOLTA],
    [['¿Me acompañáis también del hotel al aeropuerto o a otra ciudad?', 'Can you also take us from the hotel to the airport or another city?', 'هل ترافقوننا أيضاً من الفندق إلى المطار أو إلى مدينة أخرى؟'],
      ['Sí, al mismo precio. Vamos contigo desde el vestíbulo del hotel hasta el mostrador de facturación, el andén del tren bala o tu siguiente hotel.', 'Yes, at the same price. We go with you from the hotel lobby to the check-in desk, the bullet train platform or your next hotel.', 'نعم، بالسعر نفسه. نرافقك من بهو الفندق إلى مكتب تسجيل السفر أو رصيف القطار السريع أو فندقك التالي.'], ESCOLTA],
    [['¿Me ayudáis con las maletas?', 'Will you help with our luggage?', 'هل تساعدوننا في الحقائب؟'],
      ['Te echamos una mano en escaleras y ascensores, pero cada viajero lleva su maleta. Con mucho equipaje, lo cómodo es enviarlo por mensajería al hotel; te ayudamos a hacerlo.', 'We lend a hand on stairs and lifts, but each traveller carries their own bag. With a lot of luggage, sending it to the hotel by courier is easiest, and we help you do it.', 'نساعدك على السلالم والمصاعد، لكن كل مسافر يحمل حقيبته. ومع الأمتعة الكثيرة، الأسهل إرسالها إلى الفندق بخدمة التوصيل، ونساعدك في ذلك.'], ESCOLTA],
    [['¿A qué hora sale el último tren directo del aeropuerto de Kansai a Kioto?', 'What time is the last direct train from Kansai Airport to Kyoto?', 'متى يغادر آخر قطار مباشر من مطار كانساي إلى كيوتو؟'],
      ['El último JR Haruka sale a las 22:16 y llega a Kioto a las 23:32 (comprobado en diciembre de 2026). Después solo hay trenes hasta Osaka. Confírmalo para tu fecha.', 'The last JR Haruka leaves at 22:16 and reaches Kyoto at 23:32 (checked in December 2026). After that, trains only go as far as Osaka. Confirm it for your date.', 'يغادر آخر قطار JR هاروكا الساعة 22:16 ويصل إلى كيوتو الساعة 23:32 (تم التحقق في ديسمبر 2026). وبعده تصل القطارات إلى أوساكا فقط. تأكد من الموعد في تاريخك.'], NOCHE],
    [['¿Es seguro llegar de noche a Osaka?', 'Is it safe to arrive in Osaka at night?', 'هل الوصول إلى أوساكا ليلاً آمن؟'],
      ['Sí, Osaka es segura de noche. Lo difícil es práctico: encontrar el tren, la salida correcta y la puerta del hotel, cansado y con maletas.', 'Yes, Osaka is safe at night. The hard part is practical: finding the train, the right exit and the hotel door when you are tired and carrying bags.', 'نعم، أوساكا آمنة ليلاً. الصعوبة عملية: العثور على القطار والمخرج الصحيح وباب الفندق وأنت متعب ومعك حقائب.'], NOCHE],
    [['¿Cuánto cuesta el tren de Osaka a Kioto?', 'How much is the train from Osaka to Kyoto?', 'كم سعر القطار من أوساكا إلى كيوتو؟'],
      ['Por adulto: Hankyu ¥410 (unos 43 min), Keihan ¥490 (unos 50 min) y JR ¥580 (unos 29 min).', 'Per adult: Hankyu ¥410 (about 43 min), Keihan ¥490 (about 50 min) and JR ¥580 (about 29 min).', 'للبالغ: هانكيو 410 ين (نحو 43 دقيقة)، وكيهان 490 ين (نحو 50 دقيقة)، وJR بسعر 580 ين (نحو 29 دقيقة).'], TRENES],
    [['¿Cómo voy del aeropuerto de Kansai a Namba?', 'How do I get from Kansai Airport to Namba?', 'كيف أصل من مطار كانساي إلى نامبا؟'],
      ['Con el Nankai Airport Express: ¥970 y unos 45 minutos. El rapi:t cuesta ¥1.670, con asiento reservado.', 'Take the Nankai Airport Express: ¥970, about 45 minutes. The rapi:t is ¥1,670 with a reserved seat.', 'بقطار Nankai Airport Express: 970 ين ونحو 45 دقيقة. أما قطار rapi:t فسعره 1,670 ين مع مقعد محجوز.'], TRENES],
    [['¿Cuál es la forma más rápida de ir a Nara?', 'What is the fastest way to Nara?', 'ما أسرع طريق إلى نارا؟'],
      ['Desde Namba, el Kintetsu: unos 37 minutos y ¥680, y te deja junto al parque. Desde Kioto, el exprés de Kintetsu: unos 33 minutos y ¥1.280.', 'From Namba, the Kintetsu line: about 37 minutes and ¥680, and it stops next to the park. From Kyoto, the Kintetsu limited express: about 33 minutes and ¥1,280.', 'من نامبا بقطار كينتيتسو: نحو 37 دقيقة و680 ين، ويصل بجوار الحديقة. ومن كيوتو بقطار كينتيتسو السريع: نحو 33 دقيقة و1,280 ين.'], TRENES],
    [['¿Puedo usar ICOCA o Suica en todos los trenes?', 'Can I use ICOCA or Suica on every train?', 'هل أستطيع استعمال ICOCA أو Suica في كل القطارات؟'],
      ['En JR, metro y trenes privados de Kansai, sí. En el tren bala no vale el saldo: necesitas billete. En el Haruka y el rapi:t, el suplemento va aparte.', 'On JR, the metro and private lines in Kansai, yes. The balance does not work on the bullet train: you need a ticket. On the Haruka and rapi:t, the express ticket is separate.', 'نعم في JR والمترو والخطوط الخاصة في كانساي. أما القطار السريع شينكانسن فيحتاج إلى تذكرة. وفي هاروكا وrapi:t تُدفع تذكرة القطار السريع على حدة.'], TRENES],
    [['¿Puedo pagar el taxi con tarjeta?', 'Can I pay for a taxi by card?', 'هل يمكنني دفع أجرة التاكسي بالبطاقة؟'],
      ['En la mayoría de los taxis de Kioto, Osaka y Kobe, sí, y muchos aceptan ICOCA o Suica. Lleva algo de efectivo por si acaso.', 'In most taxis in Kyoto, Osaka and Kobe, yes, and many take ICOCA or Suica. Carry some cash just in case.', 'نعم في معظم سيارات الأجرة في كيوتو وأوساكا وكوبي، وكثير منها يقبل ICOCA أو Suica. احمل بعض النقود احتياطاً.'], TAXI],
    [['¿Cuántas personas caben en un taxi?', 'How many people fit in a taxi?', 'كم شخصاً يتسع التاكسي؟'],
      ['Cuatro pasajeros en un taxi normal. Si sois cinco o seis, lo más sencillo es coger dos.', 'Four passengers in a normal taxi. If you are five or six, the simplest thing is to take two.', 'أربعة ركاب في التاكسي العادي. وإذا كنتم خمسة أو ستة فالأسهل أخذ سيارتين.'], TAXI],
  ],
  comer: [
    [['¿Qué hago en un restaurante si no hablo japonés?', 'What do I do in a restaurant if I don’t speak Japanese?', 'ماذا أفعل في المطعم إذا كنت لا أتحدث اليابانية؟'],
      ['Usa nuestra tarjeta de comida gratis: marcas lo que no comes o tus alergias y se la enseñas al camarero en japonés.', 'Use our free food card: tick what you do not eat or your allergies and show it to the waiter in Japanese.', 'استخدم بطاقة الطعام المجانية: حدد ما لا تأكله أو ما لديك من حساسية واعرضها على النادل باليابانية.'], COMIDA],
    [['¿El ramen lleva cerdo?', 'Does ramen contain pork?', 'هل يحتوي الرامن على لحم الخنزير؟'],
      ['Muchos sí, en el caldo o encima, aunque la carta no lo diga. Busca ramen con certificado halal o ramen vegano.', 'Often yes, in the broth or on top, even if the menu does not say so. Look for halal-certified or vegan ramen.', 'كثير منه نعم، في المرق أو فوقه، حتى لو لم تذكر القائمة ذلك. ابحث عن رامن بشهادة حلال أو رامن نباتي.'], COMIDA],
    [['¿Es fácil comer vegetariano en Japón?', 'Is it easy to eat vegetarian in Japan?', 'هل من السهل الأكل النباتي في اليابان؟'],
      ['Hay que preguntar por el caldo: el dashi de bonito está en casi todo. Nuestra tarjeta lo explica en japonés, y en el tour elegimos juntos dónde comer.', 'You need to ask about the broth: bonito dashi is in almost everything. Our card explains it in Japanese, and on tour we choose together where to eat.', 'يجب السؤال عن المرق، فمرق السمك «داشي» موجود في كل شيء تقريباً. بطاقتنا تشرح ذلك باليابانية، وفي الجولة نختار معاً أين نأكل.'], COMIDA],
    [['Tengo una alergia grave, ¿qué hago?', 'I have a severe allergy. What should I do?', 'لدي حساسية شديدة، ماذا أفعل؟'],
      ['Márcalo en nuestra tarjeta y enséñala siempre antes de pedir. Lleva tu medicación y un informe médico. En una emergencia, la ambulancia es el 119.', 'Mark it on our card and always show it before ordering. Carry your medication and a medical report. In an emergency, the ambulance number is 119.', 'حددها في بطاقتنا واعرضها دائماً قبل الطلب. احمل دواءك وتقريراً طبياً. وفي الطوارئ رقم الإسعاف هو 119.'], COMIDA],
    [['¿Se da propina en Japón?', 'Do people tip in Japan?', 'هل يُعطى البقشيش في اليابان؟'],
      ['No. Ni al guía ni al taxista: pagas lo que marca el precio, y si dejas de más, lo normal es que te lo devuelvan.', 'No. Not to the guide or the taxi driver: you pay the price shown, and if you leave more, they will usually give it back.', 'لا، لا للمرشد ولا لسائق التاكسي: تدفع السعر المكتوب، وإذا تركت أكثر فالمعتاد أن يعيدوه إليك.'], TAXI],
  ],
})
export const TEMA_COMER = { es: 'Comer y costumbres', en: 'Food and customs', ar: 'الطعام والعادات' }
