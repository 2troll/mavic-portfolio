// Movimientos de las skills text-reveal y lightbox (Ohneis). La apertura de la portada (scroll-zoom) es CSS, en toque-formatos.mjs.
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, raiz = document.querySelector('main') || document.body
  // Títulos que suben al llegar a ellos. Si la página ya trae ScrollTrigger, sus títulos ya se mueven.
  if (!quieto && !window.ScrollTrigger && 'IntersectionObserver' in window && Element.prototype.animate) {
    const io = new IntersectionObserver((es) => es.forEach((x) => {
      if (!x.isIntersecting) return
      io.unobserve(x.target)
      x.target.animate([{ clipPath: 'inset(-10% -5% 100% -5%)', translate: '0 .7em' }, { clipPath: 'inset(-10% -5% -25% -5%)', translate: '0 0' }], { duration: 900, easing: 'cubic-bezier(.2,.8,.1,1)' })
    }))
    raiz.querySelectorAll('h2').forEach((h) => { if (!h.closest('.rl,.escena,dialog,details') && h.getBoundingClientRect().top > innerHeight) io.observe(h) })
  }
  // Fotos a pantalla completa al tocarlas (solo las que no son ya un enlace o un botón).
  if (document.querySelector('dialog,[class*=lightbox],canvas,#app') || !window.HTMLDialogElement) return
  const T = { es: ['Ampliar', 'Cerrar'], en: ['Enlarge', 'Close'], fr: ['Agrandir', 'Fermer'], ar: ['تكبير', 'إغلاق'], ru: ['Увеличить', 'Закрыть'], tr: ['Büyüt', 'Kapat'], zh: ['放大', '关闭'], ja: ['拡大', '閉じる'], it: ['Ingrandisci', 'Chiudi'], de: ['Vergrößern', 'Schließen'] }[document.documentElement.lang.slice(0, 2)] || ['Enlarge', 'Close']
  const vale = (i) => i && i.matches('img') && raiz.contains(i) && !i.closest('a,button,label,summary,[role=button]:not(img),.rl,.escena,.visor,[data-visor],[onclick],.leaflet-container') && i.clientWidth > 150 && i.clientHeight > 110 && i.naturalWidth > 300
  let d, foco
  const abre = (i) => {
    if (!d) {
      d = document.createElement('dialog'); d.setAttribute('aria-label', T[0])
      d.style.cssText = 'margin:0;padding:0;border:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:rgba(10,10,14,.94);color:#fff'
      d.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;width:100%;height:100%;padding:64px 14px 22px;box-sizing:border-box"><img alt="" style="min-height:0;max-width:100%;max-height:100%;object-fit:contain;border-radius:10px"><p style="margin:0;color:#fff;font-size:1rem;line-height:1.4;text-align:center;max-width:44rem"></p></div><button type="button" style="position:absolute;top:12px;inset-inline-end:12px;min-height:44px;padding:0 18px;border:0;border-radius:99px;background:#fff;color:#111;font:700 1rem/1 inherit;font-size:1rem;cursor:pointer"></button>'
      d.querySelector('button').textContent = T[1]
      d.addEventListener('click', (e) => { if (!e.target.matches('p')) d.close() })
      d.addEventListener('close', () => { document.documentElement.style.overflow = ''; if (foco) foco.focus({ preventScroll: true }) })
      document.body.appendChild(d)
    }
    const g = d.querySelector('img'), grande = (i.srcset || '').split(',').map((s) => s.trim().split(/\s+/)).filter((s) => /w$/.test(s[1] || '')).sort((a, b) => parseInt(b[1]) - parseInt(a[1]))[0]
    foco = i; g.src = grande ? grande[0] : i.currentSrc || i.src; g.alt = i.alt
    d.querySelector('p').textContent = (i.closest('figure')?.querySelector('figcaption')?.innerText || i.alt || '').trim()
    document.documentElement.style.overflow = 'hidden'; d.showModal()
    if (!quieto) d.animate([{ opacity: 0 }, { opacity: 1 }], 280)
  }
  document.addEventListener('click', (e) => { if (!e.defaultPrevented && vale(e.target)) abre(e.target) })
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && vale(e.target)) { e.preventDefault(); abre(e.target) } })
  const marca = () => raiz.querySelectorAll('img').forEach((i) => { if (vale(i)) { i.style.cursor = 'zoom-in'; if (!i.hasAttribute('tabindex')) { i.tabIndex = 0; i.setAttribute('role', 'button'); i.setAttribute('aria-label', T[0] + (i.alt ? ': ' + i.alt : '')) } } })
  const ya = () => { marca(); let t; addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(marca, 250) }, { passive: true }) }
  if (document.readyState === 'complete') setTimeout(ya, 1200); else addEventListener('load', () => setTimeout(ya, 1200), { once: true })
})()
