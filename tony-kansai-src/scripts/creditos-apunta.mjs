// Los generadores apuntan aquí las fotos propias de cada página; scripts/creditos.mjs las junta en una sola.
import { appendFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
export const LISTA = join(dirname(fileURLToPath(import.meta.url)), '../node_modules/.cache/creditos-fotos.jsonl')
export function apuntaCreditos(lang, html) {
  mkdirSync(dirname(LISTA), { recursive: true })
  appendFileSync(LISTA, JSON.stringify({ lang, html }) + '\n')
}
