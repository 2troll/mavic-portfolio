// Pie común de las páginas en español (Tony, 25-11-2026: «al final de todas las
// páginas, el mismo formato»). Lo básico: marca y lema, las cuatro ramas del
// árbol de la web (arbolEs.ts, las mismas del menú ☰) en columnas cortas —en el
// móvil, acordeones—, idioma, lo legal y los créditos. Los generadores estáticos
// pintan el mismo pie en HTML (scripts/pie-es.mjs) con el mismo CSS (pie-es.css).
// PieColumna, Creditos y DESTINOS_EXTRA los usa también el pie de /en/, /ar/ y
// /ru/ en PaginaGuia: no cambian.
import { Children, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { CREDITOS } from './contenido'
import type { Pagina } from './contenido'
import { CREDITOS_SONIDO } from './sonido'
import { PieTony } from './PieTony'

/** Columna «Destinos» del pie (troncal), tras las 7 ciudades: lo que no es una
 *  ciudad de Kansai. Rutas existentes (App.tsx, datosOtono, datosTemporadas). */
export const DESTINOS_EXTRA: Record<string, { texto: string; ruta: string; estatica?: boolean }[]> = {
  es: [
    { texto: 'Tokio, el Fuji y más: rutas hora a hora', ruta: '/es/rutas/' },
    { texto: 'Montaña', ruta: '/es/montana/' },
    { texto: 'Otoño en Kioto', ruta: '/es/otono-kioto/' },
    { texto: 'Sakura en Kioto', ruta: '/es/sakura-kioto/' },
    { texto: 'Todos los destinos', ruta: '/es/destinos/', estatica: true },
  ],
  en: [
    { texto: 'Tokyo, Fuji and more: hour-by-hour routes', ruta: '/en/routes/' },
    { texto: 'Hiking', ruta: '/en/hiking/' },
    { texto: 'Autumn in Kyoto', ruta: '/en/kyoto-autumn/' },
    { texto: 'Cherry blossom in Kyoto', ruta: '/en/kyoto-cherry-blossom/' },
    { texto: 'All destinations', ruta: '/en/destinations/', estatica: true },
  ],
  ar: [
    { texto: 'طوكيو وفوجي وغيرهما: المسارات ساعة بساعة', ruta: '/ar/routes/' },
    { texto: 'الجبال', ruta: '/ar/hiking/' },
    { texto: 'الخريف في كيوتو', ruta: '/ar/kyoto-autumn/' },
    { texto: 'أزهار الكرز في كيوتو', ruta: '/ar/kyoto-cherry-blossom/' },
    { texto: 'كل الوجهات', ruta: '/ar/destinations/', estatica: true },
    // 25-12-2026: casi sin enlaces internos, Google las conocía pero no las leía.
    { texto: 'مرافق من المطار إلى الفندق', ruta: '/ar/airport-to-hotel-escort-japan/', estatica: true },
    { texto: 'رحلة مريحة بسيارة خاصة ومرشد', ruta: '/ar/comfortable-tours/', estatica: true },
    { texto: 'الطلاب الدوليون في اليابان', ruta: '/ar/international-students-japan/', estatica: true },
    { texto: 'دليل الحياة في اليابان للطلاب', ruta: '/ar/japan-student-life-manual/', estatica: true },
  ],
}
export function Creditos({ p }: { p: Pagina }) {
  return (
    <details className="v7-creditos">
      <summary>{p.pie.creditos}</summary>
      <ul dir="ltr">
        {CREDITOS.map((c) => (
          <li key={c.url}>{(c.tr as Record<string, string> | undefined)?.[p.lang] ?? c.foto}: <a href={c.url} target="_blank" rel="noopener noreferrer">{c.autor}</a>, {c.licencia}</li>
        ))}
        {CREDITOS_SONIDO.map((c) => (
          <li key={c.url}>Sonido «{c.sonido}»: <a href={c.url} target="_blank" rel="noopener noreferrer">{c.autor}</a>, {c.licencia} (Wikimedia Commons)</li>
        ))}
      </ul>
    </details>
  )
}

/** Créditos de una foto de la página (además de los comunes de CREDITOS). */
export interface CreditoPie { foto: string; autor: string; licencia?: string; url: string }

/** Pie español: el pie único. Las fotos propias salen en la página de créditos; los idiomas, en el botón de la barra. */
export function PieEs({ barra }: { p: Pagina; barra?: boolean; creditos?: CreditoPie[]; idiomas?: { lang: string; ruta: string; texto: string }[] }) {
  return <PieTony lang="es" barra={barra} />
}

/** Columna del pie: título + hasta 6 enlaces a la vista; el resto en «Ver todo (N)».
 *  Abierta en el HTML; en el móvil se pliega al montar (acordeón). */
const VER_TODO: Record<string, string> = { es: 'Ver todo', en: 'See all', ar: 'عرض الكل', ru: 'Показать все' }
export function PieColumna({ titulo, lang, children, todos, clase }: { titulo: string; lang: string; children: ReactNode; todos?: boolean; clase?: string }) {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => { if (ref.current && window.matchMedia('(max-width: 720px)').matches) ref.current.open = false }, [])
  const hijos = Children.toArray(children)
  // «todos» (pie español): sin «Ver todo», la lista entera a la vista al abrir.
  const vis = todos ? hijos : hijos.slice(0, 6), resto = todos ? [] : hijos.slice(6)
  return (
    <details className={clase ? `v7-pie-col ${clase}` : 'v7-pie-col'} open ref={ref}>
      <summary className="v7-pie-titulo">{titulo}</summary>
      <nav aria-label={titulo}>
        {vis}
        {resto.length > 0 && (
          <details className="v7-pie-mas">
            <summary>{VER_TODO[lang] ?? VER_TODO.en} ({hijos.length})</summary>
            <div>{resto}</div>
          </details>
        )}
      </nav>
    </details>
  )
}

