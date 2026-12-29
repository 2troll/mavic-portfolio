// Menú de las páginas árabes de React: el botón ☰ con todo lo que antes iba en el pie
// (Tony, 29-12-2026: «eso lo tienes en el menú»). Patrón: component.gallery → Drawer con <details>:
// los enlaces están en el HTML pregenerado aunque el menú esté cerrado.
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CIUDADES, CIUDADES_TONY } from '../v8/ciudades'
import { CORREO, PAGINAS } from './contenido'
import { RUTA_CREDITOS } from './creditosRuta'
import { EQUIPO_TXT, enlacesEquipo } from './enlacesEquipo'
import { DESTINOS_EXTRA, PieColumna } from './PieEs'
import './menu-ar.css'

/** Los guías del equipo, cada uno en su idioma. */
export function EquipoAr() {
  return (
    <PieColumna lang="ar" titulo={EQUIPO_TXT.ar} todos>
      {enlacesEquipo('ar').map((e) => <a key={e.ruta} href={e.ruta} lang={e.lang} dir={e.lang ? 'ltr' : undefined}>{e.texto}</a>)}
    </PieColumna>
  )
}

function Todas() {
  const pie = PAGINAS.ar.pie
  return (
    <>
      <PieColumna lang="ar" titulo={PAGINAS.ar.destinosTitulo ?? 'الوجهات'} todos>
        <Link to="/ar/">الرئيسية</Link>
        {CIUDADES_TONY.map((c) => <Link key={c} to={`/ar/${c}/`}>{CIUDADES[c].nombre.ar}</Link>)}
        {DESTINOS_EXTRA.ar.map((d) => d.estatica ? <a key={d.ruta} href={d.ruta}>{d.texto}</a> : <Link key={d.ruta} to={d.ruta}>{d.texto}</Link>)}
      </PieColumna>
      <EquipoAr />
      <PieColumna lang="ar" titulo={pie.legal} todos>
        <Link to="/legal/?lang=ar">{pie.legal}</Link>
        <Link to="/privacy/?lang=ar">{pie.privacidad}</Link>
        <Link to="/terms/?lang=ar">{pie.condiciones}</Link>
        <Link to="/safety/?lang=ar">السلامة</Link>
        <a href={RUTA_CREDITOS.ar.ruta}>{RUTA_CREDITOS.ar.texto}</a>
        <a href={`mailto:${CORREO}`}>{CORREO}</a>
      </PieColumna>
    </>
  )
}

/** children: el contenido propio de la portada; sin él, la lista común. */
export function MenuAr({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  const { pathname } = useLocation()
  useEffect(() => { if (ref.current) ref.current.open = false }, [pathname])
  useEffect(() => {
    const cerrar = (e: Event) => {
      const d = ref.current
      if (d?.open && (e instanceof KeyboardEvent ? e.key === 'Escape' : !d.contains(e.target as Node))) d.open = false
    }
    document.addEventListener('click', cerrar)
    document.addEventListener('keydown', cerrar)
    return () => { document.removeEventListener('click', cerrar); document.removeEventListener('keydown', cerrar) }
  }, [])
  return (
    <details className="menu-ar" ref={ref}>
      <summary aria-label="القائمة">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </summary>
      <div className="menu-ar-panel">{children ?? <Todas />}</div>
    </details>
  )
}
