import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** «Reducir movimiento» del sistema, sin romper la hidratación: en la primera pintada
 *  devuelve false, igual que el HTML ya publicado, y después el valor real. Si se usa
 *  useReducedMotion() directamente para decidir qué se pinta, React tira la página
 *  entera y la vuelve a pintar (errores 418/422/425 en Clarity, 25-12-2026). */
export function useQuieto(): boolean {
  const real = useReducedMotion()
  const [quieto, setQuieto] = useState(false)
  useEffect(() => { setQuieto(Boolean(real)) }, [real])
  return quieto
}
