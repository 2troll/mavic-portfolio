// Viaje por las estaciones: three.js (nieve) + scroll → altitud y sellos. Sin dependencias propias.
import * as THREE from '/v7/lib/three.module.min.js';
const $ = (s, r = document) => r.querySelector(s);
const pista = $('#ruta .pista'), escena = $('#ruta .escena');
if (pista && escena) {
  const ST = JSON.parse($('#st-data').textContent);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-viaje');
  const alt = $('.alt b'), card = $('.card'), sello = $('.sello'), fila = $('.sellos');
  const cH = $('.card h3'), cK = $('.card .k'), cJ = $('.card .ja'), cP = $('.card p:last-child');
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
  // Sello de hierro (kongō-zue): doble aro, nombre en kanji, altitud; el filtro lo «quema» con bordes irregulares.
  function marca(s, i) {
    const ja = s.ja, fs = ja.length > 6 ? 24 : ja.length > 4 ? 32 : 42, id = 'r' + i;
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${s.n} ${s.a} m"><defs><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${i + 3}"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>
<path id="a${id}" d="M30 100a70 70 0 0 1 140 0"/><path id="b${id}" d="M22 100a78 78 0 0 0 156 0"/></defs>
<g filter="url(#${id})" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="94" stroke-width="5"/><circle cx="100" cy="100" r="84" stroke-width="1.6"/><circle cx="100" cy="100" r="50" stroke-width="1.6" stroke-dasharray="3 5"/></g>
<g filter="url(#${id})" fill="currentColor"><text font-size="15" letter-spacing="4" text-anchor="middle" font-weight="400"><textPath href="#a${id}" startOffset="50%">吉田口 · YOSHIDA</textPath></text>
<text font-size="${fs}" text-anchor="middle" x="100" y="${100 + fs * .36}" font-weight="400">${ja}</text>
<text font-size="17" letter-spacing="3" text-anchor="middle" font-weight="400"><textPath href="#b${id}" startOffset="50%" side="right">${s.a.toLocaleString('en')} m</textPath></text></g></svg>`;
  }
  function pon(i) {
    if (i === activa) return; activa = i; const s = ST[i];
    cK.textContent = s.k; cH.textContent = s.n; cJ.textContent = s.ja; cP.textContent = s.t;
    sello.innerHTML = marca(s, i); cabana(i);
    for (const el of [card, sello]) { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); }
    sello.style.setProperty('--rot', ((i * 37) % 17 - 8) + 'deg');
    fila.querySelectorAll('span').forEach((e, j) => e.classList.toggle('on', j <= i));
  }
  // --- nieve (three.js) ---
  const cv = $('canvas', escena);
  let ren = null;
  try { ren = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: false }); } catch (e) { ren = null; }
  let nieve, cam, sc, N = 1600, casa = null, pop = 1, lado = 1.0, yy = 0, esc = 1.5;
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
    sc.add(new THREE.AmbientLight(0x8fa0c8, .9)); const sol = new THREE.DirectionalLight(0xffd7a8, 2.4); sol.position.set(-4, 6, 8); sc.add(sol);
    const ajusta = () => { const w = escena.clientWidth, h = escena.clientHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const m = w < 760; lado = m ? -1.6 : Math.min(1.0, w / h * .6); yy = m ? 1.7 : 0; esc = m ? .9 : 1.5; };
    addEventListener('resize', ajusta); ajusta();
  }
  // Cabaña de baja poligonación, distinta en cada estación (semilla = índice); bastón con marcas, ventana encendida.
  function cabana(i) {
    if (!ren) return; if (casa) { sc.remove(casa); casa.traverse(o => { o.geometry && o.geometry.dispose(); }); }
    const R = k => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
    const g = new THREE.Group(), M = (c, e) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, flatShading: true, emissive: e || 0 });
    const w = 1.7 + R(1) * 1.3 + (i === 0 ? 1 : 0), h = .9 + R(2) * .6, d = 1.3 + R(3) * .8;
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(0x4a3a30)); cuerpo.position.y = h / 2; g.add(cuerpo);
    const tr = new THREE.Shape(); tr.moveTo(-w / 2 - .18, 0); tr.lineTo(w / 2 + .18, 0); tr.lineTo(0, .5 + R(4) * .6); tr.closePath();
    const tejado = new THREE.Mesh(new THREE.ExtrudeGeometry(tr, { depth: d + .3, bevelEnabled: false }), M([0x8c2f24, 0x5d6670, 0x2f4a5c, 0x6b4a2a][Math.floor(R(5) * 4)]));
    tejado.position.set(0, h, -d / 2 - .15); g.add(tejado);
    const luz = new THREE.Mesh(new THREE.BoxGeometry(.38, .3, .05), new THREE.MeshBasicMaterial({ color: 0xffc27a })); luz.position.set(-w / 4, h * .6, d / 2 + .03); g.add(luz);
    const puerta = new THREE.Mesh(new THREE.BoxGeometry(.4, h * .65, .05), M(0x241a14)); puerta.position.set(w / 4, h * .33, d / 2 + .03); g.add(puerta);
    const baston = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 2.1, 6), M(0xd9c9a3)); baston.position.set(w / 2 + .45, 1, d / 2); baston.rotation.z = -.12; g.add(baston);
    for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.052, .052, .05, 6), M(0x111111)); b.position.set(w / 2 + .45 - (k * .03), .5 + k * .28, d / 2); b.rotation.z = -.12; g.add(b); }
    const torii = () => { const t = new THREE.Group(), r = M(0xc0392b); for (const x of [-.7, .7]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 1.7, 8), r); p.position.set(x, .85, 0); t.add(p); } const a = new THREE.Mesh(new THREE.BoxGeometry(1.9, .1, .12), r); a.position.y = 1.7; t.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, .07, .1), r); b.position.y = 1.45; t.add(b); return t; };
    if (i === 6 || i === 15) { const t = torii(); t.position.set(-w / 2 - 1.2, 0, 0.6); g.add(t); }
    if (i === 16) { cuerpo.visible = tejado.visible = luz.visible = puerta.visible = false; for (let k = 0; k < 7; k++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.3 + R(k) * .3), M(0x4d4a47)); r.position.set((k % 3 - 1) * .55, .25 + (k > 3 ? .5 : 0), (k % 2) * .3); g.add(r); } const pl = new THREE.Mesh(new THREE.BoxGeometry(.12, 2.4, .12), M(0xd9c9a3)); pl.position.set(0, 1.6, 0); g.add(pl); const bn = new THREE.Mesh(new THREE.BoxGeometry(.9, .5, .02), M(0xe2452f)); bn.position.set(.5, 2.45, 0); g.add(bn); }
    g.position.set(lado, yy - 1.2, 0); g.rotation.y = -.5; casa = g; pop = 0; sc.add(g);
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
    p.needsUpdate = true;
    if (casa) { pop = Math.min(1, pop + .045); const e = 1 - Math.pow(1 - pop, 3), k = esc * (.5 + .5 * e); casa.scale.setScalar(k); casa.position.set(lado, yy - 1.2 + (1 - e) * -1.5, 0); casa.rotation.y = -.5 + Math.sin(ts / 2600) * .35 + prog * 3; }
    ren.render(sc, cam);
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
