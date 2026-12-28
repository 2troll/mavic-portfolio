/** Fecha de hoy en Japón, «AAAA-MM-DD». El HTML se genera cada día a las 00:05 JST y
 *  React exige que la primera pintada sea idéntica: si el texto depende del día, tiene
 *  que salir de aquí y no de la fecha local o UTC del visitante (errores 418/425). */
export function hoyJapon(): string {
  return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10)
}
