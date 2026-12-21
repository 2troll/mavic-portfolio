// Precio por temporada en lugar de un precio fijo en grande (Tony, 9-12-2026:
// «que no salga 58.000 así en grande: primero la temporada y después el precio»).
// Un cliente vio ¥58.000 en la página de Kioto y luego le pedimos ¥70.000 por
// ser sakura. Aquí cada fila empieza por la temporada y sus fechas, y el precio
// va detrás, en pequeño. Datos: preciosTemporada.ts (los mismos de la tabla de la portada).
import { TEMPORADAS_PRECIO, TEMPORADAS_RU, precioTemporada } from './preciosTemporada'
import { PRECIO, ETIQUETAS } from './datosRutas'
import type { Tramo } from './datosRutas'
import { yenLocal } from './formato'
import './precios-temporada.css'

type L = 'es' | 'en' | 'ar' | 'ru'
const TXT: Record<L, { titulo: string; desde: string; grupo: string; ver: string }> = {
  es: { titulo: 'El precio depende de la temporada de tu fecha', desde: 'desde', grupo: 'Precio por grupo, no por persona. Precios actualizados: diciembre de 2026.', ver: 'Precio según la temporada' },
  en: { titulo: 'The price depends on the season of your date', desde: 'from', grupo: 'Price per group, not per person. Prices updated: December 2026.', ver: 'Price by season' },
  ar: { titulo: 'السعر حسب موسم تاريخ جولتكم', desde: 'ابتداءً من', grupo: 'السعر للمجموعة، لا للشخص. آخر تحديث للأسعار: ديسمبر 2026.', ver: 'السعر حسب الموسم' },
  ru: { titulo: 'Цена зависит от сезона вашей даты', desde: 'от', grupo: 'Цена за группу, а не с человека. Цены обновлены: декабрь 2026.', ver: 'Цена по сезонам' },
}
const lengua = (lang: string): L => (lang === 'es' || lang === 'ar' || lang === 'ru' ? lang : 'en')

/** Texto corto para sitios sin hueco para la lista (tarjetas de ruta, índice de ciudades). */
export const textoPorTemporada = (lang: string) => TXT[lengua(lang)].ver

export function PreciosPorTemporada({ tramo, tramos, lang, base, titulo = true, grupo = true }: {
  tramo?: Tramo; tramos?: Tramo[]; lang: string; base?: number; titulo?: boolean; grupo?: boolean
}) {
  const l = lengua(lang)
  const lista: Tramo[] = tramos ?? [tramo ?? 'completo']
  const varios = lista.length > 1
  return (
    <div className="v7-ptemp">
      {titulo && <p className="v7-ptemp-titulo">{TXT[l].titulo}</p>}
      <ul>
        {TEMPORADAS_PRECIO.map((t) => (
          <li key={t.id}>
            <span className="v7-ptemp-temp">
              <span aria-hidden="true">{t.emoji}</span> {l === 'ru' ? TEMPORADAS_RU[t.id].nombre : t.nombre[l]}
              <small>{l === 'ru' ? TEMPORADAS_RU[t.id].fechas : t.fechas[l]}</small>
            </span>
            <span className="v7-ptemp-precio">
              {lista.map((x, i) => (
                <span key={x} className="v7-ptemp-tramo">
                  {varios && <small>{ETIQUETAS[l].nombres[x]} </small>}
                  {x === 'lejos' && <small>{TXT[l].desde} </small>}
                  <bdi dir="ltr">{yenLocal(precioTemporada(base && !varios ? base : PRECIO[x], t.recargo, t.fijo), lang)}</bdi>
                  {i < lista.length - 1 && <small> · </small>}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
      {grupo && <p className="v7-ptemp-grupo">{TXT[l].grupo}</p>}
    </div>
  )
}
