// Portadas de Iheb: organizador del día y recorrido de fotos. Marcado y textos: scripts/iheb-extras.mjs.
(() => {
  const o = document.querySelector('[data-org]')
  if (o) {
    const T = JSON.parse(o.dataset.org), $ = (q) => o.querySelector(q), dia = $('#orgD'), n = $('output'), precio = $('.org-r b bdi'), nota = $('[data-nota]'), envia = $('[data-envia]')
    const wa = document.querySelector('a[href*="wa.me/"]'), num = wa && (wa.href.match(/wa\.me\/(\d+)/) || [])[1]
    const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
    dia.min = hoy()
    // Mismas fechas que la tabla de tarifas (iheb-temporadas.mjs).
    const temporada = (v) => { const md = +v.slice(5, 7) * 100 + +v.slice(8, 10); return md >= 301 && md <= 425 ? 'primavera' : md >= 1020 && md <= 1212 ? 'otono' : md >= 1213 || md < 301 ? 'invierno' : 'baja' }
    const yen = (x) => { const s = String(x).replace(/(\d)(?=(\d{3})+$)/g, T.lang === 'fr' ? '$1\u00a0' : '$1,'); return T.lang === 'fr' ? s + '\u00a0¥' : '¥' + s }
    const fecha = (v) => new Intl.DateTimeFormat(T.lang === 'ar' ? 'ar-u-nu-latn' : T.lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(v + 'T00:00:00Z'))
    let p = 2
    const pinta = () => {
      const h = +$('[name=horas]:checked').value, v = dia.value, s = v ? temporada(v) : 'baja', c = T.p[s][h], sitios = [...o.querySelectorAll('[name=lugar]:checked')].map((x) => x.value), muchos = p > 4
      const txt = (v && !muchos ? '' : T.desde + ' ') + yen(c)
      if (precio.textContent !== txt) { precio.textContent = txt; if (precio.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) precio.parentNode.animate([{ opacity: 0.2, translate: '0 .35em' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'ease-out' }) }
      nota.textContent = [v ? T.s[['primavera', 'otono', 'invierno', 'baja'].indexOf(s)] + ' · ' + fecha(v) : '', muchos ? T.aj : ''].filter(Boolean).join('. '); nota.hidden = !nota.textContent
      n.textContent = p; $('[data-m="-1"]').disabled = p < 2; $('[data-m="1"]').disabled = p > 19
      const m = [T.hola, sitios.length ? `${T.donde}: ${sitios.join(T.lang === 'ar' ? '، ' : ', ')}` : '', `${T.horas}: ${[4, 8, 10][h]} ${T.h}`, v ? `${T.dia}: ${fecha(v)}` : '', `${T.gente}: ${p}`, `${T.precio}: ${txt}`].filter(Boolean).join('\n')
      if (num) { envia.href = `https://wa.me/${num}?text=${encodeURIComponent(m)}`; envia.target = '_blank'; envia.rel = 'noopener' }
    }
    o.addEventListener('change', () => { if (dia.value && dia.value < dia.min) dia.value = dia.min; pinta() })
    o.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { p = Math.min(20, Math.max(1, p + +b.dataset.m)); pinta() } })
    const reloj = () => { $('[data-hora]').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit' }).format(new Date()) }
    pinta(); reloj(); setInterval(reloj, 15000)
  }
  const s = document.querySelector('.via')
  if (!s) return
  const u = s.querySelector('ul'), barra = s.querySelector('.via-b i'), rtl = document.documentElement.dir === 'rtl', quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (quieto || innerHeight < 480) { u.addEventListener('scroll', () => { barra.style.transform = `scaleX(${Math.abs(u.scrollLeft) / Math.max(1, u.scrollWidth - u.clientWidth)})` }, { passive: true }); return }
  s.classList.add('fija')
  let dist = 0, alto = 0, espera = false
  const pon = () => { espera = false; const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / Math.max(1, dist))); u.style.transform = `translate3d(${(rtl ? 1 : -1) * p * dist}px,0,0)`; barra.style.transform = `scaleX(${p})` }
  const mide = () => { dist = Math.max(0, u.offsetWidth - document.documentElement.clientWidth); alto = s.firstElementChild.offsetHeight; s.style.height = `${alto + dist}px`; pon() }
  addEventListener('scroll', () => { if (!espera) { espera = true; requestAnimationFrame(pon) } }, { passive: true })
  let ancho = innerWidth; addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; mide() } }, { passive: true })
  if ('ResizeObserver' in window) new ResizeObserver(mide).observe(u); mide()
  // Con el teclado, la foto enfocada se trae a la vista.
  u.addEventListener('focusin', (e) => { const li = e.target.closest('li'), i = [...u.children].indexOf(li), f = i / (u.children.length - 1); s.querySelector('.via-p').scrollLeft = 0; scrollTo({ top: scrollY + s.getBoundingClientRect().top + f * dist }) })
})()
