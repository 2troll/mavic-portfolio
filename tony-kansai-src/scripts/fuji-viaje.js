// Viaje por las estaciones: three.js (nieve) + scroll → altitud y sellos. Sin dependencias propias.
import * as THREE from '/v7/lib/three.module.min.js';
const $ = (s, r = document) => r.querySelector(s);
const pista = $('#ruta .pista'), escena = $('#ruta .escena');
if (pista && escena) {
  const ST = JSON.parse($('#st-data').textContent);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-viaje');
  const alt = $('.alt b'), card = $('.card'), sello = $('.sello'), fila = $('.sellos');
  const cH = $('.card h3'), cK = $('.card .k'), cJ = $('.card .ja'), cP = $('.card p:last-child'), sA = $('.sello b'), sN = $('.sello i');
  fila.innerHTML = ST.map((_, i) => `<span data-i="${i}">${i + 1}</span>`).join('');
  let activa = -1, prog = 0, prev = 0, vel = 0;
  const colores = [[0xf0a36a, 0x2a2233], [0x1a2342, 0x07080f], [0x05060c, 0x05060c], [0x4a2f55, 0xe88a6a]]; // atardecer → noche → noche cerrada → amanecer
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (c1, c2, t) => new THREE.Color(c1).lerp(new THREE.Color(c2), t);
  function fondo(p) {
    const seg = p < .4 ? [0, 1, p / .4] : p < .8 ? [1, 2, (p - .4) / .4] : [2, 3, (p - .8) / .2];
    const a = mix(colores[seg[0]][0], colores[seg[1]][0], seg[2]), b = mix(colores[seg[0]][1], colores[seg[1]][1], seg[2]);
    escena.style.background = `linear-gradient(#${a.getHexString()},#${b.getHexString()})`;
  }
  function pon(i) {
    if (i === activa) return; activa = i; const s = ST[i];
    cK.textContent = s.k; cH.textContent = s.n; cJ.textContent = s.ja; cP.textContent = s.t;
    sA.textContent = s.a.toLocaleString(document.documentElement.lang === 'ar' ? 'ar' : 'en'); sN.textContent = s.n;
    for (const el of [card, sello]) { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); }
    sello.style.setProperty('--rot', ((i * 37) % 17 - 8) + 'deg');
    fila.querySelectorAll('span').forEach((e, j) => e.classList.toggle('on', j <= i));
  }
  // --- nieve (three.js) ---
  const cv = $('canvas', escena);
  let ren = null;
  try { ren = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: false }); } catch (e) { ren = null; }
  let nieve, cam, sc, N = 1600;
  if (ren) {
    ren.setPixelRatio(Math.min(devicePixelRatio, 2));
    sc = new THREE.Scene(); cam = new THREE.PerspectiveCamera(60, 1, .1, 100); cam.position.z = 12;
    const pos = new Float32Array(N * 3), tam = new Float32Array(N);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * 40; pos[i * 3 + 1] = (Math.random() - .5) * 26; pos[i * 3 + 2] = (Math.random() - .5) * 30; tam[i] = .5 + Math.random() * 2.2; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('t', new THREE.BufferAttribute(tam, 1));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { px: { value: ren.getPixelRatio() } },
      vertexShader: 'attribute float t;uniform float px;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=t*px*38./-v.z;a=clamp(1.-(-v.z-4.)/30.,.1,.9);}',
      fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(1.,1.,1.,a*smoothstep(.5,.1,d));}' });
    nieve = new THREE.Points(g, m); sc.add(nieve);
    const ajusta = () => { const w = escena.clientWidth, h = escena.clientHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    addEventListener('resize', ajusta); ajusta();
  }
  function medir() {
    const r = pista.getBoundingClientRect(), total = r.height - innerHeight;
    prog = Math.min(1, Math.max(0, -r.top / total));
    const f = prog * (ST.length - 1), i = Math.floor(f), t = f - i, j = Math.min(i + 1, ST.length - 1);
    alt.textContent = Math.round(lerp(ST[i].a, ST[j].a, t)).toLocaleString(document.documentElement.lang === 'ar' ? 'ar' : 'en');
    pon(Math.round(f)); fondo(prog);
    escena.style.setProperty('--p', prog);
  }
  addEventListener('scroll', medir, { passive: true }); medir();
  let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(escena);
  function tick(ts) {
    requestAnimationFrame(tick); if (!vis || !ren || reduce) return;
    vel = lerp(vel, (prog - prev) * 400, .1); prev = prog;
    const p = nieve.geometry.attributes.position, a = p.array;
    for (let i = 0; i < N; i++) { a[i * 3 + 1] -= .012 + .006 * (i % 5) - vel * .05; a[i * 3] += Math.sin(ts / 1500 + i) * .004 + .006 * prog; if (a[i * 3 + 1] < -13) a[i * 3 + 1] = 13; if (a[i * 3 + 1] > 13) a[i * 3 + 1] = -13; }
    p.needsUpdate = true; ren.render(sc, cam);
  }
  requestAnimationFrame(tick);
}
// --- «Mantén pulsado»: anillo que se llena y sube al recorrido ---
const h = $('.mantener');
if (h) {
  const c = $('circle.r', h), L = 2 * Math.PI * 54; c.style.strokeDasharray = L; c.style.strokeDashoffset = L;
  let t0 = 0, raf = 0;
  const ir = () => { document.getElementById('ruta').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const paso = ts => { const k = Math.min(1, (ts - t0) / 1100); c.style.strokeDashoffset = L * (1 - k); if (k >= 1) { fin(); ir(); } else raf = requestAnimationFrame(paso); };
  const ini = e => { e.preventDefault(); t0 = performance.now(); raf = requestAnimationFrame(paso); };
  const fin = () => { cancelAnimationFrame(raf); c.style.strokeDashoffset = L; };
  h.addEventListener('pointerdown', ini); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => h.addEventListener(ev, fin));
  h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
}
