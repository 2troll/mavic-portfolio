// Ambiente sonoro opcional de la página de Josef. SIN música ni melodías: solo naturaleza hecha por código
// (viento, agua y gotas) con Web Audio. Empieza APAGADO (el navegador exige un gesto) y se activa con el botón.
// Sigue a la historia: un «whoosh» cuando la koi ataca, silencio dentro de la boca y un brillo suave con la luz.
const boton = document.querySelector('[data-sonido]')
const AC = window.AudioContext || window.webkitAudioContext
if (!boton || !AC) boton?.remove()
else {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
  let ctx = null, maestro = null, vientoGain = null, filtroViento = null, envio = null, activo = false, temporizador = 0, ritmo = 1
  const CAPITULOS = { freq: [520, 360, 780, 440, 620], q: [0.6, 0.5, 0.9, 0.6, 0.7], ritmo: [1, 0.75, 1.6, 1, 0.65], fuerza: [1, 1.1, 0.8, 1, 1.2] }
  const hecho = { ataque: false, oscuro: false, luz: false }

  // ruido rosa (más cálido que el blanco): 4 s en bucle
  const ruidoRosa = (c) => {
    const buf = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = buf.getChannelData(0)
    let b0 = 0, b1 = 0, b2 = 0
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11 }
    return buf
  }
  const preparar = () => {
    ctx = new AC()
    maestro = ctx.createGain(); maestro.gain.value = 0; maestro.connect(ctx.destination)
    // eco suave (como un patio): retardo con realimentación y filtro
    const eco = ctx.createDelay(1.5); eco.delayTime.value = 0.37
    const fb = ctx.createGain(); fb.gain.value = 0.36
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200
    envio = ctx.createGain(); envio.gain.value = 0.3
    envio.connect(eco); eco.connect(lp); lp.connect(fb); fb.connect(eco); lp.connect(maestro)
    // viento: ruido filtrado cuyo volumen y color respiran despacio
    const fuente = ctx.createBufferSource(); fuente.buffer = ruidoRosa(ctx); fuente.loop = true
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = 0.6
    filtroViento = bp
    vientoGain = ctx.createGain(); vientoGain.gain.value = 0.05
    fuente.connect(bp); bp.connect(vientoGain); vientoGain.connect(maestro)
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07
    const prof = ctx.createGain(); prof.gain.value = 0.022; lfo.connect(prof); prof.connect(vientoGain.gain)
    const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.045
    const prof2 = ctx.createGain(); prof2.gain.value = 190; lfo2.connect(prof2); prof2.connect(bp.frequency)
    fuente.start(); lfo.start(); lfo2.start()
  }

  const gota = (fuerza = 1) => {
    const t = ctx.currentTime, f = 650 + Math.random() * 950
    const o = ctx.createOscillator(); o.type = 'sine'
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.8, t + 0.09)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.045 * fuerza, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32)
    o.connect(g); g.connect(maestro); g.connect(envio); o.start(t); o.stop(t + 0.4)
  }
  const soplo = (dur, desde, hasta, vol, q = 1.2) => {            // ráfaga de ruido con filtro que barre
    const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = ruidoRosa(ctx)
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q
    bp.frequency.setValueAtTime(desde, t); bp.frequency.exponentialRampToValueAtTime(hasta, t + dur)
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.45); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    s.connect(bp); bp.connect(g); g.connect(maestro); g.connect(envio); s.start(t); s.stop(t + dur + 0.1)
  }
  const grave = (vol, dur) => {                                    // un latido grave y suave (sin altura musical)
    const t = ctx.currentTime, o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 52
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g); g.connect(maestro); o.start(t); o.stop(t + dur + 0.1)
  }

  const siguienteGota = () => {
    clearTimeout(temporizador)
    if (!activo) return
    if (!document.hidden && (window.josefEstado?.fin ?? 0) < 0.45) gota(0.6 + Math.random() * 0.7)
    temporizador = setTimeout(siguienteGota, (1300 + Math.random() * 2800) / ritmo)
  }

  // la historia manda: viento según el capítulo y efectos en el desenlace
  const bucle = () => {
    requestAnimationFrame(bucle)
    if (!ctx || !activo) return
    const fin = window.josefEstado?.fin ?? 0
    // carácter por capítulo (portada, idiomas, lugares, el día, reserva): color del viento, fuerza y ritmo de las gotas
    const pos = (window.josefEstado?.prog ?? 0) * (CAPITULOS.freq.length - 1), i = Math.min(CAPITULOS.freq.length - 2, Math.floor(pos)), f = pos - i
    const mezcla = (arr) => arr[i] + (arr[i + 1] - arr[i]) * f
    filtroViento.frequency.setTargetAtTime(mezcla(CAPITULOS.freq), ctx.currentTime, 0.8)
    filtroViento.Q.setTargetAtTime(mezcla(CAPITULOS.q), ctx.currentTime, 0.8)
    ritmo = mezcla(CAPITULOS.ritmo)
    const viento = (0.05 * mezcla(CAPITULOS.fuerza)) * (1 - clamp(fin / 0.3)) + 0.012
    vientoGain.gain.setTargetAtTime(viento, ctx.currentTime, 0.4)
    if (fin > 0.12 && !hecho.ataque) { hecho.ataque = true; soplo(1.9, 260, 3200, 0.2, 0.9); grave(0.16, 2.2) }
    if (fin > 0.5 && !hecho.oscuro) { hecho.oscuro = true; maestro.gain.setTargetAtTime(0.25, ctx.currentTime, 0.2) }   // dentro de la boca: casi silencio
    if (fin > 0.62 && !hecho.luz) { hecho.luz = true; maestro.gain.setTargetAtTime(0.9, ctx.currentTime, 0.5); soplo(2.6, 900, 6000, 0.09, 0.5); grave(0.1, 3) }
    if (fin < 0.05) { hecho.ataque = hecho.oscuro = hecho.luz = false; if (maestro.gain.value < 0.8) maestro.gain.setTargetAtTime(0.9, ctx.currentTime, 0.3) }
  }
  requestAnimationFrame(bucle)

  addEventListener('josef:koi', () => { if (!activo || !ctx) return; soplo(0.45, 500, 2600, 0.12, 1.4); [0, 90, 190].forEach((ms) => setTimeout(() => activo && gota(1.1), ms)) })
  // al pasar el ratón por encima de la koi: un chapoteo muy suave (como mucho uno cada 2,5 s)
  let ultimoChapoteo = 0, estabaEncima = false
  new MutationObserver(() => {
    const encima = document.documentElement.classList.contains('koi-hover')
    if (encima && !estabaEncima && activo && ctx && performance.now() - ultimoChapoteo > 2500) {
      ultimoChapoteo = performance.now(); soplo(0.28, 700, 2200, 0.06, 1.6); setTimeout(() => activo && gota(0.9), 70)
    }
    estabaEncima = encima
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (activo) ctx.resume() })

  boton.addEventListener('click', async () => {
    if (!ctx) preparar()
    activo = !activo
    if (activo) { await ctx.resume(); maestro.gain.setTargetAtTime(0.9, ctx.currentTime, 0.5); gota(1); siguienteGota() }
    else { maestro.gain.setTargetAtTime(0, ctx.currentTime, 0.25); clearTimeout(temporizador) }
    boton.setAttribute('aria-pressed', String(activo))
    boton.textContent = activo ? boton.dataset.on : boton.dataset.off
  })
}
