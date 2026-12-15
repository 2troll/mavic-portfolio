// Registro de estudiantes, cobro y capítulo de becas del manual (15-12-2026). Sin precios.
// El registro NO guarda datos en ningún servidor: abre WhatsApp con el mensaje ya escrito.
export const R = {
  es: {
    caps: [['becas', 'Becas: calendario y por dónde empezar', '⚠ Las fechas cambian cada año y por país: este es el orden habitual, no un calendario oficial. Confírmalo en las fuentes de abajo.',
      ['Gobierno de Japón (MEXT): la vía por embajada suele abrirse en la primavera de cada año; la vía por universidad, en otoño. Pregunta en la embajada de Japón de tu país.', 'JASSO: apoya a estudiantes que ya están en Japón; se tramita a través de la universidad o escuela, normalmente a los pocos meses de llegar.', 'Becas propias de universidades y de ciudades: se publican en la web de la oficina internacional; revisa también la de tu ayuntamiento.', 'Prepara con meses de margen: carta de motivación, notas, certificado de idioma y cartas de recomendación.'],
      ['Pagar a intermediarios que «garantizan» una beca: las oficiales son gratuitas de solicitar.', 'Dejar para el último día documentos que necesitan traducción o sello.'],
      ['Shōgakukin ni tsuite oshiete kudasai.', 'Cuénteme sobre las becas, por favor.']]],
    reg: {
      h: 'Regístrate y cuéntanos tu llegada', p: 'Déjanos tus datos y te respondemos por WhatsApp en tu idioma. No guardamos nada en esta página: se abre un mensaje ya escrito que tú envías.',
      campos: [['nombre', 'Nombre del estudiante', 'text'], ['pais', 'País de origen', 'text'], ['idioma', 'Idioma en el que prefieres hablar', 'text'], ['destino', 'Ciudad o universidad en Japón', 'text'], ['fecha', 'Fecha de llegada', 'date'], ['contacto', 'Quién escribe (estudiante, madre, padre…)', 'text']],
      pasos: [['Nos escribes', 'Rellenas el formulario y se abre WhatsApp con tus datos.'], ['Lo confirmamos', 'Hablamos contigo, acordamos fechas y condiciones por escrito.'], ['Pagas y reservas', 'Revolut, Wise o efectivo en yenes, solo tras la confirmación.']],
      btn: 'Enviar por WhatsApp', plantilla: 'Hola, quiero registrar a un estudiante para el acompañamiento en Japón.',
      etiquetas: { nombre: 'Estudiante', pais: 'País', idioma: 'Idioma', destino: 'Destino', fecha: 'Llegada', contacto: 'Escribe' },
    },
    pago: { h: 'Cuando confirmemos el programa', p: 'Hablamos primero contigo y acordamos fechas y condiciones por escrito. Después eliges cómo pagar: Revolut (tarjeta o Apple Pay), Wise o efectivo en yenes durante el acompañamiento. Nunca pagues antes de recibir nuestra confirmación escrita.', btn: 'Pagar con Revolut (solo tras confirmar)' },
    contacto: { h: 'Escríbenos desde donde estés', p: 'Respondemos en español, inglés y árabe, desde cualquier país.', otros: 'Otros idiomas con ayuda de nuestro equipo.' },
  },
  en: {
    caps: [['scholarships', 'Scholarships: calendar and where to start', '⚠ Dates change every year and by country: this is the usual order, not an official calendar. Confirm it at the sources below.',
      ['Japanese Government (MEXT): the embassy route usually opens in spring each year, the university route in autumn. Ask the Japanese embassy in your country.', 'JASSO: supports students already in Japan; it is handled through your university or school, usually within months of arriving.', 'University and city scholarships: published on the international office website; also check your city hall’s.', 'Prepare months ahead: motivation letter, transcripts, language certificate and recommendation letters.'],
      ['Paying intermediaries who «guarantee» a scholarship: the official ones are free to apply for.', 'Leaving documents that need translation or stamps for the last day.'],
      ['Shōgakukin ni tsuite oshiete kudasai.', 'Please tell me about scholarships.']]],
    reg: {
      h: 'Register and tell us about the arrival', p: 'Leave your details and we reply on WhatsApp in your language. Nothing is stored on this page: a ready-written message opens and you send it yourself.',
      campos: [['nombre', 'Student’s name', 'text'], ['pais', 'Home country', 'text'], ['idioma', 'Language you prefer to speak', 'text'], ['destino', 'City or university in Japan', 'text'], ['fecha', 'Arrival date', 'date'], ['contacto', 'Who is writing (student, mother, father…)', 'text']],
      pasos: [['You write to us', 'Fill in the form and WhatsApp opens with your details.'], ['We confirm', 'We talk with you and agree dates and terms in writing.'], ['You pay and book', 'Revolut, Wise or cash in yen, only after confirmation.']],
      btn: 'Send by WhatsApp', plantilla: 'Hello, I would like to register a student for the arrival support in Japan.',
      etiquetas: { nombre: 'Student', pais: 'Country', idioma: 'Language', destino: 'Destination', fecha: 'Arrival', contacto: 'Writing' },
    },
    pago: { h: 'Once we confirm the programme', p: 'We talk with you first and agree dates and terms in writing. After that you choose how to pay: Revolut (card or Apple Pay), Wise or cash in yen during the support. Never pay before receiving our written confirmation.', btn: 'Pay with Revolut (only after confirmation)' },
    contacto: { h: 'Write to us from wherever you are', p: 'We answer in Spanish, English and Arabic, from any country.', otros: 'Other languages with help from our team.' },
  },
  ar: {
    caps: [['scholarships', 'المنح الدراسية: التقويم ومن أين تبدأ', '⚠ المواعيد تتغير كل سنة وحسب البلد: هذا الترتيب المعتاد وليس تقويماً رسمياً. تأكد منه في المصادر أدناه.',
      ['حكومة اليابان (MEXT): مسار السفارة يُفتح عادةً في الربيع كل سنة، ومسار الجامعة في الخريف. اسأل سفارة اليابان في بلدك.', 'JASSO: تدعم الطلاب الموجودين في اليابان؛ وتُقدَّم عبر الجامعة أو المدرسة، عادةً بعد أشهر من الوصول.', 'منح الجامعات والمدن: تُنشر على موقع المكتب الدولي؛ راجع أيضاً موقع بلدية مدينتك.', 'جهّز قبل أشهر: خطاب الدافع وكشف الدرجات وشهادة اللغة وخطابات التوصية.'],
      ['الدفع لوسطاء «يضمنون» منحة: المنح الرسمية التقديم عليها مجاني.', 'ترك الوثائق التي تحتاج ترجمة أو ختماً إلى اليوم الأخير.'],
      ['Shōgakukin ni tsuite oshiete kudasai.', 'أخبرني عن المنح من فضلك.']]],
    reg: {
      h: 'سجّل وأخبرنا عن موعد الوصول', p: 'اترك بياناتك ونرد عليك في واتساب بلغتك. لا نحفظ شيئاً في هذه الصفحة: تُفتح رسالة جاهزة وترسلها أنت.',
      campos: [['nombre', 'اسم الطالب', 'text'], ['pais', 'بلد الأصل', 'text'], ['idioma', 'اللغة التي تفضّل التحدث بها', 'text'], ['destino', 'المدينة أو الجامعة في اليابان', 'text'], ['fecha', 'تاريخ الوصول', 'date'], ['contacto', 'من يكتب (الطالب، الأم، الأب…)', 'text']],
      pasos: [['تراسلنا', 'تملأ النموذج فيُفتح واتساب ببياناتك.'], ['نؤكد', 'نتحدث معك ونتفق كتابياً على المواعيد والشروط.'], ['تدفع وتحجز', 'Revolut أو Wise أو نقداً بالين، بعد التأكيد فقط.']],
      btn: 'أرسل عبر واتساب', plantilla: 'مرحباً، أريد تسجيل طالب للمرافقة في اليابان.',
      etiquetas: { nombre: 'الطالب', pais: 'البلد', idioma: 'اللغة', destino: 'الوجهة', fecha: 'الوصول', contacto: 'الكاتب' },
    },
    pago: { h: 'بعد أن نؤكد البرنامج', p: 'نتحدث معك أولاً ونتفق كتابياً على المواعيد والشروط. بعدها تختار طريقة الدفع: Revolut (بطاقة أو Apple Pay) أو Wise أو نقداً بالين أثناء المرافقة. لا تدفع قبل أن تصلك موافقتنا الكتابية.', btn: 'ادفع عبر Revolut (بعد التأكيد فقط)' },
    contacto: { h: 'راسلنا من أي مكان', p: 'نرد بالإسبانية والإنجليزية والعربية، من أي بلد.', otros: 'لغات أخرى بمساعدة فريقنا.' },
  },
}
