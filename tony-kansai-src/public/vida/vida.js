/* Movimiento de las páginas de Tony (29-12-2026). Los motores son los de React Bits
   (reactbits.dev, © 2026 David Haz, MIT + Commons Clause: se puede usar en la web, no revender):
   GlareHover → reflejo de los botones · ScrollFloat → letras del nombre grande ·
   ShinyText → brillo del nombre · AnimatedContent → entrada de las tarjetas.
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

  // ---------- ShinyText (direction left, trigger view/loop): brillo de derecha a izquierda ----------
  const brillo = (n) => {
    const A = [244, 241, 234], B = [242, 169, 59], W = 34, RAMPA = [0, 0.2, 0.4, 0.6, 0.8, 1]
    const mezcla = (k) => 'rgb(' + A.map((a, i) => Math.round(Math.pow(Math.pow(a / 255, 2.2) * (1 - k) + Math.pow(B[i] / 255, 2.2) * k, 1 / 2.2) * 255)).join(',') + ')'
    const pinta = (p) => {
      const s = []
      for (const lado of [-1, 1]) for (const f of RAMPA) s.push([p + lado * (W / 2) * (0.2 + 0.8 * (1 - f)), f * f * (3 - 2 * f)])
      s.sort((a, b) => a[0] - b[0])
      n.style.backgroundImage = `linear-gradient(120deg,${mezcla(0)} 0%,${s.map(([a, k]) => `${mezcla(k)} ${a.toFixed(2)}%`).join(',')},${mezcla(0)} 100%)`
    }
    let ve = false, corre = false
    const fin = W / 2 + 2
    const pasa = () => {
      if (corre || !ve || document.hidden || !n.isConnected) return
      corre = true; n.classList.add('vida-brillo')
      const t0 = performance.now()
      const paso = (t) => {
        const k = Math.min(1, (t - t0) / 2200)
        pinta(100 + fin - (100 + 2 * fin) * pausa(k))
        if (k < 1) requestAnimationFrame(paso)
        else { corre = false; n.classList.remove('vida-brillo'); n.style.backgroundImage = ''; setTimeout(pasa, 3200) }
      }
      requestAnimationFrame(paso)
    }
    new IntersectionObserver((e) => { ve = e[e.length - 1].isIntersecting; if (ve) pasa() }, { threshold: 0.5 }).observe(n)
  }

  // ---------- ScrollFloat (effect float, splitBy chars) ----------
  const letras = (n, gsap) => {
    if (n.vida) return
    n.vida = 1
    const texto = n.textContent
    if (n.getBoundingClientRect().top < innerHeight) return brillo(n)
    n.setAttribute('aria-label', texto)
    n.innerHTML = texto.split(' ').map((p) => `<span class="vida-palabra" aria-hidden="true">${[...p].map((c) => `<span class="vida-letra">${c}</span>`).join('')}</span>`).join(' ')
    const l = n.querySelectorAll('.vida-letra')
    gsap.set(l, { opacity: 0, yPercent: 120, scaleY: 2.3, scaleX: 0.7, transformOrigin: '50% 0%' })
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return
      io.disconnect()
      gsap.to(l, { opacity: 1, yPercent: 0, scaleY: 1, scaleX: 1, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.045, onComplete: () => { n.textContent = texto; n.removeAttribute('aria-label'); brillo(n) } })
    }, { threshold: 0.25 })
    io.observe(n)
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
    if (window.gsap) { letras(n, window.gsap); entra(window.gsap) }
  }
  const arranca = () => {
    mira()
    const s = document.createElement('script')
    s.src = '/vida/gsap.min.js'; s.onload = mira; s.onerror = () => { const n = document.querySelector('.pie-tk-nombre'); if (n && !n.vida) { n.vida = 1; brillo(n) } }
    document.head.append(s)
    // Al cambiar de página sin recargar (React) aparecen botones y pie nuevos.
    let t
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(mira, 300) }).observe(document.body, { childList: true, subtree: true })
  }
  // Tras hidratar React y sin quitar tiempo a la primera foto.
  const listo = () => setTimeout(arranca, 700)
  if (document.readyState === 'complete') listo(); else addEventListener('load', listo, { once: true })
})()
