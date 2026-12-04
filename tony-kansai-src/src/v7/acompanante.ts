// «Meet & Ride»: acompañante aeropuerto ⇄ hotel en transporte público (4-12-2026).
// FUENTE ÚNICA de rutas y precios. La leen scripts/acompanante.mjs (las páginas), las guías
// de transporte (datosGuias.ts) y las herramientas (scripts/herramientas-viaje.mjs).
// Al cambiar un precio aquí, revisar también la línea «Meet & Ride» de public/llms.txt y la
// tarjeta «desde 8.000 ¥» de scripts/partners-dmc.mjs (escritas a mano).
export const RUTAS_ACOMPANANTE = {
  es: '/es/acompanante-aeropuerto-hotel-japon/',
  en: '/en/airport-to-hotel-escort-japan/',
  ar: '/ar/airport-to-hotel-escort-japan/',
  fr: '/fr/accompagnateur-aeroport-hotel-japon/',
  ru: '/ru/soprovozhdenie-aeroport-otel-yaponiya/',
  tr: '/tr/havalimani-otel-refakatci-japonya/',
}

/** Por grupo de 1 a 6 personas con un acompañante, en yenes. */
export const TARIFAS = [
  { id: 'MR-01', zona: 'kansai', yenes: 8000 },   // estación ⇄ hotel, misma ciudad
  { id: 'MR-02', zona: 'kansai', yenes: 12000 },  // Itami / Kobe (aeropuertos) ⇄ hotel
  { id: 'MR-03', zona: 'kansai', yenes: 12000 },  // hotel ⇄ hotel entre ciudades
  { id: 'MR-04', zona: 'kansai', yenes: 14000 },  // KIX ⇄ Osaka
  { id: 'MR-05', zona: 'kansai', yenes: 18000 },  // KIX ⇄ Kioto / Nara / Kobe
  { id: 'MR-06', zona: 'tokio', yenes: 14000 },   // Haneda ⇄ Tokio centro
  { id: 'MR-07', zona: 'tokio', yenes: 18000 },   // Narita ⇄ Tokio centro
]
export const precioTrayecto = (id: string) => TARIFAS.find((x) => x.id === id)!.yenes
export const DESDE = Math.min(...TARIFAS.map((x) => x.yenes))
export const NOCHE = 3000         // recogida entre las 22:00 y las 6:00
export const ESPERA_MIN = 90      // minutos de espera incluidos desde el aterrizaje
export const ESPERA_EXTRA = 2000  // por cada 30 min más
export const MAX = 6
export const DTO_IDA_VUELTA = 2000  // dos trayectos del mismo viaje
export const DTO_PASE = 5000        // tres trayectos: llegada, cambio de ciudad y salida
export const PRIMERA_HORA = 5000    // una hora más tras el check-in (cajero, SIM, konbini, metro)

const miles = (n: number, sep: string) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep)
/** 8.000 ¥ en español; ¥8,000 en los demás idiomas. */
export const yenAcompanante = (n: number, lang: string) => (lang === 'es' ? `${miles(n, '.')} ¥` : `¥${miles(n, ',')}`)
