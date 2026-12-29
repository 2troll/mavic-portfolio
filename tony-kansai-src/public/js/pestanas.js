/* Menú único y pie «créditos de película» (Tony, 7-12-2026: «un solo menú que tenga todo, formato
   profesional, fácil de navegar»; «el final, como los créditos de una peli, sin repetir todo»).

   · La página se ve entera y se recorre bajando, con desplazamiento suave. Nada se esconde.
   · Una barra fina se queda arriba al bajar: «☰ Menú» y la parte en la que estás, con su progreso.
   · El menú (panel lateral en PC, pantalla completa en móvil) tiene: «En esta página» (cada parte
     numerada), los enlaces del pie agrupados («Más») y el contacto. Los enlaces se COPIAN del pie al
     abrir: en el HTML siguen una sola vez, así Google y las IA leen lo mismo que antes.
   · El pie de la página se presenta como los créditos de una película: una columna centrada, el
     papel en pequeño y el nombre en grande, las líneas aparecen una tras otra.
   · Accesible: botón con aria-expanded, Esc cierra, el foco queda dentro del menú y vuelve al botón.
   Colores y letras: variables --m-* que pone la hoja de cada página (ver «Variables» abajo).

   Atributos de la etiqueta <script> (opcionales):
     data-tras        bloque tras el que aparece la barra (por defecto, el primer hijo de <main>)
     data-siempre     partes que no van en la lista «En esta página»
     data-etiquetas   JSON {id | "^comienzo del título": "nombre corto"} para la lista
     data-pie         selector del pie que se presenta como créditos (por defecto, el último <footer>)
     data-sin-creditos  si está, el pie se deja como está */
(function () {
  var yo = document.currentScript || document.querySelector('script[src*="pestanas.js"]')
  var cfg = (yo && yo.dataset) || {}
  var L = (document.documentElement.lang || 'es').slice(0, 2)
  var T = {
    es: { menu: 'Menú', pagina: 'En esta página', mas: 'Más', contacto: 'Contacto', cerrar: 'Cerrar', inicio: 'Inicio' },
    en: { menu: 'Menu', pagina: 'On this page', mas: 'More', contacto: 'Contact', cerrar: 'Close', inicio: 'Top' },
    ru: { menu: 'Меню', pagina: 'На этой странице', mas: 'Ещё', contacto: 'Связаться', cerrar: 'Закрыть', inicio: 'Наверх' },
    tr: { menu: 'Menü', pagina: 'Bu sayfada', mas: 'Daha fazla', contacto: 'İletişim', cerrar: 'Kapat', inicio: 'Başa dön' },
    ar: { menu: 'القائمة', pagina: 'في هذه الصفحة', mas: 'المزيد', contacto: 'تواصل', cerrar: 'إغلاق', inicio: 'إلى الأعلى' },
  }[L] || null
  if (!T) T = { menu: 'Menú', pagina: 'En esta página', mas: 'Más', contacto: 'Contacto', cerrar: 'Cerrar', inicio: 'Inicio' }
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ── Variables (cada página las pone en su hoja; estos son los valores de reserva) ──
     --m-fondo, --m-superficie, --m-tinta, --m-tenue, --m-acento, --m-acento-tinta, --m-linea,
     --m-letra (lectura), --m-letra-titulo (titulares) */
  var CSS =
    'html{scroll-behavior:' + (quieto ? 'auto' : 'smooth') + '}' +
    'main>[hidden]{display:none!important}' +
    '.mu-barra{position:sticky;z-index:60;display:flex;align-items:center;gap:12px;max-width:1180px;margin:0 auto;padding:10px clamp(12px,3vw,24px);box-sizing:border-box;' +
      'font-family:var(--m-letra,system-ui,sans-serif);color:var(--m-tinta,#111)}' +
    '.mu-fondo-barra{position:sticky;z-index:45;background:color-mix(in srgb,var(--m-fondo,#fff) 92%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--m-linea,rgba(0,0,0,.12))}' +
    // iOS 15 no entiende color-mix y dejaba la barra transparente
    '@supports not (color:color-mix(in srgb,red,red)){.mu-fondo-barra{background:var(--m-fondo,#fff)}}' +
    '.mu-abrir{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 18px;border-radius:999px;border:0;cursor:pointer;font:600 16px/1 var(--m-letra,system-ui,sans-serif);background:var(--m-acento,#111);color:var(--m-acento-tinta,#fff)}' +
    '.mu-abrir:focus-visible,.mu-panel a:focus-visible,.mu-cerrar:focus-visible{outline:3px solid var(--m-acento,#111);outline-offset:3px}' +
    '.mu-ico{display:inline-grid;gap:3px}.mu-ico i{display:block;width:16px;height:2px;border-radius:2px;background:currentColor}' +
    '.mu-donde{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}' +
    '.mu-donde b{font:600 15px/1.2 var(--m-letra,system-ui,sans-serif);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.mu-donde b small{font-weight:500;opacity:.65;margin-inline-end:8px}' +
    '.mu-progreso{height:3px;border-radius:3px;background:var(--m-linea,rgba(0,0,0,.12));overflow:hidden}.mu-progreso i{display:block;height:100%;width:0;background:var(--m-acento,#111);transition:width .2s}' +
    '.mu-velo{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.55);opacity:0;transition:opacity .25s}' +
    '.mu-panel{position:fixed;z-index:1001;top:0;bottom:0;inset-inline-end:0;width:min(440px,100%);overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:20px 22px 40px;' +
      'background:var(--m-superficie,#fff);color:var(--m-tinta,#111);font-family:var(--m-letra,system-ui,sans-serif);transform:translateX(' + (document.dir === 'rtl' || document.documentElement.dir === 'rtl' ? '-' : '') + '100%);transition:transform ' + (quieto ? '0s' : '.3s cubic-bezier(.2,.8,.2,1)') + ';box-shadow:0 0 60px rgba(0,0,0,.35)}' +
    '.mu-abierto .mu-velo{opacity:1}.mu-abierto .mu-panel{transform:none}' +
    '.mu-cab{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}' +
    '.mu-cab strong{font:600 20px/1.2 var(--m-letra-titulo,var(--m-letra,system-ui,sans-serif))}' +
    '.mu-cerrar{min-width:44px;min-height:44px;border-radius:999px;border:1px solid var(--m-linea,rgba(0,0,0,.15));background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer}' +
    '.mu-grupo{margin:22px 0 0}.mu-grupo>h2{margin:0 0 8px;font:600 13px/1.3 var(--m-letra,system-ui,sans-serif);letter-spacing:.08em;text-transform:uppercase;color:var(--m-tenue,#666)}' +
    '.mu-lista{list-style:none;margin:0;padding:0;display:grid;gap:2px}' +
    '.mu-lista a{display:flex;align-items:baseline;gap:12px;min-height:44px;padding:10px 12px;border-radius:12px;text-decoration:none;color:inherit;font-size:17px;line-height:1.35;box-sizing:border-box}' +
    '.mu-lista a:hover{background:var(--m-linea,rgba(0,0,0,.06))}' +
    '.mu-lista a[aria-current=true]{background:var(--m-acento,#111);color:var(--m-acento-tinta,#fff)}' +
    '.mu-lista a span{font-variant-numeric:tabular-nums;opacity:.6;font-size:14px;min-width:22px}' +
    '.mu-mas{display:grid;gap:0 18px;grid-template-columns:1fr}' +
    '.mu-mas a{font-size:16px;min-height:44px;padding:10px 12px}' +
    '.mu-contacto{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}' +
    '.mu-contacto a{display:inline-flex;align-items:center;min-height:48px;padding:0 20px;border-radius:999px;text-decoration:none;font-weight:600;background:var(--m-acento,#111);color:var(--m-acento-tinta,#fff)}' +
    '.mu-contacto a+a{background:transparent;color:inherit;border:1px solid var(--m-linea,rgba(0,0,0,.2))}' +
    'body.mu-bloqueo{overflow:hidden}' +
    /* Pie como créditos de película: todo en una columna centrada. */
    'footer.creditos,.creditos-pie{text-align:center}' +
    '.creditos :where(div,nav,ul,ol,section,details,dl){display:block!important;grid-template-columns:none!important;columns:auto!important;float:none!important;max-width:640px;margin-inline:auto!important}' +
    '.creditos :where(ul,ol){list-style:none!important;padding:0!important}' +
    '.creditos :where(li){margin:0!important;padding:3px 0!important;border:0!important}' +
    '.creditos :where(h2,h3,h4,h5,summary,.cr-papel){display:block!important;margin:44px auto 12px!important;font-size:12px!important;letter-spacing:.32em!important;text-transform:uppercase!important;font-weight:600!important;opacity:.75;list-style:none;cursor:default;pointer-events:none}' +
    '.creditos summary::-webkit-details-marker{display:none}.creditos summary::marker{content:""}' +
    '.creditos details:not([open])>summary{pointer-events:auto!important;cursor:pointer!important;text-decoration:underline;text-underline-offset:4px}' +
    '[data-mu-destino]:focus{outline:none}' +
    '.creditos :where(a){display:inline-block;font-size:clamp(17px,1.6vw,20px)!important;line-height:1.6!important;padding:2px 6px;text-decoration:none!important}' +
    '.creditos :where(a):hover{text-decoration:underline!important;text-underline-offset:4px}' +
    '.creditos :where(p){max-width:560px;margin:10px auto!important;font-size:15px!important;line-height:1.6!important}' +
    '.cr-linea{opacity:0;transform:translateY(18px);transition:opacity .8s ease,transform .9s cubic-bezier(.16,1,.3,1)}' +
    '.cr-linea.cr-visto{opacity:1;transform:none}' +
    '@media (prefers-reduced-motion:reduce){.cr-linea{opacity:1;transform:none;transition:none}}'

  function estilo() {
    if (document.getElementById('mu-estilo')) return
    var st = document.createElement('style')
    st.id = 'mu-estilo'
    st.textContent = CSS
    document.head.appendChild(st)
  }

  var estado = { barra: null, fondo: null, panel: null, velo: null, partes: [], vigilante: null }

  function partesDePagina(main) {
    var hijos = [].slice.call(main.children).filter(function (e) { return !/^(SCRIPT|STYLE|TEMPLATE|NAV)$/.test(e.tagName) && !e.classList.contains('mu-fondo-barra') })
    var tras = (cfg.tras && main.querySelector(cfg.tras)) || hijos[0]
    var siempre = cfg.siempre ? [].slice.call(main.querySelectorAll(cfg.siempre)) : []
    var etiquetas = {}
    try { etiquetas = JSON.parse(cfg.etiquetas || '{}') } catch (e) {}
    var lista = [], despues = false
    hijos.forEach(function (e) {
      if (e === tras) { despues = true; return }
      if (!despues || siempre.some(function (s) { return s === e || s.contains(e) })) return
      // Fuera lo que no ocupa sitio en la página (ventanas flotantes, cajones, bloques ocultos).
      var cs = getComputedStyle(e)
      if (cs.display === 'none' || cs.position === 'fixed' || cs.position === 'absolute' || e.offsetHeight < 40) return
      var h = e.querySelector('h2')
      var titulo = h ? h.textContent.replace(/\s+/g, ' ').trim() : ''
      var porTitulo = Object.keys(etiquetas).filter(function (k) { return k.charAt(0) === '^' && titulo.indexOf(k.slice(1)) === 0 })[0]
      var txt = etiquetas[e.id] || (porTitulo && etiquetas[porTitulo]) || titulo
      if (!txt) return
      if (!e.id) e.id = 'parte-' + (lista.length + 1)
      lista.push({ el: e, id: e.id, txt: txt.split(/[:—–(]/)[0].trim() })
    })
    // Páginas con todo dentro de un solo bloque (p. ej. las legales): cada h2 es una parte.
    if (lista.length < 2) {
      lista = []
      ;[].slice.call(main.querySelectorAll('h2')).forEach(function (h) {
        if (tras && tras.contains(h) && tras !== main.firstElementChild) return
        var txt = h.textContent.replace(/\s+/g, ' ').trim().replace(/^\d+\.\s*/, '')
        if (!txt || h.closest('.mu-panel')) return
        if (!h.id) h.id = 'parte-' + (lista.length + 1)
        lista.push({ el: h, id: h.id, txt: txt.split(/[:—–(]/)[0].trim() })
      })
      if (lista.length < 2) lista = []
      return { tras: tras, lista: lista, alInicio: true }
    }
    return { tras: tras, lista: lista }
  }

  function piePrincipal() {
    if (cfg.pie) return document.querySelector(cfg.pie)
    var f = document.querySelectorAll('footer')
    return f.length ? f[f.length - 1] : null
  }

  // Enlaces del pie agrupados por su título más cercano (h2-h4, summary o elemento «título»).
  function gruposDelPie(pie) {
    var grupos = [], porNombre = {}, vistos = {}
    if (!pie) return grupos
    ;[].slice.call(pie.querySelectorAll('a[href]')).forEach(function (a) {
      var href = a.getAttribute('href')
      if (!href || href.charAt(0) === '#' || vistos[a.href]) return
      var txt = a.textContent.replace(/\s+/g, ' ').trim()
      if (!txt) return
      vistos[a.href] = 1
      // Los créditos de fotos (autores) no son navegación: fuera del menú.
      var det = a.closest('details')
      if (det && /credit|autor|foto|fotoğraf|автор/i.test(det.className + ' ' + ((det.querySelector('summary') || {}).textContent || ''))) return
      var titulo = '', x = a.parentElement
      while (x && x !== pie.parentElement && !titulo) {
        var h = x.querySelector(':scope > :is(h2,h3,h4,h5,summary,p,span,strong)[class*="titul"], :scope > :is(h2,h3,h4,h5,summary), :scope > [class*="baslik"], :scope > [class*="titulo"]')
        // «Ver todo (15)» y similares son un plegable dentro de un grupo, no un grupo: se sigue subiendo.
        var esVerTodo = h && h.tagName === 'SUMMARY' && (/mas|more/.test(h.parentElement.className) || /\(\d+\)\s*$/.test(h.textContent))
        if (h && !h.contains(a) && !esVerTodo) titulo = h.textContent.replace(/\s+/g, ' ').trim().replace(/\s*\(\d+\)\s*$/, '')
        x = x.parentElement
      }
      var contacto = /^(https:\/\/(wa\.me|t\.me|api\.whatsapp)|mailto:|tel:)/.test(href)
      if (!contacto && !titulo && a.closest('p')) return
      var clave = contacto || titulo.toLowerCase() === T.contacto.toLowerCase() ? '__contacto' : (titulo || T.mas)
      if (!porNombre[clave]) { porNombre[clave] = { titulo: clave === '__contacto' ? T.contacto : clave, enlaces: [] }; grupos.push(porNombre[clave]) }
      porNombre[clave].enlaces.push({ href: a.href, txt: txt, lang: a.getAttribute('lang'), hreflang: a.getAttribute('hreflang') })
    })
    return grupos
  }

  // Contacto principal: el primer enlace de WhatsApp o Telegram de la página.
  // Si la página tiene Telegram y WhatsApp (Larion), salen los dos.
  function contactoPrincipal() {
    var a = document.querySelector('main a[href*="wa.me"], main a[href*="t.me/"], a.wa-fijo, a[href*="wa.me"], a[href*="t.me/"]')
    if (!a) return []
    var lista = [{ href: a.href, txt: (a.textContent.replace(/\s+/g, ' ').trim() || T.contacto).slice(0, 40) }]
    var otro = /t\.me\//.test(a.href) ? document.querySelector('main a[href*="wa.me"], a[href*="wa.me"]') : document.querySelector('main a[href*="t.me/"]')
    if (otro) lista.push({ href: otro.href, txt: /t\.me\//.test(otro.href) ? 'Telegram' : 'WhatsApp' })
    return lista
  }

  function construir() {
    var main = document.querySelector('main')
    if (!main) return
    estilo()
    deshacer()
    var p = partesDePagina(main)
    estado.partes = p.lista
    if (!p.tras) return

    // Barra
    var fondo = document.createElement('div')
    fondo.className = 'mu-fondo-barra'
    var barra = document.createElement('div')
    barra.className = 'mu-barra'
    var abrir = document.createElement('button')
    abrir.type = 'button'
    abrir.className = 'mu-abrir'
    abrir.setAttribute('aria-expanded', 'false')
    abrir.setAttribute('aria-controls', 'mu-panel')
    abrir.innerHTML = '<span class="mu-ico" aria-hidden="true"><i></i><i></i><i></i></span>'
    abrir.appendChild(document.createTextNode(T.menu))
    var donde = document.createElement('div')
    donde.className = 'mu-donde'
    donde.setAttribute('aria-hidden', 'true')
    donde.innerHTML = '<b></b><span class="mu-progreso"><i></i></span>'
    barra.appendChild(abrir)
    barra.appendChild(donde)
    fondo.appendChild(barra)
    if (p.alInicio) main.insertBefore(fondo, main.firstChild)
    else p.tras.insertAdjacentElement('afterend', fondo)
    estado.fondo = fondo
    estado.barra = barra

    // Panel
    var velo = document.createElement('div')
    velo.className = 'mu-velo'
    velo.hidden = true
    var panel = document.createElement('div')
    panel.className = 'mu-panel'
    panel.id = 'mu-panel'
    panel.setAttribute('role', 'dialog')
    panel.setAttribute('aria-modal', 'true')
    panel.setAttribute('aria-label', T.menu)
    panel.hidden = true
    var html = '<div class="mu-cab"><strong>' + T.menu + '</strong><button type="button" class="mu-cerrar" aria-label="' + T.cerrar + '">×</button></div>'
    var c = contactoPrincipal()
    if (c.length) html += '<div class="mu-contacto">' + c.map(function (x) { return '<a href="' + x.href + '" target="_blank" rel="noopener">' + x.txt.replace(/</g, '&lt;') + '</a>' }).join('') + '</div>'
    if (p.lista.length) {
      html += '<section class="mu-grupo"><h2>' + T.pagina + '</h2><ol class="mu-lista">' +
        p.lista.map(function (x, i) { return '<li><a href="#' + x.id + '" data-parte="' + x.id + '"><span>' + String(i + 1).padStart(2, '0') + '</span>' + x.txt.replace(/</g, '&lt;') + '</a></li>' }).join('') +
        '</ol></section>'
    }
    gruposDelPie(piePrincipal()).forEach(function (g) {
      html += '<section class="mu-grupo"><h2>' + g.titulo.replace(/</g, '&lt;') + '</h2><ul class="mu-lista mu-mas">' +
        g.enlaces.map(function (e) { return '<li><a href="' + e.href + '"' + (e.lang ? ' lang="' + e.lang + '"' : '') + '>' + e.txt.replace(/</g, '&lt;') + '</a></li>' }).join('') + '</ul></section>'
    })
    panel.innerHTML = html
    document.body.appendChild(velo)
    document.body.appendChild(panel)
    estado.panel = panel
    estado.velo = velo

    var ultimoFoco = null
    function cerrar() {
      document.documentElement.classList.remove('mu-abierto')
      document.body.classList.remove('mu-bloqueo')
      abrir.setAttribute('aria-expanded', 'false')
      setTimeout(function () { panel.hidden = true; velo.hidden = true }, quieto ? 0 : 280)
      if (ultimoFoco) ultimoFoco.focus()
    }
    function mostrar() {
      ultimoFoco = document.activeElement
      panel.hidden = false
      velo.hidden = false
      requestAnimationFrame(function () { document.documentElement.classList.add('mu-abierto') })
      document.body.classList.add('mu-bloqueo')
      abrir.setAttribute('aria-expanded', 'true')
      var actual = panel.querySelector('a[aria-current=true]') || panel.querySelector('a')
      setTimeout(function () { (panel.querySelector('.mu-cerrar')).focus(); if (actual) actual.scrollIntoView({ block: 'nearest' }) }, 60)
    }
    abrir.addEventListener('click', mostrar)
    velo.addEventListener('click', cerrar)
    panel.querySelector('.mu-cerrar').addEventListener('click', cerrar)
    panel.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); cerrar(); return }
      if (ev.key !== 'Tab') return
      var f = [].slice.call(panel.querySelectorAll('a,button'))
      if (!f.length) return
      if (ev.shiftKey && document.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus() }
      else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus() }
    })
    panel.addEventListener('click', function (ev) {
      var a = ev.target.closest('a[data-parte]')
      if (!a) return
      ev.preventDefault()
      ultimoFoco = null
      cerrar()
      var destino = document.getElementById(a.dataset.parte)
      if (destino) {
        history.replaceState(null, '', '#' + a.dataset.parte)
        setTimeout(function () { saltar(destino) }, quieto ? 0 : 120)
      }
    })

    function hueco() {
      var t = parseFloat(fondo.style.top) || 0
      return t + fondo.offsetHeight + 12
    }
    function saltar(destino) {
      var y = destino.getBoundingClientRect().top + scrollY - hueco()
      if (window.lenis && typeof window.lenis.scrollTo === 'function') window.lenis.scrollTo(y, { immediate: quieto })
      else scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' })
      destino.setAttribute('tabindex', '-1')
      destino.setAttribute('data-mu-destino', '')
      destino.focus({ preventScroll: true })
    }
    // Debajo de la cabecera fija, si la hay
    function bajoCabecera() {
      var t = 0
      ;[].slice.call(document.querySelectorAll('header, .cab-es, .cab-en, .v7-cabecera, .cab')).forEach(function (h) {
        var cs = getComputedStyle(h)
        if ((cs.position === 'sticky' || cs.position === 'fixed') && h.offsetHeight < 160 && h.getBoundingClientRect().top < 40) t = Math.max(t, h.offsetHeight + (parseFloat(cs.top) || 0))
      })
      fondo.style.top = t + 'px'
      p.lista.forEach(function (x) { x.el.style.scrollMarginTop = (t + fondo.offsetHeight + 12) + 'px' })
    }
    bajoCabecera()

    // Parte actual y progreso
    var b = donde.querySelector('b'), barraProgreso = donde.querySelector('.mu-progreso i')
    function actualizar() {
      var y = hueco() + 24, actual = null, n = 0
      p.lista.forEach(function (x, i) { if (x.el.getBoundingClientRect().top <= y) { actual = x; n = i } })
      b.innerHTML = actual ? '<small>' + String(n + 1).padStart(2, '0') + '/' + String(p.lista.length).padStart(2, '0') + '</small>' + actual.txt.replace(/</g, '&lt;') : ''
      ;[].slice.call(panel.querySelectorAll('a[data-parte]')).forEach(function (a) { a.setAttribute('aria-current', actual && a.dataset.parte === actual.id ? 'true' : 'false') })
      var h = document.documentElement.scrollHeight - innerHeight
      barraProgreso.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%'
    }
    var pend = 0
    function alMover() { if (!pend) pend = requestAnimationFrame(function () { pend = 0; actualizar() }) }
    addEventListener('scroll', alMover, { passive: true })
    addEventListener('resize', function () { bajoCabecera(); alMover() })
    estado.quitar = function () { removeEventListener('scroll', alMover) }
    actualizar()

    // Enlaces internos de la página: desplazamiento suave con el hueco de la barra
    var h0 = decodeURIComponent(location.hash.slice(1))
    if (h0 && document.getElementById(h0)) setTimeout(function () { saltar(document.getElementById(h0)) }, 80)

    creditos()
  }

  function creditos() {
    if ('sinCreditos' in cfg) return
    var pie = piePrincipal()
    if (!pie || pie.classList.contains('creditos')) return
    pie.classList.add('creditos')
    // En el móvil el pie se queda plegado: abierto ocupaba un tercio de la página.
    if (!matchMedia('(max-width:720px)').matches) [].slice.call(pie.querySelectorAll('details')).forEach(function (d) { if (!d.closest('.pie-es,.pie-en,html[lang^="ar"] .mn-pie') && !/credit|autor|foto/i.test(d.className + ' ' + (d.querySelector('summary') || {}).textContent)) d.open = true })
    // El pie común de Tony (29-12-2026) es corto: tampoco se abre en el ordenador.
    // Las líneas aparecen una tras otra, como cuando suben los créditos.
    var lineas = [].slice.call(pie.querySelectorAll('h2,h3,h4,h5,summary,li,p,a:not(li a):not(p a)'))
    if (!('IntersectionObserver' in window) || quieto) return
    lineas.forEach(function (el, i) { el.classList.add('cr-linea'); el.style.transitionDelay = Math.min(i % 12, 11) * 60 + 'ms' })
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('cr-visto'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -6% 0px' })
    lineas.forEach(function (el) { io.observe(el) })
  }

  function deshacer() {
    if (estado.fondo) estado.fondo.remove()
    if (estado.panel) estado.panel.remove()
    if (estado.velo) estado.velo.remove()
    if (estado.quitar) estado.quitar()
    document.documentElement.classList.remove('mu-abierto')
    document.body && document.body.classList.remove('mu-bloqueo')
    estado.fondo = estado.panel = estado.velo = null
  }

  // En páginas de React algunas partes llegan después: se rehace el menú si cambian las partes de <main>.
  function vigilar() {
    var main = document.querySelector('main')
    if (!main || !window.MutationObserver) return
    var t = 0
    new MutationObserver(function (lista) {
      // Solo cuentan bloques con título (no avisos como el de cookies) y nunca con el menú abierto.
      var cambia = lista.some(function (m) { return [].slice.call(m.addedNodes).concat([].slice.call(m.removedNodes)).some(function (x) { return x.nodeType === 1 && !(x.classList && x.classList.contains('mu-fondo-barra')) && (x.tagName === 'H2' || (x.querySelector && x.querySelector('h2'))) }) })
      if (cambia && !document.documentElement.classList.contains('mu-abierto')) { clearTimeout(t); t = setTimeout(construir, 250) }
    }).observe(main, { childList: true })
  }
  function empezar() { construir(); vigilar() }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', empezar)
  else empezar()
  window.tkPestanas = construir
  window.tkPestanasQuitar = function () { deshacer(); var p = piePrincipal(); if (p) p.classList.remove('creditos') }
})()
