/* Movimiento de las páginas de Tony (29-12-2026). Los motores son los de React Bits
   (reactbits.dev, © 2026 David Haz, MIT + Commons Clause: se puede usar en la web, no revender):
   GlareHover → reflejo de los botones · AnimatedContent → entrada
   de las tarjetas. El foco dorado del nombre es el del pie de NAWA.
   Pasados a JS suelto para que valgan igual en las páginas React y en las estáticas, y sin
   color-mix (iOS 15). Sin JS, o con «reducir movimiento», todo se ve quieto y completo. */
(() => {
  if (window.__vida || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return
  window.__vida = true
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const pausa = (t) => (1 - Math.cos(Math.PI * t)) / 2

  // ---------- GlareHover (variant streak, mode loop + intro), siempre de derecha a izquierda ----------
  // La franja (PROFILES.streak, softness .6) está ya calculada en pie-tony.css.
  const BOTONES = '.pt-boton,.pt-mas-boton,.pt-form>.v7-boton,.cab-es-wa,.cab-en-wa,.mn-cta,.v7-contacto-wa>.v7-boton,.v7-barra-wa .v7-boton,.vt-wa-grande,.vn-boton-wa,.mr-btn,.rl-ctas>a:first-child,.v7-boton[href*="wa.me"],.btn[href*="wa.me"],.cta[href*="wa.me"],.vt-boton[href*="wa.me"]'
  const visibles = new Set()
  const reflejo = (b) => {
    const s = getComputedStyle(b)
    if (/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor) && s.backgroundImage === 'none') return
    if (s.position === 'static') b.style.position = 'relative'
    const capa = document.createElement('span'), banda = document.createElement('span')
    capa.className = 'vida-reflejo'; capa.setAttribute('aria-hidden', 'true')
    capa.append(banda); b.append(capa)
    const g = { alcance: 0 }
    const mide = () => {
      const w = b.clientWidth, h = b.clientHeight, dg = Math.hypot(w, h), n = Math.max(8, dg * 0.34)
      // glareAngle -65: la franja va inclinada y se mueve hacia la izquierda.
      g.alcance = (w * Math.sin(65 * Math.PI / 180) + h * Math.cos(65 * Math.PI / 180)) / 2 + n / 2 + 2
      banda.style.width = n + 'px'; banda.style.height = dg + n + 'px'
      if (!g.anima) banda.style.transform = donde(-g.alcance)
    }
    const donde = (x) => `translate(-50%,-50%) rotate(-155deg) translateX(${x.toFixed(1)}px)`
    b.vidaPasa = () => {
      if (g.anima || !g.alcance) return
      g.anima = true
      const t0 = performance.now()
      const paso = (n) => {
        const t = Math.min(1, (n - t0) / 950)
        banda.style.transform = donde(-g.alcance + 2 * g.alcance * pausa(t))
        if (t < 1) requestAnimationFrame(paso); else { g.anima = false; banda.style.transform = donde(-g.alcance) }
      }
      requestAnimationFrame(paso)
    }
    new ResizeObserver(mide).observe(b); mide()
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') b.vidaPasa() })
    ioBoton.observe(b)
  }
  const ioBoton = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { visibles.add(e.target); if (!e.target.vidaYa) { e.target.vidaYa = 1; setTimeout(e.target.vidaPasa, 500) } } else visibles.delete(e.target)
  }), { threshold: 0.6 })
  // Uno cada vez, por turnos: nunca brillan todos a la vez.
  let turno = 0
  setInterval(() => {
    if (document.hidden) return
    const v = [...visibles].filter((b) => b.isConnected && getComputedStyle(b).visibility !== 'hidden')
    if (v.length) v[turno++ % v.length].vidaPasa()
  }, 4200)

  // ---------- Foco dorado sobre el nombre gigante (pie de NAWA) ----------
  // Se mueve por JS y no por @keyframes: iOS 15 no sabe animar variables CSS.
  const foco = (n) => {
    if (n.vida) return
    n.vida = 1
    const pie = n.closest('.pie-tk')
    let ve = false, raton = null, x = 8, y = 60, raf = 0
    const paso = (t) => {
      raf = 0
      if (!ve || document.hidden || !n.isConnected) return
      const v = (t / 4500) % 2, k = pausa(v > 1 ? 2 - v : v)
      const d = raton || [4 + 92 * (1 - k), 50 + 14 * Math.sin(t / 1500)]
      x += (d[0] - x) * 0.12; y += (d[1] - y) * 0.12
      n.style.setProperty('--rx', x.toFixed(2) + '%'); n.style.setProperty('--ry', y.toFixed(2) + '%')
      raf = requestAnimationFrame(paso)
    }
    const sigue = () => { if (!raf && ve) raf = requestAnimationFrame(paso) }
    new IntersectionObserver((e) => { ve = e[e.length - 1].isIntersecting; sigue() }).observe(n)
    document.addEventListener('visibilitychange', sigue)
    pie.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return
      const r = n.getBoundingClientRect(); raton = [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]
    })
    pie.addEventListener('pointerleave', () => { raton = null })
  }

  // ---------- AnimatedContent (direction vertical, ease power3.out, once) ----------
  const TARJETAS = '.pt-tarjeta,.pt-precios>li'
  const entra = (gsap) => {
    const nuevas = [...document.querySelectorAll(TARJETAS)].filter((e) => !e.vida && (e.vida = 1) && e.getBoundingClientRect().top > innerHeight)
    if (!nuevas.length) return
    gsap.set(nuevas, { y: 34, opacity: 0 })
    // Se vigila la fila entera: en un carrusel, las tarjetas de fuera de la pantalla no pueden quedarse invisibles.
    const filas = new Map()
    nuevas.forEach((e) => { const f = e.closest('ul,ol') || e.parentElement; filas.set(f, [...(filas.get(f) || []), e]) })
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      gsap.to(filas.get(e.target), { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.09, clearProps: 'transform,opacity' })
    }), { rootMargin: '0px 0px -6% 0px' })
    filas.forEach((_, f) => io.observe(f))
  }

  const mira = () => {
    const n = document.querySelector('.pie-tk-nombre')
    if (!n) return
    document.querySelectorAll(BOTONES).forEach((b) => { if (!b.querySelector(':scope>.vida-reflejo') && !b.closest('dialog,[data-sin-toque]') && b.clientWidth) reflejo(b) })
    foco(n)
    if (window.gsap) entra(window.gsap)
  }
  const arranca = () => {
    mira()
    const s = document.createElement('script')
    s.src = '/vida/gsap.min.js'; s.onload = mira
    document.head.append(s)
    // Al cambiar de página sin recargar (React) aparecen botones y pie nuevos.
    let t
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(mira, 300) }).observe(document.body, { childList: true, subtree: true })
  }
  // Tras hidratar React y sin quitar tiempo a la primera foto.
  const listo = () => setTimeout(arranca, 700)
  if (document.readyState === 'complete') listo(); else addEventListener('load', listo, { once: true })
})()
