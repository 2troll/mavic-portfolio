import { useEffect, useRef, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { es, enGB, arEG } from 'react-day-picker/locale'
import { PRECIO } from './datosRutas'
import { filaTemporada, temporadaDe, TXT_TEMPORADAS } from './preciosTemporada'
import { yenLocal } from './formato'

/** Calendario del formulario (Tony, 29-12-2026: «más fácil de elegir fecha» y «depende de la
 *  fecha, tienes que cambiar el precio»). Es el Calendar de shadcn/ui (component.gallery →
 *  datepicker), que va sobre react-day-picker. Se carga al abrirlo: PaginaGuia.tsx. */
type L = 'es' | 'en' | 'ar'
const LOCAL = { es, en: enGB, ar: arEG }
const MESES = 18
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const aFecha = (s: string) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) }

/** Tramos de temporada de un mes: octubre y diciembre tienen dos precios. */
function tramos(mes: Date) {
  const a = mes.getFullYear(), m = mes.getMonth(), fin = new Date(a, m + 1, 0).getDate()
  const out: { t: ReturnType<typeof temporadaDe>; de: number; a: number }[] = []
  for (let d = 1; d <= fin; d++) {
    const t = temporadaDe(iso(new Date(a, m, d)))
    const u = out[out.length - 1]
    if (u?.t.id === t.id) u.a = d
    else out.push({ t, de: d, a: d })
  }
  return out
}

export default function CalendarioTour({ lang, local, valor, foco, alElegir }: { lang: L; local: string; valor: string; foco: boolean; alElegir: (iso: string) => void }) {
  const [hoy] = useState(() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()) })
  const [mes, setMes] = useState(() => { const d = valor ? aFecha(valor) : hoy; return new Date(d.getFullYear(), d.getMonth(), 1) })
  const tira = useRef<HTMLDivElement>(null)
  const meses = Array.from({ length: MESES }, (_, i) => new Date(hoy.getFullYear(), hoy.getMonth() + i, 1))
  // El mes elegido, a la vista en la tira (sin mover la página).
  useEffect(() => {
    const t = tira.current, b = t?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (t && b) t.scrollLeft += b.getBoundingClientRect().left - t.getBoundingClientRect().left - (t.clientWidth - b.offsetWidth) / 2
  }, [mes])
  const x = TXT_TEMPORADAS[lang]
  const partes = tramos(mes)
  return (
    <div className="cal">
      <div className="cal-meses" ref={tira}>
        {meses.map((m, i) => (
          <button type="button" key={+m} aria-pressed={+m === +mes} onClick={() => setMes(m)}>
            {m.toLocaleDateString(local, { month: lang === 'ar' ? 'long' : 'short' })}
            {(i === 0 || m.getMonth() === 0) && <small> {m.getFullYear()}</small>}
          </button>
        ))}
      </div>
      <DayPicker
        mode="single" required={false} autoFocus={foco} locale={LOCAL[lang]} dir={lang === 'ar' ? 'rtl' : 'ltr'}
        selected={valor ? aFecha(valor) : undefined} onSelect={(d) => alElegir(d ? iso(d) : valor)}
        month={mes} onMonthChange={setMes} startMonth={meses[0]} endMonth={meses[MESES - 1]} disabled={{ before: hoy }}
        formatters={{ formatCaption: (m) => m.toLocaleDateString(local, { month: 'long', year: 'numeric' }) }}
        classNames={{
          root: 'cal-raiz', months: 'cal-cuerpo', month: 'cal-mes', month_caption: 'cal-titulo', nav: 'cal-nav',
          button_previous: 'cal-flecha', button_next: 'cal-flecha', chevron: 'cal-punta', month_grid: 'cal-tabla',
          weekday: 'cal-semana', day: 'cal-dia', day_button: 'cal-boton', today: 'cal-hoy', selected: 'cal-elegido', disabled: 'cal-no',
        }}
      />
      <ul className="cal-precios" aria-live="polite">
        {partes.map(({ t, de, a }) => {
          const f = filaTemporada(PRECIO, t)
          return (
            <li key={t.id}>
              <b>{partes.length > 1 && <bdi dir="ltr">{de}–{a}</bdi>} {t.nombre[lang]}</b>
              <span>{x.medio}: <bdi>{yenLocal(f.medio, lang)}</bdi></span>
              <span>{x.completo}: <bdi>{yenLocal(f.completo, lang)}</bdi></span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
