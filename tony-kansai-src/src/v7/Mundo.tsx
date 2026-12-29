// Botón del mundo de la barra: los idiomas en un toque (Tony, 29-12-2026). Mismo HTML en scripts/mundo.mjs.
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { idiomasMundo, TXT_MUNDO } from './mundoDatos'
import type { LangMundo, OtroIdioma } from './mundoDatos'
import './mundo.css'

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
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
      </summary>
      <nav aria-label={t.boton}>
        <a href={pathname} lang={lang} aria-current="true">{m.actual}</a>
        {m.otras.map((o) => <a key={o.ruta} href={o.ruta} lang={o.lang} hrefLang={o.lang} dir={o.lang === 'ar' ? 'rtl' : 'ltr'}>{o.texto}</a>)}
        <a href="/international/">{t.mas}</a>
      </nav>
    </details>
  )
}
