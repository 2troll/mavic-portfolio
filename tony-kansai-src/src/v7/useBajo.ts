import { useEffect, useState } from 'react'

/** true cuando la página ya se ha desplazado: la cabecera de la portada va
 *  transparente sobre la foto y se vuelve blanca al bajar (como github.com). */
export function useBajo(activo = true) {
  const [bajo, setBajo] = useState(false)
  useEffect(() => {
    if (!activo) return
    const mirar = () => setBajo(window.scrollY > 40)
    mirar()
    window.addEventListener('scroll', mirar, { passive: true })
    return () => window.removeEventListener('scroll', mirar)
  }, [activo])
  return bajo
}
