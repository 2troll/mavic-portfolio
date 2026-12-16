// Partículas ilustradas para la copia de igloo.inc (con permiso de sus titulares) bajo /shuhei/igloo/.
//
// Sprites de imagen (no letras): atlas PNG de iconos Twemoji (jdecked/twemoji, gráficos CC-BY 4.0,
// atribución en public/shuhei/igloo/assets/particulas/ATRIBUCION.txt) dibujados como quads billboard en un
// único BufferGeometry (técnica de three-spritetext / ejemplos webgl_sprites de three.js, MIT).
// Cada idioma tiene su propio reparto, paleta y movimiento (caer con viento, planear, flotar, subir, titilar...).
// Solo quedan 2 etiquetas de texto, y ambas son enlaces a LINE.
// Se usan las clases THREE ya incluidas en el bundle de igloo (nada exterior, sin CDN).
//
// Uso (coordinador):  import { PARTICULAS } from './shuhei-igloo-particulas.mjs'
//   PARTICULAS.reemplazos -> pares [desde, hasta] para App3D-<id>.js (expone window.__igloo)
//   PARTICULAS.script(id) -> JS (cadena) que hay que cargar en la página tras index-<id>.js
//   node scripts/shuhei-igloo-particulas.mjs -> escribe public/shuhei/igloo/assets/particulas-<id>.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DEST = path.join(AQUI, '..', 'public/shuhei/igloo/assets');
const LINE = 'https://line.me/ti/p/HVsSYrtFPd';
const IDS = ['root', 'ja', 'es', 'en', 'fr'];
const ATLAS = JSON.parse(fs.readFileSync(path.join(DEST, 'particulas/atlas.json'), 'utf8'));

// Movimientos: fall (cae con viento y gira), rise (sube y ondula), glide (planea en órbita ancha),
// sway (órbita lenta y balanceo), wave (baja, ola), orbit (lenta, flota), twinkle (titila).
// Fila: [icono Twemoji, movimiento, cantidad, tamaño (unidades de escena)]
const CONF = {
  ja: {
    nav: ['最初へ', '予約へ'],
    pal: ['#2f3e8f', '#f4a6bd', '#d8566e', '#5b86c9'], lab: ['LINEで相談', 'LINE'], jp: true,
    ic: [['1f338', 'fall', 16, 0.55], ['1f38f', 'glide', 3, 1.5], ['1f3ee', 'sway', 4, 0.9], ['1f30a', 'wave', 5, 1.3],
      ['1f5fb', 'orbit', 2, 2.2], ['1f390', 'sway', 3, 0.8], ['1f41f', 'glide', 3, 0.8], ['1f38b', 'sway', 2, 1.3], ['1f375', 'orbit', 2, 0.7]]
  },
  es: {
    nav: ['Inicio', 'Reserva'],
    pal: ['#c4623b', '#e8a15a', '#f2d9b4', '#9c3d2a'], lab: ['Escribir por LINE', 'LINE'],
    ic: [['1f4ae', 'fall', 12, 0.55], ['1f34a', 'fall', 8, 0.75], ['1faad', 'sway', 4, 1.1], ['1f3b8', 'glide', 3, 1.2],
      ['1f483', 'sway', 3, 1.1], ['1f339', 'fall', 5, 0.6], ['1f34b', 'fall', 3, 0.65], ['2600', 'twinkle', 3, 1.2], ['1f33a', 'fall', 4, 0.7]]
  },
  fr: {
    nav: ['Début', 'Réserver'],
    pal: ['#b8364f', '#8f7bc4', '#d9a6bd', '#4a5a9a'], lab: ['Écrire sur LINE', 'LINE'],
    ic: [['1fabb', 'fall', 14, 0.7], ['1f33a', 'fall', 4, 0.7], ['1f950', 'glide', 4, 1.0], ['1f956', 'glide', 3, 1.3],
      ['1f4d6', 'sway', 2, 0.9], ['1f339', 'fall', 5, 0.6], ['1f9c0', 'sway', 2, 0.8], ['1f337', 'fall', 4, 0.6]]
  },
  en: {
    nav: ['Start', 'Book'],
    pal: ['#34455c', '#7d92a6', '#b9c6d3', '#5a6f86'], lab: ['Message on LINE', 'LINE'],
    ic: [['1fad6', 'sway', 3, 1.0], ['1f68c', 'glide', 3, 1.4], ['1f4ee', 'orbit', 3, 1.0], ['2b50', 'twinkle', 10, 0.7],
      ['1f4ac', 'rise', 7, 0.9], ['1fae7', 'rise', 9, 0.6], ['2602', 'fall', 3, 0.9], ['1f3a1', 'orbit', 2, 1.4], ['1f4d6', 'sway', 2, 0.8]]
  },
  root: {
    pal: ['#2f3e8f', '#f4a6bd', '#c4623b', '#8f7bc4', '#34455c'], lab: ['LINE', 'LINE'], jp: true,
    ic: [['1f338', 'fall', 5, 0.55], ['1f38f', 'glide', 2, 1.4], ['1f3ee', 'sway', 2, 0.9], ['1f30a', 'wave', 3, 1.2], ['1f4ae', 'fall', 3, 0.55],
      ['1f34a', 'fall', 3, 0.75], ['1faad', 'sway', 2, 1.1], ['1f3b8', 'glide', 1, 1.2], ['1fabb', 'fall', 3, 0.65],
      ['1f950', 'glide', 2, 1.0], ['1f5fc', 'orbit', 1, 1.8], ['2b50', 'twinkle', 4, 0.7], ['1f4ac', 'rise', 3, 0.9], ['1fae7', 'rise', 3, 0.6], ['1f68c', 'glide', 1, 1.3]]
  }
};

// ---- Exposición de la escena de igloo (T3 = intro_particles; `this.scene` es la escena F3) ----
const DESDE = 'this.scene.add(this.mesh),this.isReady()}}var Zo=';
const HASTA = 'this.scene.add(this.mesh),window.__igloo={scene:this.scene,camera:this.scene.camera,renderer:he.renderer.webgl,' +
  'THREE:{Points:Fn,Mesh:Ce,ShaderMaterial:fe,BufferGeometry:ot,BufferAttribute:We,Texture:Rt,Vector3:b}},' +
  'window.dispatchEvent(new Event("igloo-ready")),this.isReady()}}var Zo=';

// ---- Script de cliente (se serializa con JSON; sin dependencias; sin comillas invertidas) ----
function cliente(conf) {
  const cfg = { ...conf, atlas: ATLAS, link: LINE };
  return `(()=>{
'use strict';
var C=${JSON.stringify(cfg)};
var SRC=document.currentScript&&document.currentScript.src;
// Sin partículas si el sistema pide menos movimiento.
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var movil=Math.min(innerWidth,innerHeight)<600||matchMedia('(pointer:coarse)').matches;
function listo(f){if(window.__igloo)f(window.__igloo);else addEventListener('igloo-ready',function(){f(window.__igloo)},{once:true});}
function rnd(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x);}
listo(function(G){
  var img=new Image();
  img.onload=function(){montar(G,img);};
  img.src=(SRC?SRC.replace(/particulas-[a-z]+\.js.*$/,''):'/shuhei/igloo/assets/')+'particulas/atlas.png';
});
function montar(G,img){
  var T=G.THREE,scene=G.scene,cam=G.camera,cv=G.renderer&&G.renderer.domElement;
  var CELL=96,cols=C.atlas.cols,rows=C.atlas.rows,LH=64,NL=C.lab.length;
  var CW=cols*CELL,CHH=rows*CELL+NL*LH;
  // Lienzo = atlas de iconos + una fila por etiqueta de LINE (pastilla con texto).
  var c=document.createElement('canvas');c.width=CW;c.height=CHH;var x=c.getContext('2d');
  x.drawImage(img,0,0);
  var fam=C.jp?'"Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif':'"IBM Plex Mono","Helvetica Neue",Arial,sans-serif';
  var lw=[];
  x.textBaseline='middle';x.textAlign='center';
  for(var l=0;l<NL;l++){
    var px=34;x.font='600 '+px+'px '+fam;var w=Math.min(CW-12,x.measureText(C.lab[l]).width+52);
    var y0=rows*CELL+l*LH,x0=(CW-w)/2;
    x.fillStyle=C.pal[0];x.beginPath();x.roundRect?x.roundRect(x0,y0+6,w,LH-12,24):x.rect(x0,y0+6,w,LH-12);x.fill();
    x.fillStyle='#fff';x.fillText(C.lab[l],CW/2,y0+LH/2+1);lw.push(w);
  }
  var tex=new T.Texture(c);tex.generateMipmaps=false;tex.minFilter=1006;tex.magFilter=1006;tex.needsUpdate=true;
  // Lista de partículas
  var P=[],i,k;
  function hex(h){return[parseInt(h.substr(1,2),16)/255,parseInt(h.substr(3,2),16)/255,parseInt(h.substr(5,2),16)/255];}
  var pal=C.pal.map(hex);
  C.ic.forEach(function(d){
    var cell=C.atlas.names.indexOf(d[0]);if(cell<0)return;
    var cnt=movil?Math.max(1,Math.ceil(d[2]*0.55)):d[2];
    for(var j=0;j<cnt;j++){var s=P.length*17+j*3+cell;
      P.push({u:cell%cols,v:Math.floor(cell/cols),m:d[1],sz:d[3]*1.35*(0.8+rnd(s)*0.5)*(movil?1.15:1),
        a:rnd(s+1)*6.2832,R:5.5+rnd(s+2)*10.5,y:0.6+rnd(s+3)*9,ph:rnd(s+4)*6.2832,
        sp:(0.6+rnd(s+5)*0.8)*(rnd(s+6)<.5?-1:1),tint:pal[(s+j)%pal.length],mix:0.28,w:1,h:1,link:null});
    }
  });
  // Etiquetas de LINE (únicas partículas de texto)
  for(l=0;l<NL;l++)P.push({u:0,v:rows+l,m:'orbit',lab:l,sz:(l?0.4:0.55),a:l*3.4+1,R:l?13:12,y:l?3.2:5.4,ph:l*2,sp:l?-1:1,
    tint:[1,1,1],mix:0,w:lw[l]/LH,h:1,link:C.link,wide:lw[l]/CW});
  var n=P.length;
  var pos=new Float32Array(n*12),cor=new Float32Array(n*8),uv=new Float32Array(n*8),st=new Float32Array(n*12),col=new Float32Array(n*16),idx=new Uint16Array(n*6);
  var esq=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(i=0;i<n;i++){var q=P[i],asp=q.link?q.w:1,uw=q.link?q.wide:1/cols,uh=1/(rows+(q.link?NL*LH/CELL:0));
    var fullH=CHH,u0=q.link?(0.5-uw/2):q.u/cols,v0=q.link?1-((rows*CELL+(q.v-rows+1)*LH)/fullH):1-((q.v+1)*CELL)/fullH;
    var vh=q.link?LH/fullH:CELL/fullH,vw=q.link?uw:1/cols;
    q.tamW=q.sz*asp;q.tamH=q.sz;
    for(k=0;k<4;k++){
      cor[i*8+k*2]=esq[k][0]*0.5;cor[i*8+k*2+1]=esq[k][1]*0.5;
      uv[i*8+k*2]=u0+(esq[k][0]+1)/2*vw;uv[i*8+k*2+1]=v0+(esq[k][1]+1)/2*vh;
      col[i*16+k*4]=q.tint[0];col[i*16+k*4+1]=q.tint[1];col[i*16+k*4+2]=q.tint[2];col[i*16+k*4+3]=q.mix;
    }
    idx.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);
  }
  var g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('aCorner',new T.BufferAttribute(cor,2));
  g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('aColor',new T.BufferAttribute(col,4));
  g.setAttribute('aState',new T.BufferAttribute(st,3)); // ancho, alto, giro; (alpha va en el 4º canal de aColor? no: ver aSt2)
  var st2=new Float32Array(n*4);g.setAttribute('aA',new T.BufferAttribute(st2,1));
  g.setIndex(new T.BufferAttribute(idx,1));
  var m=new T.ShaderMaterial({
    uniforms:{tMap:{value:tex},uAlpha:{value:0}},transparent:true,depthWrite:false,depthTest:true,
    vertexShader:'attribute vec2 aCorner;attribute vec4 aColor;attribute vec3 aState;attribute float aA;varying vec2 vUv;varying vec4 vC;varying float vD;varying float vA;'+
      'void main(){vUv=uv;vC=aColor;vA=aA;vec4 mv=modelViewMatrix*vec4(position,1.);vD=-mv.z;'+
      'float cs=cos(aState.z),sn=sin(aState.z);vec2 q=aCorner*vec2(aState.x,aState.y);mv.xy+=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs);gl_Position=projectionMatrix*mv;}',
    fragmentShader:'uniform sampler2D tMap;uniform float uAlpha;varying vec2 vUv;varying vec4 vC;varying float vD;varying float vA;'+
      'void main(){vec4 t=texture2D(tMap,vUv);float f=smoothstep(5.,12.,vD)*(1.-smoothstep(30.,46.,vD));'+
      'gl_FragColor=vec4(t.rgb*mix(vec3(1.),vC.rgb*1.15,vC.a)+(vC.a>.9?vec3(0.):vec3(0.)),t.a*f*vA*uAlpha);}'
  });
  var mesh=new T.Mesh(g,m);mesh.frustumCulled=false;mesh.renderOrder=900;mesh.name='particulas';scene.add(mesh);
  // Viento global: ráfagas lentas que empujan lo que cae.
  function viento(t){return Math.sin(t*0.21)+0.5*Math.sin(t*0.53+1.3);}
  function mover(t){
    var wv=viento(t);
    for(var i=0;i<n;i++){var q=P[i],a,X,Y,Z,rot=0,sc=1,al=1,s=q.sp,ph=q.ph;
      switch(q.m){
        case 'fall':{ // cae en bucle (11 -> -0.5), se mece, gira y el viento lo empuja
          var per=11.5/(0.45+0.25*Math.abs(s)),f=((t/per)+q.ph/6.2832)%1;
          Y=11-f*11.5;a=q.a+0.02*s*t;
          X=Math.cos(a)*q.R+wv*1.4*(1-f*0.3)+Math.sin(t*0.9+ph)*0.5;Z=Math.sin(a)*q.R+Math.cos(t*0.7+ph)*0.5;
          rot=t*s*0.9+Math.sin(t*1.3+ph)*0.6+wv*0.3;al=Math.min(1,f*8)*Math.min(1,(1-f)*8);break;}
        case 'rise':{ // sube con ondulación y se desvanece arriba
          var per2=10/(0.5+0.3*Math.abs(s)),f2=((t/per2)+q.ph/6.2832)%1;
          Y=0.2+f2*10;a=q.a+0.015*s*t;X=Math.cos(a)*q.R+Math.sin(t*1.1+ph)*0.6;Z=Math.sin(a)*q.R;
          rot=Math.sin(t*0.8+ph)*0.25;al=Math.min(1,f2*6)*Math.min(1,(1-f2)*4);sc=0.8+0.3*f2;break;}
        case 'glide':{ // planea: órbita ancha y rápida, sube y baja suave, alabeo
          a=q.a+0.07*s*t;X=Math.cos(a)*(q.R+3);Z=Math.sin(a)*(q.R+3);Y=q.y+Math.sin(t*0.35+ph)*1.2;
          rot=Math.sin(t*0.6+ph)*0.22;break;}
        case 'sway':{ // órbita lenta; cuelga y se balancea como un péndulo
          a=q.a+0.018*s*t;X=Math.cos(a)*q.R;Z=Math.sin(a)*q.R;Y=q.y+Math.sin(t*0.5+ph)*0.35;
          rot=Math.sin(t*0.9+ph)*0.4;break;}
        case 'wave':{ // olas bajas que avanzan y suben/bajan
          a=q.a+0.03*s*t;X=Math.cos(a)*(q.R+1);Z=Math.sin(a)*(q.R+1);Y=0.5+q.y*0.12+Math.sin(t*0.8+ph)*0.45;
          rot=Math.sin(t*0.8+ph+1)*0.18;sc=1+0.08*Math.sin(t*1.4+ph);break;}
        case 'twinkle':{ // casi quieto, titila y gira despacio
          a=q.a+0.01*s*t;X=Math.cos(a)*q.R;Z=Math.sin(a)*q.R;Y=q.y+Math.sin(t*0.3+ph)*0.4;
          sc=0.75+0.35*Math.sin(t*1.5+ph);al=0.6+0.4*Math.sin(t*1.1+ph*2);rot=t*0.15*s;break;}
        default:{ // orbit
          a=q.a+0.012*s*t;X=Math.cos(a)*q.R;Z=Math.sin(a)*q.R;Y=q.y+Math.sin(t*0.4+ph)*0.5;rot=Math.sin(t*0.3+ph)*0.08;}
      }
      if(q.link){rot=0;sc=1;al=1;}
      q.X=X;q.Y=Y;q.Z=Z;q.al=al;
      for(k=0;k<4;k++){var o=i*12+k*3;pos[o]=X;pos[o+1]=Y;pos[o+2]=Z;st[o]=q.tamW*sc;st[o+1]=q.tamH*sc;st[o+2]=rot;st2[i*4+k]=al;}
    }
    g.attributes.position.needsUpdate=true;g.attributes.aState.needsUpdate=true;g.attributes.aA.needsUpdate=true;
  }
  var t0=performance.now(),vivo=true,tp=0;
  document.addEventListener('visibilitychange',function(){vivo=!document.hidden;if(vivo)t0=performance.now()-tp*1000;});
  (function bucle(){requestAnimationFrame(bucle);if(!vivo)return;
    var t=(performance.now()-t0)/1000;tp=t;mover(t);
    m.uniforms.uAlpha.value=Math.min(1,Math.max(0,(t-5)/4)); // aparecen cuando termina la intro
  })();
  // Clic en una etiqueta de LINE: se proyecta su centro y se compara con el puntero (sin escuchar sobre la UI).
  var dx=0,dy=0,P3=new T.Vector3();
  function hit(ev){
    if(m.uniforms.uAlpha.value<.3)return -1;
    var w=innerWidth,h=innerHeight,mejor=-1,dm=1e9;
    cam.updateMatrixWorld();
    for(var i=0;i<n;i++){if(!P[i].link)continue;
      P3.set(P[i].X,P[i].Y,P[i].Z).applyMatrix4(cam.matrixWorldInverse);
      var d=-P3.z;if(d<2||d>46)continue;
      var pr=cam.projectionMatrix.elements,sx=(P3.x*pr[0]/d*0.5+0.5)*w,sy=(0.5-(P3.y*pr[5]/d)*0.5)*h;
      var an=P[i].tamW*pr[0]/d*0.5*w,al=P[i].tamH*pr[5]/d*0.5*h;
      if(Math.abs(ev.clientX-sx)<an*0.5+6&&Math.abs(ev.clientY-sy)<al*0.5+6){if(d<dm){dm=d;mejor=i;}}
    }return mejor;
  }
  addEventListener('pointerdown',function(e){dx=e.clientX;dy=e.clientY;},true);
  addEventListener('pointerup',function(e){
    if(Math.abs(e.clientX-dx)>6||Math.abs(e.clientY-dy)>6)return;
    if(e.target&&e.target.closest&&e.target.closest('a,button,input,[role=button]'))return;
    var i=hit(e);if(i>=0)open(P[i].link,'_blank','noopener');
  },true);
  addEventListener('pointermove',function(e){if(cv)cv.style.cursor=hit(e)>=0?'pointer':'';},{passive:true});
}

// Botones de navegación: inicio y final (el recorrido ya no da la vuelta)
(function(){var N=C.nav;if(!N)return;
var st=document.createElement('style');
st.textContent='.ig-nav{position:fixed;right:16px;bottom:16px;z-index:50;display:flex;gap:8px;font:600 12px/1 "IBM Plex Mono",ui-monospace,monospace}.ig-nav button{all:unset;cursor:pointer;padding:11px 14px;border:1px solid rgba(255,255,255,.75);background:rgba(20,20,30,.4);color:#fff;letter-spacing:.06em;backdrop-filter:blur(6px)}.ig-nav button:hover,.ig-nav button:focus-visible{background:#fff;color:#111}.ig-bar{position:fixed;left:0;bottom:0;height:3px;background:#fff;width:0;z-index:50;opacity:.85}';
document.head.appendChild(st);
var d=document.createElement('div');d.className='ig-nav';d.setAttribute('role','navigation');
var b1=document.createElement('button');b1.type='button';b1.textContent='↑ '+N[0];
var b2=document.createElement('button');b2.type='button';b2.textContent=N[1]+' ↓';
var bar=document.createElement('div');bar.className='ig-bar';
function go(f){var k=window.__igCtl;if(!k)return;if(k.stopAutoCenter)k.stopAutoCenter();k.scroll.targetY2=f?window.__igMx:0;}
b1.onclick=function(){go(0)};b2.onclick=function(){go(1)};
d.appendChild(b1);d.appendChild(b2);document.body.appendChild(d);document.body.appendChild(bar);
setInterval(function(){var k=window.__igCtl;if(!k||!window.__igMx)return;var v=Math.max(0,Math.min(1,k.scroll.y/window.__igMx));bar.style.width=(v*100)+'%';b1.style.visibility=v<0.04?'hidden':'visible';b2.style.visibility=v>0.9?'hidden':'visible';},200);
})();
})();`;
}

export const PARTICULAS = {
  fuente: 'Twemoji (jdecked, CC-BY 4.0) + three-spritetext/ejemplos de three.js (MIT) + spritesheet de intro_particles de igloo',
  reemplazos: [[DESDE, HASTA]],
  script: (id) => {
    if (!IDS.includes(id)) throw new Error('id desconocido: ' + id);
    return cliente(CONF[id]);
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(DEST, { recursive: true });
  for (const id of IDS) fs.writeFileSync(path.join(DEST, `particulas-${id}.js`), PARTICULAS.script(id));
  console.log('ok: particulas-<id>.js para', IDS.join(', '));
}
