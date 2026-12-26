// Movimiento «anime» de las páginas de Iheb (/fr/, /ar/tokyo/, /en/tokyo-anime-guide/).
// GSAP + ScrollTrigger desde CDN. El scroll es el nativo: sin Lenis desde el
// 26-12-2026 (los visitantes avisaron de que la página no bajaba). Sin JS o con «reducir
// movimiento» todo se ve entero y quieto: .hz (que oculta para animar) solo se
// pone cuando las librerías han cargado.
(() => {
  const g = window.gsap, ST = window.ScrollTrigger
  if (!g || !ST || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  g.registerPlugin(ST)
  const raton = matchMedia('(hover: hover) and (pointer: fine)').matches

  // Barra de progreso de lectura arriba (color del acento).
  const barra = document.createElement('div')
  barra.className = 'ilerleme'
  document.body.appendChild(barra)
  g.to(barra, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

  document.documentElement.classList.add('hz')
  // Tarjetas y bloques: suben un poco al aparecer.
  const gir = g.utils.toArray('main h2, .izgara > li, ul.ozet > li, main details, .cevap, .adimlar > li, .fiche, table, .bant .kap > *')
  gir.forEach((el) => el.classList.add('gir'))
  ST.batch(gir, {
    start: 'top 92%', once: true,
    onEnter: (b) => g.fromTo(b, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.07, overwrite: true }),
  })
  ST.refresh()

  // Carta coleccionable: se inclina siguiendo el ratón y el brillo holo la sigue.
  const tcg = document.querySelector('.tcg')
  if (tcg && raton) {
    tcg.style.transformPerspective = '800px'
    const rx = g.quickTo(tcg, 'rotationX', { duration: 0.5, ease: 'power3' }), ry = g.quickTo(tcg, 'rotationY', { duration: 0.5, ease: 'power3' })
    tcg.addEventListener('pointermove', (e) => {
      const r = tcg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
      ry((px - 0.5) * 18); rx((0.5 - py) * 14)
      tcg.style.setProperty('--hx', `${px * 100}%`); tcg.style.setProperty('--hy', `${py * 100}%`)
    })
    tcg.addEventListener('pointerleave', () => { rx(0); ry(0) })
  } else if (tcg) {
    // Móvil: flota suave para que se note que es «especial».
    g.to(tcg, { y: -8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  }

  // Botones imán (solo con ratón).
  if (raton) document.querySelectorAll('.btn, .wa-sabit').forEach((b) => {
    const x = g.quickTo(b, 'x', { duration: 0.4, ease: 'power3' }), y = g.quickTo(b, 'y', { duration: 0.4, ease: 'power3' })
    b.addEventListener('mousemove', (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.25); y((e.clientY - r.top - r.height / 2) * 0.25) })
    b.addEventListener('mouseleave', () => { x(0); y(0) })
  })

})()
