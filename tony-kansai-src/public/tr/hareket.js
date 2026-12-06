// Movimiento de /tr/: Lenis (scroll suave) + GSAP ScrollTrigger.
// Sin JS o con «reducir movimiento» la página se ve entera y quieta:
// la clase .hz (que oculta para animar) solo se pone si todo ha cargado.
(() => {
  const g = window.gsap, ST = window.ScrollTrigger
  if (!g || !ST || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  g.registerPlugin(ST)

  if (window.Lenis) {
    const lenis = new window.Lenis({ lerp: 0.1 })
    lenis.on('scroll', ST.update)
    g.ticker.add((t) => lenis.raf(t * 1000))
    g.ticker.lagSmoothing(0)
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const d = document.querySelector(a.getAttribute('href'))
      if (d) { e.preventDefault(); lenis.scrollTo(d, { offset: -20 }) }
    }))
  }

  // Portada: el texto sube por partes y la foto se mueve más despacio que el scroll.
  const ortu = document.querySelector('.kahraman .ortu .kap')
  if (ortu) g.from(ortu.children, { y: 36, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.15 })
  const foto = document.querySelector('.kahraman > img')
  if (foto) g.to(foto, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.kahraman', start: 'top top', end: 'bottom top', scrub: true } })

  // Entradas al hacer scroll: tarjetas, títulos, listas y reseñas.
  document.documentElement.classList.add('hz')
  const gir = g.utils.toArray('main .kap h2, .izgara > li, ul.ozet > li, ul.yorumlar > li, main details, .cevap, main ol > li')
  gir.forEach((el) => el.classList.add('gir'))
  ST.batch(gir, {
    start: 'top 90%', once: true,
    onEnter: (b) => g.to(b, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  })
  // Lo que ya está a la vista al cargar no debe quedarse oculto.
  ST.refresh()

  // 7-11-2026: mobil kaydırmalı kartlar — ortadaki büyür, kenardakiler solar.
  document.querySelectorAll('.izgara, ul.secenek').forEach((cz) => {
    if (getComputedStyle(cz).overflowX !== 'auto') return
    const items = [...cz.children]
    const boya = () => {
      const c = cz.getBoundingClientRect(), mid = c.left + c.width / 2
      items.forEach((it) => {
        const r = it.getBoundingClientRect(), d = Math.min(1, Math.abs(r.left + r.width / 2 - mid) / c.width)
        it.style.transform = `scale(${1 - d * 0.08})`; it.style.opacity = String(1 - d * 0.4)
      })
    }
    cz.addEventListener('scroll', () => requestAnimationFrame(boya), { passive: true }); boya()
  })
})()
