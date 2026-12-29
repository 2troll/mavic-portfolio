// Common footer for every English page of Tony (Tony, 25-11-2026: «al final de
// todas las páginas, el mismo formato»). Same structure as PieEs — brand and
// line, the four branches of the site tree (arbolEn.ts, the same as the ☰ menu)
// in short columns, accordions on a phone — with the English identity: a deep
// aizome band (pie-en.css). Static pages paint the same footer: scripts/pie-en.mjs.
// Stable signature: <PieEn p={PAGINAS.en} />. Never on /larion/.
import { SEDE } from './sede'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CREDITOS } from './contenido'
import type { Pagina } from './contenido'
import { CREDITOS_SONIDO } from './sonido'
import { Logo } from './Logo'
import { FotoTony } from './FotoTony'
import { IconoWa } from './IconoWa'
import { arbolEn } from './arbolEn'
import type { EnlaceArbol } from './arbolEn'
import type { CreditoPie } from './PieEs'
import { IDIOMAS_EN } from './CabeceraEn'
import './paleta-en.css'
import { RUTA_CREDITOS } from './creditosRuta'
import './pie-en.css'

/** Links on view in each column; the rest under «See all (N)» (still in the HTML). */
const VISIBLES = 6
const ARBOL = arbolEn()

function EnlacePieEn({ e }: { e: EnlaceArbol }) {
  const dentro = <>{e.texto}{e.nuevo && <small className="pie-en-nuevo">new</small>}</>
  if (e.fuera) return <a href={e.ruta} target="_blank" rel="noopener">{dentro}</a>
  if (e.app) return <Link to={e.ruta}>{dentro}</Link>
  return <a href={e.ruta}>{dentro}</a>
}

/**
 * p: PAGINAS.en (line and footer labels).
 * creditos: this page's own photos, added to the common ones.
 * idiomas: this same page in Spanish and Arabic; without it, the other home pages.
 */
export function PieEn({ p, mas }: { p: Pagina; mas?: ReactNode; creditos?: CreditoPie[]; idiomas?: { lang: string; ruta: string; texto: string }[] }) {
  const cols = useRef<HTMLDivElement>(null)
  // On a phone, accordions closed after mount (open in the HTML: Google).
  useEffect(() => {
    if (!cols.current || !window.matchMedia('(max-width: 720px)').matches) return
    cols.current.querySelectorAll<HTMLDetailsElement>(':scope > details').forEach((d) => { d.open = false })
  }, [])
  return (
    <footer className="pie-en">
      <div className="pie-en-in">
        <div className="pie-en-cabeza">
          <Link to="/en/" className="pie-en-marca" aria-label="Tony Kansai Guide, home"><Logo /></Link>
          <FotoTony l="en" clase="pie-en-foto" lado={64} />
          <p className="pie-en-lema">{p.pie.lema}</p>
        </div>
        <details className="pie-en-todo">
        <summary>All pages</summary>
          <p className="pie-en-contacto">
            <a href={ARBOL.whatsapp.href} target="_blank" rel="noopener noreferrer"><IconoWa /> WhatsApp</a>
            <a href={`mailto:${ARBOL.correo}`}>{ARBOL.correo}</a>
          </p>
        <nav className="pie-en-primeros" aria-label="Main">
          {ARBOL.primeros.map((e) => <EnlacePieEn key={e.ruta} e={e} />)}
        </nav>
        <div className="pie-en-cols" ref={cols}>
          {ARBOL.ramas.map((r) => {
            // The highlighted link (hiking) always on view.
            const orden = [...r.enlaces.filter((e) => e.destacado), ...r.enlaces.filter((e) => !e.destacado)]
            const vis = orden.slice(0, VISIBLES), resto = orden.slice(VISIBLES)
            return (
              <details key={r.id} className="pie-en-col" open>
                <summary>{r.titulo}</summary>
                <ul>{vis.map((e) => <li key={e.ruta}><EnlacePieEn e={e} /></li>)}</ul>
                {resto.length > 0 && (
                  <details className="pie-en-mas">
                    <summary>See all</summary>
                    <ul>{resto.map((e) => <li key={e.ruta}><EnlacePieEn e={e} /></li>)}</ul>
                  </details>
                )}
              </details>
            )
          })}
        </div>
        {mas}
        <div className="pie-en-otros">
          {ARBOL.legal.slice(1).map((e) => <Link key={e.ruta} to={e.ruta}>{e.texto}</Link>)}
          <a href={RUTA_CREDITOS.en.ruta}>{RUTA_CREDITOS.en.texto}</a>
        </div>
        </details>
        <div className="pie-en-base">
          <nav className="pie-en-legal" aria-label={p.pie.legal}>
            {ARBOL.legal.slice(0, 1).map((e) => <Link key={e.ruta} to={e.ruta}>{e.texto}</Link>)}
          </nav>
          <span className="pie-en-copy">© Tony Kansai Guide · {SEDE.en}</span>
        </div>
      </div>
    </footer>
  )
}
