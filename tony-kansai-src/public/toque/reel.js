// Los 4 diseños del reel: cambio de foto (01-04), tira con flechas y botón de compartir.
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, rtl = document.documentElement.dir === 'rtl'
  document.querySelectorAll('[data-rl]').forEach((s) => {
    const $ = (q) => [...s.querySelectorAll(q)], fotos = $('.rl-f'), num = $('.rl-n button'), pan = $('.rl-panel>div'), hot = s.querySelector('[data-rl-l]')
    let a = 0, reloj = 0, visible = true, pausa = false
    const pon = (n) => {
      a = n
      fotos.forEach((f, k) => {
        const i = f.querySelector('img')
        if (k === n && i && i.dataset.src) { if (i.dataset.srcset) i.srcset = i.dataset.srcset; i.src = i.dataset.src; delete i.dataset.src }
        f.dataset.on = String(k === n); if (k === n) f.removeAttribute('aria-hidden'); else f.setAttribute('aria-hidden', 'true')
      })
      num.forEach((b, k) => b.setAttribute('aria-current', String(k === n))); pan.forEach((p, k) => { p.dataset.on = String(k === n) })
      if (hot && num[n]) hot.textContent = num[n].dataset.l
      arma()
    }
    const arma = () => { clearTimeout(reloj); if (fotos.length > 1 && visible && !pausa && !quieto) reloj = setTimeout(() => pon((a + 1) % fotos.length), 6500) }
    num.forEach((b, k) => b.addEventListener('click', () => { pausa = true; pon(k) }))
    if (fotos.length > 1) {
      if ('IntersectionObserver' in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; arma() }).observe(s)
      if (document.readyState === 'complete') arma(); else addEventListener('load', arma, { once: true })
      // Pasar el dedo por la foto cambia a la siguiente.
      const m = s.querySelector('.rl-foto'); let x0 = null
      m.style.touchAction = 'pan-y'
      m.addEventListener('pointerdown', (e) => { x0 = e.clientX }, { passive: true })
      m.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) { pausa = true; pon((a + ((e.clientX < x0) !== rtl ? 1 : fotos.length - 1)) % fotos.length) } x0 = null }, { passive: true })
    }
    const t = s.querySelector('.rl-tira')
    if (t) {
      const u = t.querySelector('ul'), [p, q] = [t.querySelector('.rl-ant'), t.querySelector('.rl-sig')]
      const mira = () => { const x = Math.abs(u.scrollLeft); p.disabled = x < 8; q.disabled = x > u.scrollWidth - u.clientWidth - 8 }
      const va = (d) => u.scrollBy({ left: d * (rtl ? -1 : 1) * u.clientWidth * 0.75, behavior: quieto ? 'auto' : 'smooth' })
      p.addEventListener('click', () => va(-1)); q.addEventListener('click', () => va(1)); u.addEventListener('scroll', mira, { passive: true })
      if ('ResizeObserver' in window) new ResizeObserver(mira).observe(u); else mira()
    }
    const c = s.querySelector('[data-rl-comparte]')
    if (c) c.addEventListener('click', async () => {
      const d = { title: document.title, url: location.href.split('#')[0] }
      try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.url); const e = c.querySelector('span'), v = e.textContent; e.textContent = '✓'; setTimeout(() => { e.textContent = v }, 1600) } } catch (_) { /* cancelado */ }
    })
  })
})()
