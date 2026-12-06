/* Menú de botones arriba y primera pantalla limpia (Tony, 6-12-2026).
   Las partes de la página siguen en el HTML, en el mismo sitio: Google y las IA las leen igual.
   Este script solo las agrupa tras botones para la persona que mira: la portada (hero) queda
   sola y cada botón abre su parte. Sin JavaScript, la página se ve entera como siempre.

   Atributos de la etiqueta <script> (todos opcionales):
     data-tras       selector del bloque tras el que va el menú (por defecto, el primer hijo de <main>)
     data-siempre    selectores que no se ocultan nunca (resumen, llamada final…)
     data-etiquetas  JSON {id: "texto del botón"} para acortar títulos largos
     data-todo       texto del botón que enseña todo
     data-sin-ocultar  si está, el menú solo salta a cada parte (páginas cortas) */
(function () {
  var yo = document.currentScript || document.querySelector('script[src*="pestanas.js"]')
  var cfg = (yo && yo.dataset) || {}
  var vigente = null, abierta = null
  function arrancar() {
    var main = document.querySelector('main')
    if (!main || main.querySelector('.pestanas')) return
    var hijos = [].slice.call(main.children).filter(function (e) { return !/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName) })
    var tras = (cfg.tras && main.querySelector(cfg.tras)) || hijos[0]
    if (!tras) return
    var siempre = cfg.siempre ? [].slice.call(main.querySelectorAll(cfg.siempre)) : []
    var etiquetas = {}
    try { etiquetas = JSON.parse(cfg.etiquetas || '{}') } catch (e) {}
    // Si la página ya trae un índice de saltos (nav.indice), sus textos son las etiquetas.
    var indice = main.querySelector('nav.indice')
    if (indice) [].slice.call(indice.querySelectorAll('a[href^="#"]')).forEach(function (a) { etiquetas[a.getAttribute('href').slice(1)] = etiquetas[a.getAttribute('href').slice(1)] || a.textContent.trim() })
    var despues = false, partes = []
    hijos.forEach(function (e) {
      if (e === tras) { despues = true; return }
      if (!despues || e === indice || siempre.some(function (s) { return s === e || s.contains(e) })) return
      var h = e.querySelector('h2')
      // Sin título todavía (p. ej. reseñas que cargan después): vale si tiene etiqueta propia.
      if (!h && !(e.id && etiquetas[e.id])) return
      if (!e.id) e.id = 'parte-' + (partes.length + 1)
      var titulo = h ? h.textContent.replace(/\s+/g, ' ').trim() : ''
      // Etiquetas por comienzo del título ("^Если вы летите": "Из России") para partes sin id.
      var porTitulo = Object.keys(etiquetas).filter(function (k) { return k.charAt(0) === '^' && titulo.indexOf(k.slice(1)) === 0 })[0]
      var txt = etiquetas[e.id] || (porTitulo && etiquetas[porTitulo]) || (h ? h.textContent : '').replace(/\s+/g, ' ').trim().split(/[:—–(]/)[0].split(' ').slice(0, 4).join(' ')
      partes.push({ el: e, id: e.id, txt: txt })
    })
    if (partes.length < 2) return
    var ocultar = !('sinOcultar' in cfg)
    var nav = document.createElement('nav')
    vigente = nav
    nav.className = 'pestanas'
    nav.setAttribute('aria-label', document.documentElement.lang === 'ar' ? 'الأقسام' : document.documentElement.lang === 'ru' ? 'Разделы' : document.documentElement.lang === 'tr' ? 'Bölümler' : document.documentElement.lang === 'en' ? 'Sections' : 'Secciones')
    var lista = document.createElement('div')
    lista.className = 'pestanas-lista'
    nav.appendChild(lista)
    function boton(txt, id) {
      var b = document.createElement('a')
      b.href = '#' + id
      b.className = 'pestana'
      b.textContent = txt
      b.dataset.parte = id
      lista.appendChild(b)
      return b
    }
    partes.forEach(function (p) { boton(p.txt, p.id) })
    var L = document.documentElement.lang
    var todoTxt = cfg.todo || (L === 'ar' ? 'الكل' : L === 'ru' ? 'Всё' : document.documentElement.lang === 'tr' ? 'Hepsi' : document.documentElement.lang === 'en' ? 'All' : 'Todo')
    if (ocultar) boton(todoTxt, 'todo').classList.add('pestana-todo')
    tras.insertAdjacentElement('afterend', nav)

    // Plegado según el ancho (Tony, 7-12): si los botones caben, en una fila; si no caben, un solo
    // botón «Разделы ▾» que abre todos los botones en una rejilla ordenada. Se recalcula al cambiar
    // el tamaño de la ventana. Los colores los pone la hoja de cada página; aquí solo la forma.
    if (!document.getElementById('pestanas-forma')) {
      var st = document.createElement('style')
      st.id = 'pestanas-forma'
      st.textContent = 'main>[hidden]{display:none!important}' +
        ':where(.pestanas-plegar){appearance:none;font:inherit;background:transparent;color:inherit;border:1px solid currentColor;border-radius:999px;padding:10px 16px}' +
        '.pestanas-plegar{display:none}' +
        '.pestanas.plegado .pestanas-plegar{display:inline-flex;align-items:center;justify-content:space-between;gap:12px;width:calc(100% - 32px);max-width:560px;margin:10px auto;box-sizing:border-box;cursor:pointer}' +
        '.pestanas.plegado{text-align:center}' +
        '.pestanas.plegado .pestanas-lista{display:none!important}' +
        '.pestanas.plegado.abierto .pestanas-lista{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;overflow:visible;max-width:720px;margin:0 auto;padding:4px 16px 16px;text-align:start}' +
        '.pestanas.plegado.abierto .pestanas-lista .pestana{white-space:normal;text-align:center;justify-content:center}' +
        '.pestanas-plegar .flecha{transition:transform .2s}.pestanas.abierto .pestanas-plegar .flecha{transform:rotate(180deg)}'
      document.head.appendChild(st)
    }
    var plegar = document.createElement('button')
    plegar.type = 'button'
    plegar.className = 'pestana pestanas-plegar'
    plegar.setAttribute('aria-expanded', 'false')
    var plegarTxt = document.createElement('span')
    plegar.appendChild(plegarTxt)
    var flecha = document.createElement('span')
    flecha.className = 'flecha'
    flecha.setAttribute('aria-hidden', 'true')
    flecha.textContent = '▾'
    plegar.appendChild(flecha)
    nav.insertBefore(plegar, lista)
    function rotulo() {
      var actual = [].slice.call(lista.children).filter(function (b) { return b.getAttribute('aria-current') === 'true' })[0]
      plegarTxt.textContent = actual ? actual.textContent : nav.getAttribute('aria-label')
    }
    plegar.addEventListener('click', function () {
      var a = !nav.classList.contains('abierto')
      nav.classList.toggle('abierto', a)
      plegar.setAttribute('aria-expanded', a ? 'true' : 'false')
    })
    function medir() {
      nav.classList.remove('plegado', 'abierto')
      plegar.setAttribute('aria-expanded', 'false')
      var sobra = lista.scrollWidth > lista.clientWidth + 2
      nav.classList.toggle('plegado', sobra)
      rotulo()
    }
    medir()
    var tm = 0
    addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(medir, 120) })
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir)
    // Si la cabecera de la web se queda fija arriba, el menú se pega justo debajo y no queda tapado.
    function bajoCabecera() {
      var t = 0
      ;[].slice.call(document.querySelectorAll('header, .cab-es, .cab-en, .v7-cabecera, .cab')).forEach(function (h) {
        var cs = getComputedStyle(h)
        if ((cs.position === 'sticky' || cs.position === 'fixed') && h.offsetHeight < 160) t = Math.max(t, h.getBoundingClientRect().bottom > 0 ? h.offsetHeight + (parseFloat(cs.top) || 0) : 0)
      })
      nav.style.top = t + 'px'
      nav.style.scrollMarginTop = t + 'px'
    }
    bajoCabecera()
    addEventListener('resize', bajoCabecera)
    if (indice && ocultar) indice.hidden = true
    if (ocultar) document.documentElement.classList.add('con-pestanas')

    function abrir(id, saltar) {
      if (!ocultar) return
      abierta = id
      partes.forEach(function (p) { p.el.hidden = !(id === 'todo' || p.id === id) })
      ;[].slice.call(lista.children).forEach(function (b) { b.setAttribute('aria-current', b.dataset.parte === id ? 'true' : 'false') })
      nav.classList.remove('abierto')
      plegar.setAttribute('aria-expanded', 'false')
      rotulo()
      if (saltar) nav.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
      // Los efectos que esperan a verse (aparecer al bajar) se enteran del cambio.
      window.dispatchEvent(new Event('resize'))
    }
    function parteDe(id) {
      if (!id) return null
      var el = document.getElementById(id)
      if (!el) return null
      for (var i = 0; i < partes.length; i++) if (partes[i].el === el || partes[i].el.contains(el)) return partes[i]
      return null
    }
    // Todos los enlaces internos (cabecera, pie, textos) abren la parte donde está su destino.
    document.addEventListener('click', function (ev) {
      if (nav !== vigente) return
      var a = ev.target.closest && ev.target.closest('a[href*="#"]')
      if (!a || a.origin !== location.origin || a.pathname !== location.pathname) return
      var id = decodeURIComponent(a.hash.slice(1))
      if (id === 'todo') { ev.preventDefault(); abrir('todo', true); return }
      var p = parteDe(id)
      if (!p) return
      ev.preventDefault()
      abrir(p.id, false)
      var destino = document.getElementById(id)
      history.replaceState(null, '', '#' + id)
      ;(id === p.id ? nav : destino).scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    var inicial = parteDe(decodeURIComponent(location.hash.slice(1)))
    if (abierta && (abierta === 'todo' || partes.some(function (p) { return p.id === abierta }))) abrir(abierta, false)
    else if (inicial) { abrir(inicial.id, false); document.getElementById(decodeURIComponent(location.hash.slice(1))).scrollIntoView() }
    else if (ocultar) {
      partes.forEach(function (p) { p.el.hidden = true })
    }
  }
  // En páginas de React algunas partes llegan después (p. ej. las reseñas): si cambian las partes
  // de <main>, se rehace el menú conservando la parte abierta.
  function rehacer() {
    var main = document.querySelector('main')
    if (!main) return
    var n = main.querySelector(':scope > .pestanas')
    if (n) n.remove()
    ;[].slice.call(main.children).forEach(function (e) { if (!e.matches('nav.indice')) e.hidden = false })
    arrancar()
  }
  function vigilar() {
    var main = document.querySelector('main')
    if (!main || !window.MutationObserver) return
    var t = 0
    new MutationObserver(function (lista) {
      var cambia = lista.some(function (m) { return [].slice.call(m.addedNodes).concat([].slice.call(m.removedNodes)).some(function (x) { return x.nodeType === 1 && !(x.classList && x.classList.contains('pestanas')) }) })
      if (!cambia) return
      clearTimeout(t); t = setTimeout(rehacer, 250)
    }).observe(main, { childList: true })
  }
  function empezar() { arrancar(); vigilar() }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', empezar)
  else empezar()
  window.tkPestanas = rehacer
})()
