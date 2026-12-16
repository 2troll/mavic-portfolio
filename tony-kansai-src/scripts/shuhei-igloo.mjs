#!/usr/bin/env node
// Copia del sitio igloo.inc (con permiso de sus titulares) servida bajo /shuhei/igloo/.
// Regla de Luigi: copiar la página real y cambiar SOLO textos/colores; ninguna escena 3D propia.
//
//   node scripts/shuhei-igloo.mjs        -> copia assets y genera index-<id>.js / App3D-<id>.js
//   import { fragmentoIgloo } from './shuhei-igloo.mjs'
//
// Los textos/colores vienen de scripts/shuhei-igloo-textos.mjs (TEXTOS = {root,ja,es,en,fr}).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..');
const MIRROR = path.join(os.homedir(), 'projects/shuhei-idiomas/igloo/mirror/assets');
const DEST = path.join(RAIZ, 'public/shuhei/igloo/assets');
const BASE = '/shuhei/igloo'; // prefijo público
export const IDS = ['root', 'ja', 'es', 'en', 'fr'];
// Sello de versión compartido entre el generador de assets y el de HTML (proceso distinto): se guarda en un archivo.
const STAMP_FILE = path.join(DEST, 'stamp.txt');
export const STAMP = process.argv[1] && process.argv[1].endsWith('shuhei-igloo.mjs')
  ? Date.now().toString(36)
  : (fs.existsSync(STAMP_FILE) ? fs.readFileSync(STAMP_FILE, 'utf8').trim() : '0');
const ORIG_INDEX = 'index-2e130bc1.js', ORIG_APP = 'App3D-d68cb154.js';
const WORKERS = ['audioworker-036a09db.js', 'bitmapworker-046527f8.js', 'exrworker-41cbee65.js', 'msdfworker-ac346fa7.js'];
const FUENTES = ['IBMPlexMono-Medium-1e253194.woff', 'IBMPlexMono-Medium-897c8c30.woff2', 'IBMPlexMono-Regular-419d45f6.woff', 'IBMPlexMono-Regular-d3034935.woff2'];

// Módulos extra opcionales (partículas de texto, fuente ampliada): aportan reemplazos sobre el bundle.
async function extra(nombre, clave) {
  try { return (await import(pathToFileURL(path.join(AQUI, nombre)).href))[clave] || null } catch { return null }
}

async function cargarTextos() {
  try {
    const T = (await import(pathToFileURL(path.join(AQUI, 'shuhei-igloo-textos.mjs')).href)).TEXTOS || {};
    const part = await extra('shuhei-igloo-particulas.mjs', 'PARTICULAS')
    const fuente = await extra('shuhei-igloo-fuente.mjs', 'FUENTE')
    for (const id of Object.keys(T)) {
      for (const m of [part, fuente]) if (m && m.reemplazos) T[id].reemplazos = [...T[id].reemplazos, ...m.reemplazos]
      if (id === 'ja' && fuente && fuente.reemplazosJa) T[id].reemplazos = [...T[id].reemplazos, ...fuente.reemplazosJa]
      if (part && part.script) fs.writeFileSync(path.join(DEST, `particulas-${id}.js`), part.script(id))
    }
    return T;
  } catch (e) {
    console.warn('AVISO: sin shuhei-igloo-textos.mjs (' + (e.code || e.message) + '); variantes idénticas al original.');
    return {};
  }
}

// Reescribe rutas del bundle original hacia /shuhei/igloo/ y apunta al par index/App3D de la variante.
function rutas(src, id) {
  let s = src;
  // Ruta base de la app: el punto de entrada llama a App3D sin relativePath -> origin/. Forzamos el prefijo.
  s = s.replace('relativePath:t==null?void 0:t.relativePath', `relativePath:"${BASE.slice(1)}"`);
  s = s.replace(/"\/assets\/(\w+worker-[0-9a-f]+\.js)"/g, `"${BASE}/assets/$1"`);
  s = s.replaceAll('https://www.igloo.inc/assets/', `${BASE}/assets/`);
  s = s.replaceAll('index-2e130bc1.js', `index-${id}.js`).replaceAll('App3D-d68cb154.js', `App3D-${id}.js?v=${STAMP}`).replaceAll(`./index-${id}.js`, `./index-${id}.js?v=${STAMP}`);
  return s;
}

function aplicar(src, pares, etiqueta, hallados) {
  let s = src;
  for (const [d, h] of pares || []) {
    if (s.includes(d)) { s = s.split(d).join(h); hallados.add(etiqueta + '\0' + d); }
  }
  return s;
}

export async function generar() {
  fs.mkdirSync(DEST, { recursive: true });
  for (const d of ['audio', 'fonts', 'geometries', 'images', 'libs'])
    fs.cpSync(path.join(MIRROR, d), path.join(DEST, d), { recursive: true });
  for (const w of WORKERS) fs.copyFileSync(path.join(MIRROR, w), path.join(DEST, w));
  const textos = await cargarTextos();
  const idx = fs.readFileSync(path.join(MIRROR, ORIG_INDEX), 'utf8');
  const app = fs.readFileSync(path.join(MIRROR, ORIG_APP), 'utf8');
  for (const id of IDS) {
    const t = textos[id] || { reemplazos: [], colores: [] };
    const hallados = new Set();
    const salida = {};
    for (const [nombre, src] of [['index', idx], ['App3D', app]]) {
      let s = aplicar(src, t.reemplazos, id, hallados);
      s = aplicar(s, t.colores, id, hallados);
      salida[nombre] = rutas(s, id);
    }
    for (const [d] of [...(t.reemplazos || []), ...(t.colores || [])])
      if (!hallados.has(id + '\0' + d)) console.warn(`AVISO [${id}]: no aparece en el bundle: ${JSON.stringify(d.slice(0, 70))}`);
    fs.writeFileSync(path.join(DEST, `index-${id}.js`), salida.index);
    fs.writeFileSync(path.join(DEST, `App3D-${id}.js`), salida.App3D);
  }
  fs.writeFileSync(STAMP_FILE, STAMP);
  return textos;
}

// HTML mínimo para insertar en cada página: el JS crea #app, el loader y sus estilos por sí solo.
// Va en <head> (el módulo es diferido, el body ya existe cuando se ejecuta).
export function fragmentoIgloo(id = 'root') {
  if (!IDS.includes(id)) throw new Error('id de idioma desconocido: ' + id);
  const a = `${BASE}/assets`;
  return `<link rel="modulepreload" crossorigin href="${a}/index-${id}.js?v=${STAMP}">
<link rel="modulepreload" crossorigin href="${a}/App3D-${id}.js?v=${STAMP}">
<script type="module" crossorigin src="${a}/index-${id}.js?v=${STAMP}"></script>
<script src="${a}/particulas-${id}.js?v=${STAMP}" defer></script>`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await generar();
  console.log('ok: variantes', IDS.join(', '));
}
