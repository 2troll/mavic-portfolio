// Botón del mundo para las páginas estáticas: mismo HTML que src/v7/Mundo.tsx y mismo CSS (mundo.css).
import { bandera, idiomasMundo, TXT_MUNDO } from '../src/v7/mundoDatos.ts'
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
// Guarda el idioma elegido (misma clave que SugerenciaIdioma.tsx) para que la portada no lo devuelva al del navegador.
const JS = `(()=>{var d=document.querySelector('.mundo');if(!d)return;document.addEventListener('click',function(e){if(!d.contains(e.target))d.open=false;var a=e.target.closest&&e.target.closest('.mundo a[hreflang]');if(a)try{localStorage.setItem('v7-idioma-elegido',a.getAttribute('hreflang'))}catch(x){}});document.addEventListener('keydown',function(e){if(e.key==='Escape')d.open=false})})()`
const img = (l, n = 24) => `<img src="${bandera(l)}" width="${n}" height="${n}" alt="">`
export function mundoHTML(lang, otras, actual = '') {
  const m = idiomasMundo(lang, otras), t = TXT_MUNDO[lang]
  return `<details class="mundo"><summary aria-label="${t.boton}">${img(lang, 28)}<svg class="mundo-flecha" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><nav aria-label="${t.boton}">`
    + `<a href="${esc(actual || '#')}" lang="${lang}" aria-current="true">${img(lang)}<span>${m.actual}</span></a>`
    + m.otras.map((o) => `<a href="${esc(o.ruta)}" lang="${o.lang}" hreflang="${o.lang}" dir="${o.lang === 'ar' ? 'rtl' : 'ltr'}">${img(o.lang)}<span>${esc(o.texto)}</span></a>`).join('')
    + `<a href="/international/"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><span>${t.mas}</span></a></nav></details><script>${JS}</script>`
}
