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
import { COLAPSO_JS } from './shuhei-igloo-colapso.mjs';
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
    pal: ['#2f3e8f', '#f4a6bd', '#d8566e', '#5b86c9'], lab: [], jp: true,
    pat: 'ola',
    ic: [],
  },
  es: {
    nav: ['Inicio', 'Reserva'],
    pal: ['#c4623b', '#e8a15a', '#f2d9b4', '#9c3d2a'], lab: [],
    pat: 'orb',
    ic: [],
  },
  fr: {
    nav: ['Début', 'Réserver'],
    pal: ['#b8364f', '#8f7bc4', '#d9a6bd', '#4a5a9a'], lab: [],
    pat: 'ani',
    ic: [],
  },
  en: {
    nav: ['Start', 'Book'],
    pal: ['#34455c', '#7d92a6', '#b9c6d3', '#5a6f86'], lab: [],
    pat: 'con',
    ic: [],
  },
  root: {
    nav: ['Start', 'Book'],
    pal: ['#2f3e8f', '#f4a6bd', '#c4623b', '#8f7bc4', '#34455c'], lab: [], jp: true,
    pat: 'esp',
    ic: [],
  }
};


// Créditos finales por idioma (solo datos dados por Luigi; precios: clases 6.000 ¥/h, resto acordado antes)
const CRED = {
  ja: { hint: 'スクロールかスワイプで進む · 石をタップすると開きます', title: 'しゅうへい', sub: '日本語・フランス語・スペイン語・英語のサポート', btn: 'クレジット', close: '閉じる', bye: 'またいつか、きっと会いましょう。', sig: 'Hanma Labs',
    rv: { t: 'ご予約', n: 'お名前', s: 'ご希望', so: ['レッスン', '通訳・翻訳', '手続き・同行', 'その他'], f: '形式', fo: ['オンライン', '対面', '公園を歩きながら'], l: '言語', lo: ['日本語', 'フランス語', 'スペイン語', '英語'], d: '希望日・時間', m: 'ご用件・レベルなど', go: 'LINEで送る', ok: 'メッセージをコピーしました。LINEのトークに貼り付けて送信してください。', hi: 'こんにちは、しゅうへいさんに予約したいです。', c: '閉じる' } },
  es: { hint: 'Desliza o usa la rueda para avanzar · toca una piedra para abrirla', title: 'Shuhei', sub: 'Idiomas y gestiones en Japón', btn: 'Créditos', close: 'Cerrar', bye: 'Hasta que volvamos a vernos.', sig: 'Hanma Labs',
    rv: { t: 'Reserva', n: 'Nombre', s: 'Servicio', so: ['Clase', 'Interpretación o traducción', 'Gestiones y acompañamiento', 'Otro'], f: 'Formato', fo: ['En línea', 'En persona', 'Caminando por un parque'], l: 'Idioma', lo: ['Japonés', 'Francés', 'Español', 'Inglés'], d: 'Fecha y hora deseadas', m: 'Qué necesitas, tu nivel…', go: 'Enviar por LINE', ok: 'Mensaje copiado. Pégalo en el chat de LINE y envíalo.', hi: 'Hola, quiero reservar con Shuhei.', c: 'Cerrar' } },
  fr: { hint: 'Faites défiler pour avancer · touchez une pierre pour l’ouvrir', title: 'Shuhei', sub: 'Langues et démarches au Japon', btn: 'Générique', close: 'Fermer', bye: 'À un de ces jours, on se reverra.', sig: 'Hanma Labs',
    rv: { t: 'Réserver', n: 'Nom', s: 'Service', so: ['Cours', 'Interprétariat ou traduction', 'Démarches et accompagnement', 'Autre'], f: 'Format', fo: ['En ligne', 'En présentiel', 'En marchant dans un parc'], l: 'Langue', lo: ['Japonais', 'Français', 'Espagnol', 'Anglais'], d: 'Date et heure souhaitées', m: 'Votre besoin, votre niveau…', go: 'Envoyer par LINE', ok: 'Message copié. Collez-le dans la discussion LINE puis envoyez-le.', hi: 'Bonjour, je souhaite réserver avec Shuhei.', c: 'Fermer' } },
  en: { hint: 'Scroll or swipe to move on · tap a stone to open it', title: 'Shuhei', sub: 'Languages and errands in Japan', btn: 'Credits', close: 'Close', bye: 'Until we meet again.', sig: 'Hanma Labs',
    rv: { t: 'Book', n: 'Name', s: 'Service', so: ['Lesson', 'Interpreting or translation', 'Errands and accompaniment', 'Other'], f: 'Format', fo: ['Online', 'In person', 'Walking in a park'], l: 'Language', lo: ['Japanese', 'French', 'Spanish', 'English'], d: 'Preferred date and time', m: 'What you need, your level…', go: 'Send on LINE', ok: 'Message copied. Paste it in the LINE chat and send it.', hi: 'Hello, I would like to book with Shuhei.', c: 'Close' } }
};

// ---- Exposición de la escena de igloo (T3 = intro_particles; `this.scene` es la escena F3) ----
const DESDE = 'this.scene.add(this.mesh),this.isReady()}}var Zo=';
const HASTA = 'this.scene.add(this.mesh),window.__igloo={scene:this.scene,camera:this.scene.camera,renderer:he.renderer.webgl,' +
  'THREE:{Points:Fn,Mesh:Ce,ShaderMaterial:fe,BufferGeometry:ot,BufferAttribute:We,Texture:Rt,Vector3:b}},' +
  'window.dispatchEvent(new Event("igloo-ready")),this.isReady()}}var Zo=';

// ---- Script de cliente (se serializa con JSON; sin dependencias; sin comillas invertidas) ----
function cliente(conf, id) {
  const cfg = { ...conf, atlas: ATLAS, link: LINE, cred: CRED[id === 'root' ? 'en' : id] };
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
  img.src=(SRC?SRC.replace(/particulas-[a-z]+\.js.*$/,''):'/shuhei/igloo/assets/')+'particulas/atlas.png'+(SRC&&SRC.indexOf('?')>0?SRC.slice(SRC.indexOf('?')):'');
});
function montar(G,img){
  var T=G.THREE,scene=G.scene,cam=G.camera,cv=G.renderer&&G.renderer.domElement;
  var CELL=256,cols=C.atlas.cols,rows=C.atlas.rows,LH=64,NL=C.lab.length;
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
        sp:(0.6+rnd(s+5)*0.8)*(rnd(s+6)<.5?-1:1),tint:pal[(s+j)%pal.length],mix:0,w:1,h:1,link:null});
    }
  });
  // Etiquetas de LINE (únicas partículas de texto)
  for(l=0;l<NL;l++)P.push({u:0,v:rows+l,m:'orbit',lab:l,sz:(l?0.4:0.55),a:l*3.4+1,R:l?13:12,y:l?3.2:5.4,ph:l*2,sp:l?-1:1,
    tint:[1,1,1],mix:0,w:lw[l]/LH,h:1,link:C.link,wide:lw[l]/CW});
  // Posición de cada sprite dentro del diseño: reparto áureo (parejo sea cual sea el orden) y banda
  var nf=0;for(i=0;i<P.length;i++)if(!P[i].link)P[i].fi=nf++;
  for(i=0;i<P.length;i++)if(!P[i].link){P[i].k=(P[i].fi*0.618034)%1;P[i].grande=P[i].sz>1.1;}
  var px=0,py=0,spx=0,spy=0;
  addEventListener('pointermove',function(e){px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;},{passive:true});
  var ES=[[0,4],[0.4,5.4],[0.8,6.2],[1.2,7.4],[1.7,8.2],[1.9,10.6],[1.25,10.1],[3.2,9],[3.6,11.2],[4.0,9.6],[4.4,11.4],[4.8,9.4]];
  var AR=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3],[7,8],[8,9],[9,10],[10,11]];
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
    var wv=viento(t),kc=window.__igCtl,sv=0;
    if(kc&&kc.scroll&&window.__igMx)sv=Math.max(0,Math.min(1,kc.scroll.y/window.__igMx));
    spx+=(px-spx)*0.04;spy+=(py-spy)*0.04;
    for(var i=0;i<n;i++){var q=P[i],a,X,Y,Z,rot=0,sc=1,al=1,s=q.sp,ph=q.ph;
      switch(q.m){
        case 'forma':{ // el polvo dibuja una figura por idioma; el scroll la gira y la abre, el puntero la inclina
          var k0=q.k,rot0=t*0.05+spx*0.5+sv*1.6,br=1+0.05*Math.sin(t*0.6)+0.15*sv,th=k0*6.2832+rot0,pt=C.pat,Rr,bd=q.fi%3;
          if(pt=='ola'){ // olas: tres cintas onduladas alrededor del igloo
            Rr=(10+(bd-1)*1.3)*br;X=Math.cos(th)*Rr;Z=Math.sin(th)*Rr;Y=4+(bd-1)*1.8+2.2*Math.sin(3*th+t*0.9);rot=0.35*Math.cos(3*th+t*0.9);}
          else if(pt=='orb'){ // tres órbitas inclinadas, como un átomo, con planetas grandes y polvo
            var tl=[0.55,-0.55,1.25][bd],an=k0*6.2832+t*0.12*(bd==1?-1:1)+sv,ox=Math.cos(an)*(9+bd*1.4)*br,oz=Math.sin(an)*(9+bd*1.4)*br;
            var cy=Math.cos(rot0*(bd+1)*0.6),sy=Math.sin(rot0*(bd+1)*0.6),y1=oz*Math.sin(tl),z1=oz*Math.cos(tl);
            X=ox*cy+z1*sy;Z=-ox*sy+z1*cy;Y=5+y1;rot=0.25*Math.sin(an);}
          else if(pt=='ani'){ // anillo con rosetón: el grande va fuera, el polvo dibuja la roseta interior
            if(q.grande){Rr=(11.5+0.9*Math.cos(6*th))*br;Y=5.2+0.6*Math.sin(6*th);}else{Rr=(6.5+1.3*Math.cos(8*(th-2*rot0)))*br;Y=5.2+0.7*Math.sin(8*th+t*0.7);}
            X=Math.cos(th)*Rr;Z=Math.sin(th)*Rr;rot=0.2*Math.sin(6*th);}
          else if(pt=='con'){ // constelaciones: las tarjetas en las estrellas y el polvo a lo largo de las líneas
            var e=AR[q.fi%AR.length],A=ES[e[0]],B=ES[e[1]],u=q.grande?0:((q.fi*0.381966)%1),ph2=A[0]+(B[0]-A[0])*u+rot0*0.6,yy=A[1]+(B[1]-A[1])*u;
            Rr=(13+Math.sin(q.ph)*0.6)*br;X=Math.cos(ph2)*Rr;Z=Math.sin(ph2)*Rr;Y=yy+spy*0.8;rot=0.1*Math.sin(t*0.4+ph);}
          else { // doble hélice ascendente
            var st1=q.fi%2,an2=k0*18.85+st1*3.1416+t*0.1+rot0*0.5;Rr=(9+0.9*Math.sin(k0*12+t*0.5))*br;
            X=Math.cos(an2)*Rr;Z=Math.sin(an2)*Rr;Y=0.8+k0*10.5;rot=0.3*Math.sin(an2);}
          sc=(q.grande?1:0.85+0.3*Math.sin(t*1.7+ph*2));al=0.72+0.28*Math.sin(t*0.9+ph*3);
          X+=spx*0.8;Y-=spy*0.4;break;}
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

// Botones de navegación, barra de idiomas y créditos finales (el recorrido no da la vuelta)
(function(){var N=C.nav,R=C.cred;if(!N)return;
var st=document.createElement('style');
st.textContent='.ig-nav{position:fixed;right:16px;bottom:18px;z-index:50;display:flex;gap:10px;font:600 15px/1 "IBM Plex Mono",ui-monospace,monospace}.ig-nav button{all:unset;cursor:pointer;padding:12px 20px;color:#fff;letter-spacing:0;text-shadow:0 1px 6px rgba(0,0,0,.35);background:rgba(28,34,64,.72);border:0;border-top:1px solid rgba(255,255,255,.55);border-bottom:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.18);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background-color .2s ease}.ig-nav button:hover,.ig-nav button:focus-visible{background:rgba(255,255,255,.3);}.ig-bar{position:fixed;left:0;bottom:0;height:4px;background:#fff;width:0;z-index:50;opacity:.9}'
+'.ig-hint{position:fixed;left:50%;bottom:78px;transform:translateX(-50%);z-index:55;max-width:90vw;padding:12px 18px;border-radius:12px;background:rgba(28,34,64,.72);border:0;border-top:1px solid rgba(255,255,255,.55);border-bottom:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.18);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background-color .2s ease;color:#fff;font:600 15px/1.35 "IBM Plex Mono",ui-monospace,monospace;text-align:center;transition:opacity .6s;pointer-events:none}.ig-hint.off{opacity:0}'
+'.ig-lang{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:60;display:flex;gap:4px;padding:5px;border-radius:18px;background:rgba(28,34,64,.72);border:0;border-top:1px solid rgba(255,255,255,.55);border-bottom:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.18);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background-color .2s ease;font:600 14px/1 "IBM Plex Mono",ui-monospace,monospace}.ig-lang a{color:#fff;text-decoration:none;display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:0 14px;border-radius:12px;text-shadow:0 1px 6px rgba(0,0,0,.35);letter-spacing:.05em;opacity:1}.ig-lang a:hover{background:rgba(255,255,255,.2);opacity:1}.ig-lang a[aria-current]{background:rgba(255,255,255,.88);color:#10131c;text-shadow:none;opacity:1}'
+'.ig-cr{position:fixed;inset:0;z-index:80;background:rgba(6,8,16,.97);color:#fff;overflow:hidden;font-family:"IBM Plex Mono",ui-monospace,monospace;text-align:center;display:none}.ig-cr.on{display:block}.ig-cr-in{position:absolute;left:50%;width:min(760px,90vw);transform:translate(-50%,100vh);animation:igcr 52s linear forwards}.ig-cr h3{font:600 clamp(26px,4vw,40px)/1.2 inherit;margin:70px 0 14px;letter-spacing:.04em}.ig-cr h4{font:500 clamp(13px,1.6vw,16px)/1 inherit;margin:60px 0 12px;letter-spacing:.3em;opacity:.65;text-transform:uppercase}.ig-cr p{font-size:clamp(18px,2.4vw,26px);line-height:1.5;margin:6px 0}.ig-cr .fin{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px}.ig-cr.fin .ig-cr-in{display:none}.ig-cr.fin .fin{display:flex}.ig-cr .fin h3{margin:0 0 8px}.ig-cr .btn{all:unset;cursor:pointer;padding:16px 28px;color:#fff;font-size:18px;letter-spacing:.06em;background:rgba(28,34,64,.72);border:0;border-top:1px solid rgba(255,255,255,.55);border-bottom:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.18);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background-color .2s ease}.ig-cr .btn:hover,.ig-cr .btn:focus-visible{background:rgba(255,255,255,.3);}.ig-cr .x{all:unset;position:absolute;top:16px;right:18px;z-index:2;cursor:pointer;padding:12px 16px;color:#fff;font-size:15px;background:rgba(255,255,255,.12);border:0;border-top:1px solid rgba(255,255,255,.55);border-bottom:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.18);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background-color .2s ease}@keyframes igcr{to{transform:translate(-50%,-100%)}}@media (prefers-reduced-motion:reduce){.ig-cr-in{animation:none;transform:translate(-50%,40px);position:relative;margin:0 auto;top:0;overflow:auto;height:100%}.ig-cr{overflow:auto}}';
st.textContent+='body .ig-lang{top:12px;padding:7px;border-radius:20px;gap:6px;background:linear-gradient(165deg,rgba(246,251,255,.95),rgba(176,208,238,.82));border:1px solid #fff;box-shadow:0 12px 34px rgba(30,60,100,.32),inset 0 2px 0 #fff,inset 0 -12px 20px rgba(120,160,205,.45),inset 0 0 0 1px rgba(255,255,255,.6)}body .ig-lang a{min-height:48px;padding:0 20px;font-size:16px;border-radius:14px;letter-spacing:.04em;font-weight:600}body .ig-lang a[aria-current]{background:linear-gradient(160deg,#fff,#d8ecff);box-shadow:0 2px 8px rgba(40,70,110,.35),inset 0 -4px 8px rgba(130,170,215,.4)}body .ig-nav{gap:12px}body .ig-nav button{min-height:48px;padding:0 24px;display:inline-flex;align-items:center;font-size:16px;border-radius:16px;background:linear-gradient(165deg,rgba(246,251,255,.95),rgba(176,208,238,.82));box-shadow:0 12px 30px rgba(30,60,100,.35),inset 0 2px 0 #fff,inset 0 -10px 16px rgba(120,160,205,.45)}@media(max-width:600px){body .ig-lang a{padding:0 12px;font-size:14px}body .ig-nav button{padding:0 16px;font-size:14px}}';
st.textContent+='body .ig-nav button,body .ig-hint,body .ig-lang,body .ig-cr .btn,body .ig-cr .x{background:linear-gradient(120deg,rgba(255,255,255,.36) 0%,rgba(255,255,255,.07) 26%,rgba(185,225,255,.18) 50%,rgba(255,255,255,.05) 72%,rgba(255,255,255,.28) 100%)!important;backdrop-filter:blur(16px) saturate(1.9) brightness(1.1)!important;-webkit-backdrop-filter:blur(16px) saturate(1.9) brightness(1.1)!important;border:1px solid rgba(255,255,255,.55)!important;color:#fff!important;text-shadow:0 1px 6px rgba(10,30,60,.6)!important;box-shadow:0 10px 30px rgba(10,30,70,.28),inset 0 1px 1px rgba(255,255,255,.9),inset 0 -1px 1px rgba(160,210,255,.6),inset 0 0 22px rgba(190,225,255,.22)!important;}body .ig-lang a{color:#fff!important;text-shadow:0 1px 6px rgba(10,30,60,.6)!important}body .ig-lang a[aria-current]{background:linear-gradient(150deg,rgba(255,255,255,.55),rgba(200,230,255,.28))!important;color:#0b2038!important;text-shadow:none!important;box-shadow:inset 0 1px 1px #fff,0 2px 8px rgba(20,50,90,.3)!important}';
st.textContent+='.ig-sc{width:min(94vw,820px);margin:0 auto 6px;display:flex;flex-direction:column;align-items:center}.ig-sc-st{position:relative;width:100%;height:min(44vh,400px)}.ig-sc-st img{position:absolute;bottom:0;left:50%;height:100%;width:auto;transition:all .6s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 0 16px rgba(150,215,255,.55))}.ig-sc-st img.c{transform:translateX(-50%) scale(1);z-index:2}.ig-sc-st img.l{transform:translateX(-170%) scale(.68);opacity:.45;filter:blur(1.5px) drop-shadow(0 0 10px rgba(150,215,255,.4));z-index:1}.ig-sc-st img.r{transform:translateX(70%) scale(.68);opacity:.45;filter:blur(1.5px) drop-shadow(0 0 10px rgba(150,215,255,.4));z-index:1}.ig-sc-bar{display:flex;align-items:center;justify-content:center;gap:14px;width:100%;margin-top:10px}.ig-sc-cap{margin:0;flex:1;max-width:520px;min-height:2.6em;font-size:clamp(14px,2.2vw,19px);line-height:1.4;display:flex;align-items:center;justify-content:center;opacity:0}.ig-sc-cap.in{animation:igscf .6s ease forwards}@keyframes igscf{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.ig-sc-pn{flex:none;width:44px;height:44px;border-radius:50%;font:inherit;font-size:22px;line-height:1;cursor:pointer;color:#fff;border:1px solid rgba(255,255,255,.55);background:linear-gradient(135deg,rgba(255,255,255,.3),rgba(255,255,255,.05));backdrop-filter:blur(10px)}.ig-sc-dots{display:flex;gap:8px;margin-top:8px}.ig-sc-dt{width:9px;height:9px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.7);background:transparent;cursor:pointer}.ig-sc-dt.on{background:#bfe4ff;box-shadow:0 0 10px #bfe4ff}';
st.textContent+='body.ig-cr-open .ig-snow{display:none}.ig-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}body .ig-nav button,body .ig-hint,body .ig-lang{color:#0f2238;text-shadow:none;border:1px solid rgba(255,255,255,.85);border-top-color:#fff;background:linear-gradient(160deg,rgba(240,248,255,.86),rgba(168,200,230,.64));box-shadow:0 8px 24px rgba(40,70,110,.26),inset 0 1px 0 #fff,inset 0 -10px 18px rgba(131,161,197,.38)}body .ig-lang a{color:#0f2238}body .ig-lang a[aria-current]{background:#fff;color:#0f2238;box-shadow:0 1px 6px rgba(40,70,110,.3)}body .ig-nav button:hover,body .ig-lang a:hover{background:rgba(255,255,255,.9)}body .ig-cr .btn,body .ig-cr .x{color:#0f2238;border:1px solid rgba(255,255,255,.85);background:linear-gradient(160deg,rgba(240,248,255,.9),rgba(168,200,230,.7));box-shadow:0 6px 20px rgba(0,0,0,.35),inset 0 1px 0 #fff,inset 0 -8px 14px rgba(131,161,197,.4)}';
st.textContent+='.ig-rv{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(150,185,220,.35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.ig-rv.on{display:flex}.ig-rv-box{width:min(440px,100%);max-height:92vh;overflow:auto;box-sizing:border-box;padding:24px;border-radius:20px;color:#0f2238;font-family:IBM Plex Mono,ui-monospace,monospace;border:1px solid rgba(255,255,255,.9);background:linear-gradient(160deg,rgba(244,250,255,.94),rgba(176,206,234,.82));box-shadow:0 24px 60px rgba(30,60,100,.4),inset 0 1px 0 #fff,inset 0 -18px 30px rgba(131,161,197,.35)}.ig-rv-box h3{margin:0 0 16px;font:600 20px/1.2 IBM Plex Mono,ui-monospace,monospace}.ig-rv-box label{display:block;margin:0 0 12px;font:500 13px/1.3 IBM Plex Mono,ui-monospace,monospace}.ig-rv-box input,.ig-rv-box select,.ig-rv-box textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.95);background:rgba(255,255,255,.62);color:#0f2238;font:500 15px/1.3 IBM Plex Mono,ui-monospace,monospace}.ig-rv-box input:focus-visible,.ig-rv-box select:focus-visible,.ig-rv-box textarea:focus-visible,.ig-rv-go:focus-visible,.ig-rv-x:focus-visible{outline:3px solid #10131c;outline-offset:2px}.ig-rv-go,.ig-rv-x{display:block;width:100%;min-height:44px;margin-top:8px;border-radius:12px;cursor:pointer;font:600 15px/1 IBM Plex Mono,ui-monospace,monospace;color:#0f2238;border:1px solid rgba(255,255,255,.95)}.ig-rv-go{background:#fff;box-shadow:0 6px 18px rgba(30,60,100,.3)}.ig-rv-x{background:rgba(255,255,255,.35)}.ig-rv-note{margin:10px 0 0;font:500 13px/1.45 IBM Plex Mono,ui-monospace,monospace;white-space:pre-wrap}body.ig-rv-open .ig-nav,body.ig-rv-open .ig-hint,body.ig-rv-open .ig-lang{display:none}';
st.textContent+='.ig-hgb{position:fixed;z-index:21;left:calc(50% + min(17vw,220px));top:20vh;width:min(26vw,340px);padding:16px 18px;border-radius:18px;border:1px solid rgba(255,255,255,.6);background:linear-gradient(135deg,rgba(255,255,255,.34),rgba(255,255,255,.08) 55%,rgba(210,235,255,.2));backdrop-filter:blur(24px) saturate(1.9);-webkit-backdrop-filter:blur(24px) saturate(1.9);box-shadow:inset 0 1px 1px rgba(255,255,255,.85),0 12px 40px rgba(40,70,120,.3);color:#0f2347;font:15px/1.6 ui-monospace,Menlo,Consolas,monospace;pointer-events:none;opacity:0;transition:opacity .4s}.ig-hgb:after{content:"";display:block;position:absolute;left:-9px;top:34px;width:16px;height:16px;transform:rotate(45deg);background:rgba(255,255,255,.28);border-left:1px solid rgba(255,255,255,.6);border-bottom:1px solid rgba(255,255,255,.6)}.ig-hgb.on{opacity:1}.ig-hgb.sw{opacity:0}body.ig-hg-on .ig-hint{display:none}.ig-lang a,.ig-lang button{white-space:nowrap}@media(max-width:899px){.ig-lang a,.ig-lang button{padding-left:10px;padding-right:10px;font-size:13px}body .ig-hg{left:50%;top:27vh;width:100vw;height:56vh}.ig-hgb{left:50%;transform:translateX(-50%);top:11vh;width:calc(100vw - 28px);font-size:13px;padding:12px 14px}}.ig-hg{filter:drop-shadow(0 0 10px rgba(90,200,255,.55));position:fixed;left:50%;top:6vh;transform:translateX(-50%);width:min(80vw,700px);height:min(74vh,780px);z-index:20;pointer-events:none;opacity:0}.ig-cr .ig-fig{width:min(94vw,780px);height:min(52vh,500px);display:block;margin:0 auto 6px;pointer-events:none}';
st.textContent+='body.ig-cr-open .ig-lang,body.ig-cr-open .ig-nav,body.ig-cr-open .ig-hint{display:none}.ig-nav button,.ig-cr .x{min-height:44px;min-width:44px;box-sizing:border-box}.ig-nav button:focus-visible,.ig-lang a:focus-visible,.ig-cr .btn:focus-visible,.ig-cr .x:focus-visible{outline:3px solid #10131c;outline-offset:2px;box-shadow:0 0 0 5px #fff}.ig-lang a:hover{background:rgba(255,255,255,.2)}@media(prefers-reduced-motion:reduce){.ig-nav button,.ig-hint,.ig-lang,.ig-cr .btn{transition:none}}@media(max-width:430px){.ig-lang a{font-size:13px;padding:0 10px}.ig-lang{max-width:96vw}.ig-nav{left:12px;right:12px;gap:8px;justify-content:flex-end;flex-wrap:wrap}.ig-nav button{padding:0 14px;font-size:14px}.ig-hint{max-width:80vw;font-size:13px;padding:10px 14px}}.ig-nav{bottom:max(18px,env(safe-area-inset-bottom))}.ig-hint{bottom:calc(78px + env(safe-area-inset-bottom))}';
st.textContent+='.ig-cr.fin{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:24px;box-sizing:border-box;background:#05070d;animation:igvoid 2.4s ease both}.ig-cr .bye{margin:0;font-size:clamp(20px,3.2vw,30px);line-height:1.45;max-width:min(640px,88vw);opacity:.92}.ig-cr .hand{margin:0;font-family:Snell Roundhand,Apple Chancery,Segoe Script,Brush Script MT,cursive;font-size:clamp(34px,6vw,52px);transform:rotate(-4deg);color:#cfe0ff;opacity:.9}.ig-cr .sig{margin:0 0 26px;font-size:13px;letter-spacing:.32em;text-transform:uppercase;opacity:.5}.ig-cr .row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}.ig-cr .row .btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;box-sizing:border-box;padding:0 28px}@keyframes igvoid{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ig-cr.fin{animation:none}}';
st.textContent+='body .ig-nav button,body .ig-hint,body .ig-lang,body .ig-lang a,.ig-cr .btn,.ig-cr .x,.ig-rv-go,.ig-rv-x{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.38);background:linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.08));-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.7),inset 0 -1px 0 rgba(255,255,255,.14),inset 0 0 14px rgba(255,255,255,.1),0 8px 28px rgba(0,0,0,.28)}body .ig-lang{border-radius:999px}body .ig-lang a{border:0;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}body .ig-lang a[aria-current],body .ig-lang a.on{background:rgba(255,255,255,.32);border-radius:999px;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}.ig-rv-box{color:#fff;border:1px solid rgba(255,255,255,.35);background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.08));-webkit-backdrop-filter:blur(34px) saturate(180%);backdrop-filter:blur(34px) saturate(180%);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.65),inset 0 -1px 0 rgba(255,255,255,.12),0 24px 70px rgba(0,0,0,.45)}.ig-rv-box h3,.ig-rv-box label,.ig-rv-note{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.3)}.ig-rv-box input,.ig-rv-box select,.ig-rv-box textarea{color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.32);box-shadow:inset 0 1px 3px rgba(0,0,0,.18)}.ig-rv-box option{color:#0f2238}.ig-rv{background:rgba(10,18,32,.45)}.ig-rv-go{background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.22));color:#0b1626;text-shadow:none}';
st.textContent+='@media (max-width:639px){body .ig-nav{gap:7px;right:12px;left:12px;bottom:66px;justify-content:flex-end;flex-wrap:wrap}body .ig-nav button{padding:12px 12px;font-size:13px;white-space:nowrap}body .ig-hint{bottom:178px}}@media (max-width:430px){body .ig-lang{gap:2px;padding:5px}body .ig-lang a{padding:0 9px;font-size:12.5px;letter-spacing:0}}@media (max-width:379px){body .ig-lang a{padding:0 6px;font-size:12px}}';
document.head.appendChild(st);
var path=location.pathname,cur=['ja','es','fr','en'].filter(function(l){return path.indexOf('/shuhei/'+l+'/')===0})[0]||'';
var lb=document.createElement('nav');lb.className='ig-lang';lb.setAttribute('aria-label','Language');
[['ja','日本語'],['es','Español'],['fr','Français'],['en','English']].forEach(function(l){var a=document.createElement('a');a.href='/shuhei/'+l[0]+'/';a.textContent=l[1];a.lang=l[0];if(l[0]===cur)a.setAttribute('aria-current','page');lb.appendChild(a);});
document.body.appendChild(lb);
var d=document.createElement('div');d.className='ig-nav';d.setAttribute('role','navigation');
var b1=document.createElement('button');b1.type='button';b1.textContent='↑ '+N[0];
var b2=document.createElement('button');b2.type='button';b2.textContent=N[1];
var bar=document.createElement('div');bar.className='ig-bar';
// La escena recorta cada salto y luego se autocentra: hay que mantener el destino hasta llegar (si no, el botón «Inicio» rebotaba a la última sala).
var goT=0;function goFin(){clearInterval(goT);goT=0;}
function go(f){var k=window.__igCtl;if(!k)return;goFin();var n=0;goT=setInterval(function(){var z=f?window.__igMx:0;if(++n>240||Math.abs(k.scroll.y-z)<0.01){goFin();return;}if(k.stopAutoCenter)k.stopAutoCenter();k.scroll.targetY2=z;k.autoCenter.lastTarget=z;k.autoCenter.needed=false;},50);}
['wheel','touchstart'].forEach(function(t){addEventListener(t,goFin,{passive:true,capture:true})});
b1.onclick=function(){go(0)};b2.onclick=function(){openRv()};
d.appendChild(b1);var bp=document.createElement('button');bp.type='button';bp.textContent={ja:'ページを見る',es:'Ver la página',fr:'Voir la page',en:'See the page'}[cur||'en']+' ↓';bp.onclick=function(){if(window.__igPagina)window.__igPagina();};d.appendChild(bp);d.appendChild(b2);document.body.appendChild(d);document.body.appendChild(bar);
if(R&&R.hint){var hn=document.createElement('div');hn.className='ig-hint';hn.textContent=R.hint;document.body.appendChild(hn);setTimeout(function(){hn.classList.add('off')},14000);var hq=document.createElement('button');hq.type='button';hq.textContent='?';hq.setAttribute('aria-label',R.hint);hq.onclick=function(){hn.classList.remove('off');setTimeout(function(){hn.classList.add('off')},9000)};d.insertBefore(hq,b1);}
// Créditos de película al llegar al final: una sola pasada, termina en una tarjeta con contacto
var cr=null,shown=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
function buildCr(){if(!R)return;cr=el('div','ig-cr fin');cr.setAttribute('role','dialog');cr.setAttribute('aria-label',R.title);
function btn(t,f){var b=el('button','btn',t);b.type='button';b.onclick=f;return b;}
function hide(){clearTimeout(window.__igLoopT);figStop();cr.classList.remove('on');document.body.classList.remove('ig-cr-open');}
cr.appendChild(el('p','bye',R.bye));cr.appendChild(el('p','hand','Tony Hanma'));cr.appendChild(el('p','sig','Hanma Labs'));
var row=el('div','row');
row.appendChild(btn(R.rv?R.rv.t:N[1],function(){openRv();}));

cr.appendChild(row);document.body.appendChild(cr);}
function showCr(){if(!R)return;if(!cr)buildCr();cr.classList.add('on');document.body.classList.add('ig-cr-open');shown=true;clearTimeout(window.__igLoopT);window.__igLoopT=setTimeout(function(){cr.classList.remove('on');document.body.classList.remove('ig-cr-open');if(window.__igCollapse)window.__igCollapse(false);var gt=function(){var kk=window.__igCtl;if(!kk)return;if(kk.stopAutoCenter)kk.stopAutoCenter();kk.scroll.targetY2=0;kk.scroll.targetY1=0;kk.autoCenter.lastTarget=0;kk.autoCenter.needed=false;};gt();setTimeout(gt,400);setTimeout(gt,1800);},11000);var xb=cr.querySelector('.btn');if(xb)xb.focus();}
// Figura de Shuhei en el vacío final: nubes de puntos de color (fotos hechas con Nano Banana), varias poses por idioma.
var fig={cv:null,raf:0,data:null,cur:0,t0:0,set:null,loading:false};
function figSet(){var l=(document.documentElement.lang||'').slice(0,2);var m={ja:['ja-yukata','ja-suit','base'],fr:['fr-1','fr-2','base'],es:['es-1','es-2','base']};return m[l]||['base','ja-suit','es-1'];}
var IMGS={};function im(k){if(!IMGS[k]){var i=new Image();i.src='/shuhei/igloo/assets/fig-'+k+'.webp';IMGS[k]=i;}return IMGS[k];}
var SCP={ja:["日本語・フランス語・スペイン語のレッスン","スペイン語のレッスン、オンラインでも対面でも","通訳・翻訳もお任せください","フランス語のレッスン","手続きや同行もサポートします","企業との橋渡し役もします","日本語のレッスン"],es:["Clases de japonés, francés y español","Clases de español, en línea o en persona","Traducción e interpretación","Clases de francés","Trámites y gestiones en Japón","Intermediario con empresas","Clases de japonés"],fr:["Cours de japonais, de français et d\u2019espagnol","Cours d\u2019espagnol, en ligne ou en personne","Traduction et interprétation","Cours de français","Démarches et formalités au Japon","Intermédiaire auprès des entreprises","Cours de japonais"],en:["Japanese, French and Spanish lessons","Spanish lessons, online or in person","Translation and interpreting","French lessons","Paperwork and errands in Japan","Intermediary with companies","Japanese lessons"]};
var SCK=["base","es-1","es-2","fr-1","fr-2","ja-suit","ja-yukata"];window.__igSC={SCP:SCP,SCK:SCK};
function figStart(){if(!cr||fig.raf)return;
if(!fig.sc){var lg=(document.documentElement.lang||"en").slice(0,2),ph=SCP[lg]||SCP.en,main=figSet()[0],o=SCK.indexOf(main);if(o<0)o=0;
var list=[];for(var q=0;q<SCK.length;q++){var kk=(o+q)%SCK.length;list.push({k:SCK[kk],t:ph[kk]});}
var sc=el("div","ig-sc"),stg=el("div","ig-sc-st"),imgs=[],cap=el("p","ig-sc-cap",""),dots=el("div","ig-sc-dots"),pv=el("button","ig-sc-pn","\u2039"),nx=el("button","ig-sc-pn","\u203a");
pv.type=nx.type="button";pv.setAttribute("aria-label","previous");nx.setAttribute("aria-label","next");
for(var m=0;m<3;m++){var im2=document.createElement("img");im2.alt="";im2.draggable=false;imgs.push(im2);stg.appendChild(im2);}
list.forEach(function(x,j){im(x.k);var d=el("button","ig-sc-dt","");d.type="button";d.setAttribute("aria-label",String(j+1));d.onclick=function(){set(j)};dots.appendChild(d);});
var cur=0,n=list.length;
function set(j){cur=(j+n)%n;var L=list[(cur+n-1)%n],C=list[cur],Rr=list[(cur+1)%n];imgs[0].src=im(L.k).src;imgs[1].src=im(C.k).src;imgs[2].src=im(Rr.k).src;imgs[0].className="l";imgs[1].className="c";imgs[2].className="r";
cap.classList.remove("in");void cap.offsetWidth;cap.textContent=C.t;cap.classList.add("in");Array.prototype.forEach.call(dots.children,function(d,m2){d.classList.toggle("on",m2===cur);});}
pv.onclick=function(){set(cur-1);rst();};nx.onclick=function(){set(cur+1);rst();};
var tm=0,hov=false;function rst(){clearInterval(tm);tm=setInterval(function(){if(!hov&&cr.classList.contains("on"))set(cur+1);},4200);fig.tm=tm;}
sc.addEventListener("mouseenter",function(){hov=true;});sc.addEventListener("mouseleave",function(){hov=false;});
var sx=null;stg.addEventListener("pointerdown",function(e){sx=e.clientX;});stg.addEventListener("pointerup",function(e){if(sx===null)return;var d=e.clientX-sx;sx=null;if(Math.abs(d)>40){set(cur+(d<0?1:-1));rst();}});
var row2=el("div","ig-sc-bar");row2.appendChild(pv);row2.appendChild(cap);row2.appendChild(nx);
sc.appendChild(stg);sc.appendChild(row2);sc.appendChild(dots);cr.insertBefore(sc,cr.firstChild);fig.sc=sc;fig.set=set;fig.rst=rst;}
fig.set(0);fig.rst();fig.raf=1;}
function figStop(){if(fig.raf){clearInterval(fig.tm);fig.raf=0;}}

// Holograma del portal final: la figura de Shuhei en partículas de color sustituye al pingüino; cada flecha cambia de idioma/pose
var hg={cv:null,on:false,raf:0,N:0,X:null,Y:null,VX:null,VY:null,seed:null,mx:-9,my:-9};
var HGP=['ja-yukata','fr-1','es-1'];var HGT={ja:'こんにちは、しゅうへいです。フランス語・スペイン語・英語のレッスン、通訳・翻訳をしています。',fr:'Bonjour, je suis Shuhei. Je donne des cours de japonais, je traduis et je vous aide dans vos démarches au Japon.',es:'Hola, soy Shuhei. Doy clases de japonés, traduzco y ayudo con trámites y gestiones en Japón.'};var HGL=['ja','fr','es'];
function hgStart(){if(hg.cv)return;
var c=document.createElement('canvas');c.className='ig-hg';document.body.appendChild(c);hg.cv=c;HGP.forEach(im);
var cx=c.getContext('2d'),fade=0,cur='',prev='',tc=0;var bub=document.createElement('div');bub.className='ig-hgb';bub.setAttribute('lang','ja');document.body.appendChild(bub);var bk='';
window.addEventListener('mousemove',function(e){hg.mx=e.clientX;hg.my=e.clientY;});
function draw(k,al,w,h,now,tilt){var g=im(k);if(!g.complete||!g.naturalWidth||al<0.01)return;var hh=h*0.82,ww=g.naturalWidth/g.naturalHeight*hh,sway=Math.sin(now/1500)*0.015;
cx.save();cx.globalAlpha=al;cx.translate(w/2,h*0.9);cx.transform(1,0,tilt+sway,1,0,0);cx.scale(1-Math.abs(tilt)*0.2,1);cx.save();var cs=cx.createRadialGradient(0,0,2,0,0,ww*0.4);cs.addColorStop(0,'rgba(0,10,30,.6)');cs.addColorStop(1,'rgba(0,10,30,0)');cx.scale(1,0.2);cx.fillStyle=cs;cx.beginPath();cx.arc(0,0,ww*0.4,0,6.2832);cx.fill();cx.restore();cx.save();cx.globalAlpha=al*0.22;cx.scale(1,-0.18);cx.drawImage(g,-ww/2,-hh,ww,hh);cx.restore();cx.shadowColor='rgba(120,215,255,.8)';cx.shadowBlur=26;var fl=0.93+Math.sin(now/90)*0.03+Math.sin(now/37)*0.02;cx.globalAlpha=al*fl;cx.drawImage(g,-ww/2,-hh,ww,hh);cx.shadowBlur=0;cx.globalCompositeOperation='source-atop';var sy=((now/22)%hh);for(var yy=-hh;yy<0;yy+=4){cx.fillStyle='rgba(150,225,255,.10)';cx.fillRect(-ww/2,yy,ww,1.4);}
var bd=cx.createLinearGradient(0,-hh,0,0);bd.addColorStop(0,'rgba(120,210,255,0)');bd.addColorStop(1,'rgba(120,210,255,.28)');cx.fillStyle=bd;cx.fillRect(-ww/2,-hh,ww,hh);cx.fillStyle='rgba(200,240,255,.22)';cx.fillRect(-ww/2,-hh+((now/9)%hh),ww,10);cx.restore();}
function beam(w,h,al,now){cx.save();cx.globalAlpha=al;var bx=w/2,by=h*0.9,tw=w*0.46,bw=w*0.2;var gg=cx.createLinearGradient(0,by,0,h*0.02);gg.addColorStop(0,'rgba(140,225,255,.55)');gg.addColorStop(0.55,'rgba(140,225,255,.14)');gg.addColorStop(1,'rgba(140,225,255,0)');cx.filter='blur(7px)';cx.fillStyle=gg;cx.beginPath();cx.moveTo(bx-bw,by);cx.lineTo(bx-tw,h*0.02);cx.lineTo(bx+tw,h*0.02);cx.lineTo(bx+bw,by);cx.closePath();cx.fill();cx.filter='none';
var pw=w*0.4;var pg=cx.createRadialGradient(bx,by-6,4,bx,by,pw);pg.addColorStop(0,'rgba(40,70,110,.95)');pg.addColorStop(0.7,'rgba(18,34,64,.96)');pg.addColorStop(1,'rgba(10,20,40,.9)');cx.save();cx.translate(bx,by);cx.scale(1,0.2);cx.translate(-bx,-by);cx.fillStyle=pg;cx.beginPath();cx.arc(bx,by,pw,0,6.2832);cx.fill();cx.lineWidth=5;cx.strokeStyle='rgba(150,230,255,.9)';cx.stroke();cx.restore();
var rg=cx.createRadialGradient(bx,by,2,bx,by,w*0.34);rg.addColorStop(0,'rgba(210,245,255,.95)');rg.addColorStop(0.35,'rgba(120,215,255,.5)');rg.addColorStop(1,'rgba(120,215,255,0)');cx.save();cx.translate(bx,by);cx.scale(1,0.22);cx.translate(-bx,-by);cx.fillStyle=rg;cx.beginPath();cx.arc(bx,by,w*0.34,0,6.2832);cx.fill();cx.restore();
cx.strokeStyle='rgba(200,242,255,'+(0.55+Math.sin(now/300)*0.2).toFixed(2)+')';cx.lineWidth=1.5;for(var q=0;q<3;q++){var rr=w*(0.1+((now/2600+q/3)%1)*0.26);cx.beginPath();cx.ellipse(bx,by,rr,rr*0.22,0,0,6.2832);cx.globalAlpha=al*(1-((now/2600+q/3)%1));cx.stroke();}cx.restore();}
function fr(now){hg.raf=requestAnimationFrame(fr);
fade+=((hg.on?1:0)-fade)*0.08;c.style.opacity=fade.toFixed(3);bub.classList.toggle('on',fade>0.6);document.body.classList.toggle('ig-hg-on',fade>0.6);if(fade<0.01)return;
var L=window.__igCtl&&window.__igCtl.scrollComposers&&window.__igCtl.scrollComposers[2]&&window.__igCtl.scrollComposers[2].passes[0].scene,cl=L&&L.containerparticles?L.containerparticles.currentLink:0;
var nm=HGP[((cl|0)%3+3)%3];if(nm!==cur){prev=cur;cur=nm;tc=now;var li=HGL[HGP.indexOf(nm)];bub.classList.add('sw');setTimeout(function(){bub.textContent=HGT[li];bub.setAttribute('lang',li);bub.classList.remove('sw');},350);}
var dpr=Math.min(2,window.devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);}
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
var r=c.getBoundingClientRect(),tilt=Math.max(-1,Math.min(1,(hg.mx-(r.left+w/2))/(window.innerWidth/2)))*0.1,a=Math.min(1,(now-tc)/450);
beam(w,h,1,now);if(prev)draw(prev,1-a,w,h,now,tilt);draw(cur,a,w,h,now,tilt);}
hg.raf=requestAnimationFrame(fr);}

var rv=null;
function buildRv(){var Q=R&&R.rv;if(!Q)return;rv=el('div','ig-rv');rv.setAttribute('role','dialog');rv.setAttribute('aria-label',Q.t);
var bx=el('form','ig-rv-box');bx.setAttribute('novalidate','');bx.appendChild(el('h3','',Q.t));
function fld(lab,node){var w=el('label','',lab);w.appendChild(node);bx.appendChild(w);return node;}
function sel(a){var z=document.createElement('select');a.forEach(function(t){var o=document.createElement('option');o.textContent=t;z.appendChild(o);});return z;}
var inp=document.createElement('input');inp.type='text';inp.autocomplete='off';fld(Q.n,inp);
var s1=fld(Q.s,sel(Q.so)),s2=fld(Q.f,sel(Q.fo)),s3=fld(Q.l,sel(Q.lo));
var dd=document.createElement('input');dd.type='text';dd.autocomplete='off';fld(Q.d,dd);
var mm=document.createElement('textarea');mm.rows=3;fld(Q.m,mm);
var note=el('p','ig-rv-note','');var go=el('button','ig-rv-go',Q.go);go.type='submit';
var cl=el('button','ig-rv-x',Q.c);cl.type='button';
bx.appendChild(go);bx.appendChild(note);bx.appendChild(cl);rv.appendChild(bx);document.body.appendChild(rv);
function shut(){rv.classList.remove('on');document.body.classList.remove('ig-rv-open');}
cl.onclick=shut;rv.addEventListener('click',function(e){if(e.target===rv)shut();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&rv.classList.contains('on'))shut();});
bx.onsubmit=function(e){e.preventDefault();var t=Q.hi+String.fromCharCode(10)+(inp.value?Q.n+': '+inp.value+String.fromCharCode(10):'')+Q.s+': '+s1.value+String.fromCharCode(10)+Q.f+': '+s2.value+String.fromCharCode(10)+Q.l+': '+s3.value+String.fromCharCode(10)+(dd.value?Q.d+': '+dd.value+String.fromCharCode(10):'')+(mm.value?mm.value:'');
var done=function(){note.textContent=Q.ok;window.open(C.link,'_blank','noopener');};
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){note.textContent=t;});}else{note.textContent=t;}};}
function openRv(){if(!R||!R.rv)return go(1);if(!rv)buildRv();rv.classList.add('on');document.body.classList.add('ig-rv-open');var f=rv.querySelector('input');if(f)f.focus();}
if(R){var cb=document.createElement('button');cb.type='button';cb.textContent=R.btn;cb.style.display='none';d.insertBefore(cb,b2);cb.onclick=showCr;}
${COLAPSO_JS}
var acc=0,tl=0,busy=false,endT=0;setInterval(function(){if(atEnd()){if(!endT)endT=Date.now();}else endT=0;},300);function dw(){return endT&&Date.now()-endT>(window.__igPagina?900:3500);}function toTop(){if(window.__igPagina){acc=0;window.__igPagina();return;}if(busy)return;busy=true;acc=0;if(window.__igCollapse)window.__igCollapse(false);var gt=function(){var kk=window.__igCtl;if(!kk)return;if(kk.stopAutoCenter)kk.stopAutoCenter();kk.scroll.targetY2=0;kk.scroll.targetY1=0;kk.autoCenter.lastTarget=0;kk.autoCenter.needed=false;};gt();setTimeout(gt,400);setTimeout(gt,1800);setTimeout(function(){busy=false;},3000);}
function atEnd(){var k=window.__igCtl;return k&&window.__igMx&&k.scroll.y/window.__igMx>0.85&&!document.body.classList.contains('ig-cr-open')&&!document.body.classList.contains('ig-rv-open')&&!document.documentElement.classList.contains('pag');}
window.addEventListener('wheel',function(e){if(!atEnd()){acc=0;return;}if(e.deltaY>0){if(!dw())return;acc+=e.deltaY;if(acc>(window.__igPagina?350:1200))toTop();}else acc=0;},{passive:true,capture:true});window.__igTop=toTop;
window.addEventListener('keydown',function(e){if(atEnd()&&dw()&&(e.key==='ArrowDown'||e.key==='PageDown'||e.key==='End'))toTop();});
window.addEventListener('touchstart',function(e){tl=e.touches[0].clientY;},{passive:true});window.addEventListener('touchend',function(e){var dy=tl-e.changedTouches[0].clientY;if(atEnd()&&dw()&&dy>(window.__igPagina?60:160))toTop();},{passive:true});
setInterval(function(){var k=window.__igCtl;if(!k||!window.__igMx)return;var v=Math.max(0,Math.min(1,k.scroll.y/window.__igMx));bar.style.width=(v*100)+'%';b1.style.visibility=v<0.04?'hidden':'visible';b2.style.visibility=v>0.9?'hidden':'visible';if(cb)cb.style.display=v>0.9?'':'none';
hgStart();hg.on=v>0.86;try{var HS=k.scrollComposers[2].passes[0].scene.children.filter(function(o){return o.name==='volume particles'})[0];if(HS&&!HS.__igH){HS.__igH=1;var rv0=HS.visible;Object.defineProperty(HS,'visible',{configurable:true,get:function(){return rv0&&!(hg.on&&hg.cv);},set:function(x){rv0=x;}});}}catch(e){}if(v<0.8){shown=false;if(window.__igCollapse)window.__igCollapse(false);}},200);
})();
})();`;
}

export const PARTICULAS = {
  fuente: 'Twemoji (jdecked, CC-BY 4.0) + three-spritetext/ejemplos de three.js (MIT) + spritesheet de intro_particles de igloo',
  reemplazos: [[DESDE, HASTA]],
  script: (id) => {
    if (!IDS.includes(id)) throw new Error('id desconocido: ' + id);
    return cliente(CONF[id], id);
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(DEST, { recursive: true });
  for (const id of IDS) fs.writeFileSync(path.join(DEST, `particulas-${id}.js`), PARTICULAS.script(id));
  console.log('ok: particulas-<id>.js para', IDS.join(', '));
}
