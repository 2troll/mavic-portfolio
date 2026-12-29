// Pie único de Tony en es/en/ar: la dirección, el aviso legal y el nombre en grande, nada más
// (Tony, 29-12-2026). Todos los demás enlaces viven en el menú de arriba. Mismo HTML en scripts/pie-tony.mjs.
import { Link } from 'react-router-dom'
import { SEDE } from './sede'
import { PIE_TONY } from './pieTonyDatos'
import type { LangMundo } from './mundoDatos'
import './pie-tony.css'

export function PieTony({ lang, barra }: { lang: LangMundo; /** La página lleva la barra fija de WhatsApp en el móvil. */ barra?: boolean }) {
  const t = PIE_TONY[lang]
  return (
    <footer className="pie-tk" data-barra={barra ? '' : undefined}>
      <div className="pie-tk-linea">
        <span>{SEDE[lang]}</span>
        <Link to={`/legal/?lang=${lang}`}>{t.legal}</Link>
      </div>
      <Link to={`/${lang}/`} className="pie-tk-nombre" lang="en" dir="ltr" aria-label={t.inicio}>Tony Kansai</Link>
    </footer>
  )
}
