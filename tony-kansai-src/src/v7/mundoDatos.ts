// Idiomas del botón del mundo. Lo leen Mundo.tsx y scripts/mundo.mjs: una sola lista.
export interface OtroIdioma { lang: string; ruta: string; texto: string }
export type LangMundo = 'es' | 'en' | 'ar'
const NOMBRE: Record<LangMundo, string> = { es: 'Español', en: 'English', ar: 'العربية' }
export const TXT_MUNDO: Record<LangMundo, { boton: string; mas: string }> = {
  es: { boton: 'Cambiar de idioma', mas: 'Más idiomas' },
  en: { boton: 'Change language', mas: 'More languages' },
  ar: { boton: 'تغيير اللغة', mas: 'لغات أخرى' },
}
/** El idioma actual primero; luego esta página en los demás o, si no existe, su portada. */
export function idiomasMundo(lang: LangMundo, otras?: OtroIdioma[]): { actual: string; otras: OtroIdioma[] } {
  const base = (['es', 'en', 'ar'] as const).filter((l) => l !== lang).map((l) => otras?.find((o) => o.lang === l) ?? { lang: l, ruta: `/${l}/`, texto: '' })
  const resto = (otras ?? []).filter((o) => o.lang !== lang && !base.some((b) => b.lang === o.lang))
  return { actual: NOMBRE[lang], otras: [...base.map((b) => ({ ...b, texto: NOMBRE[b.lang as LangMundo] })), ...resto] }
}
/** Bandera de cada idioma (public/banderas, circle-flags MIT). El árabe lleva la de Emiratos: sin letras (Tony: «solo con la bandera basta») y sin lema religioso. */
export const bandera = (lang: string) => `/banderas/${lang.slice(0, 2)}.svg`
