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
  cifras=[('3.776 m','altura de la cima'),('2 días','1 noche en altura'),('4–8','personas por guía'),('⚠ julio–sept.','temporada de ascenso')],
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
  cifras=[('3,776 m','summit height'),('2 days','1 night up high'),('4–8','people per guide'),('⚠ Jul–Sep','climbing season')],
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
  cifras=[('3٬776 م','ارتفاع القمة'),('يومان','ليلة واحدة في الأعلى'),('4–8','أشخاص لكل مرشد'),('⚠ يوليو–سبتمبر','موسم التسلّق')],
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
    s = f'{n:,}'.replace(',', '٬' if lang == 'ar' else ',')
    return f'¥{s}' if lang != 'ar' else f'{s} ¥'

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
 'es': dict(total='Ejemplo: grupo de {n} personas', prov='Guía ✅ 68.000 ¥ por grupo (tarifa de senderismo de esta web; 30 % de señal, resto un mes antes). Cabaña ⚠ 14.000 ¥ por persona con cena y desayuno (según cabaña, 10.000–15.000 ¥) y tasa ⚠ 4.000 ¥ por persona (la de 2026; la de 2027 aún no se ha publicado). Confirmamos el importe exacto antes de cobrarlo. El enlace de cada paso es por 1 persona: para más, escríbenos y te mandamos el importe exacto.',
   pasos_p='Importe fijo por paso, por Wise. Pagas cada cosa por separado: la señal de la plaza, la cama arriba, la tasa de paso y el resto del guía. Así reservamos la cabaña a tiempo y nada se paga a ciegas.',
   fechas_p='Salida sábado, vuelta domingo, nunca en viernes. Fechas previstas; se confirman cuando abren las reservas de cabañas. Si tu fecha no está, escríbenos.',
   desc='Sube el Monte Fuji con guía profesional por la ruta Yoshida: cabaña reservada a 3.000 m, amanecer en la cima, tasa y transporte gestionados. Precios claros y reserva por pasos con Wise.',
   faq=[('¿Cuánto cuesta subir el Monte Fuji con guía?','Guía privado 68.000 ¥ por grupo de hasta 6 personas, más la cabaña (⚠ unos 14.000 ¥ por persona con cena y desayuno) y la tasa de paso (⚠ 4.000 ¥ por persona en 2026). Para 2 personas, ⚠ unos 104.000 ¥ en total.'),
        ('¿Con cuánta antelación hay que reservar?','Las cabañas del Fuji se agotan en días: en 2026 abrieron las reservas el 27 de abril. Para julio y agosto, escríbenos cuanto antes (idealmente 3 meses antes) y te guardamos cama en cuanto abran.'),
        ('¿Quién es el guía?','Tony, guía de senderismo profesional que va contigo toda la subida, marca el ritmo, decide el plan B y se ocupa de la cabaña, la tasa y el transporte.'),
        ('¿Y si hace mal tiempo o cancelo?','Si el parte impide subir, movemos la salida o devolvemos lo no consumido. La cabaña aplica sus propias condiciones de cancelación, que te damos por escrito antes de pagar. ⚠ Política exacta por confirmar.')]),
 'en': dict(total='Example: group of {n}', prov='Guide ✅ ¥68,000 per group (this site\'s hiking rate; 30% deposit, balance one month before). Hut ⚠ ¥14,000 per person with dinner and breakfast (¥10,000–15,000 depending on the hut) and fee ⚠ ¥4,000 per person (the 2026 figure; 2027 not yet published). We confirm the exact amount before charging. Each step link is for 1 person: for more, message us and we send the exact amount.',
   pasos_p='Fixed amount per step, through Wise. You pay each thing separately: the booking deposit, your bed up high, the trail fee and the rest of the guide. This way we book the hut in time and nothing is paid blind.',
   fechas_p='Leave Saturday, back Sunday, never on a Friday. Planned dates, confirmed when hut bookings open. If your date is not listed, message us.',
   desc='Climb Mount Fuji with a professional guide on the Yoshida Trail: hut reserved at 3,000 m, summit sunrise, fee and transport handled. Clear prices, step-by-step booking with Wise.',
   faq=[('How much does it cost to climb Mount Fuji with a guide?','Private guide ¥68,000 per group of up to 6, plus the hut (⚠ about ¥14,000 per person with dinner and breakfast) and the trail fee (⚠ ¥4,000 per person in 2026). For 2 people, ⚠ about ¥104,000 in total.'),
        ('How far ahead should I book?','Fuji huts sell out within days: in 2026 bookings opened on 27 April. For July and August, message us as early as possible (ideally 3 months ahead) and we hold your bed as soon as they open.'),
        ('Who is the guide?','Tony, a professional hiking guide who stays with you the whole climb, sets the pace, decides the plan B and handles the hut, the fee and the transport.'),
        ('What if the weather is bad or I cancel?','If the forecast stops us, we move the departure or refund what is unused. The hut applies its own cancellation terms, which we give you in writing before you pay. ⚠ Exact policy to be confirmed.')]),
 'ar': dict(total='مثال: مجموعة من {n} أشخاص', prov='المرشد ✅ 68٬000 ين للمجموعة (تعرفة المشي في هذا الموقع؛ عربون 30٪ والباقي قبل شهر). الكوخ ⚠ نحو 14٬000 ين للشخص مع العشاء والفطور (10٬000–15٬000 حسب الكوخ) والرسم ⚠ 4٬000 ين للشخص (رقم 2026، ورسم 2027 لم يُنشر بعد). نؤكد المبلغ الدقيق قبل التحصيل. رابط كل خطوة لشخص واحد؛ للأكثر راسلنا لنرسل المبلغ الدقيق.',
   pasos_p='مبلغ ثابت لكل خطوة عبر Wise. تدفع كل شيء على حدة: عربون المقعد، سريرك في الأعلى، رسم المسار وباقي المرشد. هكذا نحجز الكوخ في وقته.',
   fechas_p='الذهاب السبت والعودة الأحد، ولا رحلات يوم الجمعة. مواعيد مخطّطة تُؤكَّد عند فتح حجوزات الأكواخ. إن لم تجد موعدك راسلنا.',
   desc='اصعد جبل فوجي مع مرشد محترف عبر مسار يوشيدا: كوخ محجوز على ارتفاع 3٬000 م، شروق الشمس من القمة، والرسوم والنقل علينا. أسعار واضحة وحجز على خطوات عبر Wise.',
   faq=[('كم تكلفة تسلّق جبل فوجي مع مرشد؟','مرشد خاص 68٬000 ين لمجموعة حتى 6 أشخاص، إضافةً إلى الكوخ (⚠ نحو 14٬000 ين للشخص مع العشاء والفطور) ورسم المسار (⚠ 4٬000 ين للشخص في 2026). لشخصين ⚠ نحو 104٬000 ين.'),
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

VCSS = (RAIZ / 'scripts' / 'fuji-viaje.css').read_text(encoding='utf-8')
VJS = (RAIZ / 'scripts' / 'fuji-viaje.js').read_text(encoding='utf-8')

def pagina(lang):
    t = T[lang]
    url = BASE + t['url'] + '/'
    total = sum(v * (EJEMPLO_PERSONAS if u == 'p' else 1) for _, v, u in PASOS)
    robots = 'index, follow, max-image-preview:large' if PUBLICAR else 'noindex, nofollow'
    alt = ''.join(f'<link rel="alternate" hreflang="{l}" href="{BASE}{T[l]["url"]}/">' for l in T) + f'<link rel="alternate" hreflang="x-default" href="{BASE}/en/fuji/">'
    ld = [
     {'@context': 'https://schema.org', '@type': 'TouristTrip', 'name': t['title'].split('|')[0].strip(), 'description': t['desc'], 'url': url, 'inLanguage': lang,
      'touristType': 'Hiking', 'image': f'{BASE}/v7/fotos/fuji-cima-1200.webp',
      'provider': {'@type': 'Organization', 'name': 'Tony Kansai Guide', 'url': BASE},
      'itinerary': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': e[0]} for i, e in enumerate(t['est'])]}},
     {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in t['faq']]},
     {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
       {'@type': 'ListItem', 'position': 1, 'name': 'Tony Kansai Guide', 'item': f'{BASE}/{lang}/'},
       {'@type': 'ListItem', 'position': 2, 'name': 'Fuji', 'item': url}]},
    ]
    IA = {'es': 'Imagen ilustrativa creada con IA.', 'en': 'Illustrative image created with AI.', 'ar': 'صورة توضيحية مُنشأة بالذكاء الاصطناعي.'}[lang]
    FT = {'es': ('Subida nocturna con frontales hacia la cima.', 'Cabaña de altura al atardecer.'),
          'en': ('Night climb by headlamp towards the summit.', 'High mountain hut at sunset.'),
          'ar': ('صعود ليلي بمصابيح الرأس نحو القمة.', 'كوخ جبلي مرتفع عند الغروب.')}[lang]
    fotos = (f'<div class="fotos reveal"><figure><img src="/v7/fotos/fuji-noche-1200.webp" alt="{FT[0]}" width="1200" height="675" loading="lazy"><figcaption>{FT[0]}</figcaption></figure>'
             f'<figure><img src="/v7/fotos/fuji-cabana-1200.webp" alt="{FT[1]}" width="1200" height="675" loading="lazy"><figcaption>{FT[1]}</figcaption></figure></div><p class="nota ia">{IA}</p>')
    est = ''.join(f'<article class="est reveal"><div class="n">{i+1}</div><div><p class="k">{e[0]}</p><h3>{e[1]}</h3><p>{e[2]}</p></div></article>' for i, e in enumerate(t['est']))
    pasos = ''
    for i, (k, v, u) in enumerate(PASOS):
        nm, ds = t['paso'][k]
        link = f'{WISE}?amount={v}&amp;currency=JPY'
        pasos += f'<li class="paso reveal"><span class="pn">{i+1}</span><div><h3>{nm}</h3><p>{ds}</p></div><div class="pr"><b>{yen(v, lang)}</b><small>{UN[lang][u]}</small><a class="btn" href="{link}" rel="noopener" target="_blank">{t["pagar"]}</a></div></li>'
    fechas = ''.join(f'<li>{d}</li>' for d in SALIDAS)
    incl = ''.join(f'<li>{x}</li>' for x in t['incl'])
    faq = ''.join(f'<details class="reveal"><summary>{q}</summary><p>{a}</p></details>' for q, a in t['faq'])
    cifras = ''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a, b in t['cifras'])
    import urllib.parse
    wa = f'https://wa.me/{WA}?text={urllib.parse.quote(t["wa_msg"])}'
    stj = json.dumps([{'a': a, 'n': n, 'ja': ja, 'k': f"{t['v_k']} {i+1}", 't': NOTAS[lang].get(a, NOTAS[lang]['*'])} for i, (a, n, ja) in enumerate(ESTACIONES)], ensure_ascii=False)
    lista = ''.join(f'<li><b>{a:,} m</b> · {n} ({ja}). {NOTAS[lang].get(a, NOTAS[lang]["*"])}</li>' for a, n, ja in ESTACIONES)
    h1 = t['h1'].replace('\n', '<br>')
    langs = ''.join(f'<a href="{T[l]["url"]}/" hreflang="{l}"{" aria-current=page" if l == lang else ""}>{l.upper()}</a>' for l in T)
    return f'''<!doctype html>
<html lang="{lang}" dir="{t['dir']}" data-estatica="fuji">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t['title']}</title>
<meta name="description" content="{t['desc']}">
<meta name="robots" content="{robots}">
<link rel="canonical" href="{url}">{alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:title" content="{t['title']}"><meta property="og:description" content="{t['desc']}"><meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}/v7/fotos/fuji-cima-og.jpg"><meta property="og:locale" content="{t['loc']}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Dela+Gothic+One&display=swap"><meta name="theme-color" content="#0e0f12"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>
:root{{--tinta:#0e0f12;--papel:#f4f1ea;--sol:#e2452f;--ceniza:#9b978e;--linea:rgba(244,241,234,.16)}}
*{{box-sizing:border-box;margin:0}}html{{scroll-behavior:smooth}}
body{{background:var(--tinta);color:var(--papel);font:17px/1.6 "Helvetica Neue",Arial,"Noto Sans Arabic",sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:inherit}}img{{max-width:100%;display:block}}
.wrap{{max-width:1080px;margin:0 auto;padding:0 24px}}
header{{position:fixed;inset:0 0 auto;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:14px 24px;background:linear-gradient(var(--tinta),transparent)}}
header .l{{display:flex;gap:14px;align-items:center;font-size:14px}}header .l a{{text-decoration:none;opacity:.7}}header .l a[aria-current]{{opacity:1;border-bottom:1px solid var(--sol)}}
.btn{{display:inline-block;background:var(--sol);color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px;transition:transform .2s}}
.btn:hover{{transform:translateY(-2px)}}.btn.o{{background:none;border:1px solid var(--linea)}}
.hero{{min-height:min(100svh,880px);display:grid;align-items:end;position:relative;padding:120px 0 56px;isolation:isolate}}
.hero img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;filter:saturate(.85) brightness(.82)}}
.hero:after{{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(transparent 30%,var(--tinta))}}
.k{{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--sol);font-weight:700}}
h1{{font-size:clamp(44px,9vw,112px);line-height:.98;letter-spacing:-.03em;margin:14px 0 22px;font-weight:800}}
.sub{{max-width:620px;font-size:19px;color:#dcd8cf}}
.cifras{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1px;margin-top:40px;background:var(--linea);border:1px solid var(--linea)}}
.cifras div{{background:var(--tinta);padding:18px}}.cifras b{{display:block;font-size:26px}}.cifras span{{font-size:14px;color:var(--ceniza)}}
section{{padding:96px 0}}h2{{font-size:clamp(32px,5vw,56px);line-height:1.05;letter-spacing:-.02em;margin:10px 0 14px}}
.lead{{max-width:620px;color:#cfcbc2}}
.perfil{{width:100%;margin:40px 0 8px;overflow:visible}}.perfil .area{{fill:rgba(226,69,47,.16)}}.perfil .linea{{fill:none;stroke:var(--sol);stroke-width:3;stroke-dasharray:1;stroke-dashoffset:1}}
.in .perfil .linea{{animation:dibuja 2.4s ease forwards}}@keyframes dibuja{{to{{stroke-dashoffset:0}}}}
.pin circle{{fill:var(--tinta);stroke:var(--papel);stroke-width:2}}.pin text{{fill:var(--papel);font-size:20px;font-weight:700}}
.est{{display:grid;grid-template-columns:72px 1fr;gap:20px;padding:28px 0;border-top:1px solid var(--linea)}}
.est .n{{width:56px;height:56px;border:2px solid var(--sol);border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:22px;color:var(--sol);transform:rotate(-8deg)}}
.est h3,.paso h3{{font-size:24px;margin:4px 0 6px}}.est p:last-child,.paso p{{color:#cfcbc2}}
.fotos{{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 8px}}.fotos img{{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:6px}}figcaption{{font-size:14px;color:var(--ceniza);margin-top:8px}}.ia{{margin-bottom:24px;color:var(--ceniza)}}
.claro{{background:var(--papel);color:var(--tinta)}}.claro .lead,.claro .paso p{{color:#4a4741}}
.pasos{{list-style:none;padding:0;margin-top:36px}}
.paso{{display:grid;grid-template-columns:48px 1fr auto;gap:20px;align-items:center;padding:24px 0;border-top:1px solid rgba(14,15,18,.15)}}
.pn{{font-weight:800;font-size:30px;color:var(--sol)}}.pr{{text-align:end;display:grid;gap:10px;justify-items:end}}.pr b{{font-size:26px}}
.tot{{display:flex;justify-content:space-between;padding:22px 0;border-top:2px solid var(--tinta);font-size:22px;font-weight:700}}
.pr small{{display:block;font-size:13px;color:#7a766d;font-weight:400}}.nota{{font-size:14px;color:#7a766d}}
.cols{{display:grid;grid-template-columns:1fr 1fr;gap:56px}}ul.l{{list-style:none;padding:0}}ul.l li{{padding:12px 0;border-top:1px solid var(--linea)}}ul.l li:before{{content:"✓";color:var(--sol);margin-inline-end:10px;font-weight:700}}
ul.f li:before{{content:"▲"}}
details{{border-top:1px solid var(--linea);padding:18px 0}}summary{{cursor:pointer;font-weight:700;font-size:19px}}details p{{margin-top:10px;color:#cfcbc2}}
.cta{{text-align:center}}.cta .lead{{margin:0 auto 28px}}
footer{{padding:32px 0;border-top:1px solid var(--linea);font-size:14px;color:var(--ceniza)}}
.reveal{{opacity:0;transform:translateY(24px);transition:opacity .7s,transform .7s}}.reveal.in{{opacity:1;transform:none}}
@media(max-width:760px){{.fotos{{grid-template-columns:1fr}}.cols{{grid-template-columns:1fr}}.paso{{grid-template-columns:36px 1fr}}.pr{{grid-column:1/-1;justify-items:start;text-align:start}}.est{{grid-template-columns:56px 1fr}}.est .n{{width:44px;height:44px;font-size:18px}}}}
@media(prefers-reduced-motion:reduce){{.reveal{{opacity:1;transform:none;transition:none}}.perfil .linea{{stroke-dashoffset:0;animation:none!important}}html{{scroll-behavior:auto}}}}
{VCSS}
.marco{{width:100%;height:min(86vh,780px);background:#000;margin-top:24px}}.marco iframe{{width:100%;height:100%;border:0;display:block}}</style>
</head>
<body>
<header><a href="/{lang}/" style="text-decoration:none;font-weight:700">{t['back']}</a><div class="l">{langs}<a class="btn" href="#pasos" style="opacity:1">{t['nav_cta']}</a></div></header>
<main>
<div class="hero"><img src="/v7/fotos/fuji-cima-1200.webp" srcset="/v7/fotos/fuji-cima-1200.webp 1200w,/v7/fotos/fuji-cima.webp 2720w" sizes="100vw" alt="{t['alt_foto']}" width="2720" height="1530" fetchpriority="high"><div class="wrap"><p class="k">{t['kicker']}</p><h1>{h1}</h1><p class="sub">{t['sub']}</p><div class="cifras">{cifras}</div><button class="mantener" type="button" aria-label="{t['v_mant']}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="b" cx="60" cy="60" r="54"/><circle class="r" cx="60" cy="60" r="54"/></svg><span>{t['v_mant']}</span></button></div></div>
<section id="ruta"><div class="wrap viaje-cab"><p class="k">{t['v_cab_k']}</p><h2>{t['v_cab_h']}</h2><p class="lead">{t['v_cab_p']}</p></div>
<div class="marco"><iframe src="/v7/fuji-viaje/" title="{t['v_cab_h']}" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe></div>
<ol class="lista-seo">{lista}</ol><script type="application/json" id="st-data">{stj}</script><p class="wrap fuente">{t['v_fuente']}</p></section>
<section id="plan"><div class="wrap"><p class="k">{t['v_plan_k']}</p><h2>{t['v_plan_h']}</h2><p class="lead">{t['v_plan_p']}</p>{perfil_svg(t)}{fotos}{est}</div></section>
<section id="pasos" class="claro"><div class="wrap"><p class="k">{t['pasos_k']}</p><h2>{t['pasos_h']}</h2><p class="lead">{t['pasos_p']}</p>
<ol class="pasos">{pasos}</ol><div class="tot"><span>{t['total'].format(n=EJEMPLO_PERSONAS)}</span><span>{yen(total, lang)}</span></div><p class="nota">{t['prov']}</p></div></section>
<section><div class="wrap cols"><div><p class="k">{t['fechas_k']}</p><h2>{t['fechas_h']}</h2><p class="lead">{t['fechas_p']}</p><ul class="l f" style="margin-top:20px">{fechas}</ul></div>
<div><p class="k">{t['incl_k']}</p><h2>{t['incl_h']}</h2><ul class="l" style="margin-top:20px">{incl}</ul></div></div></section>
<section><div class="wrap"><h2>{t['faq_h']}</h2>{faq}</div></section>
<section class="cta"><div class="wrap"><h2>{t['cta_h']}</h2><p class="lead">{t['cta_p']}</p><a class="btn" href="{wa}" rel="noopener">{t['cta']}</a></div></section>
</main>
<footer><div class="wrap">© Tony Kansai Guide · <a href="/{lang}/">tonykansaiguide.com</a></div></footer>
<script>document.querySelector(".mantener")?.addEventListener("click",()=>document.getElementById("ruta").scrollIntoView({{behavior:"smooth"}}))</script>
<script>
const io=new IntersectionObserver(es=>es.forEach(e=>{{if(e.isIntersecting){{e.target.classList.add('in');io.unobserve(e.target)}}}}),{{threshold:.15}});
document.querySelectorAll('.reveal,#plan').forEach(x=>io.observe(x));
</script>
</body>
</html>
'''

for lang in T:
    d = RAIZ / 'public' / lang / 'fuji'
    d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(pagina(lang), encoding='utf-8')
    print('ok', d / 'index.html', 'indexable' if PUBLICAR else 'noindex')
