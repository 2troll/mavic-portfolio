// Pie único de Tony en es/en/ar: la dirección, el aviso legal, el nombre en grande y la firma
// «Powered by Hanma Labs» (Tony, 31-12-2026). Todos los demás enlaces viven en el menú de arriba. Mismo HTML en scripts/pie-tony.mjs.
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
      <p className="pie-tk-labs" lang="en" dir="ltr"><a href={`https://labs.tonykansaiguide.com/${lang === 'en' ? '' : lang + '/'}`} target="_blank" rel="nofollow noopener"><span>Powered by</span>{' '}<img src="/vida/hanma-labs-oro.webp" width={40} height={40} alt="" loading="lazy" /><b>Hanma Labs</b></a></p>
      <Link to={`/${lang}/`} className="pie-tk-nombre" data-texto="Tony Kansai" lang="en" dir="ltr" aria-label={t.inicio}>Tony Kansai</Link>
    </footer>
  )
}
