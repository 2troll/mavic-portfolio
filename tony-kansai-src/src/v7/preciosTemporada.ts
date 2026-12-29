// Precios por temporada (Tony, 25-11-2026: «la temporada más cara es la del
// sakura, porque es temporada alta; el invierno también»). Recargo sobre la
// tarifa normal (PRECIO de datosRutas.ts, que se pasa como base), redondeado a mil yenes:
//   otoño (momiji) +15 % · invierno +10 % · resto del año, normal.
// Otoño (Tony, 1-12-2026): fijos 44.000 / 67.000 / 81.000 ¥, siempre por debajo del sakura.
// Sakura = todo marzo hasta el 25-4 (Tony, 1-12-2026: «todo marzo es temporada alta»).
// Sakura (Tony, 30-11-2026): precios fijos 45.000 / 70.000 / desde 85.000 ¥,
// hora extra 8.000 ¥, depósito del 30 % y cancelación gratis hasta 7 días antes.
// Las fechas son las mismas ventanas que usa la web para la caída y los avisos
// de temporada (public/caida.js). Lo leen PaginaGuia.tsx (portada) y
// scripts/precios.mjs (/es/precios/, /en/prices/, /ar/prices/).
// Tabla del 15-12-2026 (Tony: «estamos abusando con los precios»): invierno = normal
// (38/58/70 mil ¥); otoño 42/62/78 y sakura 43/65/82 mil ¥. Manda sobre lo de arriba.
// Tony, 21-12-2026: el invierno vuelve a 39.999 / 59.999 ¥ (excursión lejana 70.000 ¥);
// sakura y otoño, como la tabla del 15-12. Manda sobre todo lo anterior.
// Sin imports: scripts/precios.mjs lo carga desde Node, que no resuelve imports sin extensión.

export type IdTemporadaPrecio = 'sakura' | 'otono' | 'invierno' | 'normal'

export const TEMPORADAS_PRECIO: {
  id: IdTemporadaPrecio
  recargo: number
  /** Precio fijo por tarifa base (base → precio de la temporada). Manda sobre el recargo. */
  fijo?: Record<number, number>
  emoji: string
  nombre: Record<'es' | 'en' | 'ar', string>
  fechas: Record<'es' | 'en' | 'ar', string>
  /** Ventana en formato MM-DD (inicio, fin), para datos que leen máquinas (JSON-LD, /prices.json). */
  md?: [string, string]
}[] = [
  { id: 'sakura', recargo: 0.2, fijo: { 38000: 43000, 58000: 65000, 70000: 82000 }, emoji: '🌸', md: ['03-01', '04-30'],
    nombre: { es: 'Sakura · temporada alta', en: 'Cherry blossom · peak season', ar: 'موسم الساكورا · ذروة الموسم' },
    fechas: { es: '1 de marzo – 30 de abril', en: '1 March – 30 April', ar: '1 مارس – 30 أبريل' } },
  { id: 'otono', recargo: 0.15, fijo: { 38000: 42000, 58000: 62000, 70000: 78000 }, emoji: '🍁', md: ['10-15', '12-12'],
    nombre: { es: 'Otoño · hojas rojas', en: 'Autumn leaves', ar: 'الخريف · الأوراق الحمراء' },
    fechas: { es: '15 de octubre – 12 de diciembre', en: '15 October – 12 December', ar: '15 أكتوبر – 12 ديسمبر' } },
  { id: 'invierno', recargo: 0, fijo: { 38000: 39999, 58000: 59999, 70000: 70000 }, emoji: '❄️', md: ['12-13', '02-28'],
    nombre: { es: 'Invierno', en: 'Winter', ar: 'الشتاء' },
    fechas: { es: '13 de diciembre – 28 de febrero', en: '13 December – 28 February', ar: '13 ديسمبر – 28 فبراير' } },
  { id: 'normal', recargo: 0, emoji: '☀️',
    nombre: { es: 'Resto del año', en: 'Rest of the year', ar: 'باقي السنة' },
    fechas: { es: '1 de mayo – 14 de octubre', en: '1 May – 14 October', ar: 'من 1 مايو إلى 14 أكتوبر' } },
]

/** Próxima ventana (o la que está en curso) de una temporada, en fechas ISO, vista desde `hoy` (AAAA-MM-DD).
 *  Si cruza el año (invierno: 13-dic a 28-feb), el fin cae en el año siguiente. */
export const proximaVentana = (md: [string, string], hoy: string): { desde: string; hasta: string } => {
  const anio = Number(hoy.slice(0, 4))
  for (const a of [anio - 1, anio, anio + 1]) {
    const desde = `${a}-${md[0]}`
    const hasta = `${md[1] < md[0] ? a + 1 : a}-${md[1]}`
    if (hasta >= hoy) return { desde, hasta }
  }
  throw new Error(`proximaVentana: sin ventana para ${md.join('–')}`)
}

/** Temporada de una fecha ISO (AAAA-MM-DD): la que cubre su mes y día; si ninguna, «normal».
 *  El 29 de febrero cuenta como invierno (la ventana acaba el 28). */
export const temporadaDe = (iso: string) => {
  const md = iso.slice(5) === '02-29' ? '02-28' : iso.slice(5)
  return TEMPORADAS_PRECIO.find((t) => t.md && (t.md[0] <= t.md[1] ? md >= t.md[0] && md <= t.md[1] : md >= t.md[0] || md <= t.md[1]))
    ?? TEMPORADAS_PRECIO.find((t) => t.id === 'normal')!
}

/** Precio de una tarifa base en una temporada, redondeado a mil yenes (o el fijo de esa base, si lo hay). */
export const precioTemporada = (base: number, recargo: number, fijo?: Record<number, number>) =>
  fijo?.[base] ?? Math.round((base * (1 + recargo)) / 1000) * 1000

type Temporada = { recargo: number; fijo?: Record<number, number> }

/** Fila lista para pintar: [medio, completo, lejos] en yenes. Acepta el recargo o la temporada entera (con sus fijos). */
export const filaTemporada = (base: { medio: number; completo: number; lejos: number }, t: number | Temporada) => {
  const { recargo, fijo } = typeof t === 'number' ? { recargo: t, fijo: undefined } : t
  return {
    medio: precioTemporada(base.medio, recargo, fijo),
    completo: precioTemporada(base.completo, recargo, fijo),
    lejos: precioTemporada(base.lejos, recargo, fijo),
  }
}

/** Condiciones de temporada alta (sakura). */
export const CONDICIONES_SAKURA = { horaExtra: 8000, deposito: 0, fee: 0, cancelacionDias: 3 }

export const TXT_TEMPORADAS: Record<'es' | 'en' | 'ar', { titulo: string; temporada: string; fechas: string; medio: string; completo: string; lejos: string; nota: string; condiciones: string }> = {
  es: { titulo: 'Precio según la temporada', temporada: 'Temporada', fechas: 'Fechas', medio: 'Medio día (4 h)', completo: 'Día completo (8 h)', lejos: 'Excursión lejana (desde)',
    nota: 'Precio por grupo de hasta 6 personas, no por persona. Cuenta la fecha del tour. En sakura y en otoño Kansai se llena: reserva con tiempo.',
    condiciones: 'Condiciones de temporada alta (sakura, 1 de marzo – 30 de abril): hora extra 8.000 ¥, pago en efectivo el mismo día y cancelación gratuita hasta 7 días antes del tour (con menos de 7 días, el 50 %).' },
  en: { titulo: 'Price by season', temporada: 'Season', fechas: 'Dates', medio: 'Half day (4 h)', completo: 'Full day (8 h)', lejos: 'Day trip further away (from)',
    nota: 'Price per group of up to 6 people, not per person. The tour date decides the season. Cherry blossom and autumn book up fast.',
    condiciones: 'Peak-season terms (cherry blossom, 1 March – 30 April): extra hour ¥8,000, payment in cash on the day, and free cancellation up to 7 days before the tour (under 7 days, 50 %).' },
  ar: { titulo: 'السعر حسب الموسم', temporada: 'الموسم', fechas: 'التواريخ', medio: 'نصف يوم (4 ساعات)', completo: 'يوم كامل (8 ساعات)', lejos: 'رحلة بعيدة (ابتداءً من)',
    nota: 'السعر للمجموعة حتى 6 أشخاص، وليس للشخص. يُحتسب الموسم حسب تاريخ الجولة. موسما الساكورا والخريف يمتلئان بسرعة.',
    condiciones: 'شروط ذروة الموسم (الساكورا، 1 مارس – 30 أبريل): الساعة الإضافية \u2066¥8,000\u2069، الدفع نقداً في يوم الجولة، والإلغاء مجاني حتى 7 أيام قبل الجولة (وأقل من 7 أيام: 50 %).' },
}

/** Ruso (página de Larion, /ru/): mismas temporadas y precios (Tony, 3-12-2026:
 *  «añade todos los precios… también la del área en ruso»). Aparte de TXT_TEMPORADAS
 *  para no tocar los tipos que leen scripts/precios.mjs y compañía. */
export const TEMPORADAS_RU: Record<IdTemporadaPrecio, { nombre: string; fechas: string }> = {
  sakura: { nombre: 'Сакура · высокий сезон', fechas: '1 марта – 30 апреля' },
  otono: { nombre: 'Осень · красные клёны', fechas: '15 октября – 12 декабря' },
  invierno: { nombre: 'Зима', fechas: '13 декабря – 28 февраля' },
  normal: { nombre: 'Остальное время года', fechas: '1 мая – 14 октября' },
}

export const TXT_TEMPORADAS_RU = {
  titulo: 'Цена по сезонам', temporada: 'Сезон', fechas: 'Даты', medio: 'Полдня (4 ч)', completo: 'Целый день (8 ч)', lejos: 'Дальняя поездка (от)',
  nota: 'Цена за группу до 6 человек, а не с человека. Сезон определяется датой экскурсии. В сезон сакуры и осенью Кансай заполняется быстро — бронируйте заранее.',
  condiciones: 'Условия высокого сезона (сакура, 1 марта – 30 апреля): дополнительный час 8000 ¥, оплата наличными в день экскурсии и бесплатная отмена не позднее чем за 72 часа до экскурсии (позже — 50 %).',
}
