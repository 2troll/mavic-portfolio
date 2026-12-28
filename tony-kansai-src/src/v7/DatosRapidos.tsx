// «Datos rápidos» y «Para quién es / para quién no es»: el bloque corto que una IA
// puede citar entero (auditoría de visibilidad IA, fase 4, 21-12-2026).
// Solo datos que ya están en la web: precios de TEMPORADAS_PRECIO, condiciones de
// pagos (efectivo el mismo día) y punto de encuentro en Umeda.
import { TEMPORADAS_PRECIO, precioTemporada } from './preciosTemporada'
import { yenLocal } from './formato'
import { enlaceGuia } from './contenido'

type L = 'es' | 'en' | 'ar'
/** Fecha de la última revisión de estos datos (visible en la página). */
export const DATOS_REVISADOS = '2026-12-21'

const T: Record<L, {
  titulo: string; revisado: string; quien: string; noQuien: string
  filas: [string, string][]; tramo: (medio: string, completo: string) => string
  si: string[]; no: string[]
}> = {
  es: {
    titulo: 'Datos rápidos',
    revisado: 'Datos revisados en diciembre de 2026',
    quien: 'Para quién es',
    noQuien: 'Para quién no es',
    filas: [
      ['Guía', 'Tony Hanma, guía privado que vive en Osaka'],
      ['Idiomas', 'Español, inglés y árabe'],
      ['Zonas', 'Osaka, Kioto, Nara, Kobe y Himeji; más lejos (Hiroshima y Miyajima) como excursión de día'],
      ['Grupo', 'Tour privado: el precio es por grupo de hasta 6 personas, no por persona'],
      ['Tours cortos', `1 hora: ${yenLocal(20000, 'es')} · 2 horas: ${yenLocal(25000, 'es')}`],
      ['Qué no incluye', 'Entradas a templos y museos, transporte y comidas'],
      ['Encuentro', 'Recogida en tu hotel o punto de encuentro en Umeda (Osaka)'],
      ['Reserva', 'Sin anticipo: ahora no pagas nada. Por Wise, solo lo que haya que reservar antes (entradas, transporte)'],
      ['Pagos', 'Efectivo el día del tour'],
      ['Cancelación', 'Gratis hasta 72 horas antes (7 días del 1 de marzo al 30 de abril); con menos tiempo, el 50 %'],
    ],
    tramo: (m, c) => `medio día ${m} · día completo ${c}`,
    si: [
      'Familias con niños o con mayores que quieren ir a su ritmo',
      'Quien viaja a Japón por primera vez y prefiere un guía que hable su idioma',
      'Viajeros musulmanes que buscan comida halal y sitios para rezar en Kansai',
      'Grupos pequeños que quieren un día a medida, sin horario de autobús',
    ],
    no: [
      'Quien busca una excursión compartida con desconocidos a precio por persona',
      'Quien quiere entradas, transporte y comidas incluidos en el precio',
      'Grupos de más de 6 personas que esperan el mismo precio (tienen presupuesto aparte)',
    ],
  },
  en: {
    titulo: 'Quick facts',
    revisado: 'Facts checked in December 2026',
    quien: 'Who it is for',
    noQuien: 'Who it is not for',
    filas: [
      ['Guide', 'Tony Hanma, a private guide who lives in Osaka'],
      ['Languages', 'Spanish, English and Arabic'],
      ['Areas', 'Osaka, Kyoto, Nara, Kobe and Himeji; further away (Hiroshima and Miyajima) as a day trip'],
      ['Group', 'Private tour: the price is per group of up to 6 people, not per person'],
      ['Short tours', `1 hour: ${yenLocal(20000, 'en')} · 2 hours: ${yenLocal(25000, 'en')}`],
      ['Not included', 'Temple and museum tickets, transport and meals'],
      ['Meeting', 'Pick-up at your hotel or a meeting point in Umeda (Osaka)'],
      ['Booking', 'No deposit: you pay nothing now. Only what has to be booked ahead (tickets, transport) is paid by Wise'],
      ['Payment', 'Cash on the day'],
      ['Cancellation', 'Free up to 72 hours before (7 days from 1 March to 30 April); with less notice, 50 %'],
    ],
    tramo: (m, c) => `half day ${m} · full day ${c}`,
    si: [
      'Families with children or older relatives who want to go at their own pace',
      'First-time visitors to Japan who want a guide who speaks their language',
      'Muslim travellers looking for halal food and places to pray in Kansai',
      'Small groups who want a day planned around them, with no bus timetable',
    ],
    no: [
      'Travellers looking for a shared tour with strangers at a per-person price',
      'Anyone who wants tickets, transport and meals included in the price',
      'Groups of more than 6 expecting the same price (they get a separate quote)',
    ],
  },
  ar: {
    titulo: 'معلومات سريعة',
    revisado: 'تمت مراجعة المعلومات في ديسمبر 2026',
    quien: 'لمن تناسب هذه الجولة',
    noQuien: 'لمن لا تناسب',
    filas: [
      ['المرشد', 'طوني هانما، مرشد خاص يعيش في أوساكا'],
      ['اللغات', 'العربية والإسبانية والإنجليزية'],
      ['المناطق', 'أوساكا وكيوتو ونارا وكوبي وهيميجي؛ وأبعد من ذلك (هيروشيما وميياجيما) كرحلة يوم كامل'],
      ['المجموعة', 'جولة خاصة: السعر للمجموعة حتى 6 أشخاص، وليس للشخص'],
      ['جولات قصيرة', `ساعة واحدة: ${yenLocal(20000, 'ar')} · ساعتان: ${yenLocal(25000, 'ar')}`],
      ['غير مشمول', 'تذاكر المعابد والمتاحف والمواصلات والوجبات'],
      ['اللقاء', 'الاستقبال من فندقك أو نقطة لقاء في أوميدا (أوساكا)'],
      ['الحجز', 'بلا عربون: لا تدفع شيئاً الآن. وعبر Wise فقط ما يلزم حجزه مسبقاً (تذاكر، مواصلات)'],
      ['الدفع', 'نقداً يوم الجولة'],
      ['الإلغاء', 'مجاني حتى 72 ساعة قبل الجولة (7 أيام من 1 مارس إلى 30 أبريل)؛ وبعد ذلك يُدفع 50 %'],
    ],
    tramo: (m, c) => `نصف يوم ${m} · يوم كامل ${c}`,
    si: [
      'العائلات مع الأطفال أو كبار السن الذين يريدون السير على راحتهم',
      'من يزور اليابان لأول مرة ويريد مرشداً يتكلم لغته',
      'المسافرون المسلمون الذين يبحثون عن طعام حلال وأماكن للصلاة في كانساي',
      'المجموعات الصغيرة التي تريد يوماً مصمماً لها دون مواعيد حافلات',
    ],
    no: [
      'من يبحث عن جولة مشتركة مع غرباء بسعر للشخص',
      'من يريد أن تكون التذاكر والمواصلات والوجبات ضمن السعر',
      'المجموعات أكثر من 6 أشخاص التي تنتظر السعر نفسه (لها عرض سعر منفصل)',
    ],
  },
}

const ETQ_PRECIO: Record<L, string> = { es: 'Precio', en: 'Price', ar: 'السعر' }

/** Filas que la gente toca esperando algo (Clarity, 12-2026): abren WhatsApp con la pregunta escrita.
 *  Son las de precio y estas posiciones de `filas`: tours cortos, reserva, pago y cancelación. */
const FILAS_WA = [4, 7, 8, 9]
const PREGUNTA: Record<L, (tema: string) => string> = {
  es: (x) => `Hola, tengo una pregunta sobre el tour privado (${x}).\nFechas: \nPersonas: `,
  en: (x) => `Hi, I have a question about the private tour (${x}).\nDates: \nGroup size: `,
  ar: (x) => `السلام عليكم، لدي سؤال عن الجولة الخاصة (${x}).\nالتواريخ: \nعدد الأشخاص: `,
}

/** Bloque visible. `datos`: la lista de datos; `paraQuien`: las dos listas. ru y fr no lo llevan. */
export function DatosRapidos({ lang, datos = true, paraQuien = true }: { lang: string; datos?: boolean; paraQuien?: boolean }) {
  if (lang !== 'es' && lang !== 'en' && lang !== 'ar') return null
  const t = T[lang]
  const precios = TEMPORADAS_PRECIO.map((s) => [
    `${ETQ_PRECIO[lang]} · ${s.nombre[lang]} (${s.fechas[lang]})`,
    t.tramo(yenLocal(precioTemporada(38000, s.recargo, s.fijo), lang), yenLocal(precioTemporada(58000, s.recargo, s.fijo), lang)),
  ] as [string, string])
  const conWa = new Set([...precios.map(([q]) => q), ...FILAS_WA.map((i) => t.filas[i][0])])
  const filas = [...t.filas.slice(0, 4), ...precios, ...t.filas.slice(4)]
  return (
    <section className="v7-seccion v7-datos-rapidos" id="datos-rapidos">
      {datos && <>
        <h2>{t.titulo}</h2>
        <dl className="v9-ficha">
          {filas.map(([q, a]) => (
            <div key={q}><dt>{q}</dt><dd>{conWa.has(q)
              ? <a className="v9-ficha-wa" href={enlaceGuia('tony', PREGUNTA[lang](q))} target="_blank" rel="noopener noreferrer"
                  onClick={() => window.gtag?.('event', 'generate_lead', { pagina: 'datos-rapidos', canal: 'whatsapp_dato' })}>{a}<span aria-hidden="true"> ›</span></a>
              : a}</dd></div>
          ))}
        </dl>
      </>}
      {paraQuien && <>
        <h2>{t.quien}</h2>
        <ul>{t.si.map((x) => <li key={x}>{x}</li>)}</ul>
        <h2>{t.noQuien}</h2>
        <ul>{t.no.map((x) => <li key={x}>{x}</li>)}</ul>
      </>}
      <p className="v7-actualizado"><time dateTime={DATOS_REVISADOS}>{t.revisado}</time></p>
    </section>
  )
}
