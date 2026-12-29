// Textos del pie único. Los leen PieTony.tsx y scripts/pie-tony.mjs.
import type { LangMundo } from './mundoDatos'
export const PIE_TONY: Record<LangMundo, { legal: string; inicio: string }> = {
  es: { legal: 'Aviso legal', inicio: 'Tony Kansai Guide, inicio' },
  en: { legal: 'Legal notice', inicio: 'Tony Kansai Guide, home' },
  ar: { legal: 'إشعار قانوني', inicio: 'Tony Kansai Guide، الرئيسية' },
}
