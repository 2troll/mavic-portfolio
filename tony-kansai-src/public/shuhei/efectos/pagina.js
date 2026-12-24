/* Efectos de las páginas de Shuhei (GSAP 3 + ScrollTrigger + SplitText, licencia estándar de GSAP).
   Sin JS o con «reducir movimiento» todo se ve igual, quieto. window.__shuheiEfectos(caja) arranca los efectos;
   caja = elemento que hace scroll (la página que sale al final del iglú) o nada (la ventana). */
(function () {
  var hecho = false
  var quieto = matchMedia('(prefers-reduced-motion:reduce)').matches

  // Tarjetas de palabras: se giran y dicen la palabra con la voz del dispositivo (fr-FR / es-ES).
  function voz(texto, lang) {
    if (!('speechSynthesis' in window)) return
    speechSynthesis.cancel()
    var u = new SpeechSynthesisUtterance(texto)
    u.lang = lang; u.rate = 0.82
    var v = speechSynthesis.getVoices().filter(function (x) { return x.lang.replace('_', '-').slice(0, 2) === lang.slice(0, 2) })
    if (v.length) u.voice = v.filter(function (x) { return x.lang.replace('_', '-') === lang })[0] || v[0]
    speechSynthesis.speak(u)
  }
  if ('speechSynthesis' in window) speechSynthesis.getVoices()
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.kotoba button')
    if (!b) return
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true')
    voz(b.dataset.voz, b.lang)
  })

  window.__shuheiEfectos = function (caja) {
    if (hecho || quieto || !window.gsap || !window.ScrollTrigger) return
    hecho = true
    gsap.registerPlugin(ScrollTrigger, SplitText)
    var raiz = caja || document
    var q = function (s) { return Array.prototype.slice.call(raiz.querySelectorAll(s)) }
    var st = function (el, extra) { return Object.assign({ trigger: el, scroller: caja || undefined, start: 'top 84%' }, extra || {}) }

    // Título letra a letra y foto que se descubre
    var h1 = q('.hero h1')[0]
    if (h1) {
      var p = new SplitText(h1, { type: 'chars,lines', mask: 'lines', aria: 'auto' })
      gsap.from(p.chars, { yPercent: 105, duration: 0.9, ease: 'power4.out', stagger: 0.028, onComplete: function () { p.revert() } })
    }
    gsap.from(q('.hero .lead, .hero .cta'), { y: 18, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, delay: 0.35 })
    var foto = q('.foto-profe')[0]
    if (foto) {
      gsap.fromTo(foto.querySelector('.marco'), { clipPath: 'inset(100% 0% 0% 0% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 1.3, ease: 'power4.inOut' })
      gsap.fromTo(foto.querySelector('img'), { scale: 1.16 }, { scale: 1.06, duration: 1.7, ease: 'power3.out' })
      gsap.to(foto.querySelector('img'), { yPercent: 5, ease: 'none', scrollTrigger: st(foto, { start: 'top top', end: 'bottom top', scrub: 0.6 }) })
    }
    // Cinta de saludos: se mueve con el scroll
    q('.cinta div').forEach(function (c, i) {
      gsap.fromTo(c, { xPercent: i % 2 ? -34 : 0 }, { xPercent: i % 2 ? 0 : -34, ease: 'none', scrollTrigger: st(c.parentNode, { start: 'top bottom', end: 'bottom top', scrub: 0.8 }) })
    })
    // Bloques y listas entran al llegar
    q('section.bloque h2, .contacto h2').forEach(function (h) { gsap.from(h, { y: 26, autoAlpha: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: st(h) }) })
    q('ul.lista, .cards, .cred, .kotoba, .pasos').forEach(function (l) {
      gsap.from(l.children, { y: 24, autoAlpha: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity,visibility', scrollTrigger: st(l) })
    })
    // Precios que cuentan hasta su cifra
    q('.yen').forEach(function (y) {
      var fin = y.textContent, m = fin.match(/(\d{1,3}(?:,\d{3})+)/)
      if (!m) return
      var n = +m[1].replace(/,/g, ''), o = { v: 0 }
      gsap.to(o, { v: n, duration: 1.3, ease: 'power3.out', scrollTrigger: st(y),
        onUpdate: function () { y.textContent = fin.replace(m[1], Math.round(o.v / 100) * 100 === n ? m[1] : (Math.round(o.v / 100) * 100).toLocaleString('en-US')) },
        onComplete: function () { y.textContent = fin } })
    })
    addEventListener('load', function () { ScrollTrigger.refresh() })
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh() })
  }

  // La página al final del iglú: al seguir bajando en la última escena sube encima. Los sonidos siguen sonando.
  var d = document.documentElement, caja = document.getElementById('contenido')
  if (d.classList.contains('con-3d') && caja) {
    var abierta = false, arriba = 0
    var cerrar = function () {
      if (!abierta) return
      abierta = false; d.classList.remove('pag-on')
      setTimeout(function () { if (!abierta) d.classList.remove('pag') }, quieto ? 0 : 1000)
    }
    window.__igPagina = function () {
      if (abierta || d.classList.contains('sin-3d')) return
      abierta = true; arriba = 0; caja.scrollTop = 0; d.classList.add('pag')
      void caja.offsetHeight
      d.classList.add('pag-on')
      setTimeout(function () { window.__shuheiEfectos(caja) }, quieto ? 0 : 380)
      setTimeout(function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); caja.focus({ preventScroll: true }) }, 1200)
    }
    caja.tabIndex = -1
    // El iglú escucha la rueda y el dedo en la ventana: dentro de la página no le llegan
    ;['wheel', 'touchstart', 'touchmove', 'touchend', 'pointerdown', 'pointermove', 'pointerup', 'mousedown', 'mouseup', 'keydown'].forEach(function (t) {
      caja.addEventListener(t, function (e) {
        if (!abierta) return
        e.stopPropagation()
        if (t === 'keydown' && e.key === 'Escape') cerrar()
        if (t === 'wheel') { if (caja.scrollTop <= 0 && e.deltaY < 0) { arriba -= e.deltaY; if (arriba > 500) { arriba = 0; cerrar() } } else arriba = 0 }
      }, { passive: true })
    })
    var volver = caja.querySelector('.volver')
    if (volver) volver.addEventListener('click', cerrar)
  } else if (document.querySelector('.foto-profe,.kotoba')) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { window.__shuheiEfectos() })
    else window.__shuheiEfectos()
  }
})()
