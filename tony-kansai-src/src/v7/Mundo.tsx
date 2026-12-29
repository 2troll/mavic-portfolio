// Botón de idioma de la barra: la bandera del idioma actual y, al tocar, las demás (Tony, 29-12-2026: «mejor con bandera»). Mismo HTML en scripts/mundo.mjs.
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { bandera, idiomasMundo, TXT_MUNDO } from './mundoDatos'
import type { LangMundo, OtroIdioma } from './mundoDatos'
import './mundo.css'

const Bandera = ({ lang, lado = 24 }: { lang: string; lado?: number }) => <img src={bandera(lang)} width={lado} height={lado} alt="" />

export function Mundo({ lang, otras }: { lang: LangMundo; otras?: OtroIdioma[] }) {
  const ref = useRef<HTMLDetailsElement>(null)
  const { pathname } = useLocation()
  useEffect(() => {
    const cerrar = (e: Event) => {
      const d = ref.current
      if (d?.open && (e instanceof KeyboardEvent ? e.key === 'Escape' : !d.contains(e.target as Node))) d.open = false
    }
    document.addEventListener('click', cerrar)
    document.addEventListener('keydown', cerrar)
    return () => { document.removeEventListener('click', cerrar); document.removeEventListener('keydown', cerrar) }
  }, [])
  const m = idiomasMundo(lang, otras), t = TXT_MUNDO[lang]
  return (
    <details className="mundo" ref={ref}>
      <summary aria-label={t.boton}>
        <Bandera lang={lang} lado={28} /><svg className="mundo-flecha" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <nav aria-label={t.boton}>
        <a href={pathname} lang={lang} aria-current="true"><Bandera lang={lang} /><span>{m.actual}</span></a>
        {m.otras.map((o) => <a key={o.ruta} href={o.ruta} lang={o.lang} hrefLang={o.lang} dir={o.lang === 'ar' ? 'rtl' : 'ltr'}><Bandera lang={o.lang} /><span>{o.texto}</span></a>)}
        <a href="/international/"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg><span>{t.mas}</span></a>
      </nav>
    </details>
  )
}
