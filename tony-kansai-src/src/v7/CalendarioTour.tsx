import { useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { es, enGB, arEG } from 'react-day-picker/locale'

/** Calendario del formulario (Tony, 29-12-2026: «más fácil de elegir fecha» y «depende de la
 *  fecha, tienes que cambiar el precio»). Es el Calendar de shadcn/ui (component.gallery →
 *  datepicker), que va sobre react-day-picker. Se carga al abrirlo: PaginaGuia.tsx.
 *  Sin tira de meses ni precios dentro («lo veo saturado»): el precio sale al tocar el día. */
type L = 'es' | 'en' | 'ar'
const LOCAL = { es, en: enGB, ar: arEG }
const MESES = 18
const IR_A = { es: 'Ir a otro mes', en: 'Go to another month', ar: 'الانتقال إلى شهر آخر' }
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const aFecha = (s: string) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) }

export default function CalendarioTour({ lang, local, valor, foco, alElegir }: { lang: L; local: string; valor: string; foco: boolean; alElegir: (iso: string) => void }) {
  const [hoy] = useState(() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()) })
  const [mes, setMes] = useState(() => { const d = valor ? aFecha(valor) : hoy; return new Date(d.getFullYear(), d.getMonth(), 1) })
  const meses = Array.from({ length: MESES }, (_, i) => new Date(hoy.getFullYear(), hoy.getMonth() + i, 1))
  return (
    <div className="cal">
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
      {/* Tocar el nombre del mes abre la rueda de meses del móvil: ir lejos sin veinte toques. */}
      <select className="cal-elige-mes" aria-label={IR_A[lang]} value={iso(mes)} onChange={(ev) => setMes(aFecha(ev.target.value))}>
        {meses.map((m) => <option key={+m} value={iso(m)}>{m.toLocaleDateString(local, { month: 'long', year: 'numeric' })}</option>)}
      </select>
    </div>
  )
}
