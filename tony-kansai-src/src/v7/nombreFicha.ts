// Nombre de cada ficha en el idioma de la página. En datosVentajas.ts algunos
// nombres llevan la explicación en español (o en inglés) y salían así también en
// las páginas en inglés, árabe y ruso. Aquí solo están esos; el resto son marcas.
type L = 'es' | 'en' | 'ar' | 'ru'

const NOMBRES: Record<string, Record<L, string>> = {
  kobaien: { es: 'Kobaien: taller de tinta sumi en Nara', en: 'Kobaien: sumi ink workshop in Nara', ar: 'Kobaien: ورشة حبر السومي في نارا', ru: 'Kobaien: изготовление туши суми в Наре' },
  maikoyate: { es: 'MAIKOYA: ceremonia del té en Kioto', en: 'MAIKOYA: tea ceremony in Kyoto', ar: 'MAIKOYA: حفل الشاي في كيوتو', ru: 'MAIKOYA: чайная церемония в Киото' },
  unplugged: { es: 'Unplugged: kayak en Amakusa', en: 'Unplugged: sea kayaking in Amakusa', ar: 'Unplugged: كاياك بحري في أماكوسا', ru: 'Unplugged: морской каякинг в Амакусе' },
  hakusan: { es: 'Máscara de león de Kaga (Hakusan)', en: 'Kaga lion mask workshop in Hakusan', ar: 'ورشة قناع أسد كاغا في هاكوسان', ru: 'Маска льва Кага: мастер-класс в Хакусане' },
  hakusansanpai: { es: 'Santuario Shirayama Hime: visita guiada', en: 'Shirayama Hime Shrine: guided visit', ar: 'مزار شيراياما هيمي: زيارة مع مرشد', ru: 'Святилище Сираяма-химэ: визит с гидом' },
  hakusanmisogi: { es: 'Santuario Shirayama Hime: misogi privado', en: 'Shirayama Hime Shrine: private misogi', ar: 'مزار شيراياما هيمي: طقس ميسوغي خاص', ru: 'Святилище Сираяма-химэ: мисоги индивидуально' },
  shaquda: { es: 'SHAQUDA: taller de pinceles de Kumano', en: 'SHAQUDA: Kumano make-up brush workshop', ar: 'SHAQUDA: ورشة فرش المكياج في كومانو', ru: 'SHAQUDA: мастер-класс кистей в Кумано' },
  kuchinotsu: { es: 'Delfines de Kuchinotsu', en: 'Kuchinotsu wild dolphin watching', ar: 'مشاهدة الدلافين البرية في كوتشينوتسو', ru: 'Дикие дельфины в Кутиноцу' },
  shiretoko: { es: 'Shiretoko: hielo marino y cruceros', en: 'Shiretoko: drift ice walk and cruises', ar: 'شيريتوكو: المشي على الجليد العائم ورحلات بحرية', ru: 'Сиретоко: прогулка по дрейфующему льду и круизы' },
  kanemasa: { es: 'Kanemasa: forja tu cuchillo en Seki', en: 'Kanemasa: forge your own knife in Seki', ar: 'Kanemasa: اصنع سكينك بنفسك في سيكي', ru: 'Kanemasa: выкуйте свой нож в Сэки' },
}

export const nombreFicha = (a: { clave: string; nombre: string }, lang: string): string =>
  NOMBRES[a.clave]?.[lang as L] ?? a.nombre

/** Título para Google: los traducidos van sin la coletilla larga; los demás se quedan
 *  como estaban (sin ella, el mismo título saldría repetido en varios idiomas). */
export function tituloFicha(a: { clave: string; nombre: string }, lang: string, general: string): string {
  return NOMBRES[a.clave] ? `${nombreFicha(a, lang)} | Tony Kansai Guide` : `${a.nombre} · ${general}`
}
