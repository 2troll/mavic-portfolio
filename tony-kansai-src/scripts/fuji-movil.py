#!/usr/bin/env python3
"""Adapta al teléfono el paquete compilado de la página del Fuji (creador: ½8 Journal).

Lee los dos archivos originales de public/v7/fuji-viaje/assets y escribe las copias «-movil»
que usa fuji-gen.py. Cada cambio debe encajar exactamente una vez: si no, se para.
fuji-gen.py lo ejecuta solo. Uso: python3 scripts/fuji-gen.py --publicar
"""
import pathlib, re

A = pathlib.Path(__file__).resolve().parent.parent / 'public/v7/fuji-viaje/assets'
js = (A / 'index.njk-AKgIp9hH.js').read_text(encoding='utf-8')


def cambia(viejo, nuevo):
    global js
    n = js.count(viejo)
    if n != 1:
        raise SystemExit(f'esperaba 1 y hay {n}: {viejo[:90]}')
    js = js.replace(viejo, nuevo)


# ── 1. El desplazamiento continuo del ordenador, también con el dedo
cambia('const Bn=()=>window.matchMedia("(hover: hover) and (pointer: fine)").matches,',
       'const Bn=()=>window.matchMedia("(hover: hover) and (pointer: fine)").matches,TACTIL=!Bn(),')
cambia('static init(e){return Bn()?new Nl(e):null}}',
       'static init(e){return window.__fuji=new Nl(e)}'
       # pos: dónde empieza cada estación · paso: un tramo arriba o abajo · ir: desplazamiento suave que el dedo interrumpe
       'pos(e){return O(this,Mn)[O(this,En).indexOf(e)]||0}'
       'paso(e){const t=Math.max(0,Math.min(O(this,En).length-1,O(this,Or)+e));this.ir((O(this,Mn)[t]||0)+(t?2:0))}'
       'ir(e){cancelAnimationFrame(this._a);const t=window.scrollY,n=performance.now(),r=matchMedia("(prefers-reduced-motion:reduce)").matches?1:900;'
       'if(!this._l){this._l=1;["touchstart","wheel","pointerdown"].forEach(a=>window.addEventListener(a,()=>cancelAnimationFrame(this._a),{passive:!0}))}'
       'const i=()=>{const a=Math.min(1,(performance.now()-n)/r),c=a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2;window.scrollTo(0,t+(e-t)*c);if(a<1)this._a=requestAnimationFrame(i)};i()}}')
cambia('ne(this,Sa,()=>{!Bn()||!O(this,Fs)', 'ne(this,Sa,()=>{!O(this,Fs)')
# tramos más cortos: con el dedo, una pantalla y media por estación en vez de ocho
cambia('Rf=2,Cf=10,Lf=8,If=1,Pf=.2;', 'Rf=TACTIL?1.4:2,Cf=TACTIL?1.5:10,Lf=TACTIL?1.4:8,If=1,Pf=.2;')
# margen al final: al esconderse la barra de Safari la ventana crece y sin él no se llega a la última parada
cambia('i=t+n;O(this,Vi).style.height', 'i=t+n*(TACTIL?1.35:1);O(this,Vi).style.height')
# la barra de Safari cambia el alto en pleno gesto: solo se recalcula si cambia el ancho (giro)
cambia('ne(this,Ea,()=>{if(!O(this,_i))return;',
       'ne(this,Ea,()=>{if(!O(this,_i)||TACTIL&&this._w===window.innerWidth)return;this._w=window.innerWidth;')
cambia('document.documentElement.classList.add("__journey-scroll"),Le(this,_i,!0),',
       'document.documentElement.classList.add("__journey-scroll"),this._w=window.innerWidth,Le(this,_i,!0),')
cambia('Bn()&&(window.addEventListener("journey-progress",h)', '(window.addEventListener("journey-progress",h)')
cambia('if(document.documentElement.classList.contains("__journey-scroll")&&Bn())return;const H=P.stationId',
       'if(document.documentElement.classList.contains("__journey-scroll"))return;const H=P.stationId')
cambia('Bn()&&window.addEventListener("journey-progress",({detail:q})', 'window.addEventListener("journey-progress",({detail:q})')
# el gesto viejo bloqueaba el dedo (preventDefault) y saltaba de estación
cambia('document.querySelectorAll("[data-swipe]")', 'document.querySelectorAll("[data-swipe-no]")')
# dejar el dedo quieto alejaba la cámara y la dejaba atascada
cambia('y.pointerType==="mouse"&&y.button!==0||(', 'y.pointerType!=="mouse"||y.button!==0||(')

# al llegar de golpe al final, la última estación pisaba la pantalla final (reserva)
cambia('p&&O(this,vi)&&O(this,Os).applyStation(p,', 'p&&h!==nr&&O(this,vi)&&O(this,Os).applyStation(p,')
cambia('const g=p||h;', 'const g=TACTIL&&h===nr?nr:p||h;')

# ── 2. Botones, sellos y puntos de la ruta mueven el desplazamiento (así nunca se descuadran)
J = 'document.documentElement.classList.contains("__journey-scroll")'
cambia('ne(this,ea,()=>{', 'ne(this,ea,()=>{if(' + J + ')return window.__fuji.paso(1);')
cambia('ne(this,ta,()=>{', 'ne(this,ta,()=>{if(' + J + ')return window.__fuji.paso(-1);')
for k in ('na', 'ia'):
    ini = f'ne(this,{k},({{detail:e}})=>{{const{{id:t}}=e,n=this.stationId,i=O(this,yn).find(r=>t.startsWith(r));'
    cambia(ini, ini + 'if(i&&i!==n&&' + J + '){window.location.hash="#"+i;return}')
# las dos pantallas de portada avanzan con el propio dedo
cambia('n.forEach(c=>c.addEventListener("click",r));function r(){',
       'n.forEach(c=>c.addEventListener("click",r));window.addEventListener("journey-progress",({detail:c})=>{if(c.segStationId!=="intro")return;'
       'const l=c.localProgress>.35;l&&i===e?o():!l&&i===t&&a()});function r(){'
       'if(' + J + '&&i===e)return window.__fuji.ir(window.__fuji.pos("2305")*.6);')

# ── 3. Carga: primero lo imprescindible, el resto mientras se mira
cambia('RS="(max-width: 760px)"', 'RS="(max-width: 760px), (hover: none) and (pointer: coarse)"')
cambia('CS=s=>s.replace(/(\\.\\w+)$/,e=>`-1024${e}`)', 'CS=s=>s.replace(/(\\.\\w+)$/,"-1024.webp")')
cambia('stick:"/v7/fuji-viaje/models/fuji_stick.glb"',
       'stick:TACTIL?"/v7/fuji-viaje/models/fuji_stick_movil.glb":"/v7/fuji-viaje/models/fuji_stick.glb"')
cambia('envMap:"/v7/fuji-viaje/forest_cave_1k.exr"',
       'envMap:TACTIL?"/v7/fuji-viaje/forest_cave_512.exr":"/v7/fuji-viaje/forest_cave_1k.exr"')
cambia('const l={},u=[];Object.entries(e).forEach(([h,d])=>{l[h]=[],d.forEach(',
       'const l={},u=[],Q=[],K=["initial","intro","2305"];Object.entries(e).sort(([h],[d])=>(h==="final")-(d==="final")).forEach(([h,d])=>{l[h]=[];'
       'if(TACTIL&&!K.includes(h)){Q.push([h,d]);return}d.forEach(')
cambia('await Promise.all(u),a(l)}catch(h){c(h)}',
       # el resto espera a «Empezar»: con mala cobertura competía con el modelo y retrasaba el arranque
       'await Promise.all(u),a(l);Q.length&&await new Promise(x=>{const n=Date.now(),t=setInterval(()=>{(document.querySelector(".preloader--no-background")||Date.now()-n>9e4)&&(clearInterval(t),x())},200)});for(const[h,d]of Q){const v=await Promise.all(d.map(p=>new Promise(x=>PS.load(p,g=>{g.name=h,x(g)},void 0,()=>x(null)))));'
       'if(v.every(Boolean)){l[h]=v;window.dispatchEvent(new CustomEvent("fondo-listo",{detail:{id:h}}))}}}catch(h){c(h)}')
cambia('const b=X(m);b&&ae(b),Rt();', 'const b=X(m);window.__fondo=m,b&&b[0]&&ae(b),Rt();')
cambia('y.generateMipmaps=!1,x.initTexture(y)});',
       'y.generateMipmaps=!1,x.initTexture(y)});window.addEventListener("fondo-listo",({detail:y})=>{const m=M[y.id];'
       'm.forEach(S=>{S.generateMipmaps=!1,x.initTexture(S)}),window.__fondo===y.id&&ae(m)});')

# la escena no se redimensiona cuando la barra de Safari aparece o se esconde
cambia('window.addEventListener("resize",()=>{i=Lh(),r=i?Rh:wh,',
       'window.__an=window.innerWidth,window.addEventListener("resize",()=>{if(TACTIL&&window.__an===window.innerWidth)return;window.__an=window.innerWidth;i=Lh(),r=i?Rh:wh,')

# ── 4. Menos trabajo por fotograma en el teléfono
if js.count('setPixelRatio(Math.min(window.devicePixelRatio,2))') != 2:
    raise SystemExit('setPixelRatio')
js = js.replace('setPixelRatio(Math.min(window.devicePixelRatio,2))', 'setPixelRatio(Math.min(window.devicePixelRatio,TACTIL?1.5:2))')
cambia('count:6e4,', 'count:TACTIL?9e3:6e4,')
cambia('e.count=4e3,', 'e.count=TACTIL?1500:4e3,')
cambia('duration:3500,delayStep:250,', 'duration:TACTIL?1300:3500,delayStep:TACTIL?90:250,')
(A / 'index-movil.js').write_text(js, encoding='utf-8')


# ── 5. iOS anterior a 16.4 no entiende «aspect-ratio <= 1» y enseñaba el diseño de ordenador
def compatible(css):
    css = re.sub(r'\(aspect-ratio\s*<=\s*1\)', '(max-aspect-ratio:1/1)', css)
    css = re.sub(r'\(aspect-ratio\s*>\s*1\)', '(min-aspect-ratio:1001/1000)', css)
    css = re.sub(r'\(aspect-ratio\s*>\s*2/1\)', '(min-aspect-ratio:2001/1000)', css)
    # dvh llegó en iOS 15.4: delante va el mismo valor en vh
    css = re.sub(r'([\w-]+)\s*:\s*([^;{}]*\d)dvh([^;{}]*)', lambda m: f'{m[1]}:{m[2]}vh{m[3]}'.replace('dvh', 'vh') + ';' + m[0], css)
    if re.search(r'aspect-ratio\s*[<>]', css):
        raise SystemExit('queda un rango sin convertir')
    return css


css = (A / 'index-jTsPUP7Y.css').read_text(encoding='utf-8')
(A / 'index-movil.css').write_text(compatible(css), encoding='utf-8')
print('ok', len(js), len(css))
