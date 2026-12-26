// Movimiento de las páginas de Iheb, sin librerías (antes GSAP + ScrollTrigger, unos 45 KB).
// Nada se oculta por CSS: si esto no carga o hay «reducir movimiento», todo se ve entero.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return

  // Tarjetas y opciones: suben un poco la primera vez que asoman por abajo.
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      if (e.boundingClientRect.top > innerHeight * 0.6) e.target.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' })
    })
  })
  document.querySelectorAll('.izgara > li, .opciones > li, .pagos > li, .yorumlar > li').forEach((el) => io.observe(el))

  // Carta coleccionable: se inclina siguiendo el ratón y el brillo la sigue.
  const tcg = document.querySelector('.tcg')
  if (tcg && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    tcg.addEventListener('pointermove', (e) => {
      const r = tcg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
      tcg.style.transform = `perspective(800px) rotateY(${(px - 0.5) * 16}deg) rotateX(${(0.5 - py) * 12}deg)`
      tcg.style.setProperty('--hx', `${px * 100}%`); tcg.style.setProperty('--hy', `${py * 100}%`)
    })
    tcg.addEventListener('pointerleave', () => { tcg.style.transform = '' })
  }
})()
