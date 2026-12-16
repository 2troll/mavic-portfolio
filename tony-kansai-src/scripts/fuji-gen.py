#!/usr/bin/env python3
"""Genera la página del Monte Fuji (es/en/ar) como HTML estático en public/<lang>/fuji/index.html.

Uso:  python3 scripts/fuji-gen.py [--publicar]
Sin --publicar la página sale con noindex (los datos marcados ⚠ son provisionales).
El recorrido «por estaciones» (sellos + pago por paso) es idea propia; de fuji.halfof8.com
solo se toma el concepto de contar la subida estación a estación, sin su texto ni imágenes.
"""
import json, sys, pathlib

PUBLICAR = '--publicar' in sys.argv
RAIZ = pathlib.Path(__file__).resolve().parent.parent
BASE = 'https://tonykansaiguide.com'
WA = '34634193106'
WISE = 'https://wise.com/pay/me/amirk1643'

# ── DATOS PROVISIONALES ⚠ (cambiar aquí y regenerar) ───────────────────────────────
# Guía: 68.000 ¥ por grupo (tarifa de senderismo de la web ✅), 30 % de señal = 20.400 ¥.
# Cabaña ⚠ 14.000 ¥/pers. con cena y desayuno (rango 10.000–15.000 según cabaña). Tasa ⚠ 4.000 ¥/pers. (2026; 2027 sin publicar).
PASOS = [  # (clave, importe en yenes, multiplicador: 'g' por grupo, 'p' por persona)
    ('plaza', 20400, 'g'),
    ('cabana', 14000, 'p'),
    ('tasa', 4000, 'p'),
    ('guia', 47600, 'g'),
]
EJEMPLO_PERSONAS = 2
SALIDAS = ['2027-07-17', '2027-07-31', '2027-08-07', '2027-08-21']  # sábado→domingo
# Altitudes en m. Cima y 5.ª estación son oficiales; el resto ≈ aproximado.
PERFIL = [(0, 2305), (1.0, 2390), (3.2, 2700), (5.0, 3100), (6.5, 3400), (7.6, 3776), (14, 2305)]

T = {
 'es': dict(dir='ltr', loc='es_ES', url='/es/fuji', nombre='Fuji',
  title='Subir el Monte Fuji con guía y noche en cabaña de altura | Tony Kansai Guide',
  desc='Ascenso guiado al Monte Fuji por la ruta Yoshida: salida de noche, cama en cabaña a gran altura, amanecer en la cima y descenso. Reserva por pasos, pagando cada cosa por separado.',
  nav_cta='Reservar plaza', kicker='Ruta Yoshida · 3.776 m',
  h1='Subir el Fuji,\nestación por estación.',
  sub='Dormimos arriba, en la montaña, y vemos salir el sol desde la cima. Nosotros reservamos la cabaña, preparamos la subida y vamos contigo. Tú pagas cada paso por separado, con importe fijo.',
  cifras=[('3.776 m','altura de la cima'),('2 días','1 noche en altura'),('hasta 6','personas por guía'),('⚠ julio–sept.','temporada de ascenso')],
  ruta_k='El recorrido', ruta_h='Cinco estaciones, cinco sellos.',
  ruta_p='Cada estación tiene su sello en tu cuaderno de ruta y su momento. Así se prepara y se vive la subida.',
  est=[
   ('5.ª estación · 2.305 m','Salida y aclimatación','Nos vemos al mediodía en la 5.ª estación. Una hora de aclimatación, ajuste de mochila y bastón, revisión del equipo. Aquí empieza el ritmo lento que evita el mal de altura.'),
   ('6.ª estación','El camino se abre','Primer tramo de bosque bajo y arena volcánica. Subimos despacio, con pausas de agua marcadas por el guía.'),
   ('7.ª–8.ª estación','Cena y cama en altura','Llegamos a la cabaña con la luz de la tarde. Cena caliente, cama reservada por nosotros y dos o tres horas de sueño antes de salir de madrugada.'),
   ('Cima · 3.776 m','Amanecer en Kengamine','Salimos con frontal sobre las 2:00. Amanecer desde la cima, el momento por el que se sube. Foto de grupo, sello de la cumbre y té caliente.'),
   ('Bajada','Descenso por Yoshida','Bajamos por el sendero de arena. Rodillas protegidas, bastones, tiempo para comer y el autobús de regreso.'),
  ],
  pasos_k='Reserva por pasos', pasos_h='Pagas cada cosa por separado.',
  pasos_p='Importe fijo por paso, por Wise. Cada pago confirma una parte real de la expedición: tu plaza, tu cama arriba, la tasa de paso y el guía.',
  paso=dict(plaza=('Tu plaza en el grupo','Bloquea tu fecha y tu sitio. Nos permite reservar la cabaña para todos.'),
            cabana=('Cama en la cabaña de altura','Reservamos tu cama y la cena y desayuno de la cabaña. Es lo que más rápido se agota.'),
            tasa=('Tasa de paso y conservación','La tasa de acceso a la ruta. Se paga por persona y la gestionamos nosotros.'),
            guia=('Guía y transporte','Guía de montaña contigo toda la subida y el transporte de ida y vuelta. Va el último.')),
  pagar='Pagar con Wise', total='Total por persona', prov='⚠ Importes provisionales hasta publicar fechas.',
  fechas_k='Salidas', fechas_h='Fechas de 2027.', fechas_p='Salida sábado, vuelta domingo. Si tu fecha no está, escríbenos.',
  incl_k='Todo listo', incl_h='Qué llevamos nosotros.',
  incl=['Guía de montaña contigo en todo momento','Cabaña reservada, cena y desayuno','Ajuste de equipo y bastón en la 5.ª estación','Plan de aclimatación y paradas de agua','Plan B si el tiempo cierra la cima','Cuaderno de ruta con los cinco sellos'],
  faq_h='Preguntas',
  faq=[('¿Hace falta experiencia?','No hace falta experiencia en montaña, sí buena forma física: unas 10 horas de marcha en total con mucho desnivel. Te enviamos un plan de entrenamiento.'),
       ('¿Y si hace mal tiempo?','La seguridad va primero. Si el parte lo impide, movemos la salida a otra fecha o devolvemos lo pagado de la cabaña según las condiciones de ella. ⚠ Política exacta por confirmar.'),
       ('¿Cuándo se puede subir?','La temporada oficial es de principios de julio a principios de septiembre. ⚠ Las fechas exactas y la tasa de cada año las confirma la prefectura.'),
       ('¿Qué llevo?','Ropa de capas, chaqueta impermeable, frontal, guantes y gorro. Te mandamos la lista completa al reservar.')],
  cta_h='Hablemos de tu fecha.', cta_p='Cuéntanos cuántos sois y cuándo queréis ir. Te contestamos por WhatsApp.', cta='Escribir por WhatsApp',
  wa_msg='Hola, quiero subir el Monte Fuji con vosotros. Somos [N] personas y queremos ir en [fecha].',
  back='Tony Kansai Guide', alt_foto='Monte Fuji al amanecer', perfil_alt='Perfil de altura de la ruta Yoshida', km='km', m='m'),
 'en': dict(dir='ltr', loc='en_GB', url='/en/fuji', nombre='Fuji',
  title='Climb Mount Fuji with a guide and a night in a high mountain hut | Tony Kansai Guide',
  desc='Guided ascent of Mount Fuji by the Yoshida trail: evening start, a bed in a high hut, sunrise from the summit and descent. Book step by step and pay for each part separately.',
  nav_cta='Book a place', kicker='Yoshida trail · 3,776 m',
  h1='Climbing Fuji,\none station at a time.',
  sub='We sleep up on the mountain and watch the sun rise from the summit. We book the hut, prepare the climb and walk with you. You pay each step separately, at a fixed price.',
  cifras=[('3,776 m','summit height'),('2 days','1 night up high'),('up to 6','people per guide'),('⚠ Jul–Sep','climbing season')],
  ruta_k='The route', ruta_h='Five stations, five stamps.',
  ruta_p='Each station has its stamp in your route book and its own moment. This is how the climb is prepared and lived.',
  est=[
   ('5th station · 2,305 m','Start and acclimatisation','We meet at midday at the 5th station. One hour of acclimatisation, fitting your pack and pole, checking gear. The slow pace starts here, and it is what prevents altitude sickness.'),
   ('6th station','The path opens','First stretch through low forest and volcanic sand. We climb slowly, with water breaks set by the guide.'),
   ('7th–8th station','Dinner and a bed up high','We reach the hut in the afternoon light. Hot dinner, a bed booked by us and two or three hours of sleep before the early start.'),
   ('Summit · 3,776 m','Sunrise at Kengamine','We set off by headlamp around 2:00. Sunrise from the top, the reason for the climb. Group photo, summit stamp and hot tea.'),
   ('Descent','Down the Yoshida trail','We come down the sand path. Protected knees, poles, time to eat and the bus back.'),
  ],
  pasos_k='Book by steps', pasos_h='Pay for each part separately.',
  pasos_p='A fixed price per step, through Wise. Each payment confirms a real part of the expedition: your place, your bed up high, the access fee and the guide.',
  paso=dict(plaza=('Your place in the group','Holds your date and your spot. It lets us reserve the hut for everyone.'),
            cabana=('Bed in the high hut','We book your bed plus the hut dinner and breakfast. This is what sells out first.'),
            tasa=('Trail access and conservation fee','The fee to enter the route. Paid per person and handled by us.'),
            guia=('Guide and transport','A mountain guide with you the whole climb, plus return transport. This one comes last.')),
  pagar='Pay with Wise', total='Total per person', prov='⚠ Prices are provisional until dates are published.',
  fechas_k='Departures', fechas_h='2027 dates.', fechas_p='Leave Saturday, back Sunday. If your date is not here, write to us.',
  incl_k='All ready', incl_h='What we take care of.',
  incl=['A mountain guide with you throughout','Hut booked, with dinner and breakfast','Gear and pole fitting at the 5th station','Acclimatisation plan and water stops','Plan B if weather closes the summit','Route book with the five stamps'],
  faq_h='Questions',
  faq=[('Do I need experience?','No mountain experience is needed, but good fitness is: about 10 hours of walking in total with steep climbing. We send you a training plan.'),
       ('What if the weather is bad?','Safety comes first. If the forecast stops us, we move the departure to another date or refund what is refundable from the hut under its terms. ⚠ Exact policy to be confirmed.'),
       ('When can I climb?','The official season runs from early July to early September. ⚠ Exact dates and the fee for each year are set by the prefecture.'),
       ('What should I bring?','Layers, a waterproof jacket, a headlamp, gloves and a hat. We send the full list when you book.')],
  cta_h="Let's talk about your date.", cta_p='Tell us how many of you there are and when you want to go. We answer on WhatsApp.', cta='Write on WhatsApp',
  wa_msg='Hello, I want to climb Mount Fuji with you. There are [N] of us and we would like to go on [date].',
  back='Tony Kansai Guide', alt_foto='Mount Fuji at sunrise', perfil_alt='Elevation profile of the Yoshida trail', km='km', m='m'),
 'ar': dict(dir='rtl', loc='ar_AR', url='/ar/fuji', nombre='Fuji',
  title='تسلّق جبل فوجي مع مرشد ومبيت في كوخ مرتفع | Tony Kansai Guide',
  desc='تسلّق مُرشَد لجبل فوجي عبر مسار يوشيدا: انطلاق مساءً، سرير في كوخ على ارتفاع عالٍ، شروق الشمس من القمة ثم النزول. احجز خطوة بخطوة وادفع كل جزء على حدة.',
  nav_cta='احجز مقعدك', kicker='مسار يوشيدا · 3٬776 م',
  h1='تسلّق فوجي،\nمحطة بعد محطة.',
  sub='ننام على الجبل ونشاهد الشمس تشرق من القمة. نحن نحجز الكوخ ونجهّز الرحلة ونمشي معك. وأنت تدفع كل خطوة على حدة بمبلغ ثابت.',
  cifras=[('3٬776 م','ارتفاع القمة'),('يومان','ليلة واحدة في الأعلى'),('حتى 6','أشخاص لكل مرشد'),('⚠ يوليو–سبتمبر','موسم التسلّق')],
  ruta_k='المسار', ruta_h='خمس محطات وخمسة أختام.',
  ruta_p='لكل محطة ختمها في دفتر رحلتك ولحظتها الخاصة. هكذا تُجهَّز الرحلة وتُعاش.',
  est=[
   ('المحطة الخامسة · 2٬305 م','الانطلاق والتأقلم','نلتقي ظهرًا عند المحطة الخامسة. ساعة للتأقلم وضبط الحقيبة والعصا وفحص المعدات. من هنا يبدأ الإيقاع البطيء الذي يقي من دوار المرتفعات.'),
   ('المحطة السادسة','يتّسع الطريق','مقطع أول عبر غابة منخفضة ورمال بركانية. نصعد ببطء مع استراحات للماء يحددها المرشد.'),
   ('المحطة السابعة–الثامنة','عشاء وسرير في الأعلى','نصل إلى الكوخ مع ضوء العصر. عشاء ساخن وسرير نحجزه لك وساعتان أو ثلاث من النوم قبل الانطلاق فجرًا.'),
   ('القمة · 3٬776 م','شروق الشمس من كنغاميني','ننطلق بمصابيح الرأس نحو الساعة 2:00. شروق الشمس من القمة هو سبب الرحلة. صورة جماعية وختم القمة وشاي ساخن.'),
   ('النزول','النزول عبر مسار يوشيدا','ننزل عبر مسار الرمال. حماية للركب وعصي للمشي ووقت للأكل ثم الحافلة للعودة.'),
  ],
  pasos_k='الحجز بالخطوات', pasos_h='تدفع كل جزء على حدة.',
  pasos_p='مبلغ ثابت لكل خطوة عبر Wise. كل دفعة تؤكد جزءًا حقيقيًا من الرحلة: مقعدك وسريرك في الأعلى ورسم الدخول والمرشد.',
  paso=dict(plaza=('مقعدك في المجموعة','يحجز تاريخك ومكانك ويسمح لنا بحجز الكوخ للجميع.'),
            cabana=('سرير في الكوخ المرتفع','نحجز سريرك مع عشاء وفطور الكوخ. وهو أول ما ينفد.'),
            tasa=('رسم الدخول والحفاظ على المسار','رسم دخول المسار. يُدفع عن كل شخص ونتولى نحن تسويته.'),
            guia=('المرشد والنقل','مرشد جبلي معك طوال الرحلة مع النقل ذهابًا وإيابًا. وهو آخر خطوة.')),
  pagar='ادفع عبر Wise', total='المجموع للشخص', prov='⚠ المبالغ مؤقتة إلى حين نشر المواعيد.',
  fechas_k='المواعيد', fechas_h='مواعيد 2027.', fechas_p='الانطلاق يوم السبت والعودة يوم الأحد. إن لم تجد تاريخك فراسلنا.',
  incl_k='كل شيء جاهز', incl_h='ما نتكفّل به.',
  incl=['مرشد جبلي معك طوال الوقت','حجز الكوخ مع العشاء والفطور','ضبط المعدات والعصا عند المحطة الخامسة','خطة للتأقلم واستراحات الماء','خطة بديلة إن أغلق الطقس القمة','دفتر رحلة بالأختام الخمسة'],
  faq_h='أسئلة',
  faq=[('هل أحتاج إلى خبرة؟','لا حاجة لخبرة جبلية لكن اللياقة الجيدة ضرورية: نحو 10 ساعات مشي إجمالًا مع صعود شديد. نرسل لك خطة تدريب.'),
       ('ماذا لو كان الطقس سيئًا؟','السلامة أولًا. إن منعنا الطقس نؤجّل الرحلة إلى تاريخ آخر أو نسترد ما يمكن استرداده من الكوخ وفق شروطه. ⚠ السياسة الدقيقة قيد التأكيد.'),
       ('متى يمكن التسلّق؟','الموسم الرسمي من بداية يوليو إلى بداية سبتمبر. ⚠ المواعيد الدقيقة والرسم لكل عام تحددها المحافظة.'),
       ('ماذا أحمل؟','ملابس بطبقات وسترة مضادة للماء ومصباح رأس وقفازات وقبعة. نرسل القائمة كاملة عند الحجز.')],
  cta_h='لنتحدث عن تاريخك.', cta_p='أخبرنا كم عددكم ومتى تريدون الذهاب. نرد عليك عبر واتساب.', cta='راسلنا على واتساب',
  wa_msg='مرحبًا، أريد تسلّق جبل فوجي معكم. نحن [العدد] أشخاص ونرغب بالذهاب في [التاريخ].',
  back='Tony Kansai Guide', alt_foto='جبل فوجي عند الشروق', perfil_alt='مقطع ارتفاع مسار يوشيدا', km='كم', m='م'),
}

def yen(n, lang):
    # Un solo formato por idioma: es «68.000 ¥», en «¥68,000», ar «68٬000 ¥»
    if lang == 'en': return f'¥{n:,}'
    return f'{n:,}'.replace(',', '٬' if lang == 'ar' else '.') + ' ¥'

# Estaciones de la ruta Yoshida (altitudes y nombres de cabañas: dato público de la ruta; cada cabaña tiene su sello de hierro para el bastón).
ESTACIONES = [(2305,'Fuji-san 5th Station','富士山五合目'),(2700,'Hanage-ya','花小屋'),(2720,'Hinode-kan','日の出館'),(2740,'Tomoe-kan (7th)','七合目トモエ館'),(2790,'Kamaiwa-kan','鎌岩館'),(2800,'Fuji Ichi-kan','富士一館'),(2805,'Torii-sō','鳥居荘'),(3000,'Tōyō-kan','東洋館'),(3100,'Taishi-kan','太子館'),(3150,'Hōrai-kan','蓬莱館'),(3200,'Hakuun-sō','白雲荘'),(3250,'Ganso-muro','元祖室'),(3400,'Fujisan Hotel','富士山ホテル'),(3405,'Tomoe-kan (8th)','本八合目トモエ館'),(3450,'Goraikō-kan','御来光館'),(3715,'Kusushi Shrine','久須志神社'),(3776,'Kengamine · Summit','剣ヶ峰')]
NOTAS = {
 'es': {2305:'Aquí nos encontramos y empezamos a caminar despacio para aclimatar.',3100:'Zona de cabañas donde se suele pasar la noche. Elegimos cabaña al reservar.',3450:'«Goraikō» es ver salir el sol: el motivo de subir de madrugada.',3715:'Santuario junto a la cima, a pocos minutos del punto más alto.',3776:'Kengamine, el punto más alto de Japón. Amanecer, foto de grupo y té caliente.','*':'Paso por la cabaña: pausa de agua y sello de hierro para el bastón.'},
 'en': {2305:'We meet here and start walking slowly to acclimatise.',3100:'Hut zone where climbers usually sleep. We choose the hut when booking.',3450:'“Goraikō” means watching the sunrise: the reason for the pre-dawn climb.',3715:'Shrine next to the summit, a few minutes from the highest point.',3776:'Kengamine, the highest point in Japan. Sunrise, group photo and hot tea.','*':'Hut stop: water break and an iron-brand stamp for your walking stick.'},
 'ar': {2305:'نلتقي هنا ونبدأ المشي ببطء للتأقلم مع الارتفاع.',3100:'منطقة الأكواخ حيث يبيت المتسلقون عادةً. نختار الكوخ عند الحجز.',3450:'«غورايكو» تعني مشاهدة الشروق: سبب الصعود قبل الفجر.',3715:'ضريح بجوار القمة على بُعد دقائق من أعلى نقطة.',3776:'كينغامين، أعلى نقطة في اليابان. شروق وصورة جماعية وشاي ساخن.','*':'محطة عند الكوخ: استراحة ماء وختم حديدي لعصا المشي.'},
}
VIAJE = {
 'es': dict(k='Estación', alt='metros sobre el mar', mant='Mantén pulsado para empezar a subir', cab_k='El viaje', cab_h='De la 5.ª estación a la cima, cabaña por cabaña.', cab_p='Pulsa «Start», mantén pulsado y sube con nosotros (la experiencia está en inglés). Cada cabaña tiene su sello de hierro para el bastón: aquí los coleccionas todos.', plan_k='El plan', plan_h='Cómo es la subida, hora a hora.', plan_p='Lo que haremos nosotros por ti en cada tramo.', fuente='Inspirado en <a href="https://fuji.halfof8.com/" rel="noopener">½8 Journal · Collecting Stamps on Yoshida Trail</a>, de Anton Sokolov.'),
 'en': dict(k='Station', alt='metres above sea level', mant='Press and hold to start climbing', cab_k='The journey', cab_h='From the 5th station to the summit, hut by hut.', cab_p='Press Start, hold and climb with us. Every hut has its own iron-brand stamp for your walking stick: here you collect them all.', plan_k='The plan', plan_h='How the climb goes, hour by hour.', plan_p='What we do for you on each stretch.', fuente='Inspired by <a href="https://fuji.halfof8.com/" rel="noopener">½8 Journal · Collecting Stamps on Yoshida Trail</a> by Anton Sokolov.'),
 'ar': dict(k='محطة', alt='متر فوق سطح البحر', mant='اضغط مطوّلًا لتبدأ الصعود', cab_k='الرحلة', cab_h='من المحطة الخامسة إلى القمة، كوخًا بعد كوخ.', cab_p='اضغط «Start» مطوّلًا واصعد معنا (التجربة بالإنجليزية). لكل كوخ ختمه الحديدي لعصا المشي، وهنا تجمعها كلها.', plan_k='الخطة', plan_h='كيف يسير الصعود ساعةً بساعة.', plan_p='ما نفعله نيابةً عنك في كل مرحلة.', fuente='مستوحى من <a href="https://fuji.halfof8.com/" rel="noopener">½8 Journal · Collecting Stamps on Yoshida Trail</a> لأنطون سوكولوف.'),
}
for _l in VIAJE: T[_l].update({'v_' + a: b for a, b in VIAJE[_l].items()})

UN = {'es': {'g': 'por grupo (hasta 6)', 'p': 'por persona'}, 'en': {'g': 'per group (up to 6)', 'p': 'per person'}, 'ar': {'g': 'للمجموعة (حتى 6)', 'p': 'للشخص'}}
EX = {
 'es': dict(total='Ejemplo: grupo de {n} personas', 
   pasos_p='Importe fijo por paso, por Wise. Pagas cada cosa por separado: la señal de la plaza, la cama arriba, la tasa de paso y el resto del guía.',
   fechas_p='Salida sábado, vuelta domingo, nunca en viernes. Fechas previstas; se confirman cuando abren las reservas de cabañas. Si tu fecha no está, escríbenos.',
   desc='Sube el Monte Fuji con guía profesional por la ruta Yoshida: cabaña reservada a 3.000 m, amanecer en la cima, tasa y transporte gestionados. Precios claros y reserva por pasos con Wise.',
   faq=[('¿Cuánto cuesta subir el Monte Fuji con guía?','Guía privado 68.000 ¥ por grupo de hasta 6 personas, más la cabaña (⚠ unos 14.000 ¥ por persona con cena y desayuno) y la tasa de paso (⚠ 4.000 ¥ por persona en 2026). Para 2 personas, ⚠ unos 104.000 ¥ en total.'),
        ('¿Con cuánta antelación hay que reservar?','Las cabañas del Fuji se agotan en días: en 2026 abrieron las reservas el 27 de abril. Para julio y agosto, escríbenos cuanto antes (idealmente 3 meses antes) y te guardamos cama en cuanto abran.'),
        ('¿Quién es el guía?','Tony, guía de senderismo profesional que va contigo toda la subida, marca el ritmo, decide el plan B y se ocupa de la cabaña, la tasa y el transporte.'),
        ('¿Y si hace mal tiempo o cancelo?','Si el parte impide subir, movemos la salida o devolvemos lo no consumido. La cabaña aplica sus propias condiciones de cancelación, que te damos por escrito antes de pagar. ⚠ Política exacta por confirmar.')]),
 'en': dict(total='Example: group of {n}', 
   pasos_p='Fixed amount per step, through Wise. You pay each thing separately: the booking deposit, your bed up high, the trail fee and the rest of the guide.',
   fechas_p='Leave Saturday, back Sunday, never on a Friday. Planned dates, confirmed when hut bookings open. If your date is not listed, message us.',
   desc='Climb Mount Fuji with a professional guide on the Yoshida Trail: hut reserved at 3,000 m, summit sunrise, fee and transport handled. Clear prices, step-by-step booking with Wise.',
   faq=[('How much does it cost to climb Mount Fuji with a guide?','Private guide ¥68,000 per group of up to 6, plus the hut (⚠ about ¥14,000 per person with dinner and breakfast) and the trail fee (⚠ ¥4,000 per person in 2026). For 2 people, ⚠ about ¥104,000 in total.'),
        ('How far ahead should I book?','Fuji huts sell out within days: in 2026 bookings opened on 27 April. For July and August, message us as early as possible (ideally 3 months ahead) and we hold your bed as soon as they open.'),
        ('Who is the guide?','Tony, a professional hiking guide who stays with you the whole climb, sets the pace, decides the plan B and handles the hut, the fee and the transport.'),
        ('What if the weather is bad or I cancel?','If the forecast stops us, we move the departure or refund what is unused. The hut applies its own cancellation terms, which we give you in writing before you pay. ⚠ Exact policy to be confirmed.')]),
 'ar': dict(total='مثال: مجموعة من {n} أشخاص', 
   pasos_p='مبلغ ثابت لكل خطوة عبر Wise. تدفع كل شيء على حدة: عربون المقعد، سريرك في الأعلى، رسم المسار وباقي المرشد.',
   fechas_p='الذهاب السبت والعودة الأحد، ولا رحلات يوم الجمعة. مواعيد مخطّطة تُؤكَّد عند فتح حجوزات الأكواخ. إن لم تجد موعدك راسلنا.',
   desc='اصعد جبل فوجي مع مرشد محترف عبر مسار يوشيدا: كوخ محجوز على ارتفاع 3٬000 م، شروق الشمس من القمة، والرسوم والنقل علينا. أسعار واضحة وحجز على خطوات عبر Wise.',
   faq=[('كم تكلفة تسلّق جبل فوجي مع مرشد؟','مرشد خاص 68٬000 ¥ لمجموعة حتى 6 أشخاص، إضافةً إلى الكوخ (⚠ نحو 14٬000 ¥ للشخص مع العشاء والفطور) ورسم المسار (⚠ 4٬000 ¥ للشخص في 2026). لشخصين ⚠ نحو 104٬000 ¥.'),
        ('قبل كم من الوقت يجب الحجز؟','تنفد أكواخ فوجي خلال أيام: في 2026 فُتح الحجز في 27 أبريل. ليوليو وأغسطس راسلنا مبكرًا (ويُفضّل قبل 3 أشهر) ونحجز لك سريرًا فور الفتح.'),
        ('من هو المرشد؟','توني، مرشد مشي محترف يرافقك طوال الصعود ويضبط الإيقاع ويقرّر الخطة البديلة ويتولى الكوخ والرسم والنقل.'),
        ('ماذا لو كان الطقس سيئًا أو ألغيت؟','إن منعنا الطقس نؤجّل الرحلة أو نردّ ما لم يُستهلك. للكوخ شروط إلغاء خاصة نعطيك إياها كتابةً قبل الدفع. ⚠ السياسة الدقيقة قيد التأكيد.')]),
}
for _l, _d in EX.items():
    T[_l].update(_d)
    T[_l]['faq'] = _d['faq'] + T[_l]['faq'][3:]  # conserva «¿Qué llevo?»

def perfil_svg(t):
    W, H, P = 1000, 360, 40
    dmax, amin, amax = 14, 2200, 3850
    X = lambda d: P + d / dmax * (W - 2 * P)
    Y = lambda a: H - P - (a - amin) / (amax - amin) * (H - 2 * P)
    pts = ' '.join(f'{X(d):.0f},{Y(a):.0f}' for d, a in PERFIL)
    area = f'{X(0):.0f},{H-P} ' + pts + f' {X(14):.0f},{H-P}'
    marks = [(0, 2305), (1.0, 2390), (4.1, 2900), (7.6, 3776), (14, 2305)]
    pins = ''.join(f'<g class="pin" style="--i:{i}"><circle cx="{X(d):.0f}" cy="{Y(a):.0f}" r="9"/><text x="{X(d):.0f}" y="{Y(a)-18:.0f}" text-anchor="middle">{i+1}</text></g>' for i, (d, a) in enumerate(marks))
    return f'''<svg viewBox="0 0 {W} {H}" role="img" aria-label="{t['perfil_alt']}" class="perfil">
<polygon class="area" points="{area}"/><polyline class="linea" points="{pts}" pathLength="1"/>{pins}</svg>'''


import re, html as H, urllib.parse
BASE_HTML = (RAIZ / 'scripts' / 'fuji-journal-base.html').read_text(encoding='utf-8')
CRED = {'es': 'Diseño y guía: Tony Kansai Guide · tonykansaiguide.com', 'en': 'Design & guiding: Tony Kansai Guide · tonykansaiguide.com', 'ar': 'التصميم والإرشاد: Tony Kansai Guide · tonykansaiguide.com'}
# Textos de interfaz del original, traducidos (ya no queda texto suyo a la vista)
UI = {'es': {'Start': 'Empezar', 'Click and hold': 'Mantén pulsado', 'Close': 'Cerrar', 'Scroll ↓': 'Desliza ↓', 'Begin Journey': 'Empezar la subida', 'Sound': 'Sonido', 'Path': 'Ruta', 'Intro': 'Inicio',
            'Final thoughts': 'Reservar', 'Stations': 'estaciones', 'meters': 'metros', 'Station info / もっと読む': 'Más información', 'NEXT 次の駅': 'Siguiente estación', 'Start<br>over': 'Volver<br>al inicio', 'Start Over': 'Volver al inicio'},
      'en': {'Start': 'Start', 'Click and hold': 'Click and hold', 'Close': 'Close', 'Scroll ↓': 'Scroll ↓', 'Begin Journey': 'Begin the climb', 'Sound': 'Sound', 'Path': 'Path', 'Intro': 'Intro',
            'Final thoughts': 'Book', 'Stations': 'stations', 'meters': 'metres', 'Station info / もっと読む': 'More info', 'NEXT 次の駅': 'Next station', 'Start<br>over': 'Start<br>over', 'Start Over': 'Start over'},
      'ar': {'Start': 'ابدأ', 'Click and hold': 'اضغط مطوّلًا', 'Close': 'إغلاق', 'Scroll ↓': 'مرّر ↓', 'Begin Journey': 'ابدأ الصعود', 'Sound': 'الصوت', 'Path': 'المسار', 'Intro': 'البداية',
            'Final thoughts': 'الحجز', 'Stations': 'محطات', 'meters': 'متر', 'Station info / もっと読む': 'مزيد من المعلومات', 'NEXT 次の駅': 'المحطة التالية', 'Start<br>over': 'العودة<br>للبداية', 'Start Over': 'العودة للبداية'}}
STAMP = {'es': 'Aquí se estampa el sello de hierro en tu bastón de peregrino.',
         'en': 'Here the iron-brand stamp is pressed onto your walking stick.',
         'ar': 'هنا يُختم ختم الحديد على عصا المشي.'}
PROV = {'es': ['Guía ✅ 68.000 ¥ por grupo (tarifa de senderismo de esta web; 30 % de señal, resto un mes antes).',
               'Cabaña ⚠ 14.000 ¥ por persona con cena y desayuno (10.000–15.000 ¥ según cabaña) y tasa ⚠ 4.000 ¥ por persona (la de 2026; la de 2027 aún no se ha publicado).',
               'Confirmamos el importe exacto antes de cobrarlo. El enlace de cada paso es por 1 persona: para más, escríbenos.'],
        'en': ["Guide ✅ ¥68,000 per group (this site's hiking rate; 30% deposit, balance one month before).",
               'Hut ⚠ ¥14,000 per person with dinner and breakfast (¥10,000–15,000 depending on the hut) and fee ⚠ ¥4,000 per person (the 2026 figure; 2027 not yet published).',
               'We confirm the exact amount before charging. Each step link is for 1 person: for more, message us.'],
        'ar': ['المرشد ✅ 68٬000 ¥ للمجموعة (تعرفة المشي في هذا الموقع؛ عربون 30٪ والباقي قبل شهر).',
               'الكوخ ⚠ نحو 14٬000 ¥ للشخص مع العشاء والفطور (10٬000–15٬000 ¥ حسب الكوخ) والرسم ⚠ 4٬000 ¥ للشخص (رقم 2026، ورسم 2027 لم يُنشر بعد).',
               'نؤكد المبلغ الدقيق قبل التحصيل. رابط كل خطوة لشخص واحد؛ للأكثر راسلنا.']}
# Dato real «cómo se paga» (30 % de señal, resto un mes antes: ya está en PROV)
PAGO = {'es': 'Señal 30 % · resto un mes antes', 'en': 'Deposit 30% · balance one month before', 'ar': 'عربون 30٪ · الباقي قبل شهر'}
BTN = {'es': ('Reservar y pagar', 'Cerrar'), 'en': ('Book & pay', 'Close'), 'ar': ('احجز وادفع', 'إغلاق')}
KICK = {'es': dict(marca='Guía de montaña · Fuji 2027', ruta='La ruta', salida='La salida', tramo='Primer tramo', cabana='La cabaña', cima='La cima', sal1='Primera salida', pago='Cómo se paga', fechas='Fechas 2027', incl='Incluido', ant='Reserva con tiempo', quien='Tu guía', canc='Mal tiempo o cambios', precio='Cuánto cuesta', g='Guía'),
        'en': dict(marca='Mountain guide · Fuji 2027', ruta='The route', salida='The start', tramo='First stretch', cabana='The hut', cima='The summit', sal1='First departure', pago='How you pay', fechas='2027 dates', incl='Included', ant='Book early', quien='Your guide', canc='Bad weather or changes', precio='What it costs', g='Guide'),
        'ar': dict(marca='مرشد جبلي · فوجي 2027', ruta='المسار', salida='الانطلاق', tramo='أول مرحلة', cabana='الكوخ', cima='القمة', sal1='أول رحلة', pago='طريقة الدفع', fechas='مواعيد 2027', incl='ما يشمله', ant='احجز مبكرًا', quien='مرشدك', canc='الطقس السيئ أو التغيير', precio='التكلفة', g='المرشد')}
RESERVA = {'es': 'Las cabañas del Fuji hay que reservarlas con meses de antelación: se agotan en días. Por eso reservamos la tuya en cuanto abren.',
           'en': 'Fuji huts must be booked months ahead: they sell out in days. That is why we reserve yours the moment bookings open.',
           'ar': 'يجب حجز أكواخ فوجي قبل أشهر: فهي تنفد خلال أيام. لذلك نحجز كوخك فور فتح الحجز.'}
# Tipografía y distribución encima del CSS del creador: panel ancho a la derecha, letra más grande, tarjeta con borde.
EST_CSS = """
/* Misma tipografía y columna que el original (DM Sans + Dela Gothic One, texto centrado a la derecha, sin tapar el bastón); solo se añaden rótulo y precio. */
.info__kick{font-size:11px!important;letter-spacing:.16em;text-transform:uppercase;color:#ff8a6e;margin:0 0 10px!important;display:flex;align-items:center;justify-content:center;gap:10px}
.info__kick:before,.info__kick:after{content:"";width:22px;height:1px;background:currentColor;opacity:.7}
.info__main{margin:0 0 14px!important}
.info__sub{opacity:.8;margin:0!important}
.info__dates{font-family:"Dela Gothic One","DM Sans",sans-serif;font-size:15px!important;line-height:1.5!important;margin:8px 0 0!important;padding-top:12px;border-top:1px solid rgba(255,255,255,.35)}
.info__price{font-family:"Dela Gothic One","DM Sans",sans-serif;font-size:22px!important;line-height:1.2!important;margin:8px 0 0!important;padding-top:12px;border-top:1px solid rgba(255,255,255,.35)}
.tk-ficha{position:fixed;left:clamp(20px,3vw,52px);bottom:clamp(20px,5vh,56px);width:190px;z-index:5;pointer-events:none;color:#fff;opacity:0;transition:opacity .6s;font:12px/1.3 "DM Sans",sans-serif;text-shadow:0 1px 3px rgba(0,0,0,.35)}
[data-st="1"]:not(.__final) .tk-ficha{opacity:.95}
.intro__text,.intro__col-text-2{text-shadow:0 0 10px rgba(20,12,24,.35)}
.tk-ficha .m{font:400 15px/1.1 "Dela Gothic One","DM Sans",sans-serif;margin:0 0 4px}.tk-ficha .s{opacity:.8;margin:0 0 14px;letter-spacing:.02em}
.tk-ficha .f{padding:8px 0;border-top:1px solid rgba(255,255,255,.35)}.tk-ficha .f b{display:block;font:400 19px/1.1 "Dela Gothic One","DM Sans",sans-serif;margin-bottom:2px}
[dir=rtl] .tk-ficha{left:auto;right:clamp(20px,3vw,52px);text-align:right}  /* en árabe el texto de estación va a la izquierda: la ficha pasa a la derecha */
@media (aspect-ratio <= 1){.tk-ficha{display:none}}
.__final .info,.__final .info__item,.__final .intro{opacity:0!important;visibility:hidden!important;pointer-events:none}
.rsv-card{display:contents;font:15px/1.45 "DM Sans",sans-serif}
.rsv-top,.rsv-bot{position:fixed;left:57vw;right:3vw;z-index:6;text-align:left;border-radius:14px;background:rgba(18,14,24,.5);text-shadow:0 1px 3px rgba(0,0,0,.45);padding:14px 18px}
.rsv-top{top:3vh}.rsv-bot{bottom:3vh}
.rsv-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 26px}
.rsv-card .tot{align-items:center;gap:12px;flex-wrap:wrap}
.rsv-nt{position:fixed;left:3vw;top:3vh;width:min(250px,22vw);z-index:6;border-radius:14px;background:rgba(18,14,24,.5);text-shadow:0 1px 3px rgba(0,0,0,.45);padding:12px 14px;text-align:left}.rsv-nt .nt{margin:0 0 6px!important;font-size:11px!important;opacity:.9!important}
.rsv-card h2{font:400 clamp(22px,2.3vw,34px)/1.15 "Dela Gothic One","DM Sans",sans-serif;margin:0 0 8px}.rsv-card .l{opacity:.8;margin:0 0 14px;font-size:14px}
.rsv-card .p{display:grid;grid-template-columns:1fr auto auto;gap:12px;align-items:center;padding:11px 0;border-top:1px solid rgba(255,255,255,.3)}
.rsv-card .p b{font-weight:700}.rsv-card .p>b{white-space:nowrap}.rsv-card .p small{display:block;opacity:.65;font-size:12px}
.rsv-card .b{display:inline-block;border:1px solid #fff;color:#fff;padding:8px 16px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap;transition:background .2s,color .2s}.rsv-card .b:hover{background:#fff;color:#000}
.rsv-card .tot{display:flex;margin-top:8px;justify-content:space-between;border-top:1px solid #fff;padding:12px 0;font-weight:700}.rsv-card .nt{opacity:.8;font-size:12px;margin:0 0 6px}.rsv-card .nt:last-of-type{margin-bottom:14px}
.final{overflow:auto}.final .final__text{grid-column:10/-2!important;text-align:left!important;margin:0!important}
/* estilo del creador: sin cajas, texto blanco con halo, Dela Gothic en cifras, kicker naranja con filetes, botones redondos con anillo punteado como el círculo de «Empezar» */
.rsv-top,.rsv-bot,.rsv-nt{background:none!important;padding:0!important;text-shadow:0 0 14px rgba(20,12,24,.55),0 1px 2px rgba(20,12,24,.6)}
.rsv-top{max-width:36vw}.rsv-card h2{font-size:clamp(24px,2.6vw,38px);text-transform:none}
.rsv-card .l{font-size:14px;opacity:.92}
.rsv-card .p{grid-template-columns:1fr auto auto;gap:14px;padding:8px 0!important;border-top:1px solid rgba(255,255,255,.4)}
.rsv-card .p .k{display:block;color:#ff8a6e;font-size:11px;letter-spacing:.14em;margin-bottom:2px}
.rsv-card .p>b{font:400 22px/1 "Dela Gothic One","DM Sans",sans-serif}
.rsv-card .p div b{font-size:14px;font-weight:600}
.rsv-card .b{position:relative;display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;padding:0;margin:6px;border:1px solid #fff;border-radius:50%;background:none;font:400 12px "DM Sans",sans-serif;letter-spacing:.04em;text-shadow:inherit}
.rsv-card .b::before{content:"";position:absolute;inset:-6px;border:1px dotted rgba(255,255,255,.7);border-radius:50%;transition:transform .6s}
.rsv-card .b:hover::before{transform:rotate(90deg) scale(1.08)}
.rsv-card .tot{border-top:1px solid #fff;font:400 18px/1.2 "Dela Gothic One","DM Sans",sans-serif;padding-top:10px}
.rsv-card .tot .b{width:auto;height:auto;border-radius:999px;padding:10px 18px;margin:0;font:600 13px "DM Sans",sans-serif}.rsv-card .tot .b::before{display:none}
.rsv-nt .nt{opacity:.92!important}
.rsv-top,.rsv-bot,.rsv-nt{opacity:0;transform:translateY(8px);transition:opacity .9s .5s,transform .9s .5s}
.__final .rsv-top,.__final .rsv-bot,.__final .rsv-nt{opacity:1;transform:none}
.rsv-top,.rsv-bot,.rsv-nt{text-shadow:0 0 5px rgba(20,12,24,.85),0 0 14px rgba(20,12,24,.65),0 1px 2px rgba(20,12,24,.8)!important}
.rsv-grid{grid-template-columns:1fr!important}
.rsv-card .p{grid-template-columns:1fr auto auto;gap:12px;padding:3px 0!important}
.rsv-card .p .k{display:inline;margin:0 8px 0 0}.rsv-card .p div small{display:inline!important;margin-left:6px}
.rsv-card .p>b{font-size:19px}
.rsv-card .b{width:42px;height:42px;margin:5px;font-size:11px}.rsv-card .b::before{inset:-5px}
.rsv-card .tot{margin-top:6px;padding-top:8px;font-size:16px}
.rsv-card .tot{font-size:14px!important;flex-wrap:nowrap!important;justify-content:space-between}.rsv-bot{bottom:2vh!important;right:9vw!important}.rsv-card .tot .b{white-space:nowrap}
@media (aspect-ratio <= 1){.rsv-card{display:block}.rsv-top,.rsv-bot{position:static;background:none;padding:4px 6px}.rsv-grid{display:block}.rsv-nt{position:static;background:none;width:auto}.final .final__text{grid-column:1/-1!important}.rsv-card .p{grid-template-columns:1fr auto}.rsv-card .p .b{grid-column:1/-1;text-align:center}}
"""

def limpia(x):
    # En el JSON-LD (lo que leen buscadores e IAs) no van las marcas ⚠/✅ de la página visible.
    return re.sub(r'\s{2,}', ' ', x.replace('⚠', '').replace('✅', '')).strip()

def journal(lang):
    t = T[lang]; url = BASE + t['url'] + '/'; ex = EX.get(lang, {})
    total = sum(v * (EJEMPLO_PERSONAS if u == 'p' else 1) for _, v, u in PASOS)
    robots = 'index, follow, max-image-preview:large' if PUBLICAR else 'noindex, nofollow'
    alt = ''.join(f'<link rel="alternate" hreflang="{l}" href="{BASE}{T[l]["url"]}/">' for l in T) + f'<link rel="alternate" hreflang="x-default" href="{BASE}/en/fuji/">'
    ld = [{'@context': 'https://schema.org', '@type': 'TouristTrip', 'name': t['title'].split('|')[0].strip(), 'description': t['desc'], 'url': url, 'inLanguage': lang,
           'touristType': 'Hiking', 'image': f'{BASE}/v7/fotos/fuji-cima-1200.webp', 'provider': {'@type': 'Organization', 'name': 'Tony Kansai Guide', 'url': BASE},
           'itinerary': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': e[0]} for i, e in enumerate(t['est'])]}},
          {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': limpia(a)}} for q, a in dict(t['faq']).items()]},
          {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Tony Kansai Guide', 'item': f'{BASE}/{lang}/'}, {'@type': 'ListItem', 'position': 2, 'name': 'Fuji', 'item': url}]}]
    s = BASE_HTML
    # ── cabecera: título, descripción, robots, canonical, hreflang, JSON-LD
    head, body = s.split('<body', 1)
    head = re.sub(r'<meta name="robots"[^>]*>', '', head).replace('<base target="_top">', '')
    head = re.sub(r'<title>.*?</title>', '', head, flags=re.S)
    head = re.sub(r'<meta name="(description|og:title|og:description|og:image|og:type|twitter:card)"[^>]*>', '', head)
    head = re.sub(r'<meta name="og:type"[^>]*>', '', head)
    head = head.replace('<html lang="en" class="__preloader">', f'<html lang="{lang}" dir="{t["dir"]}" class="__preloader" data-estatica="fuji">')
    d = H.escape(t['desc'], quote=True); tt = H.escape(t['title'], quote=True)
    meta = (f'<title>{tt}</title><meta name="description" content="{d}"><meta name="robots" content="{robots}"><link rel="canonical" href="{url}">{alt}'
            f'<meta property="og:type" content="website"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:title" content="{tt}"><meta property="og:description" content="{d}">'
            f'<meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}/v7/fotos/fuji-cima-og.jpg"><meta name="twitter:card" content="summary_large_image">'
            f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script><style>{EST_CSS}</style>')
    head = head.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">' + meta, 1)
    body = '<body' + body
    # ── portada: nuestros textos dentro de la del creador
    h1 = t['h1'].replace('\n', '<br>')
    body = body.replace('½ Mt.&nbsp;Fuji.<br>Collecting Stamps on&nbsp;Yoshida Trail', h1)
    body = body.replace('Collecting iron stamps on&nbsp;Yoshida Trail, Mt.&nbsp;Fuji', h1.replace('<br>', ' '))
    sub = t['sub']; incl = ' · '.join(t['incl'][:4])
    ps = [sub, RESERVA[lang]]
    en_ps = [r'In 2022, I climbed Mount Fuji.*?hut owners\.', r'Motivated by these encounters.*?to the summit\.']
    for rx, new in zip(en_ps, ps):
        body = re.sub(rx, H.escape(new), body, flags=re.S)
    # los párrafos en japonés de la portada: se sustituyen por el texto equivalente (cifras / datos clave)
    cif = ' · '.join(f'{a} {b}' for a, b in t['cifras'])
    ja_rx = [r'2022年、私は吉田.*?心打たれました。', r'これらの出会いに.*?お楽しみください。']
    for rx, new in zip(ja_rx, [cif, t['cta_p']]):
        body = re.sub(rx, H.escape(new), body, flags=re.S)
    body = body.replace('lang="ja" data-letter-splitter-block data-pointer-state="hidden">' + H.escape(cif), 'data-letter-splitter-block data-pointer-state="hidden">' + H.escape(cif))
    body = re.sub(r'<div class="intro__awards".*?</div>', '', body, count=1, flags=re.S)
    body = re.sub(r'(<div class="intro__col-text-1-bottom">).*?(</div>)', lambda m: m.group(1) + f'<p class="intro__text" data-letter-splitter-block data-pointer-state="hidden">{H.escape(CRED[lang])}</p>' + m.group(2), body, count=1, flags=re.S)
    body = re.sub(r'<p class="intro-mob__credits".*?</p>', f'<p class="intro-mob__credits" data-letter-splitter-block>{H.escape(CRED[lang])}</p>', body, count=1, flags=re.S)
    body = body.replace('<p class="intro-mob__journal" data-letter-splitter-block>½8 Journal</p>', '<p class="intro-mob__journal" data-letter-splitter-block>Tony Kansai Guide</p>').replace('<p class="intro-mob__special" data-letter-splitter-block>Special entry</p>', '<p class="intro-mob__special" data-letter-splitter-block>Fuji 2027</p>')
    # ── estaciones: toda nuestra oferta repartida por la subida (kicker · texto · dato)
    def cut(x, n=150, last=False):
        if last:  # «Reserva con tiempo»: la frase importante es la última (julio/agosto, 3 meses antes); la cortaba el límite
            x = re.split(r'(?<=[.!?])\s+', x.strip())[-1]
        if len(x) <= n: return x
        c = x[:n]; ends = [m.end() for m in re.finditer(r'[.!?؟](?=\s|$)', c)]  # fin de frase real: no el punto de «4.000»
        i = ends[-1] if ends else 0
        if i > 60: return c[:i]
        c = c.rsplit(' ', 1)[0]
        if c.count('(') > c.count(')'): c = c[:c.rfind('(')].rstrip()  # no dejar un paréntesis abierto
        return c.rstrip(' ,;:') + '…'
    K = KICK[lang]; fq = [(q, cut(a_, last=(i == 1))) for i, (q, a_) in enumerate(t['faq'])]; est_ = [(a_, b_, cut(c_)) for a_, b_, c_ in t['est']]; inc = t['incl']; P = t['paso']
    gtot = sum(v for k, v, u in PASOS if k in ('plaza', 'guia'))
    pr = {k: (v, u) for k, v, u in PASOS}
    def precio(k, warn=False):
        v, u = pr[k]; return ('⚠ ' if warn else '') + f'{yen(v, lang)} · {UN[lang][u]}'
    # en árabe cada fecha va aislada de izquierda a derecha (LRI…PDI) para que dd/mm/aaaa no se invierta
    iso = (lambda x: '\u2066' + x + '\u2069') if lang == 'ar' else (lambda x: x)
    fechas_ = ' · '.join(iso(f'{d[8:]}/{d[5:7]}/{d[:4]}') for d in SALIDAS)
    d0 = SALIDAS[0]; prim = iso(f'{d0[8:]}/{d0[5:7]}/{d0[:4]}')
    cif_ = t['cifras']; tot_ej = f"{t['total'].format(n=EJEMPLO_PERSONAS)}: {yen(total, lang)}"
    cf = lambda i: f'{cif_[i][0]} · {cif_[i][1]}'  # dato real de las cifras de portada (con su ⚠ si lo lleva)
    # (kicker, texto principal, dato). El sello solo en la estación 2; en el resto, un dato real de los datos.
    INFO = [
      (K['salida'], est_[0][2], f"{K['g']}: {yen(gtot, lang)} · {UN[lang]['g']}"),
      (K['tramo'], est_[1][2], STAMP[lang]),
      (P['plaza'][0], P['plaza'][1], precio('plaza')),
      (K['fechas'], t['fechas_p'], fechas_),
      (K['incl'], inc[0], inc[2]),
      (K['incl'], inc[3], cf(1)),
      (K['ant'], fq[1][1], f"{K['sal1']}: {prim}"),
      (K['quien'], fq[2][1], UN[lang]['g']),
      (P['cabana'][0], cut(RESERVA[lang], 110), precio('cabana', True)),
      (K['cabana'], est_[2][2], cf(3)),
      (P['tasa'][0], P['tasa'][1], precio('tasa', True)),
      (K['precio'], fq[0][1], tot_ej),
      (K['pago'], inc[1], PAGO[lang]),
      (K['canc'], fq[3][1], inc[4]),
      (K['cima'], est_[3][2], cf(0)),
      (P['guia'][0], P['guia'][1], precio('guia')),
    ]
    idx = [0]
    def estacion(m):
        i = idx[0]; art = m.group(0); kick, main, det = INFO[i]; idx[0] += 1
        main = cut(main)  # el bloque no debe desbordar su contenedor
        ps_ = re.findall(r'<p class="info__text-block"[^>]*>.*?</p>', art, flags=re.S)
        mk = lambda cls, x: f'<p class="info__text-block {cls}" data-letter-splitter-block>{H.escape(x)}</p>'
        art = art.replace(ps_[0], mk('info__kick', kick) + mk('info__main', main))
        art = art.replace(ps_[1], mk('info__sub' if i == 1 else 'info__dates' if i == 3 else 'info__price', det))
        spans = re.findall(r'<span class="info__more-text">.*?</span>', art, flags=re.S)
        art = art.replace(spans[0], f'<span class="info__more-text">{H.escape(main[:80])}</span>').replace(spans[1], f'<span class="info__more-text">{H.escape(det[:80])}</span>')
        return art
    body = re.sub(r'<article class="info__item".*?</article>', estacion, body, flags=re.S)
    assert idx[0] == len(INFO), idx
    # ── final: la reserva, dentro de la misma página (único sitio donde se paga)
    pasos = ''
    for k, v, u in PASOS:
        nm, ds = t['paso'][k]
        n_ = PASOS.index((k, v, u)) + 1
        pasos += f'<div class="p"><div><span class="k">0{n_}</span><b>{nm}</b><small>{UN[lang][u]}</small></div><b>{yen(v, lang)}</b><a class="b" href="{WISE}?amount={v}&amp;currency=JPY" rel="noopener" target="_blank"><span>Wise</span></a></div>'
    wa = f'https://wa.me/{WA}?text={urllib.parse.quote(t["wa_msg"])}'
    nt = ''.join(f'<p class="nt">{H.escape(x)}</p>' for x in PROV[lang])
    card = (f'<div class="rsv-card"><div class="rsv-top"><h2>{t["pasos_h"]}</h2><p class="l">{t["pasos_p"]}</p><p class="l"><b>{RESERVA[lang]}</b></p></div>'
            f'<div class="rsv-bot"><div class="rsv-grid">{pasos}</div>'
            f'<div class="tot"><span>{t["total"].format(n=EJEMPLO_PERSONAS)}: {yen(total, lang)}</span><a class="b" href="{wa}" rel="noopener" target="_blank">{t["cta"]}</a></div></div>'
            f'<div class="rsv-nt">{nt}</div></div>')
    body = re.sub(r'<div class="final__text".*?</div><div class="final__nav"', lambda m: f'<div class="final__text">{card}</div><div class="final__nav"', body, count=1, flags=re.S)
    body = re.sub(r'href="https://www.halfof8.com"( data-pointer-state="hidden")?>halfof8.com</a>', lambda m: f'href="/{lang}/"' + (m.group(1) or '') + '>tonykansaiguide.com</a>', body)
    body = body.replace('>Scroll to start<', '>Scroll ↓<').replace('合目', '').replace('メートル', '')
    for en, loc in sorted(UI[lang].items(), key=lambda kv: -len(kv[0])):  # 'Start<br>over' antes que 'Start'
        if en in ('Stations', 'meters'):
            body = re.sub(r'>\s*' + en + r'\s*<', f'>{loc}<', body); body = body.replace('>' + en + '<br>', '>' + loc + '<br>')
        else:
            body = re.sub(r'(>\s*)' + re.escape(en) + r'(\s*<)', lambda m: m.group(1) + loc + m.group(2), body)
    body = body.replace('</body>', '<script>(function(){var h=document.documentElement,f=function(){h.dataset.st=/^#\\d/.test(location.hash)?"1":"0"};setInterval(f,400);f()})()</script></body>', 1)
    isl = (lambda x: re.sub(r'[\d٬,.–]+', lambda m: '\u2066' + m.group() + '\u2069', x)) if lang == 'ar' else (lambda x: x)  # números aislados para que 3٬776 no se desordene en RTL
    ficha = '<aside class="tk-ficha" aria-hidden="true"><p class="m">Tony Kansai Guide</p><p class="s">%s</p>%s</aside>' % (H.escape(KICK[lang]['marca']), ''.join(f'<div class="f"><b>{H.escape(isl(a))}</b>{H.escape(b)}</div>' for a, b in t['cifras']))
    body = body.replace('</body>', ficha + '</body>', 1)
    ORD = {'es': {'5th Station': '5.ª estación', '7th Tomoe Kan': 'Tomoe Kan (7.ª)', '8th Tomoe Kan': 'Tomoe Kan (8.ª)'}, 'en': {}, 'ar': {'5th Station': 'المحطة الخامسة', '7th Tomoe Kan': 'Tomoe Kan (7)', '8th Tomoe Kan': 'Tomoe Kan (8)'}}[lang]
    for k_, v_ in ORD.items(): body = body.replace(k_, v_)
    body = body.replace('<!doctype', '<!doctype')
    return head + body

for lang in T:
    d = RAIZ / 'public' / lang / 'fuji'
    d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(journal(lang), encoding='utf-8')
    print('ok', d / 'index.html', 'indexable' if PUBLICAR else 'noindex')
