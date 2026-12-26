// Qué diseño lleva cada familia, con qué forma y con qué tono. Los tonos están medidos en sus
// propias páginas: aquí no se cambia la identidad de nadie, solo la composición.
const serif = '"Source Serif 4",Georgia,serif', geist = 'Geist,system-ui,-apple-system,"Segoe UI",sans-serif', sis = '-apple-system,system-ui,"SF Pro Text","PingFang SC","Noto Sans SC","Segoe UI",sans-serif'
const claro = { lin: 'rgba(30,30,40,.18)' }, oscuro = { lin: 'rgba(255,255,255,.2)' }
const negro = { bg: '#000', fg: '#fafafa', sup: '#121212', ac: '#fff', acf: '#000', ff: sis, fw: 600, ls: '-.035em', ...oscuro }
const papel = { bg: '#f3eee4', fg: '#1d1b18', sup: '#e8e0d1', ac: '#b8381f', acf: '#fff', ff: serif, fw: 600, ls: '-.01em', ...claro }
const rosa = { bg: '#fdeff2', fg: '#1e2a36', sup: '#fff', ac: '#2f6b4f', acf: '#fff', ff: serif, fw: 600, ls: '-.01em', ...claro }
const ruso = { bg: '#f3f1ec', fg: '#14213a', sup: '#e6e3da', ac: '#1478a8', acf: '#fff', ff: 'Unbounded,"Arial Black",sans-serif', fw: 700, lh: 1.14, k: 0.78, ...claro }
const P = { // firmas
  tony: { n: 'Tony Kansai Guide', s: 'ES · EN · AR' },
}
export const REEL = {
  // familia: { sel: portada, estilo, forma, tono, firma?, marca, pool }
  'zahra-madrid': { sel: 'main .hero', estilo: 'galeria', forma: 'redonda', pool: 'madrid', marca: 'Zahra', tono: { bg: '#fbf7f2', fg: '#1d1a17', sup: '#f0e6da', ac: '#b5442b', acf: '#fff', ff: '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif', fw: 700, ls: '-.01em', ...claro } },
  tiktok: { cab: 64, sel: 'main>.heroe', estilo: 'galeria', forma: 'recta', marca: 'TikTok', tono: { bg: '#0d0d12', fg: '#f7f5f2', sup: '#1d1d26', ac: '#fe2c55', acf: '#fff', ff: 'inherit', fw: 800, ls: '-.02em', ...oscuro } },
  familias: { sel: 'main>.hero', estilo: 'galeria', forma: 'cuadro', marca: 'Antonio', cab: 72, tono: { bg: '#141210', fg: '#efe7da', hc: '#ffd29d', sup: '#231f1a', ac: '#ff9a62', acf: '#141210', ff: '"Big Shoulders Stencil Display","Big Shoulders Display",Impact,sans-serif', fw: 800, tt: 'uppercase', lh: 0.95, ...oscuro } },
  destinos: { sel: 'main>.heroe', estilo: 'galeria', forma: 'redonda', pool: 'destinos', marca: 'Tony', tono: { ...rosa, sup: '#fbdfe6', ff: "Bungee,'Bricolage Grotesque',sans-serif", fw: 400, lh: 1.1, k: 0.82 } },
  usa: { fotos: ['osaka-dotonbori'], sel: 'main>.hero', estilo: 'galeria', forma: 'redonda', marca: 'Tony', tono: { ...negro, ac: '#8fc7ff', acf: '#000' } },

  turkce: { sel: 'main>.kahraman,main>.giris,.giris', estilo: 'escalera', forma: 'redonda', marca: 'Ferhat', firma: { img: '/tr/foto/ferhat-rehber', n: 'Ferhat', s: 'Türkçe rehber' }, tono: { bg: '#fdfcfa', fg: '#1b1f2a', sup: '#eef3f4', ac: '#0d6e6e', acf: '#fff', ff: "'Zen Old Mincho',Georgia,serif", fw: 600, ...claro }, tonoPortada: { ff: "Nabla,'Tilt Warp',serif", fw: 400, bg: '#17120e', fg: '#fbf3e4', sup: '#29201a', ac: '#ffc857', acf: '#17120e', ...oscuro } },
  otvety: { sel: 'main>.heroe', estilo: 'escalera', forma: 'recta', marca: 'Ларион', firma: { img: '/guides/guide-larion-3.webp', n: 'Ларион', s: 'RU · EN' }, tono: { ...ruso, ac: '#a8481f' } },
  'viaje-comodo': { fotos: ['nara-naramachi'], sel: 'main>.heroe', estilo: 'escalera', forma: 'redonda', marca: 'Tony', tono: papel },
  'guias-musulmanas': { sel: '.heroe', estilo: 'escalera', forma: 'redonda', marca: 'Halal', sinTemplos: true, tono: { bg: '#fdfcfa', fg: '#1e2a36', sup: '#eaf3ee', ac: '#2a7352', acf: '#fff', ff: '"Zen Old Mincho",Georgia,serif', fw: 500, ls: '-.01em', ...claro } },
  'acompanante-respuesta': { fotos: ['osaka-umeda', 'kobe-harbor', 'osaka-nakanoshima'], sel: '.mr-r-cab', estilo: 'escalera', forma: 'recta', marca: 'Meet & Ride', firma: { img: '/marcas/meet-and-ride.webp', n: 'Meet & Ride', s: 'KIX ⇄ HOTEL' }, tono: { bg: '#ffd400', fg: '#111418', sup: '#ffe35c', ac: '#111418', acf: '#ffd400', ff: '"Geist TK",system-ui,sans-serif', fw: 750, ls: '-.02em', ...claro } },
  acompanante: { sel: '.mr-portada', estilo: 'escalera', forma: 'recta', marca: 'Meet & Ride', firma: { img: '/marcas/meet-and-ride.webp', n: 'Meet & Ride', s: 'KIX ⇄ HOTEL' }, tono: { bg: '#fff', fg: '#111418', sup: '#f1f3f5', ac: '#ffd400', ct: '#111418', acf: '#111418', ff: '"Geist TK",system-ui,sans-serif', fw: 700, ls: '-.02em', ...claro } },
  canarias: { sel: '.heroe', estilo: 'escalera', forma: 'cuadro', pool: 'canarias', marca: 'Gran Canaria', tono: { bg: '#f6f3ec', fg: '#1e2a36', sup: '#e2edf1', ac: '#1e3a5f', acf: '#fff', ff: 'Georgia,"Times New Roman",serif', fw: 600, ...claro } },

  private: { sel: 'main>.kahraman,main>.baslangic', estilo: 'marco', forma: 'cuadro', marca: 'Mario', tono: { bg: '#0b0b1a', fg: '#f4f4ff', sup: '#17172e', ac: '#ffe14d', acf: '#0b0b1a', ff: '"Dela Gothic One","Arial Black",Impact,sans-serif', fw: 400, lh: 1.12, k: 0.86, ...oscuro } },
  kndr: { sel: 'main>.heroe,main>.hm', estilo: 'marco', forma: 'recta', marca: 'Макс', tono: ruso },
  empleo: { sel: 'main>.heroe', estilo: 'marco', forma: 'redonda', marca: 'Tony Kansai Guide', cab: 63, tono: { bg: '#141c2b', fg: '#f3f1ec', sup: '#1f2a3d', ac: '#c2462e', acf: '#fff', ff: 'Fraunces,Georgia,serif', fw: 500, ls: '-.01em', ...oscuro } },
  'manual-japon': { sel: 'main>.heroe', estilo: 'marco', forma: 'redonda', marca: 'Manual', pool: 'manual', tono: { bg: '#f5f6f2', fg: '#0a1512', sup: '#e3eae4', ac: '#ffc83d', acf: '#0a1512', ff: geist, fw: 700, ls: '-.03em', ...claro } },
  partners: { fotos: ['kobe-harbor'], sel: 'main>.hero', estilo: 'marco', forma: 'recta', marca: 'Hanma Travel Partners', tono: negro },
  'partners-gulf-vip': { fotos: ['osaka-umeda'], sel: 'main>.hero', estilo: 'marco', forma: 'redonda', marca: 'Hanma Travel Partners', sinTemplos: true, tono: { ...negro, ac: '#d9b36c', acf: '#000' } },

  herramientas: { fotos: ['osaka-dotonbori', 'kioto-nishiki', 'osaka-shinsekai', 'kioto-gion'], sel: 'main>.heroe', estilo: 'app', forma: 'redonda', marca: 'Kansai', tono: rosa },
  'herramientas-viaje': { fotos: ['osaka-nakanoshima', 'kobe-rokko'], sel: 'main>.heroe', estilo: 'app', forma: 'recta', marca: 'Kansai', tono: rosa },
  estudiantes: { sel: 'main>.heroe', estilo: 'app', forma: 'redonda', marca: 'Primeros días', pool: 'manual', tono: { ...papel, ac: '#23507a' } },
  precios: { sel: 'main>.heroe', estilo: 'app', forma: 'redonda', marca: 'Tony', tono: { bg: '#0e0b12', fg: '#f6e9f0', hc: '#ffe3f0', sup: '#1b1422', ac: '#ff5fa8', acf: '#0e0b12', ac2: '#7ad7ff', ff: '"Tilt Neon",Geist,sans-serif', fw: 400, ...oscuro } },
  asia: { sel: 'main>.hero', estilo: 'app', forma: 'redonda', marca: 'Tony Kansai Guide', tono: { ...negro, ac: '#ff6b57', acf: '#000' } },
  'partners-dmc': { fotos: ['himeji-castillo'], sel: 'main>.hero', estilo: 'app', forma: 'cuadro', marca: 'Hanma Travel Partners', tono: negro },
  'partners-muslimah': { fotos: ['nara-parque'], sel: 'main>.hero', estilo: 'escalera', forma: 'cuadro', marca: 'Hanma Travel Partners', sinTemplos: true, tono: { ...negro, ac: '#7fd1a8', acf: '#000' } },
}

// Fotos nuestras (con su crédito en src/v8/creditosZonas.json). t = templo o santuario.
const n = (es, en = es, ar = en, ru = en) => ({ es, en, ar, ru })
export const ZONAS = [
  ['osaka-castillo', n('Osaka', 'Osaka', 'أوساكا', 'Осака'), 'osaka'], ['kioto-kiyomizu', n('Kioto', 'Kyoto', 'كيوتو', 'Киото'), 'kyoto', 1], ['nara-parque', n('Nara', 'Nara', 'نارا', 'Нара'), 'nara'],
  ['kobe-harbor', n('Kobe', 'Kobe', 'كوبي', 'Кобе'), 'kobe'], ['himeji-castillo', n('Himeji', 'Himeji', 'هيميجي', 'Химэдзи'), 'himeji'], ['hiroshima-misen', n('Hiroshima', 'Hiroshima', 'هيروشيما', 'Хиросима'), 'hiroshima'], ['lejos-amanohashidate', n('Más lejos', 'Beyond', 'أبعد من كانساي', 'Дальше Кансая'), 'beyond'],
]
