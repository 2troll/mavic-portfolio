// Los guías del equipo como enlaces del menú: cada uno, en su idioma y con su página (scripts/equipo.json).
import datos from '../../scripts/equipo.json'
import type { EnlaceArbol } from './arbolEs'
type L = 'es' | 'en' | 'ar'
export const EQUIPO_TXT = datos.ui.enlace as Record<L, string>
export function enlacesEquipo(lang: L): EnlaceArbol[] {
  return datos.guias.map((g) => {
    const vs = g.versiones as unknown as Record<string, { ruta: string; linea: string; nombre: string }>
    const l = lang in vs ? lang : Object.keys(vs)[0]
    return { texto: `${vs[l].linea} · ${vs[l].nombre}`, ruta: vs[l].ruta, app: /^\/(es|en|ar|ru|larion)\/$/.test(vs[l].ruta), lang: l === lang ? undefined : l }
  })
}
