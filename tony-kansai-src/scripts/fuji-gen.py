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
WA = '34665777507'
REVOLUT = 'https://revolut.me/73t'  # enlace de cobro del operador (JPY, tarjeta y Apple Pay; verificado 11-12)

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
MES0 = {'es': 'ene feb mar abr may jun jul ago sep oct nov dic', 'en': 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec', 'fr': 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'}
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
  pasos_p='Importe fijo por paso. Primero envías tu solicitud y no pagas nada; al confirmar la fecha te mandamos el enlace. Cada pago confirma una parte real de la expedición: tu plaza, tu cama arriba, la tasa de paso y el guía.',
  paso=dict(plaza=('Tu plaza en el grupo','Bloquea tu fecha y tu sitio. Nos permite reservar la cabaña para todos.'),
            cabana=('Cama en la cabaña de altura','Reservamos tu cama y la cena y desayuno de la cabaña. Es lo que más rápido se agota.'),
            tasa=('Tasa de paso y conservación','La tasa de acceso a la ruta. Se paga por persona y la gestionamos nosotros.'),
            guia=('Guía de montaña','Guía contigo toda la subida. El transporte de ida y vuelta se presupuesta aparte según desde dónde salgas, y te lo confirmamos antes de pagar. Va el último.')),
  pagar='Pagar con Revolut', total='Total por persona', prov='⚠ Importes provisionales hasta publicar fechas.',
  fechas_k='Salidas', fechas_h='Fechas de 2027.', fechas_p='Salida sábado, vuelta domingo. Si tu fecha no está, escríbenos.',
  incl_k='Todo listo', incl_h='Qué llevamos nosotros.',
  incl=['Guía de montaña contigo en todo momento','Cabaña reservada, cena y desayuno','Ajuste de equipo y bastón en la 5.ª estación','Plan de aclimatación y paradas de agua','Plan B si el tiempo cierra la cima','Cuaderno de ruta con los cinco sellos'],
  faq_h='Preguntas',
  faq=[('¿Hace falta experiencia?','No hace falta experiencia en montaña, sí buena forma física: unas 10 horas de marcha en total con mucho desnivel. Te enviamos un plan de entrenamiento.'),
       ('¿Y si hace mal tiempo?','La seguridad va primero. Si el parte lo impide, movemos la salida a otra fecha o devolvemos lo pagado de la cabaña según las condiciones de ella. Guía: cancelación gratis hasta 72 h antes de la salida; con menos de 72 h nos quedamos la mitad de la tarifa del guía. Cabaña y tasa siguen las condiciones de cada una, por escrito antes de pagar.'),
       ('¿Cuándo se puede subir?','La temporada oficial es de principios de julio a principios de septiembre. ⚠ Las fechas exactas y la tasa de cada año las confirma la prefectura.'),
       ('¿Qué llevo?','Ropa de capas, chaqueta impermeable, frontal, guantes y gorro. Te mandamos la lista completa al reservar.')],
  cta_h='Hablemos de tu fecha.', cta_p='Cuéntanos cuántos sois y cuándo queréis ir. Te contestamos por WhatsApp.', cta='Rellenar solicitud de reserva',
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
  pasos_p='A fixed price per step. First you send a request and pay nothing; once the date is confirmed we send the link. Each payment confirms a real part of the expedition: your place, your bed up high, the access fee and the guide.',
  paso=dict(plaza=('Your place in the group','Holds your date and your spot. It lets us reserve the hut for everyone.'),
            cabana=('Bed in the high hut','We book your bed plus the hut dinner and breakfast. This is what sells out first.'),
            tasa=('Trail access and conservation fee','The fee to enter the route. Paid per person and handled by us.'),
            guia=('Mountain guide','A mountain guide with you the whole climb. Round-trip transport is quoted separately, depending on where you start, and confirmed before you pay. Paid last.')),
  pagar='Pay with Revolut', total='Total per person', prov='⚠ Prices are provisional until dates are published.',
  fechas_k='Departures', fechas_h='2027 dates.', fechas_p='Leave Saturday, back Sunday. If your date is not here, write to us.',
  incl_k='All ready', incl_h='What we take care of.',
  incl=['A mountain guide with you throughout','Hut booked, with dinner and breakfast','Gear and pole fitting at the 5th station','Acclimatisation plan and water stops','Plan B if weather closes the summit','Route book with the five stamps'],
  faq_h='Questions',
  faq=[('Do I need experience?','No mountain experience is needed, but good fitness is: about 10 hours of walking in total with steep climbing. We send you a training plan.'),
       ('What if the weather is bad?','Safety comes first. If the forecast stops us, we move the departure to another date or refund what is refundable from the hut under its terms. Guide: free cancellation up to 72 hours before departure; under 72 hours we keep half of the guide fee. Hut and trail fee follow their own terms, in writing before you pay.'),
       ('When can I climb?','The official season runs from early July to early September. ⚠ Exact dates and the fee for each year are set by the prefecture.'),
       ('What should I bring?','Layers, a waterproof jacket, a headlamp, gloves and a hat. We send the full list when you book.')],
  cta_h="Let's talk about your date.", cta_p='Tell us how many of you there are and when you want to go. We answer on WhatsApp.', cta='Fill in the booking request',
  wa_msg='Hello, I want to climb Mount Fuji with you. There are [N] of us and we would like to go on [date].',
  back='Tony Kansai Guide', alt_foto='Mount Fuji at sunrise', perfil_alt='Elevation profile of the Yoshida trail', km='km', m='m'),
 'fr': dict(dir='ltr', loc='fr_FR', url='/fr/fuji', nombre='Fuji',
  title='Gravir le mont Fuji avec un guide et une nuit en altitude | Tony Kansai Guide',
  desc='Ascension guidée du mont Fuji par la voie Yoshida : départ en soirée, lit en hébergement de montagne, lever du soleil au sommet et descente. Réservez étape par étape et payez chaque élément séparément.',
  nav_cta='Réserver une place', kicker='Voie Yoshida · 3 776 m',
  h1='Gravir le Fuji,\nstation après station.',
  sub='Nous passons la nuit en altitude et regardons le soleil se lever depuis le sommet. Nous réservons l’hébergement, préparons l’ascension et nous vous accompagnons tout au long de l’ascension. Un paiement par étape, à tarifs fixes et transparents.',
  cifras=[('3 776 m','altitude du sommet'),('2 jours','1 nuit en altitude'),('jusqu’à 6','personnes par guide'),('⚠ juil.–sept.','saison d’ascension')],
  ruta_k='Le parcours', ruta_h='Cinq stations, cinq tampons.',
  ruta_p='Chaque station a son tampon dans votre carnet de route et son moment. Voici comment l’ascension se prépare et se vit.',
  est=[
   ('5e station · 2 305 m','Départ et acclimatation','Rendez-vous à midi à la 5e station. Une heure d’acclimatation, réglage du sac et du bâton, contrôle du matériel. Le rythme lent qui évite le mal des montagnes commence ici.'),
   ('6e station','Le chemin s’ouvre','Premier tronçon dans une forêt basse et du sable volcanique. Nous montons lentement, avec des pauses d’eau fixées par le guide.'),
   ('7e–8e station','Dîner et lit en altitude','Nous arrivons à l’hébergement dans la lumière de l’après-midi. Dîner chaud, lit réservé par nous et deux ou trois heures de sommeil avant le départ nocturne.'),
   ('Sommet · 3 776 m','Lever du soleil à Kengamine','Départ à la frontale vers 2 h. Lever du soleil au sommet, la raison de la montée. Photo de groupe, tampon du sommet et thé chaud.'),
   ('Descente','Descente par la voie Yoshida','Nous redescendons par le sentier de sable. Genoux protégés, bâtons, temps pour manger et le bus du retour.'),
  ],
  pasos_k='Réservation par étapes', pasos_h='Un paiement par étape.',
  pasos_p='Des tarifs fixes et transparents. Vous envoyez d’abord une demande sans rien payer ; une fois la date confirmée, nous envoyons le lien. Chaque paiement confirme une vraie partie de l’expédition : la réservation du groupe, l’hébergement en altitude, la taxe d’accès et le guide.',
  paso=dict(plaza=('Réservation du groupe','Acompte de réservation, par groupe (et non par personne) : il bloque votre date et nous permet de réserver l’hébergement pour tous.'),
            cabana=('Nuit en altitude','Nous réservons votre hébergement, plus le dîner et le petit-déjeuner de l’hébergement. C’est ce qui part en premier.'),
            tasa=('Taxe d’accès et de préservation','La taxe d’entrée sur le parcours. Payée par personne et gérée par nous.'),
            guia=('Guide de montagne','Un guide de montagne qui vous accompagne tout au long de l’ascension. Le transport aller-retour est chiffré à part, selon votre lieu de départ, et confirmé avant tout paiement. À régler en dernier.')),
  pagar='Payer avec Revolut', total='Total par personne', prov='⚠ Montants provisoires jusqu’à la publication des dates.',
  fechas_k='Départs', fechas_h='Dates 2027.', fechas_p='Départ le samedi, retour le dimanche. Si votre date n’y est pas, écrivez-nous.',
  incl_k='Tout est prêt', incl_h='Ce dont nous nous occupons.',
  incl=['Un guide de montagne avec vous en permanence','Nuit en altitude réservée, dîner et petit-déjeuner','Réglage du matériel et du bâton à la 5e station','Plan d’acclimatation et pauses d’eau','Plan B si la météo ferme le sommet','Carnet de route avec les cinq tampons'],
  faq_h='Questions',
  faq=[('Faut-il de l’expérience ?','Aucune expérience de montagne n’est nécessaire, mais une bonne condition physique oui : environ 10 heures de marche au total avec un fort dénivelé. Nous vous envoyons un plan d’entraînement.'),
       ('Et s’il fait mauvais temps ?','La sécurité passe avant tout. Si la météo l’empêche, nous reportons le départ ou remboursons ce qui est remboursable de l’hébergement selon ses conditions. Guide : annulation gratuite jusqu’à 72 h avant le départ ; à moins de 72 h, nous gardons la moitié du tarif du guide. Hébergement et taxe suivent leurs propres conditions, par écrit avant le paiement.'),
       ('Quand peut-on monter ?','La saison officielle va du début juillet au début septembre. ⚠ Les dates exactes et la taxe de chaque année sont fixées par la préfecture.'),
       ('Que dois-je emporter ?','Des vêtements en couches, une veste imperméable, une lampe frontale, des gants et un bonnet. Nous envoyons la liste complète à la réservation.')],
  cta_h='Parlons de votre date.', cta_p='Dites-nous combien vous êtes et quand vous voulez partir. Nous répondons sur WhatsApp.', cta='Remplir la demande de réservation',
  wa_msg='Bonjour, je voudrais gravir le mont Fuji avec vous. Nous sommes [N] personnes et nous aimerions partir le [date].',
  back='Tony Kansai Guide', alt_foto='Le mont Fuji au lever du soleil', perfil_alt='Profil d’altitude de la voie Yoshida', km='km', m='m'),
}

def yen(n, lang):
    # Un solo formato por idioma: es «68.000 ¥», en «¥68,000», ar «68٬000 ¥»
    if lang == 'en': return f'¥{n:,}'
    if lang == 'fr': return f'{n:,}'.replace(',', '\u202f') + '\u00a0¥'
    return f'{n:,}'.replace(',', '.') + ' ¥'

# Estaciones de la ruta Yoshida (altitudes y nombres de cabañas: dato público de la ruta; cada cabaña tiene su sello de hierro para el bastón).
ESTACIONES = [(2305,'Fuji-san 5th Station','富士山五合目'),(2700,'Hanage-ya','花小屋'),(2720,'Hinode-kan','日の出館'),(2740,'Tomoe-kan (7th)','七合目トモエ館'),(2790,'Kamaiwa-kan','鎌岩館'),(2800,'Fuji Ichi-kan','富士一館'),(2805,'Torii-sō','鳥居荘'),(3000,'Tōyō-kan','東洋館'),(3100,'Taishi-kan','太子館'),(3150,'Hōrai-kan','蓬莱館'),(3200,'Hakuun-sō','白雲荘'),(3250,'Ganso-muro','元祖室'),(3400,'Fujisan Hotel','富士山ホテル'),(3405,'Tomoe-kan (8th)','本八合目トモエ館'),(3450,'Goraikō-kan','御来光館'),(3715,'Kusushi Shrine','久須志神社'),(3776,'Kengamine · Summit','剣ヶ峰')]
NOTAS = {
 'es': {2305:'Aquí nos encontramos y empezamos a caminar despacio para aclimatar.',3100:'Zona de cabañas donde se suele pasar la noche. Elegimos cabaña al reservar.',3450:'«Goraikō» es ver salir el sol: el motivo de subir de madrugada.',3715:'Santuario junto a la cima, a pocos minutos del punto más alto.',3776:'Kengamine, el punto más alto de Japón. Amanecer, foto de grupo y té caliente.','*':'Paso por la cabaña: pausa de agua y sello de hierro para el bastón.'},
 'en': {2305:'We meet here and start walking slowly to acclimatise.',3100:'Hut zone where climbers usually sleep. We choose the hut when booking.',3450:'“Goraikō” means watching the sunrise: the reason for the pre-dawn climb.',3715:'Shrine next to the summit, a few minutes from the highest point.',3776:'Kengamine, the highest point in Japan. Sunrise, group photo and hot tea.','*':'Hut stop: water break and an iron-brand stamp for your walking stick.'},
 'fr': {2305:'Rendez-vous ici ; nous partons lentement pour nous acclimater.',3100:'Zone d’hébergements où l’on dort en général. Nous choisissons l’hébergement à la réservation.',3450:'« Goraikō » veut dire voir le soleil se lever : la raison de la montée avant l’aube.',3715:'Sanctuaire près du sommet, à quelques minutes du point le plus haut.',3776:'Kengamine, le point culminant du Japon. Lever du soleil, photo de groupe et thé chaud.','*':'Halte pour la nuit : pause d’eau et tampon de fer pour votre bâton.'},
}
VIAJE = {
 'es': dict(k='Estación', alt='metros sobre el mar', mant='Mantén pulsado para empezar a subir', cab_k='El viaje', cab_h='De la 5.ª estación a la cima, cabaña por cabaña.', cab_p='Pulsa «Start», mantén pulsado y sube con nosotros (la experiencia está en inglés). Cada cabaña tiene su sello de hierro para el bastón: aquí los coleccionas todos.', plan_k='El plan', plan_h='Cómo es la subida, hora a hora.', plan_p='Lo que haremos nosotros por ti en cada tramo.', fuente='Inspirado en <a href="https://fuji.halfof8.com/" rel="noopener">½8 Journal · Collecting Stamps on Yoshida Trail</a>, de Anton Sokolov.'),
 'en': dict(k='Station', alt='metres above sea level', mant='Press and hold to start climbing', cab_k='The journey', cab_h='From the 5th station to the summit, hut by hut.', cab_p='Press Start, hold and climb with us. Every hut has its own iron-brand stamp for your walking stick: here you collect them all.', plan_k='The plan', plan_h='How the climb goes, hour by hour.', plan_p='What we do for you on each stretch.', fuente='Inspired by <a href="https://fuji.halfof8.com/" rel="noopener">½8 Journal · Collecting Stamps on Yoshida Trail</a> by Anton Sokolov.'),
 'fr': dict(k='Station', alt='mètres au-dessus de la mer', mant='Maintenez pour commencer à monter', cab_k='Le voyage', cab_h='De la 5e station au sommet, étape après étape.', cab_p='Appuyez sur Start, maintenez et montez avec nous. Chaque halte a son tampon de fer pour votre bâton : ici vous les collectionnez tous.', plan_k='Le plan', plan_h='Comment se passe la montée, heure par heure.', plan_p='Ce que nous faisons pour vous à chaque étape.', fuente='Inspired by <a href="https://fuji.halfof8.com/" rel="noopener">½8 Journal · Collecting Stamps on Yoshida Trail</a> by Anton Sokolov.'),
}
for _l in VIAJE: T[_l].update({'v_' + a: b for a, b in VIAJE[_l].items()})

UN = {'es': {'g': 'por grupo (hasta 6)', 'p': 'por persona'}, 'en': {'g': 'per group (up to 6)', 'p': 'per person'}, 'fr': {'g': 'par groupe (jusqu’à 6)', 'p': 'par personne'}}
NEW = {'es': ('¿Qué tiempo hace en el Fuji?', 'En la cima hace casi 0 °C incluso en verano y el viento enfría aún más. En verano son habituales las tormentas de tarde: el guía decide el plan B según el parte.', '¿Qué normas hay para subir el Fuji?', 'La ruta Yoshida abre del 1 de julio al 10 de septiembre. La tasa de 4.000 ¥ se paga en las puertas de la 5.ª estación, con vigilancia las 24 horas, y la cabaña se reserva aparte. ⚠ Hay un tope diario de personas en la ruta Yoshida; te avisamos si afecta a tu fecha.'), 'en': ('What is the weather like on Fuji?', 'The summit is close to 0 °C even in summer, and wind makes it feel colder. Afternoon storms are common in summer: the guide decides the plan B from the forecast.', 'What are the rules for climbing Fuji?', 'The Yoshida trail is open from 1 July to 10 September. The ¥4,000 fee is paid at the gates of the 5th station, which are guarded 24 hours, and the hut is booked separately. ⚠ There is a daily cap on climbers on the Yoshida trail; we tell you if it affects your date.'), 'fr': ('Quel temps fait-il sur le Fuji ?', 'Au sommet, il fait près de 0 °C même en été, et le vent refroidit encore. Les orages d’après-midi sont fréquents en été : le guide décide du plan B selon la météo.', 'Quelles sont les règles pour gravir le Fuji ?', 'La voie Yoshida est ouverte du 1er juillet au 10 septembre. La taxe de 4 000 ¥ se paie aux portes de la 5e station, surveillées 24 h sur 24, et l’hébergement se réserve à part. ⚠ Il existe un plafond quotidien de randonneurs sur la voie Yoshida ; nous vous prévenons s’il touche votre date.')}
EX = {
 'es': dict(total='Ejemplo: grupo de {n} personas', 
   pasos_p='Importe fijo por paso; no pagas al enviar la solicitud. Se paga cada cosa por separado: la señal de la plaza, la cama arriba, la tasa de paso y el resto del guía.',
   fechas_p='Salida sábado, vuelta domingo, nunca en viernes. Fechas previstas; se confirman cuando abren las reservas de cabañas. Si tu fecha no está, escríbenos.',
   desc='Sube el Monte Fuji con guía profesional por la ruta Yoshida: cabaña reservada a 3.000 m, amanecer en la cima, tasa gestionada; transporte según tu punto de salida. Precios claros y solicitud de reserva sin pagar al enviarla.',
   faq=[('¿Cuánto cuesta subir el Monte Fuji con guía?','Guía privado 68.000 ¥ por grupo de hasta 6 personas, más la cabaña (⚠ unos 14.000 ¥ por persona con cena y desayuno) y la tasa de paso (✅ 4.000 ¥ por persona, cifra oficial 2026). Para 2 personas, ⚠ unos 104.000 ¥ en total.'),
        ('¿Con cuánta antelación hay que reservar?','Las cabañas del Fuji se agotan en días: en 2026 el sistema oficial de paso abrió el 27 de abril y muchas cabañas abren sus reservas hacia mayo. Para julio y agosto, escríbenos cuanto antes (idealmente 3 meses antes) y te guardamos cama en cuanto abran.'),
        ('¿Quién es el guía?','Tony, guía de senderismo profesional que va contigo toda la subida, marca el ritmo, decide el plan B y se ocupa de la cabaña y la tasa, y te presupuesta el transporte según dónde estés.'),
        ('¿Y si hace mal tiempo o cancelo?','Si el parte impide subir, movemos la salida o devolvemos lo no consumido. La cabaña aplica sus propias condiciones de cancelación, que te damos por escrito antes de pagar. Guía: cancelación gratis hasta 72 h antes de la salida; con menos de 72 h nos quedamos la mitad de la tarifa del guía. Cabaña y tasa siguen las condiciones de cada una, por escrito antes de pagar.')]),
 'en': dict(total='Example: group of {n}', 
   pasos_p='Fixed amount per step; nothing is paid when you send the request. Each thing is paid separately: the booking deposit, your bed up high, the trail fee and the rest of the guide.',
   fechas_p='Leave Saturday, back Sunday, never on a Friday. Planned dates, confirmed when hut bookings open. If your date is not listed, message us.',
   desc='Climb Mount Fuji with a professional guide on the Yoshida Trail: hut reserved at 3,000 m, summit sunrise, fee handled; transport quoted from your starting point. Clear prices, booking request with nothing to pay upfront.',
   faq=[('How much does it cost to climb Mount Fuji with a guide?','Private guide ¥68,000 per group of up to 6, plus the hut (⚠ about ¥14,000 per person with dinner and breakfast) and the trail fee (✅ ¥4,000 per person, official 2026 figure). For 2 people, ⚠ about ¥104,000 in total.'),
        ('How far ahead should I book?','Fuji huts sell out within days: in 2026 the official trail-pass system opened on 27 April and many huts open bookings around May. For July and August, message us as early as possible (ideally 3 months ahead) and we hold your bed as soon as they open.'),
        ('Who is the guide?','Tony, a professional hiking guide who stays with you the whole climb, sets the pace, decides the plan B and handles the hut and the fee, and quotes transport from where you are.'),
        ('What if the weather is bad or I cancel?','If the forecast stops us, we move the departure or refund what is unused. The hut applies its own cancellation terms, which we give you in writing before you pay. Guide: free cancellation up to 72 hours before departure; under 72 hours we keep half of the guide fee. Hut and trail fee follow their own terms, in writing before you pay.')]),
 'fr': dict(total='Exemple : groupe de {n} personnes',
   pasos_p='Des tarifs fixes et transparents ; rien n’est payé à l’envoi de la demande. Un paiement par étape : l’acompte de réservation, l’hébergement en altitude, la taxe d’accès et le solde de la prestation de guidage.',
   fechas_p='Départ le samedi, retour le dimanche, jamais le vendredi. Dates prévues, confirmées à l’ouverture des réservations des hébergements. Si votre date n’y est pas, écrivez-nous.',
   desc='Gravissez le mont Fuji avec un guide professionnel par la voie Yoshida : nuit réservée à 3 000 m, lever du soleil au sommet, taxe gérée ; transport selon votre lieu de départ. Prix clairs, demande de réservation sans rien payer d’avance.',
   faq=[('Combien coûte l’ascension du Fuji avec un guide ?','Guide privé 68 000 ¥ par groupe de 6 personnes maximum, plus l’hébergement (⚠ environ 14 000 ¥ par personne avec dîner et petit-déjeuner) et la taxe d’accès (✅ 4 000 ¥ par personne, chiffre officiel 2026). Pour 2 personnes, ⚠ environ 104 000 ¥ au total.'),
        ('Combien de temps à l’avance faut-il réserver ?','Les hébergements du Fuji sont complets en quelques jours : en 2026, le système officiel de réservation du passage a ouvert le 27 avril et beaucoup d’hébergements ouvrent leurs réservations vers mai. Pour juillet et août, écrivez-nous au plus tôt (idéalement 3 mois avant) et nous bloquons votre lit dès l’ouverture.'),
        ('Qui est le guide ?','Tony, guide de randonnée professionnel qui reste avec vous pendant toute la montée, donne le rythme, décide du plan B et s’occupe de l’hébergement et de la taxe, et chiffre le transport selon votre lieu de départ.'),
        ('Et si le temps est mauvais ou si j’annule ?','Si la météo l’empêche, nous reportons le départ ou remboursons ce qui n’est pas consommé. L’hébergement applique ses propres conditions d’annulation, que nous vous donnons par écrit avant le paiement. Guide : annulation gratuite jusqu’à 72 h avant le départ ; à moins de 72 h, nous gardons la moitié du tarif du guide. Hébergement et taxe suivent leurs propres conditions, par écrit avant le paiement.')]),
}
for _l, _d in EX.items():
    T[_l].update(_d)
    T[_l]['faq'] = _d['faq'] + T[_l]['faq'][3:]  # conserva «¿Qué llevo?»
    _n = NEW[_l]; T[_l]['faq'] += [(_n[0], _n[1]), (_n[2], _n[3])]  # clima y normas (fuentes: fujisan-climb.jp)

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
CRED = {'es': 'Hanma Labs', 'en': 'Hanma Labs', 'fr': 'Hanma Labs'}
# Textos de interfaz del original, traducidos (ya no queda texto suyo a la vista)
UI = {'es': {'Start': 'Empezar', 'Click and hold': 'Mantén pulsado', 'Close': 'Cerrar', 'Scroll ↓': 'Desliza ↓', 'Begin Journey': 'Empezar la subida', 'Sound': 'Sonido', 'Path': 'Ruta', 'Intro': 'Inicio',
            'Final thoughts': 'Reservar', 'Stations': 'estaciones', 'meters': 'metros', 'Station info / もっと読む': 'Más información', 'NEXT 次の駅': 'Siguiente estación', 'Start<br>over': 'Volver<br>al inicio', 'Start Over': 'Volver al inicio'},
      'en': {'Start': 'Start', 'Click and hold': 'Click and hold', 'Close': 'Close', 'Scroll ↓': 'Scroll ↓', 'Begin Journey': 'Begin the climb', 'Sound': 'Sound', 'Path': 'Path', 'Intro': 'Intro',
            'Final thoughts': 'Book', 'Stations': 'stations', 'meters': 'metres', 'Station info / もっと読む': 'More info', 'NEXT 次の駅': 'Next station', 'Start<br>over': 'Start<br>over', 'Start Over': 'Start over'},
      'fr': {'Start': 'Commencer', 'Click and hold': 'Maintenez appuyé', 'Close': 'Fermer', 'Scroll ↓': 'Faites défiler ↓', 'Begin Journey': 'Commencer la montée', 'Sound': 'Son', 'Path': 'Parcours', 'Intro': 'Début',
            'Final thoughts': 'Réserver', 'Stations': 'stations', 'meters': 'mètres', 'Station info / もっと読む': 'Plus d’infos', 'NEXT 次の駅': 'Station suivante', 'Start<br>over': 'Revenir<br>au début', 'Start Over': 'Revenir au début'}}
STAMP = {'es': 'Aquí se estampa el sello de hierro en tu bastón de peregrino.',
         'en': 'Here the iron-brand stamp is pressed onto your walking stick.',
         'fr': 'Ici, le tampon de fer est pressé sur votre bâton de marche.'}
PROV = {'es': ['Guía ✅ 68.000 ¥ por grupo (30 % de señal, resto un mes antes).',
               'Cabaña ⚠ 14.000 ¥ por persona con cena y desayuno (rango 2026 publicado: 10.000–15.000 ¥ según cabaña; lo fijan ellas) y tasa ✅ 4.000 ¥ por persona (cifra oficial 2026 de la prefectura de Yamanashi; la de 2027 aún no se ha publicado).',
               'Cancelación del guía: gratis hasta 72 h antes de la salida; con menos de 72 h nos quedamos la mitad de la tarifa del guía. Cabaña y tasa siguen sus propias condiciones, que te damos por escrito antes de pagar.',
               'Confirmamos el importe exacto antes de cobrarlo.'],
        'en': ["Guide ✅ ¥68,000 per group (30% deposit, balance one month before).",
               'Hut ⚠ ¥14,000 per person with dinner and breakfast (published 2026 range: ¥10,000–15,000 depending on the hut; set by the huts) and fee ✅ ¥4,000 per person (official 2026 figure from Yamanashi Prefecture; 2027 not yet published).',
               'Guide cancellation: free up to 72 hours before departure; under 72 hours we keep half of the guide fee. Hut and trail fee follow their own terms, given to you in writing before you pay.',
               'We confirm the exact amount before charging.'],
        'fr': ['Guide ✅ 68 000 ¥ par groupe (acompte de 30 %, solde un mois avant).',
               'Nuit en altitude ⚠ 14 000 ¥ par personne avec dîner et petit-déjeuner (fourchette publiée 2026 : 10 000–15 000 ¥ selon l’hébergement ; fixée par les hébergements) et taxe ✅ 4 000 ¥ par personne (chiffre officiel 2026 de la préfecture de Yamanashi ; celle de 2027 n’est pas encore publiée).',
               'Annulation du guide : gratuite jusqu’à 72 h avant le départ ; à moins de 72 h, nous gardons la moitié du tarif du guide. Hébergement et taxe suivent leurs propres conditions, communiquées par écrit avant le paiement.',
               'Nous confirmons le montant exact avant d’encaisser.']}
# Dato real «cómo se paga» (30 % de señal, resto un mes antes: ya está en PROV)
PAGO = {'es': 'Señal 30 % · resto un mes antes', 'en': 'Deposit 30% · balance one month before', 'fr': 'Acompte 30 % · solde un mois avant'}
BTN = {'es': ('Reservar y pagar', 'Cerrar'), 'en': ('Book & pay', 'Close'), 'fr': ('Réserver et payer', 'Fermer')}
KICK = {'es': dict(marca='Guía de montaña · Fuji 2027', ruta='La ruta', salida='La salida', tramo='Primer tramo', cabana='La cabaña', cima='La cima', sal1='Primera salida', pago='Cómo se paga', fechas='Fechas 2027', incl='Incluido', ant='Reserva con tiempo', quien='Tu guía', canc='Mal tiempo o cambios', precio='Cuánto cuesta', g='Guía', clima='El tiempo', reglas='Las normas'),
        'en': dict(marca='Mountain guide · Fuji 2027', ruta='The route', salida='The start', tramo='First stretch', cabana='The hut', cima='The summit', sal1='First departure', pago='How you pay', fechas='2027 dates', incl='Included', ant='Book early', quien='Your guide', canc='Bad weather or changes', precio='What it costs', g='Guide', clima='The weather', reglas='The rules'),
        'fr': dict(marca='Guide de montagne · Fuji 2027', ruta='Le parcours', salida='Le départ', tramo='Premier tronçon', cabana='La nuit en altitude', cima='Le sommet', sal1='Premier départ', pago='Comment payer', fechas='Dates 2027', incl='Inclus', ant='Réservez tôt', quien='Votre guide', canc='Mauvais temps ou changements', precio='Combien ça coûte', g='Guide', clima='La météo', reglas='Les règles')}
RESERVA = {'es': 'Las cabañas del Fuji hay que reservarlas con meses de antelación: se agotan en días. Por eso reservamos la tuya en cuanto abren.',
           'en': 'Fuji huts must be booked months ahead: they sell out in days. That is why we reserve yours the moment bookings open.',
           'fr': 'Les hébergements du Fuji se réservent des mois à l’avance : ils sont complets en quelques jours. C’est pourquoi nous réservons le vôtre dès l’ouverture.'}

# Tipografía del artista: Dela Gothic One (la suya) para títulos y cifras; DM Sans (la suya) para el texto corrido.
FONT_CSS = """
.info__dates,.info__price,.tk-ficha .m,.tk-ficha .f b,.rsv-card h2,.rsv-card .p>b,.rsv-card .tot,.rsv-fm h3,.rsv-card .p div b,.rsv-fm .acts button{font-family:"Dela Gothic One",sans-serif!important;font-weight:400!important;letter-spacing:0}
.info__dates{font-size:13px!important}.info__price{font-size:19px!important}.tk-ficha .m{font-size:13px}.tk-ficha .f b{font-size:16px}
.rsv-card h2{font-size:clamp(20px,2.1vw,30px)!important}.rsv-card .p>b{font-size:18px!important}.rsv-card .tot{font-size:14px!important}.rsv-card .p div b{font-size:13px!important}.rsv-fm h3{font-size:21px}
@media (aspect-ratio <= 1){.info__dates,.info__price{display:none!important}html body .info__more .info__more-text+.info__more-text{display:none!important}}
html body .outro{position:fixed;inset:0;z-index:99999;background:rgba(14,20,36,0);color:#e8f4ff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px;visibility:hidden;pointer-events:none;transition:background 1.1s ease 1s}
html body .outro.frz{visibility:visible;pointer-events:auto}html body .outro.on{background:#0e1424;cursor:pointer}
html body .outro .ct{display:flex;flex-direction:column;align-items:center;gap:14px;opacity:0;transition:opacity 1.4s ease 1.9s;position:relative;z-index:2}html body .outro.on .ct{opacity:1}
html body .outro p{margin:0;font-family:'Dela Gothic One',sans-serif;font-size:clamp(24px,4.6vw,56px);line-height:1.15;color:#f2f9ff;text-shadow:0 0 18px rgba(170,215,255,.55),0 2px 0 rgba(120,170,215,.5)}
html body .outro small{font:500 13px 'DM Sans',sans-serif;color:#cfe6fa;opacity:.85;letter-spacing:.04em}
html body .outro .lb{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:10px}html body .outro .lb img{width:56px;height:56px;border-radius:14px;box-shadow:0 0 0 1px rgba(200,230,255,.5),0 0 22px rgba(150,205,255,.35)}
html body .outro .lb b{font:400 15px 'Dela Gothic One',sans-serif;color:#f2f9ff;text-shadow:0 0 12px rgba(170,215,255,.6)}
html body .outro .sgn{position:absolute;right:5vw;bottom:5vh;width:min(190px,34vw);filter:brightness(0) invert(1) drop-shadow(0 0 8px rgba(170,215,255,.6));opacity:0;transition:opacity 1.4s ease 2.4s;z-index:2}html body .outro.on .sgn{opacity:.9}
html body .outro .sh{position:absolute;inset:0;background:linear-gradient(135deg,rgba(236,247,255,.9),rgba(160,200,235,.78) 55%,rgba(220,240,255,.88));opacity:0;transition:opacity .8s ease;will-change:transform,opacity}
html body .outro.frz .sh{opacity:1}
html body .outro.on .sh{transition:transform 1.5s cubic-bezier(.55,.05,.9,.6) var(--d),opacity 1.3s ease var(--d);transform:translate(var(--tx),115vh) rotate(var(--r));opacity:0}
@media (prefers-reduced-motion:reduce){html body .outro .sh{display:none}html body .outro,html body .outro .ct,html body .outro .sgn{transition:none}}
html body .ai-txt{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:normal}
html body .info__dates,html body .info__price,html body .info__sub{display:none!important}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #ff8a6e;outline-offset:2px}
@media (aspect-ratio<=1){html body .rsv-card{bottom:calc(64px + env(safe-area-inset-bottom))!important;max-height:min(54dvh,calc(100dvh - 140px))!important}
html body .info__more{bottom:calc(100px + env(safe-area-inset-bottom))!important}
.rsv-fm{align-items:flex-start;overflow-y:auto;overscroll-behavior:contain;padding:max(12px,env(safe-area-inset-top)) 0 calc(12px + env(safe-area-inset-bottom))}
.rsv-fm form{max-height:none!important;margin:auto}
.rsv-fm input,.rsv-fm select,.rsv-fm .acts button{min-height:44px}
.rsv-fm .row{flex-wrap:wrap}.rsv-fm .row>div{flex:1 1 140px}
html body .rsv-card .p .b{min-height:40px;display:inline-flex;align-items:center;justify-content:center}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}.rsv-card,.rsv-fm,.info__item{transition:none!important;animation:none!important}}
@media (aspect-ratio <= 1){html body .rsv-card{position:fixed!important;left:8px;right:8px;bottom:64px;max-height:54vh;overflow-y:auto;-webkit-overflow-scrolling:touch;background:rgba(246,240,228,.95)!important;color:#1c1b19!important;border:1px solid rgba(28,27,25,.25);border-radius:14px;padding:12px 14px;margin:0;z-index:5}html body .rsv-card>*,html body .rsv-card .rsv-top,html body .rsv-card .rsv-bot,html body .rsv-card .rsv-grid,html body .rsv-card .rsv-nt{width:100%!important;max-width:none!important;box-sizing:border-box;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}html body .rsv-card *{color:inherit!important;border-color:rgba(28,27,25,.22)!important}html body .rsv-card .p{display:grid!important;grid-template-columns:1fr auto auto!important;align-items:center;gap:6px 8px;padding:7px 0}html body .rsv-card .p>b,html body .rsv-card .p div b{font-size:15px!important}html body .rsv-card .p .b{grid-column:auto!important;width:auto!important;height:auto!important;padding:6px 12px!important;margin:0!important;font-size:11px!important;background:#b3261e!important;color:#fff!important;border:0!important;border-radius:999px!important}html body .rsv-card .b{background:#b3261e!important;color:#fff!important;border:0!important}html body .rsv-card .tot .b{padding:10px 16px!important}html body .rsv-sg img.f{filter:none!important;width:min(150px,40vw)}html body .rsv-sg .sl{background:#fff}html body .rsv-nt{font-size:11px!important;line-height:1.35!important}}
@media (aspect-ratio <= 1){html body .info__more{left:10px!important;right:auto!important;width:min(200px,52vw)!important;bottom:100px!important;display:flex!important;flex-direction:column!important;gap:4px;background:rgba(8,12,22,.2)!important;border-radius:14px;padding:10px 14px!important;box-sizing:border-box}html body .info__more .info__more-text{width:auto!important;max-height:none!important;font-size:13px!important;line-height:1.4!important;-webkit-line-clamp:4!important;color:#fff!important;padding:0!important;position:static!important}html body .info__more .info__more-text+.info__more-text{font-family:"Dela Gothic One",sans-serif;font-size:13px!important;-webkit-line-clamp:1!important;color:#f3c7bd!important}}
@media (aspect-ratio <= 1){.rsv-card{background:rgba(14,18,30,.2);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:16px 14px;margin:8px 0}.rsv-card .p{grid-template-columns:1fr auto!important}.rsv-card .p .b{width:auto!important;height:auto!important;border-radius:999px!important;padding:9px 18px!important;margin:6px 0 0!important;justify-self:stretch}.rsv-card .p .b::before{display:none!important}.rsv-card .tot{flex-wrap:wrap!important;gap:10px}.rsv-card .tot .b{width:100%!important;border-radius:999px!important;padding:11px 18px!important}.rsv-nt{margin-top:10px}.rsv-sg .sl{background:rgba(255,255,255,.9)}}
@media (aspect-ratio <= 1){.info__more{top:auto!important;bottom:96px!important}.info__more-text{font-size:11.5px!important;line-height:1.35!important;display:-webkit-box!important;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;height:auto!important;max-height:62px;padding-bottom:4px}.info__dates{font-size:14px!important}.info__price{font-size:20px!important}}
"""

OUTRO = {'es': ('Volveremos a vernos en la montaña.', 'Sube para volver a la reserva'), 'en': ('We will meet again on the mountain.', 'Scroll up to return to the booking'), 'fr': ('Nous nous retrouverons sur la montagne.', 'Remontez pour revenir à la réservation')}
FORM = {
 'es': dict(h='Solicitud de reserva del Fuji', n='Nombre', p='Personas', d='Fecha de salida', l='Idioma del guía', z='Ciudad u hotel de salida (para el transporte)', x='Dieta, alergias o necesidades (halal, etc.)', o='Algo más', s='Enviar solicitud', c='Cerrar', ls=['Español','English','Français'],
   m='Hola, quiero reservar el Monte Fuji 2027.\nNombre: {n}\nPersonas: {p}\nSalida: {d}\nIdioma: {l}\nSalida desde: {z}\nDieta/alergias: {x}\nNotas: {o}', sg='Tony Hanma · tu guía de montaña'),
 'en': dict(h='Fuji booking request', n='Name', p='People', d='Departure date', l='Guide language', z='Starting city or hotel (for transport)', x='Diet, allergies or needs (halal, etc.)', o='Anything else', s='Send request', c='Close', ls=['English','Español','Français'],
   m='Hello, I would like to book Mount Fuji 2027.\nName: {n}\nPeople: {p}\nDeparture: {d}\nLanguage: {l}\nStarting from: {z}\nDiet/allergies: {x}\nNotes: {o}', sg='Tony Hanma · your mountain guide'),
 'fr': dict(h='Demande de réservation Fuji', n='Nom', p='Personnes', d='Date de départ', l='Langue du guide', z='Ville ou hôtel de départ (pour le transport)', x='Régime, allergies ou besoins (halal, etc.)', o='Autre chose', s='Envoyer la demande', c='Fermer', ls=['Français','English','Español'],
   m='Bonjour, je voudrais réserver le mont Fuji 2027.\nNom : {n}\nPersonnes : {p}\nDépart : {d}\nLangue : {l}\nDépart de : {z}\nRégime/allergies : {x}\nNotes : {o}', sg='Tony Hanma · votre guide de montagne'),
}
FORM_CSS = """
.rsv-sg{position:fixed;left:3vw;bottom:3vh;z-index:6;display:flex;align-items:center;gap:16px;opacity:0;transition:opacity .9s .8s;pointer-events:none}
.__final .rsv-sg{opacity:1}
.rsv-sg img.f{width:min(210px,15vw);display:block;filter:brightness(0) invert(1)}
.rsv-sg .sl{position:relative;width:74px;height:74px;border:1px solid #fff;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.82)}
.rsv-sg .sl:before{content:"";position:absolute;inset:-6px;border:1px dotted rgba(255,255,255,.8);border-radius:50%}
.rsv-sg .sl img{width:52px}
.rsv-sg small{display:block;font:12px/1.3 "DM Sans",sans-serif;color:#fff;max-width:150px}
.rsv-fm{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(8,12,22,.55);font:15px/1.4 "DM Sans",sans-serif;color:#fff}
.rsv-fm.on{display:flex}
.rsv-fm form{width:min(440px,92vw);max-height:92vh;overflow:auto;background:rgba(18,22,34,.92);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:22px}
.rsv-fm h3{font:700 24px/1.1 "DM Sans",sans-serif;margin:0 0 14px}
.rsv-fm label{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#ff8a6e;margin:10px 0 4px}
.rsv-fm input,.rsv-fm select,.rsv-fm textarea{width:100%;box-sizing:border-box;font:16px "DM Sans",sans-serif;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.35);border-radius:8px;padding:9px 10px}
.rsv-fm select option{color:#000}
.rsv-fm .row{display:flex;gap:10px}.rsv-fm .row>div{flex:1}
.rsv-fm .acts{display:flex;gap:10px;margin-top:18px}
.rsv-fm .acts button{flex:1;font:700 14px "DM Sans",sans-serif;padding:11px;border-radius:999px;border:1px solid #fff;color:#fff;background:none;cursor:pointer}
.rsv-fm .acts button.go{background:#fff;color:#111}
@media (aspect-ratio <= 1){.rsv-sg{position:static;margin:18px 6px 0;opacity:1;flex-wrap:wrap}.rsv-sg img.f{width:150px}}
"""
# Tipografía y distribución encima del CSS del creador: panel ancho a la derecha, letra más grande, tarjeta con borde.
EST_CSS = """
/* Misma tipografía y columna que el original (DM Sans + Dela Gothic One, texto centrado a la derecha, sin tapar el bastón); solo se añaden rótulo y precio. */
.info__kick{font-size:11px!important;letter-spacing:.16em;text-transform:uppercase;color:#ff8a6e;margin:0 0 10px!important;display:flex;align-items:center;justify-content:center;gap:10px}
.info__kick:before,.info__kick:after{content:"";width:22px;height:1px;background:currentColor;opacity:.7}
.info__main{margin:0 0 14px!important}
.info__sub{opacity:.8;margin:0!important}
.info__dates{font-family:"DM Sans",sans-serif;font-weight:700;font-size:15px!important;line-height:1.5!important;margin:8px 0 0!important;padding-top:12px;border-top:1px solid rgba(255,255,255,.35)}
.info__price{font-family:"DM Sans",sans-serif;font-weight:700;font-size:22px!important;line-height:1.2!important;margin:8px 0 0!important;padding-top:12px;border-top:1px solid rgba(255,255,255,.35)}
.tk-ficha{position:fixed;left:clamp(20px,3vw,52px);bottom:clamp(20px,5vh,56px);width:190px;z-index:5;pointer-events:none;color:#fff;opacity:0;transition:opacity .6s;font:12px/1.3 "DM Sans",sans-serif;text-shadow:none}
[data-st="1"]:not(.__final) .tk-ficha{opacity:.95}
.intro__text,.intro__col-text-2{text-shadow:none}
.tk-ficha .m{font:700 15px/1.1 "DM Sans",sans-serif;margin:0 0 4px}.tk-ficha .s{opacity:.8;margin:0 0 14px;letter-spacing:.02em}
.tk-ficha .lg{pointer-events:auto;margin-top:14px;font-size:12px;letter-spacing:.1em;opacity:.85}.tk-ficha .lg a{color:#fff;text-decoration:none}.tk-ficha .lg a[aria-current=page]{text-decoration:underline;text-underline-offset:3px}.tk-ficha .f{padding:8px 0;border-top:1px solid rgba(255,255,255,.35)}.tk-ficha .f b{display:block;font:700 19px/1.1 "DM Sans",sans-serif;margin-bottom:2px}
@media (aspect-ratio <= 1){.tk-ficha{display:none}.info__item{padding:0 4px;background:none}.info__kick{font-size:12px!important}.info__main{font-size:16.5px!important;line-height:1.5!important;margin:0 0 16px!important}.info__sub{font-size:16px!important;line-height:1.5!important}.info__dates{font-size:16px!important;line-height:1.5!important;margin-top:12px!important;padding-top:14px}.info__price{font-size:24px!important;margin-top:12px!important;padding-top:14px}}
[data-st="1"] .intro-mob,[data-st="1"] .intro-mob *{opacity:0!important;visibility:hidden!important;pointer-events:none}
[data-st="1"] .intro{opacity:0!important;visibility:hidden!important;pointer-events:none;transition:opacity .35s}
.__final .info,.__final .info__item,.__final .intro{opacity:0!important;visibility:hidden!important;pointer-events:none}
.rsv-card{display:contents;font:15px/1.45 "DM Sans",sans-serif}
.rsv-top,.rsv-bot{position:fixed;left:57vw;right:3vw;z-index:6;text-align:left;border-radius:14px;background:rgba(18,14,24,.5);text-shadow:none;padding:14px 18px}
.rsv-top{top:3vh}.rsv-bot{bottom:3vh}
.rsv-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 26px}
.rsv-card .tot{align-items:center;gap:12px;flex-wrap:wrap}
.rsv-nt{position:fixed;left:3vw;top:3vh;width:min(250px,22vw);z-index:6;border-radius:14px;background:rgba(18,14,24,.5);text-shadow:none;padding:12px 14px;text-align:left}.rsv-nt .nt{margin:0 0 6px!important;font-size:11px!important;opacity:.9!important}
.rsv-card h2{font:700 clamp(22px,2.3vw,34px)/1.15 "DM Sans",sans-serif;margin:0 0 8px}.rsv-card .l{opacity:.8;margin:0 0 14px;font-size:14px}
.rsv-card .p{display:grid;grid-template-columns:1fr auto auto;gap:12px;align-items:center;padding:11px 0;border-top:1px solid rgba(255,255,255,.3)}
.rsv-card .p b{font-weight:700}.rsv-card .p>b{white-space:nowrap}.rsv-card .p small{display:block;opacity:.65;font-size:12px}
.rsv-card .b{display:inline-block;border:1px solid #fff;color:#fff;padding:8px 16px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap;transition:background .2s,color .2s}.rsv-card .b:hover{background:#fff;color:#000}
.rsv-card .tot{display:flex;margin-top:8px;justify-content:space-between;border-top:1px solid #fff;padding:12px 0;font-weight:700}.rsv-card .nt{opacity:.8;font-size:12px;margin:0 0 6px}.rsv-card .nt:last-of-type{margin-bottom:14px}
.final{overflow:auto}.final .final__text{grid-column:10/-2!important;text-align:left!important;margin:0!important}
/* estilo del creador: sin cajas, texto blanco con halo, Dela Gothic en cifras, kicker naranja con filetes, botones redondos con anillo punteado como el círculo de «Empezar» */
.rsv-top,.rsv-bot,.rsv-nt{background:none!important;padding:0!important;text-shadow:none}
.rsv-top{max-width:36vw}.rsv-card h2{font-size:clamp(24px,2.6vw,38px);text-transform:none}
.rsv-card .l{font-size:14px;opacity:.92}
.rsv-card .p{grid-template-columns:1fr auto auto;gap:14px;padding:8px 0!important;border-top:1px solid rgba(255,255,255,.4)}
.rsv-card .p .k{display:block;color:#ff8a6e;font-size:11px;letter-spacing:.14em;margin-bottom:2px}
.rsv-card .p>b{font:700 22px/1 "DM Sans",sans-serif}
.rsv-card .p div b{font-size:14px;font-weight:600}
.rsv-card .b{position:relative;display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;padding:0;margin:6px;border:1px solid #fff;border-radius:50%;background:none;font:400 12px "DM Sans",sans-serif;letter-spacing:.04em;text-shadow:none}
.rsv-card .b::before{content:"";position:absolute;inset:-6px;border:1px dotted rgba(255,255,255,.7);border-radius:50%;transition:transform .6s}
.rsv-card .b:hover::before{transform:rotate(90deg) scale(1.08)}
.rsv-card .tot{border-top:1px solid #fff;font:700 18px/1.2 "DM Sans",sans-serif;padding-top:10px}
.rsv-card .tot .b{width:auto;height:auto;border-radius:999px;padding:10px 18px;margin:0;font:600 13px "DM Sans",sans-serif}.rsv-card .tot .b::before{display:none}
.rsv-nt .nt{opacity:.92!important}
.rsv-top,.rsv-bot,.rsv-nt{opacity:0;transform:translateY(8px);transition:opacity .9s .5s,transform .9s .5s}
.__final .rsv-top,.__final .rsv-bot,.__final .rsv-nt{opacity:1;transform:none}
.rsv-top,.rsv-bot,.rsv-nt{text-shadow:none}
.rsv-grid{grid-template-columns:1fr!important}
.rsv-card .p{grid-template-columns:1fr auto auto;gap:12px;padding:3px 0!important}
.rsv-card .p .k{display:inline;margin:0 8px 0 0}.rsv-card .p div small{display:inline!important;margin-left:6px}
.rsv-card .p>b{font-size:19px}
.rsv-card .b{width:42px;height:42px;margin:5px;font-size:11px}.rsv-card .b::before{inset:-5px}
.rsv-card .tot{margin-top:6px;padding-top:8px;font-size:16px}
.rsv-card .tot{font-size:14px!important;flex-wrap:nowrap!important;justify-content:space-between}.rsv-bot{bottom:1vh!important;right:4vw!important}.rsv-card .tot .b{white-space:nowrap}
@media (aspect-ratio <= 1){.rsv-card{display:block}.rsv-top,.rsv-bot{position:static;background:none;padding:4px 6px}.rsv-grid{display:block}.rsv-nt{position:static;background:none;width:auto}.final .final__text{grid-column:1/-1!important}.rsv-card .p{grid-template-columns:1fr auto}.rsv-card .p .b{grid-column:1/-1;text-align:center}}
"""

def limpia(x):
    # En el JSON-LD (lo que leen buscadores e IAs) no van las marcas ⚠/✅ de la página visible.
    return re.sub(r'\s{2,}', ' ', x.replace('⚠', '').replace('✅', '')).strip()

def form_html(lang, wa):
    f = FORM[lang]
    fechas = ''.join(f'<option>{int(d[8:])} {MES0[lang].split()[int(d[5:7])-1]} {d[:4]}</option>' for d in SALIDAS)
    langs = ''.join(f'<option>{x}</option>' for x in f['ls'])
    return (f'<div class="rsv-fm" id="rsvfm" data-wa="https://wa.me/{WA}" data-m="{H.escape(f["m"], quote=True)}"><form onsubmit="return false"><h3>{f["h"]}</h3>'
            f'<label>{f["n"]}</label><input name="n" required autocomplete="name">'
            f'<div class="row"><div><label>{f["p"]}</label><input name="p" type="number" min="1" max="6" value="2"></div><div><label>{f["d"]}</label><select name="d">{fechas}</select></div></div>'
            f'<label>{f["l"]}</label><select name="l">{langs}</select>'
            f'<label>{f["z"]}</label><input name="z"><label>{f["x"]}</label><input name="x"><label>{f["o"]}</label><textarea name="o" rows="2"></textarea>'
            f'<div class="acts"><button type="button" class="no">{f["c"]}</button><button type="submit" class="go">{f["s"]}</button></div></form></div>')

def journal(lang):
    t = T[lang]; url = BASE + t['url'] + '/'; ex = EX.get(lang, {})
    total = sum(v * (EJEMPLO_PERSONAS if u == 'p' else 1) for _, v, u in PASOS)
    robots = 'index, follow, max-image-preview:large' if PUBLICAR else 'noindex, nofollow'
    alt = ''.join(f'<link rel="alternate" hreflang="{l}" href="{BASE}{T[l]["url"]}/">' for l in T) + f'<link rel="alternate" hreflang="x-default" href="{BASE}/en/fuji/">'
    ld = [{'@context': 'https://schema.org', '@type': 'TouristTrip', 'name': t['title'].split('|')[0].strip(), 'description': t['desc'], 'url': url, 'inLanguage': lang,
           'touristType': 'Hiking', 'image': f'{BASE}/v7/fotos/fuji-cima-1200.webp', 'provider': {'@type': 'Organization', 'name': 'Tony Kansai Guide', 'url': BASE},
           'itinerary': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': e[0]} for i, e in enumerate(t['est'])]}},
          # FAQPage quitado (22-12-2026): las preguntas no se ven tal cual en la página (regla: JSON-LD solo con lo visible).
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
            f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script><style>{EST_CSS}{FORM_CSS}{FONT_CSS}</style>')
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
    DET = {'es': ('≈ 0 °C en la cima · web oficial', 'Tasa 4.000 ¥ por persona · oficial'), 'en': ('≈ 0 °C at the summit · official site', 'Fee ¥4,000 per person · official'), 'fr': ('≈ 0 °C au sommet · site officiel', 'Taxe 4 000 ¥ par personne · officiel')}
    K = KICK[lang]; fq = [(q, cut(a_, last=(i == 1))) for i, (q, a_) in enumerate(t['faq'])]; est_ = [(a_, b_, cut(c_)) for a_, b_, c_ in t['est']]; inc = t['incl']; P = t['paso']
    gtot = sum(v for k, v, u in PASOS if k in ('plaza', 'guia'))
    pr = {k: (v, u) for k, v, u in PASOS}
    def precio(k, warn=False):
        v, u = pr[k]; return ('⚠ ' if warn else '') + f'{yen(v, lang)} · {UN[lang][u]}'
    # en árabe cada fecha va aislada de izquierda a derecha (LRI…PDI) para que dd/mm/aaaa no se invierta
    iso = lambda x: x
    MES = {'es': 'ene feb mar abr may jun jul ago sep oct nov dic', 'en': 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec', 'fr': 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'}
    fd = lambda d: f'{int(d[8:])} {MES[lang].split()[int(d[5:7])-1]} {d[:4]}'  # sin dd/mm ambiguo
    fechas_ = ' · '.join(fd(d) for d in SALIDAS)
    d0 = SALIDAS[0]; prim = fd(d0)
    cif_ = t['cifras']; tot_ej = f"{t['total'].format(n=EJEMPLO_PERSONAS)}: {yen(total, lang)}"
    cf = lambda i: f'{cif_[i][0]} · {cif_[i][1]}'  # dato real de las cifras de portada (con su ⚠ si lo lleva)
    # (kicker, texto principal, dato). El sello solo en la estación 2; en el resto, un dato real de los datos.
    INFO = [
      (K['salida'], est_[0][2], f"{K['g']}: {yen(gtot, lang)} · {UN[lang]['g']}"),
      (K['tramo'], est_[1][2], STAMP[lang]),
      (P['plaza'][0], P['plaza'][1], precio('plaza')),
      (K['fechas'], t['fechas_p'], fechas_),
      (K['reglas'], fq[6][1], DET[lang][1]),
      (K['clima'], fq[5][1], DET[lang][0]),
      (K['ant'], fq[1][1], f"{K['sal1']}: {prim}"),
      (K['quien'], fq[2][1], UN[lang]['g']),
      (P['cabana'][0], cut(RESERVA[lang], 110), precio('cabana', True)),
      (K['cabana'], est_[2][2], cf(3)),
      (P['tasa'][0], P['tasa'][1], precio('tasa')),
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
        pasos += f'<div class="p"><div><span class="k">0{n_}</span><b>{nm}</b><small>{UN[lang][u]}</small></div><b>{yen(v, lang)}</b></div>'
    wa = f'https://wa.me/{WA}?text={urllib.parse.quote(t["wa_msg"])}'
    nt = ''.join(f'<p class="nt">{H.escape(x)}</p>' for x in PROV[lang])
    card = (f'<div class="rsv-card"><div class="rsv-top"><h2>{t["pasos_h"]}</h2><p class="l">{t["pasos_p"]}</p><p class="l"><b>{RESERVA[lang]}</b></p></div>'
            f'<div class="rsv-bot"><div class="rsv-grid">{pasos}</div>'
            f'<div class="tot"><span>{t["total"].format(n=EJEMPLO_PERSONAS)}: {yen(total, lang)}</span><a class="b js-fm" href="{wa}" rel="noopener" target="_blank">{t["cta"]}</a></div></div>'
            f'<div class="rsv-nt">{nt}</div>'
            f'<div class="rsv-sg"><img class="f" src="/v7/fuji-viaje/firma-tony-hanma-azul.png" alt="Tony Hanma"><small>{FORM[lang]["sg"]}</small></div></div>' + form_html(lang, wa))
    body = re.sub(r'<div class="final__text".*?</div><div class="final__nav"', lambda m: f'<div class="final__text">{card}</div><div class="final__nav"', body, count=1, flags=re.S)
    body = re.sub(r'href="https://www.halfof8.com"( data-pointer-state="hidden")?>halfof8.com</a>', lambda m: f'href="/{lang}/"' + (m.group(1) or '') + '>tonykansaiguide.com</a>', body)
    body = body.replace('>Scroll to start<', '>Scroll ↓<').replace('合目', '').replace('メートル', '')
    for en, loc in sorted(UI[lang].items(), key=lambda kv: -len(kv[0])):  # 'Start<br>over' antes que 'Start'
        if en in ('Stations', 'meters'):
            body = re.sub(r'>\s*' + en + r'\s*<', f'>{loc}<', body); body = body.replace('>' + en + '<br>', '>' + loc + '<br>')
        else:
            body = re.sub(r'(>\s*)' + re.escape(en) + r'(\s*<)', lambda m: m.group(1) + loc + m.group(2), body)
    body = body.replace('</body>', '''<script>(function(){var T=null,A=0,R=0;function st(){var c=window.scrollY,d=T-c;if(Math.abs(d)<1){window.scrollTo(0,T);A=0;return}window.scrollTo({top:c+d*.12+Math.sign(d)*.5,behavior:"instant"});A=requestAnimationFrame(st)}
function go(dy){var m=document.documentElement.scrollHeight-innerHeight;T=Math.max(0,Math.min(m,(A?T:window.scrollY)+dy));if(!A)A=requestAnimationFrame(st)}
["wheel","touchstart","pointerdown","hashchange"].forEach(function(t){addEventListener(t,function(){if(A){cancelAnimationFrame(A);A=0}},{passive:true})});
addEventListener("keydown",function(e){var x=e.target&&e.target.tagName;if(/INPUT|TEXTAREA|SELECT|BUTTON|^A$|SUMMARY/.test(x)||e.defaultPrevented||(e.target&&e.target.isContentEditable)||matchMedia("(prefers-reduced-motion:reduce)").matches||document.querySelector(".rsv-fm.on")||e.metaKey||e.ctrlKey||e.altKey)return;
var k=e.key,h=innerHeight;if(k==="ArrowDown")go(Math.round(h*.7));else if(k==="ArrowUp")go(-Math.round(h*.7));else if(k==="PageDown"||(k===" "&&!e.shiftKey))go(Math.round(h*1.6));else if(k==="PageUp"||(k===" "&&e.shiftKey))go(-Math.round(h*1.6));else if(k==="Home"){T=0;go(0)}else if(k==="End"){T=document.documentElement.scrollHeight;go(0)}else return;e.preventDefault()})})()</script>''' + '''<script>(function(){var m=document.getElementById("rsvfm");if(!m)return;var b=document.querySelector(".js-fm");
var pv=null;m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
b.addEventListener("click",function(e){e.preventDefault();pv=document.activeElement;m.classList.add("on");var i=matchMedia("(pointer:coarse)").matches?m:m.querySelector("input");if(i===m)m.tabIndex=-1;if(i)i.focus({preventScroll:true})});
m.addEventListener("keydown",function(e){if(e.key==="Escape"){m.classList.remove("on");if(pv)pv.focus()}});
["keydown","keyup","wheel","touchstart","touchmove","pointerdown"].forEach(function(t){m.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
m.querySelector(".no").onclick=function(){m.classList.remove("on")};
m.querySelector("form").onsubmit=function(e){e.preventDefault();var f=e.target,v=function(k){return (f.elements[k].value||"-")};
var t=m.dataset.m.replace(/\{([npdlxoz])\}/g,function(_,k){return v(k)});
var u=m.dataset.wa+"?text="+encodeURIComponent(t);if(!window.open(u,"_blank","noopener"))location.href=u;m.classList.remove("on")}})()</script>''' + '<script>(function(){var h=document.documentElement,f=function(){h.dataset.st=/^#\\d/.test(location.hash)?"1":"0"};setInterval(f,400);f()})()</script></body>', 1)
    isl = lambda x: x
    ficha = '<aside class="tk-ficha" aria-hidden="true"><p class="m">Tony Kansai Guide</p><p class="s">%s</p>%s</aside>' % (H.escape(KICK[lang]['marca']), ''.join(f'<div class="f"><b>{H.escape(isl(a))}</b>{H.escape(b)}</div>' for a, b in t['cifras']))
    lg = '<div class="lg">' + ' · '.join(f'<a href="{T[l]["url"]}/" hreflang="{l}"{" aria-current=page" if l == lang else ""}>{l.upper()}</a>' for l in T) + '</div>'
    ficha = ficha.replace('</aside>', lg + '</aside>')
    exec(open(RAIZ / 'scripts' / 'fuji-ai-text.py', encoding='utf-8').read(), globals())
    ordl = [lang] + [l for l in ('es', 'fr', 'ja', 'en') if l != lang]
    ai = ''.join(f'<section lang="{l}"><h2>{H.escape(AI[l][0])}</h2>' + ''.join(f'<h3>{H.escape(q)}</h3><p>{H.escape(a)}</p>' for q, a in AI[l][1]) + '</section>' for l in ordl)
    ou = OUTRO[lang]
    PL={'es':('Precios y reservar','Cerrar','Rellenar solicitud de reserva'),'en':('Prices & booking','Close','Fill in the booking request'),'fr':('Tarifs et réservation','Fermer','Remplir la demande de réservation')}[lang]
    pill=(BARRA[lang] + '<div class="tk-pr" hidden role="dialog" aria-modal="true"><button type="button" class="tk-x">%s</button><div class="tk-in"></div><button type="button" class="tk-go">%s</button></div>' % PL[1:]
      + '<style>.tk-pill,.tk-pr{display:none}@media (aspect-ratio <= 1){html body .tk-pill{display:block;background:#0e1424;color:#f6f0e4;border:1px solid rgba(246,240,228,.6);border-radius:999px;padding:11px 18px;font:700 14px "DM Sans",sans-serif;min-height:44px}.__final .rsv-card{display:none!important}.__final .final__text{min-height:0!important}.__final .tk-pill{background:#ff8a6e;color:#0e1424;border-color:#ff8a6e}html body .tk-pr:not([hidden]){display:block;position:fixed;inset:0;z-index:70;background:#0e1424;color:#f6f0e4;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:max(14px,env(safe-area-inset-top)) 14px calc(90px + env(safe-area-inset-bottom));font:15px/1.45 "DM Sans",sans-serif}.tk-pr .tk-in .rsv-card{position:static!important;max-height:none!important;display:block!important;background:none!important;color:#f6f0e4!important;border:0!important;padding:0!important;margin:0!important;opacity:1!important;transform:none!important}.tk-pr .rsv-top,.tk-pr .rsv-bot,.tk-pr .rsv-nt,.tk-pr .rsv-sg,.tk-pr .rsv-grid{opacity:1!important;transform:none!important;visibility:visible!important;position:static!important}.tk-pr .tk-in .rsv-card .p{display:grid!important;grid-template-columns:1fr auto!important;align-items:center;gap:2px 14px;padding:14px 0!important;border-top:1px solid rgba(246,240,228,.18)!important}.tk-pr .rsv-card .p>div{min-width:0}.tk-pr .rsv-card .p .k{display:block!important;margin:0 0 3px!important;font-size:11px;letter-spacing:.14em;color:#ff8a6e!important}.tk-pr .rsv-card .p div b{display:block;font-size:16px!important;line-height:1.2}.tk-pr .rsv-card .p div small{display:block!important;margin:4px 0 0!important;font-size:12.5px;opacity:.7}.tk-pr .rsv-card .p>b{font-size:18px!important;white-space:nowrap;text-align:right}.tk-pr .rsv-card .tot{display:flex!important;flex-wrap:wrap!important;justify-content:space-between;gap:4px 12px;margin:6px 0 4px;padding:14px 0!important;border-top:2px solid #f6f0e4!important;font-size:16px!important}.tk-pr .rsv-card .nt{font-size:12.5px!important;line-height:1.45!important;opacity:.78!important;margin:0 0 8px!important}.tk-pr .rsv-card h2{font-size:26px!important;line-height:1.1!important;margin:6px 0 10px!important}.tk-pr .tk-x{position:fixed;top:max(10px,env(safe-area-inset-top));right:12px;z-index:4;min-height:40px;padding:6px 16px;background:#0e1424;margin:0}.tk-pr .rsv-card h2{padding-right:92px}.tk-pr .rsv-sg img.f{width:120px!important}.tk-pr .rsv-sg small{font-size:12px}.tk-pr .tk-go{position:fixed;left:14px;right:14px;bottom:calc(12px + env(safe-area-inset-bottom));width:auto!important;margin:0!important;z-index:3;box-shadow:0 -14px 18px 6px #0e1424}.tk-pr .tk-x,.tk-pr .tk-go{font:700 15px "DM Sans",sans-serif;border-radius:999px;min-height:44px;padding:10px 20px;border:1px solid #f6f0e4;background:none;color:#f6f0e4;margin:6px 0}.tk-pr .tk-go{background:#ff8a6e;color:#0e1424;border-color:#ff8a6e;display:block;width:100%;margin-top:14px}}</style>'
      + '<script>(function(){var b=document.querySelector(".tk-pill"),o=document.querySelector(".tk-pr");if(!b||!o)return;var inn=o.querySelector(".tk-in");b.addEventListener("click",function(){if(!inn.firstChild){var c=document.querySelector(".rsv-card");if(c){var k=c.cloneNode(true);k.querySelectorAll("[id]").forEach(function(n){n.removeAttribute("id")});k.querySelectorAll("a.b").forEach(function(n){n.remove()});inn.appendChild(k)}}o.hidden=false;document.documentElement.style.overflow="hidden"});function cl(){o.hidden=true;document.documentElement.style.overflow=""}o.querySelector(".tk-x").addEventListener("click",cl);o.querySelector(".tk-go").addEventListener("click",function(){cl();var f=document.getElementById("rsvfm");if(f){if(f.parentNode!==document.body)document.body.insertBefore(f,document.body.firstChild);f.classList.add("on");var i=matchMedia("(pointer:coarse)").matches?f:f.querySelector("input");if(i===f)f.tabIndex=-1;if(i)i.focus({preventScroll:true})}});addEventListener("keydown",function(e){if(e.key==="Escape"&&!o.hidden)cl()})})()</script>')
    snow = '<script src="/v7/fuji-viaje/snowflakes.min.js" defer></script><script>addEventListener("load",function(){if(!window.Snowflakes||matchMedia("(prefers-reduced-motion:reduce)").matches)return;var m=matchMedia("(aspect-ratio <= 1)").matches;var s=new Snowflakes({color:"#ffffff",count:m?22:46,minSize:6,maxSize:m?14:18,minOpacity:.35,maxOpacity:.85,speed:.7,rotation:false,wind:true,zIndex:4});var f=function(){document.querySelector(".outro.on")||document.querySelector(".__final")?s.hide&&s.hide():s.show&&s.show()};setInterval(f,1500)})</script>'
    ficha = ficha + pill + snow
    body = body.replace('</body>', f'<div class="ai-txt">{ai}</div><div class="outro" aria-hidden="true"><div class="sg"></div><div class="ct"><p>{H.escape(ou[0])}</p><div class="lb"><img src="/v7/fuji-viaje/hanma-labs.svg" alt="Hanma Labs"><b>Hanma Labs</b></div><small>{H.escape(ou[1])}</small></div><img class="sgn" src="/v7/fuji-viaje/firma-tony-hanma-azul.png" alt="Tony Hanma"></div>' + ficha + '''<script>(function(){var o=document.querySelector(".outro"),sg=o.querySelector(".sg"),a=0,y0=0,W=900,built=0,lock=0;
function build(){if(built)return;built=1;var C=7,R=5,pts=[],i,j,f="";for(j=0;j<=R;j++){pts[j]=[];for(i=0;i<=C;i++){var jx=(i>0&&i<C)?(Math.random()-.5)*7:0,jy=(j>0&&j<R)?(Math.random()-.5)*9:0;pts[j][i]=[i/C*100+jx,j/R*100+jy]}}
function tri(p,q,r){var d=document.createElement("i");d.className="sh";d.style.clipPath="polygon("+[p,q,r].map(function(v){return v[0].toFixed(1)+"% "+v[1].toFixed(1)+"%"}).join(",")+")";var cx=(p[0]+q[0]+r[0])/3;d.style.setProperty("--tx",((cx-50)*.5+(Math.random()-.5)*14).toFixed(1)+"vw");d.style.setProperty("--r",((Math.random()-.5)*70).toFixed(0)+"deg");d.style.setProperty("--d",(Math.random()*.7+(1-(p[1]+q[1]+r[1])/300)*.5).toFixed(2)+"s");sg.parentNode.insertBefore(d,sg)}
for(j=0;j<R;j++)for(i=0;i<C;i++){var A=pts[j][i],B=pts[j][i+1],Cc=pts[j+1][i],D=pts[j+1][i+1];if((i+j)%2){tri(A,B,D);tri(A,D,Cc)}else{tri(A,B,Cc);tri(B,D,Cc)}}}
function bot(){var h=document.documentElement.scrollHeight;return h>innerHeight*3&&scrollY>=h-innerHeight-3}
function set(v){a=Math.max(0,Math.min(W,v));if(a>W*.2){build();o.classList.add("frz")}else if(!lock)o.classList.remove("frz");if(a>W*.62)o.classList.add("on");else if(!lock)o.classList.remove("on");if(a>=W*.62)lock=1}
function reset(){lock=0;a=0;o.classList.remove("on");o.classList.remove("frz")}
addEventListener("wheel",function(e){if(lock){if(e.deltaY<-120)reset();return}if(bot()||a>0)set(a+e.deltaY)},{passive:true});
addEventListener("keydown",function(e){if(lock){if(e.key==="ArrowUp"||e.key==="PageUp"||e.key==="Home")reset();return}if((e.key==="ArrowDown"||e.key==="PageDown"||e.key==="End")&&bot())set(a+300)});
addEventListener("scroll",function(){if(!lock&&a>0&&scrollY<document.documentElement.scrollHeight-innerHeight-160)reset()},{passive:true});o.addEventListener("click",reset)})()</script></body>''', 1)
    ORD = {'es': {'5th Station': '5.ª estación', '7th Tomoe Kan': 'Tomoe Kan (7.ª)', '8th Tomoe Kan': 'Tomoe Kan (8.ª)'}, 'en': {}, 'fr': {'5th Station': '5e station', '7th Tomoe Kan': 'Tomoe Kan (7e)', '8th Tomoe Kan': 'Tomoe Kan (8e)'}}[lang]
    for k_, v_ in ORD.items(): body = body.replace(k_, v_)
    body = body.replace('<!doctype', '<!doctype')
    return head + body

# El formulario se saca al body al abrirlo: dentro de .final heredaba visibility:hidden y no se veía.
# ── Teléfono: una sola barra abajo (bajar · precios · subir) y una pista para el primer gesto.
# Piezas: flecha arrow.svg, botón blanco redondeado y data-slide del creador (½8 Journal); tk-pill ya existía.
import importlib.util
_e = importlib.util.spec_from_file_location('fuji_movil', RAIZ / 'scripts' / 'fuji-movil.py')
MOVIL = importlib.util.module_from_spec(_e); _e.loader.exec_module(MOVIL)

def barra(bajar, precios, subir, pista):
    return (f'<p class="tk-pista" aria-hidden="true"><span class="intro-mob__arrow intro-mob__arrow--top"></span>{pista}</p>'
            f'<div class="tk-bar"><i class="tk-av"></i><button type="button" class="tk-mv" data-slide="prev"><span class="controls__next"></span>{bajar}</button>'
            f'<button type="button" class="tk-pill">{precios}</button>'
            f'<button type="button" class="tk-mv tk-sub" data-slide="next"><span class="controls__prev"></span>{subir}</button></div>')

BARRA = {'es': barra('Bajar', 'Precios y reservar', 'Subir', 'Desliza el dedo hacia arriba<br>para subir la montaña'),
         'en': barra('Down', 'Prices &amp; booking', 'Climb', 'Swipe up<br>to climb the mountain'),
         'fr': barra('Descendre', 'Tarifs et réservation', 'Monter', 'Glissez le doigt vers le haut<br>pour gravir la montagne')}

MOVIL_CSS = """<style>.tk-bar,.tk-pista{display:none}@media (aspect-ratio <= 1){
html body #scene-container{height:100vh}
html body .tk-bar{display:grid;grid-template-columns:72px minmax(0,1fr) 72px;align-items:center;gap:6px;position:fixed;left:0;right:0;bottom:0;z-index:50;padding:9px 8px calc(9px + env(safe-area-inset-bottom));background:#0e1424;color:#f6f0e4;transition:transform .4s}
.__preloader .tk-bar{transform:translateY(110%)}
html body .preloader,html body .tk-bar,html body .tk-pista{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
html body .rsv-fm:focus{outline:none}
.tk-av{position:absolute;left:0;right:0;top:0;height:3px;background:#ff8a6e;transform:scaleX(0);transform-origin:0 50%}
html body .tk-mv{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:48px;margin:0;padding:0;background:none;border:0;border-radius:12px;color:inherit;font:600 12px/1.1 "DM Sans",sans-serif;touch-action:manipulation;-webkit-appearance:none}
html body .tk-mv span{width:23px;height:23px;background:url(/v7/fuji-viaje/arrow-sm.svg) no-repeat center;filter:brightness(0) invert(1)}
html body .tk-mv .controls__prev{transform:none}html body .tk-mv .controls__next{transform:rotate(180deg)}
.tk-mv:active{background:rgba(255,255,255,.14)}
html body .tk-pill{width:100%;margin:0;padding:8px 6px;line-height:1.15;touch-action:manipulation}
.__intro .tk-mv:not(.tk-sub),.__final .tk-sub{visibility:hidden}
.__menu-opened .tk-bar{visibility:hidden}
/* aviso de medición (/visitas/v.js): abajo tapaba la barra y la pista en la primera visita */
html body>div[role=region][style*="2147483000"]{top:calc(12px + env(safe-area-inset-top));bottom:auto!important}
html body>.tk-pr:not([hidden])~div[role=region],html body>.rsv-fm.on~div[role=region]{display:none!important}
html body .info__close{bottom:calc(80px + env(safe-area-inset-bottom));width:48px;height:48px;background:#0e1424;border-radius:50%}
html body .controls .controls__button,html body .intro-mob__nav,html body .intro-mob__control{display:none}
html body .controls{top:calc(78px + env(safe-area-inset-top));right:16px;bottom:auto;display:block}
html body .intro-mob__screen--bottom{padding-bottom:calc(170px + env(safe-area-inset-bottom))}
html body .intro-mob__screen--second{padding-bottom:calc(150px + env(safe-area-inset-bottom))}
html body .final{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
html body .final__nav{grid-column:1/-1;padding-right:0;justify-content:center;gap:18px}html body .final__start-over-mob{white-space:nowrap}
html body .tk-pista{display:flex;flex-direction:column;align-items:center;gap:8px;position:fixed;left:0;right:0;bottom:calc(84px + env(safe-area-inset-bottom));z-index:49;margin:0;color:#fff;text-align:center;font:600 15px/1.25 "DM Sans",sans-serif;text-shadow:0 1px 6px rgba(0,0,0,.6);opacity:0;transition:opacity .4s;pointer-events:none}
.__intro .tk-pista{opacity:1}
.tk-pista span{animation:tkp 1.6s ease-in-out infinite}
@keyframes tkp{0%,100%{transform:rotate(180deg) translateY(0)}50%{transform:rotate(180deg) translateY(9px)}}
}@media (prefers-reduced-motion:reduce){.tk-pista span{animation:none}}</style>"""
MOVIL_JS = """<script>(function(){var a=document.querySelector(".tk-av"),q=0;function f(){q=0;var h=document.documentElement.scrollHeight-innerHeight*1.35;a.style.transform="scaleX("+Math.max(0,Math.min(1,h>0?scrollY/h:0))+")"}
addEventListener("scroll",function(){if(!q)q=requestAnimationFrame(f)},{passive:true});addEventListener("station-change",function(){document.documentElement.classList.remove("__info-opened")})})()</script>"""

def _v(n):
    import hashlib
    return n + '?v=' + hashlib.md5((MOVIL.A / n).read_bytes()).hexdigest()[:8]

# Teléfono tumbado: heredaba el diseño de ordenador y en 340 px de alto los precios salían amontonados.
# Se reutilizan la barra y el panel de vertical; solo lo de abajo es propio.
def tumbado(h):
    ini = '<style>.tk-pill,.tk-pr{display:none}@media (aspect-ratio <= 1){'
    if h.count(ini) != 1: raise SystemExit('panel de precios')
    panel = h.split(ini)[1].split('}</style>')[0]
    lineas = MOVIL_CSS.split('\n')[1:]
    barra_css = [l for l in lineas if '.tk-' in l or '.rsv-fm' in l or 'div[role=region]' in l or l.startswith('@keyframes')]
    barra_css = [l for l in barra_css if not l.startswith('}')]
    propio = """html body .tk-bar{padding:3px max(8px,env(safe-area-inset-right)) calc(3px + env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));grid-template-columns:110px minmax(0,340px) 110px;justify-content:center}
html body .tk-mv{flex-direction:row;gap:6px;min-height:44px}
html body .tk-pista{bottom:calc(58px + env(safe-area-inset-bottom))}
html body .info__kick{display:none}html body .tk-pr .rsv-top{max-width:none}
html body .tk-ficha{display:none}
html body .controls{bottom:calc(62px + env(safe-area-inset-bottom))}
html body .final{padding-bottom:calc(60px + env(safe-area-inset-bottom))}"""
    return ('<style>@media (min-aspect-ratio:1001/1000) and (max-height:500px) and (pointer:coarse){' + panel + '}\n'
            + '@media (min-aspect-ratio:1001/1000) and (max-height:500px) and (pointer:coarse){' + '\n'.join(barra_css) + '\n' + propio + '}</style>')

def movil(h):
    for v, n in (('index.njk-AKgIp9hH.js', _v('index-movil.js')), ('index-jTsPUP7Y.css', _v('index-movil.css')), ('</body>', MOVIL_CSS + tumbado(h) + MOVIL_JS + '</body>')):
        if h.count(v) != 1: raise SystemExit(f'esperaba 1 y hay {h.count(v)}: {v}')
        h = h.replace(v, n)
    return h

for lang in T:
    d = RAIZ / 'public' / lang / 'fuji'
    d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(MOVIL.compatible(movil(re.sub(r'(?:✅|⚠️?)\s?', '', journal(lang)))), encoding='utf-8')
    print('ok', d / 'index.html', 'indexable' if PUBLICAR else 'noindex')
