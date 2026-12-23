// Regla del 23-12-2026: el tour se paga entero en efectivo, el mismo día, al guía.
// Sin anticipo ni enlaces de cobro en la web; Wise solo si hay que reservar algo antes (se acuerda por WhatsApp).
const TXT: Record<string, string> = {
  es: 'Pagas en efectivo el mismo día',
  en: 'You pay in cash on the day',
  ar: 'تدفع نقداً في يوم الجولة',
}

export function PagoEnEfectivo({ lang, className = 'v7-plan-pagar-enlace' }: { lang: string; className?: string }) {
  return <span className={`${className} v7-pagos`}>{TXT[lang] ?? TXT.en}</span>
}
