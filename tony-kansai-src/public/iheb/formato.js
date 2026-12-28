// Formato de las páginas de Iheb: cabecera que se esconde al bajar, visor de fotos de la
// portada y barra de accesos del móvil. Sin librerías; el scroll es siempre el nativo.
(() => {
  const raiz = document.documentElement
  const cab = document.querySelector('body > header')
  const nav = cab && cab.querySelector('.mn-nav')

  // Cabecera: se esconde al bajar y vuelve al subir; nunca con el menú abierto o el foco dentro.
  if (cab) {
    let ultimo = scrollY, espera = false
    const abierto = () => !!nav && nav.classList.contains('mn-abierto')
    const pinta = () => {
      espera = false
      const y = scrollY, d = y - ultimo
      if (y > 80 && d > 6 && !abierto() && !cab.querySelector('details[open]') && !cab.contains(document.activeElement)) cab.classList.add('oculta')
      else if (d < -4 || y <= 80) cab.classList.remove('oculta')
      if (Math.abs(d) > 4) ultimo = y
    }
    addEventListener('scroll', () => { if (!espera) { espera = true; requestAnimationFrame(pinta) } }, { passive: true })
    cab.addEventListener('focusin', () => cab.classList.remove('oculta'))
    // Con el menú del móvil abierto la página de detrás no se mueve.
    if (nav) new MutationObserver(() => raiz.classList.toggle('menu-abierto', abierto())).observe(nav, { attributes: true, attributeFilter: ['class'] })
  }

  // Barra de accesos: espera a que el botón de la portada salga de la pantalla.
  const boton = document.querySelector('.kahraman .btn')
  if (boton && 'IntersectionObserver' in window) {
    new IntersectionObserver((e) => document.body.classList.toggle('con-botones', e[0].isIntersecting)).observe(boton)
  } else document.body.classList.remove('con-botones')

  // Galerías de la portada: flechas a los lados de cada tira de tarjetas.
  const rtl = raiz.dir === 'rtl', suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  const txt = { fr: ['Précédent', 'Suivant'], ar: ['السابق', 'التالي'] }[raiz.lang] || ['Previous', 'Next']
  const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  document.querySelectorAll('.escena ~ .kap .izgara').forEach((u) => {
    const g = document.createElement('div')
    g.className = 'gal'
    u.before(g); g.append(u)
    const [ant, sig] = ['ant', 'sig'].map((c, k) => {
      const b = document.createElement('button')
      b.type = 'button'; b.className = c; b.setAttribute('aria-label', txt[k]); b.innerHTML = chev
      b.addEventListener('click', () => u.scrollBy({ left: (k ? 1 : -1) * (rtl ? -1 : 1) * u.clientWidth * 0.8, behavior: suave }))
      g.append(b)
      return b
    })
    const mira = () => {
      const x = Math.abs(u.scrollLeft), foto = u.querySelector('.kf')
      ant.disabled = x < 8; sig.disabled = x > u.scrollWidth - u.clientWidth - 8
      if (foto) ant.style.top = sig.style.top = `${4 + foto.offsetHeight / 2 - 24}px`
    }
    let espera = false
    u.addEventListener('scroll', () => { if (!espera) { espera = true; requestAnimationFrame(() => { espera = false; mira() }) } }, { passive: true })
    if ('ResizeObserver' in window) new ResizeObserver(mira).observe(u)
    mira()
  })

  // Visor de fotos
  const v = document.querySelector('[data-visor]')
  if (!v) return
  const fotos = [...v.querySelectorAll('.visor-f')], botones = [...v.querySelectorAll('.visor-i button')], paneles = [...v.querySelectorAll('.esc-p')]
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
  let actual = 0, reloj = 0, listo = false, visible = true, pausa = false
  const carga = (f) => {
    const i = f.querySelector('img')
    if (i.dataset.src) { i.srcset = i.dataset.srcset; i.src = i.dataset.src; delete i.dataset.src }
  }
  const arma = () => {
    clearTimeout(reloj)
    if (listo && visible && !pausa && !quieto) reloj = setTimeout(() => pon((actual + 1) % fotos.length), 6500)
  }
  const pon = (n) => {
    actual = n
    carga(fotos[n])
    fotos.forEach((f, k) => {
      f.dataset.activa = String(k === n)
      if (k === n) f.removeAttribute('aria-hidden'); else f.setAttribute('aria-hidden', 'true')
    })
    botones.forEach((b, k) => b.setAttribute('aria-current', String(k === n)))
    paneles.forEach((p, k) => { p.dataset.activa = String(k === n) })
    arma()
  }
  botones.forEach((b, k) => b.addEventListener('click', () => { pausa = true; pon(k) }))
  v.addEventListener('mouseenter', () => { pausa = true; arma() })
  v.addEventListener('mouseleave', () => { pausa = false; arma() })
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; arma() }).observe(v)
  const tras = () => setTimeout(() => { listo = true; arma() }, 1200)
  if (document.readyState === 'complete') tras(); else addEventListener('load', tras, { once: true })
})()
// Portada: la foto se recorta con UNA silueta continua (antes eran parches blancos encima y al
// final de cada onda quedaba una esquina seca). Sin JS o sin clip-path: path() se ven los parches.
;(() => {
  const e = document.querySelector('.escena-m'), v = e && e.querySelector('.visor-m'), ta = e && e.querySelector('.esc-ta'), tb = e && e.querySelector('.esc-tb')
  if (!v || !ta || !tb || !window.CSS || !CSS.supports('clip-path', 'path("M0 0H1V1Z")') || !window.ResizeObserver) return
  const rtl = getComputedStyle(e).direction === 'rtl'
  const corta = () => {
    const W = e.clientWidth, H = e.clientHeight, movil = innerWidth < 992, R = movil ? 24 : 28, s = movil ? 58 : 76
    const a = ta.offsetWidth, ha = ta.offsetHeight, b = tb.offsetWidth, hb = tb.offsetHeight
    if (!W || a + s + R > W || b + s + R > W) { e.classList.remove('corte'); v.style.clipPath = ''; return }
    const x = (n) => (rtl ? W - n : n).toFixed(1), g = rtl ? 0 : 1
    const A = (px, py) => `A${R} ${R} 0 0 ${g} ${x(px)} ${py}`, C = (x0, y0, x1, y1) => `C${x((x0 + x1) / 2)} ${y0} ${x((x0 + x1) / 2)} ${y1} ${x(x1)} ${y1}`
    v.style.clipPath = `path("M${x(0)} ${R}${A(R, 0)}L${x(W - a - s)} 0${C(W - a - s, 0, W - a, ha)}L${x(W - R)} ${ha}${A(W, ha + R)}L${x(W)} ${H - R}${A(W - R, H)}L${x(b + s)} ${H}${C(b + s, H, b, H - hb)}L${x(R)} ${H - hb}${A(0, H - hb - R)}Z")`
    e.classList.add('corte')
  }
  const o = new ResizeObserver(corta); [e, ta, tb].forEach((n) => o.observe(n)); corta()
})()
