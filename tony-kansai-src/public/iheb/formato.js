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

  // Visor de fotos
  const v = document.querySelector('[data-visor]')
  if (!v) return
  const fotos = [...v.querySelectorAll('.visor-f')], botones = [...v.querySelectorAll('.visor-i button')]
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
      const a = f.querySelector('.visor-pie')
      if (a) a.tabIndex = k === n ? 0 : -1
    })
    botones.forEach((b, k) => b.setAttribute('aria-current', String(k === n)))
    arma()
  }
  botones.forEach((b, k) => b.addEventListener('click', () => { pausa = true; pon(k) }))
  v.addEventListener('mouseenter', () => { pausa = true; arma() })
  v.addEventListener('mouseleave', () => { pausa = false; arma() })
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; arma() }).observe(v)
  const tras = () => setTimeout(() => { listo = true; arma() }, 1200)
  if (document.readyState === 'complete') tras(); else addEventListener('load', tras, { once: true })
})()
