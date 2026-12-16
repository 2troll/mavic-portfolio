// Fuente MSDF ampliada para la escena 3D igloo (copia autorizada, adaptada a Shuhei).
// El atlas original (IBM Plex Mono Medium) solo trae ~100 glifos ASCII. Aquí se genera
// IBMPlexMono-Medium-ext.{json,-datatexture.ktx2} (SDF replicado en RGB: el MSDF sin corregir da bloques al filtrar) con: latín con tildes (IBM Plex Mono, OFL) +
// kana, signos CJK y los kanji usados en los textos (Noto Sans JP peso 500, OFL).
//
// 1) Como módulo:  import { FUENTE } from './shuhei-igloo-fuente.mjs'
//    for (const [a,b] of FUENTE.reemplazos) src = src.split(a).join(b)          // TODOS los idiomas
//    for (const [a,b] of FUENTE.reemplazosJa) src = src.split(a).join(b)        // solo App3D-ja.js
//    (se aplica sobre el bundle App3D-*.js; son `split/join`, es decir replaceAll)
// 2) Como CLI (regenera el atlas; repetir cuando cambien los textos con kanji nuevos):
//    node scripts/shuhei-igloo-fuente.mjs [archivos-de-texto-extra...]
//    Requiere: brew install msdf-atlas-gen, node >= 22 (zlib.zstd), python3, npm. Todo lo demás va a ~/.cache.
// Un kanji que no esté en el atlas se dibuja como el glifo "placeholder" (el worker avisa en consola).

import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, copyFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { zstdCompressSync, constants as Z } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import os from 'node:os'

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const RAIZ = path.resolve(AQUI, '..')
const FONTS = path.join(RAIZ, 'public/shuhei/igloo/assets/fonts')
const ORIGINAL_KTX2 = path.join(FONTS, 'IBMPlexMono-Medium-datatexture.ktx2')
const NOMBRE = 'IBMPlexMono-Medium-ext'

// ---- Cambio de código para el bundle ----
// Todas las apariciones de "IBMPlexMono-Medium" (opción font:"…" y ruta ../fonts/…-datatexture.ktx2)
// pasan a "IBMPlexMono-Medium-ext": el cargador pide `${font}.json` y `../fonts/${font}-datatexture.ktx2`.
// OJO: el json se resuelve relativo a la carpeta fonts, igual que el original.
export const FUENTE = {
  reemplazos: [['IBMPlexMono-Medium', NOMBRE]],
  // El worker solo parte líneas en espacios; el japonés no los tiene y se saldría del ancho.
  // wordBreak:true parte por carácter (solo para el bundle ja; en es/fr cortaría palabras).
  reemplazosJa: [[`font:"${NOMBRE}",`, `font:"${NOMBRE}",wordBreak:!0,`]],
}

// ---- Generación ----
function sh(cmd, args, opt = {}) {
  return execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'inherit'], ...opt }).toString()
}

function generar(extras) {
  const W = path.join(os.homedir(), '.cache/shuhei-igloo-fuente')
  mkdirSync(W, { recursive: true })
  const py = path.join(W, 'venv/bin/python')
  if (!existsSync(py)) {
    sh('python3', ['-m', 'venv', path.join(W, 'venv')])
    sh(path.join(W, 'venv/bin/pip'), ['-q', 'install', 'fonttools', 'brotli'])
  }
  // Fuentes TTF: Plex desde npm (@ibm/plex-mono), Noto Sans JP variable -> instancia wght=500
  if (!existsSync(path.join(W, 'plex.ttf'))) {
    sh('npm', ['pack', '@ibm/plex-mono@2.5.0', '--silent'], { cwd: W })
    sh('tar', ['xzf', 'ibm-plex-mono-2.5.0.tgz', '--strip-components=1'], { cwd: W })
  }
  const plexW2 = path.join(W, 'fonts/complete/woff2/IBMPlexMono-Medium.woff2')
  if (!existsSync(path.join(W, 'plex.ttf'))) {
    sh(py, ['-c', `from fontTools.ttLib import TTFont;f=TTFont('${plexW2}');f.flavor=None;f.save('${path.join(W, 'plex.ttf')}')`])
  }
  if (!existsSync(path.join(W, 'noto.ttf'))) {
    const vf = path.join(W, 'NotoSansJP-VF.ttf')
    const local = '/Library/Fonts/NotoSansJP-VariableFont_wght.ttf'
    if (existsSync(local)) copyFileSync(local, vf)
    else sh('curl', ['-sL', '-o', vf, 'https://github.com/google/fonts/raw/main/ofl/notosansjp/NotoSansJP%5Bwght%5D.ttf'])
    sh(py, ['-c', `from fontTools.ttLib import TTFont;from fontTools.varLib import instancer;f=TTFont('${vf}');instancer.instantiateVariableFont(f,{'wght':500},inplace=True);f.save('${path.join(W, 'noto.ttf')}')`])
  }

  // Charsets: latín (si Plex lo tiene) + japonés (kana, signos, kanji de los textos)
  const textos = readdirSync(AQUI).filter(f => /^shuhei-.*\.mjs$/.test(f)).map(f => path.join(AQUI, f))
  const dirJa = path.join(RAIZ, 'public/shuhei/ja')
  const walk = d => !existsSync(d) ? [] : readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : /\.html$/.test(e.name) ? [path.join(d, e.name)] : [])
  const corpus = [...textos, ...walk(dirJa), ...extras].map(f => readFileSync(f, 'utf8')).join('')
  const kanji = [...new Set([...corpus].filter(c => /[一-鿿]/.test(c)).map(c => c.codePointAt(0)))].sort((a, b) => a - b)
  const lat = []
  for (const r of [[0x20, 0x24f], [0x2010, 0x2026], [0x2030, 0x2030], [0x2039, 0x203a], [0x20ac, 0x20ac], [0x2122, 0x2122], [0x2022, 0x2022], [0x2190, 0x2193]]) for (let c = r[0]; c <= r[1]; c++) lat.push(c)
  const jp = [...Array(0x100).keys()].map(i => 0x3000 + i).concat([...Array(0x5e).keys()].map(i => 0xff01 + i), [0xff65], kanji)
  const cs = l => l.map(c => '0x' + c.toString(16)).join(', ')
  // Se filtran los que la fuente no tiene (msdf-atlas-gen ya los ignora y los cuenta en el log)
  writeFileSync(path.join(W, 'lat.cs'), cs(lat))
  writeFileSync(path.join(W, 'jp.cs'), cs(jp))

  const atlas = (font, charset, tag) => {
    sh('msdf-atlas-gen', ['-font', path.join(W, font), '-charset', path.join(W, charset), '-type', 'sdf', '-format', 'rgba',
      '-imageout', path.join(W, tag + '.rgba'), '-json', path.join(W, tag + '.json'), '-size', '42', '-pxrange', '4',
      '-yorigin', 'bottom', '-uniformgrid', '-uniformcell', '64', '64', '-uniformcols', '32', '-uniformorigin', 'on'])
    return { json: JSON.parse(readFileSync(path.join(W, tag + '.json'), 'utf8')), rgba: readFileSync(path.join(W, tag + '.rgba')) }
  }
  const L = atlas('plex.ttf', 'lat.cs', 'l')
  const J = atlas('noto.ttf', 'jp.cs', 'j')
  const ancho = L.json.atlas.width
  const hL = L.json.atlas.height, hJ = J.json.atlas.height
  const alto = hL + hJ

  // Pixels: el KTX2 original va de ABAJO a ARRIBA (fila 0 = y 0 del atlas con yOrigin bottom) y con alfa 0.
  // msdf-atlas-gen -format rgba escribe de arriba a abajo (cabecera de 12 bytes) -> se voltea cada bloque.
  const out = Buffer.alloc(ancho * alto * 4)
  const poner = (src, h, y0) => {
    for (let s = 0; s < h; s++) {
      const dst = (y0 + (h - 1 - s)) * ancho * 4
      for (let x = 0; x < ancho; x++) {
        const i = 12 + (s * ancho + x) * 4
        out[dst + x * 4] = src[i]; out[dst + x * 4 + 1] = src[i + 1]; out[dst + x * 4 + 2] = src[i + 2]; out[dst + x * 4 + 3] = 0
      }
    }
  }
  poner(J.rgba, hJ, 0)      // japonés abajo (y 0..hJ)
  poner(L.rgba, hL, hJ)     // latín encima (y hJ..alto)

  // JSON: métricas de Plex, glifos latinos desplazados hJ, glifos japoneses tal cual (sin pisar a Plex)
  const glyphs = []
  const vistos = new Set()
  for (const g of L.json.glyphs) {
    if (g.atlasBounds) { g.atlasBounds.bottom += hJ; g.atlasBounds.top += hJ }
    glyphs.push(g); vistos.add(g.unicode)
  }
  for (const g of J.json.glyphs) if (!vistos.has(g.unicode)) glyphs.push(g)
  const json = {
    atlas: { ...L.json.atlas, width: ancho, height: alto, grid: { cellWidth: 64, cellHeight: 64, columns: 32, rows: alto / 64, originX: L.json.atlas.grid.originX, originY: L.json.atlas.grid.originY } },
    metrics: L.json.metrics, glyphs, kerning: [],
  }
  writeFileSync(path.join(FONTS, NOMBRE + '.json'), JSON.stringify(json))

  // KTX2: cabecera, índice, DFD y KVD copiados del original (RGBA8 UNORM, zstd, 1 nivel); se parchean tamaños.
  const o = readFileSync(ORIGINAL_KTX2)
  const head = Buffer.from(o.subarray(0, 220))
  head.writeUInt32LE(ancho, 20); head.writeUInt32LE(alto, 24)
  const comp = zstdCompressSync(out, { params: { [Z.ZSTD_c_compressionLevel]: 19 } })
  head.writeBigUInt64LE(220n, 80); head.writeBigUInt64LE(BigInt(comp.length), 88); head.writeBigUInt64LE(BigInt(out.length), 96)
  writeFileSync(path.join(FONTS, NOMBRE + '-datatexture.ktx2'), Buffer.concat([head, comp]))
  console.log(`OK ${NOMBRE}: ${ancho}x${alto}, ${glyphs.length} glifos (${kanji.length} kanji), ktx2 ${(comp.length / 1e6).toFixed(2)} MB`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) generar(process.argv.slice(2))
