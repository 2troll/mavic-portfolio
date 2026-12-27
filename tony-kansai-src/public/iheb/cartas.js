// Mazo de cartas de Iheb: flechas y brillo que sigue al ratón o al desplazamiento. Marcado: scripts/iheb-cartas.mjs.
(() => {
  const s = document.querySelector('.mazo'), u = s && s.querySelector('.mz')
  if (!u) return
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, rtl = getComputedStyle(u).direction === 'rtl' ? -1 : 1
  s.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mz]')
    if (b) u.scrollBy({ left: +b.dataset.mz * rtl * (u.firstElementChild.offsetWidth + 24), behavior: quieto ? 'auto' : 'smooth' })
  })
  if (quieto) return
  u.addEventListener('pointermove', (e) => {
    const c = e.pointerType === 'mouse' && e.target.closest('.mz>li')
    if (!c) return
    const r = c.getBoundingClientRect()
    c.style.setProperty('--x', ((e.clientX - r.left) / r.width) * 100 + '%'); c.style.setProperty('--y', ((e.clientY - r.top) / r.height) * 100 + '%')
  })
  let espera = 0
  const brilla = () => { espera = 0; for (const c of u.children) { const r = c.getBoundingClientRect(); if (r.right > 0 && r.left < innerWidth) c.style.setProperty('--x', 20 + (r.left / innerWidth) * 70 + '%') } }
  u.addEventListener('scroll', () => { if (!espera) espera = requestAnimationFrame(brilla) }, { passive: true })
})()
