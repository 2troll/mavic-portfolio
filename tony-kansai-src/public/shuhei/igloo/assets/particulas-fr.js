(()=>{
'use strict';
var C={"nav":["Début","Réserver"],"pal":["#b8364f","#8f7bc4","#d9a6bd","#4a5a9a"],"lab":[],"pat":"ani","ic":[],"atlas":{"cols":6,"rows":3,"names":["es_quijote","en_shake","ja_genji","es_quijote1605","en_folio","fr_hugo","fr_moliere","g_ja_0","g_ja_1","g_ja_2","g_fr_0","g_fr_1","g_fr_2","g_es_0","g_es_1","g_es_2","g_en_0","g_en_1"]},"link":"https://line.me/ti/p/HVsSYrtFPd","cred":{"hint":"Faites défiler pour avancer · touchez une pierre pour l’ouvrir","title":"Shuhei","sub":"Langues et démarches au Japon","btn":"Générique","close":"Fermer","bye":"À un de ces jours, on se reverra.","sig":"Hanma Labs","rv":{"t":"Réserver","n":"Nom","s":"Service","so":["Cours","Interprétariat ou traduction","Démarches et accompagnement","Autre"],"f":"Format","fo":["En ligne","En présentiel","En marchant dans un parc"],"l":"Langue","lo":["Japonais","Français","Espagnol","Anglais"],"d":"Date et heure souhaitées","m":"Votre besoin, votre niveau…","go":"Envoyer par LINE","ok":"Message copié. Collez-le dans la discussion LINE puis envoyez-le.","hi":"Bonjour, je souhaite réserver avec Shuhei.","c":"Fermer"}}};
var SRC=document.currentScript&&document.currentScript.src;
// Sin partículas si el sistema pide menos movimiento.
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var movil=Math.min(innerWidth,innerHeight)<600||matchMedia('(pointer:coarse)').matches;
function listo(f){if(window.__igloo)f(window.__igloo);else addEventListener('igloo-ready',function(){f(window.__igloo)},{once:true});}
function rnd(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x);}
listo(function(G){
  var img=new Image();
  img.onload=function(){montar(G,img);};
  img.src=(SRC?SRC.replace(/particulas-[a-z]+.js.*$/,''):'/shuhei/igloo/assets/')+'particulas/atlas.png'+(SRC&&SRC.indexOf('?')>0?SRC.slice(SRC.indexOf('?')):'');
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
st.textContent+='body.ig-cr-open .ig-snow{display:none}.ig-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}body .ig-nav button,body .ig-hint,body .ig-lang{color:#0f2238;text-shadow:none;border:1px solid rgba(255,255,255,.85);border-top-color:#fff;background:linear-gradient(160deg,rgba(240,248,255,.86),rgba(168,200,230,.64));box-shadow:0 8px 24px rgba(40,70,110,.26),inset 0 1px 0 #fff,inset 0 -10px 18px rgba(131,161,197,.38)}body .ig-lang a{color:#0f2238}body .ig-lang a[aria-current]{background:#fff;color:#0f2238;box-shadow:0 1px 6px rgba(40,70,110,.3)}body .ig-nav button:hover,body .ig-lang a:hover{background:rgba(255,255,255,.9)}body .ig-cr .btn,body .ig-cr .x{color:#0f2238;border:1px solid rgba(255,255,255,.85);background:linear-gradient(160deg,rgba(240,248,255,.9),rgba(168,200,230,.7));box-shadow:0 6px 20px rgba(0,0,0,.35),inset 0 1px 0 #fff,inset 0 -8px 14px rgba(131,161,197,.4)}';
st.textContent+='.ig-rv{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(150,185,220,.35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.ig-rv.on{display:flex}.ig-rv-box{width:min(440px,100%);max-height:92vh;overflow:auto;box-sizing:border-box;padding:24px;border-radius:20px;color:#0f2238;font-family:IBM Plex Mono,ui-monospace,monospace;border:1px solid rgba(255,255,255,.9);background:linear-gradient(160deg,rgba(244,250,255,.94),rgba(176,206,234,.82));box-shadow:0 24px 60px rgba(30,60,100,.4),inset 0 1px 0 #fff,inset 0 -18px 30px rgba(131,161,197,.35)}.ig-rv-box h3{margin:0 0 16px;font:600 20px/1.2 IBM Plex Mono,ui-monospace,monospace}.ig-rv-box label{display:block;margin:0 0 12px;font:500 13px/1.3 IBM Plex Mono,ui-monospace,monospace}.ig-rv-box input,.ig-rv-box select,.ig-rv-box textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.95);background:rgba(255,255,255,.62);color:#0f2238;font:500 15px/1.3 IBM Plex Mono,ui-monospace,monospace}.ig-rv-box input:focus-visible,.ig-rv-box select:focus-visible,.ig-rv-box textarea:focus-visible,.ig-rv-go:focus-visible,.ig-rv-x:focus-visible{outline:3px solid #10131c;outline-offset:2px}.ig-rv-go,.ig-rv-x{display:block;width:100%;min-height:44px;margin-top:8px;border-radius:12px;cursor:pointer;font:600 15px/1 IBM Plex Mono,ui-monospace,monospace;color:#0f2238;border:1px solid rgba(255,255,255,.95)}.ig-rv-go{background:#fff;box-shadow:0 6px 18px rgba(30,60,100,.3)}.ig-rv-x{background:rgba(255,255,255,.35)}.ig-rv-note{margin:10px 0 0;font:500 13px/1.45 IBM Plex Mono,ui-monospace,monospace;white-space:pre-wrap}body.ig-rv-open .ig-nav,body.ig-rv-open .ig-hint,body.ig-rv-open .ig-lang{display:none}';
st.textContent+='.ig-cr .ig-fig{width:min(70vw,380px);height:min(52vh,500px);display:block;margin:0 auto 6px;pointer-events:none}';
st.textContent+='body.ig-cr-open .ig-lang,body.ig-cr-open .ig-nav,body.ig-cr-open .ig-hint{display:none}.ig-nav button,.ig-cr .x{min-height:44px;min-width:44px;box-sizing:border-box}.ig-nav button:focus-visible,.ig-lang a:focus-visible,.ig-cr .btn:focus-visible,.ig-cr .x:focus-visible{outline:3px solid #10131c;outline-offset:2px;box-shadow:0 0 0 5px #fff}.ig-lang a:hover{background:rgba(255,255,255,.2)}@media(prefers-reduced-motion:reduce){.ig-nav button,.ig-hint,.ig-lang,.ig-cr .btn{transition:none}}@media(max-width:430px){.ig-lang a{font-size:13px;padding:0 10px}.ig-lang{max-width:96vw}.ig-nav{left:12px;right:12px;gap:8px;justify-content:flex-end;flex-wrap:wrap}.ig-nav button{padding:0 14px;font-size:14px}.ig-hint{max-width:80vw;font-size:13px;padding:10px 14px}}.ig-nav{bottom:max(18px,env(safe-area-inset-bottom))}.ig-hint{bottom:calc(78px + env(safe-area-inset-bottom))}';
st.textContent+='.ig-cr.fin{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:24px;box-sizing:border-box;background:#05070d;animation:igvoid 2.4s ease both}.ig-cr .bye{margin:0;font-size:clamp(20px,3.2vw,30px);line-height:1.45;max-width:min(640px,88vw);opacity:.92}.ig-cr .sig{margin:0 0 26px;font-size:13px;letter-spacing:.32em;text-transform:uppercase;opacity:.5}.ig-cr .row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}.ig-cr .row .btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;box-sizing:border-box;padding:0 28px}@keyframes igvoid{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ig-cr.fin{animation:none}}';
st.textContent+='body .ig-nav button,body .ig-hint,body .ig-lang,body .ig-lang a,.ig-cr .btn,.ig-cr .x,.ig-rv-go,.ig-rv-x{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.38);background:linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.08));-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.7),inset 0 -1px 0 rgba(255,255,255,.14),inset 0 0 14px rgba(255,255,255,.1),0 8px 28px rgba(0,0,0,.28)}body .ig-lang{border-radius:999px}body .ig-lang a{border:0;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}body .ig-lang a[aria-current],body .ig-lang a.on{background:rgba(255,255,255,.32);border-radius:999px;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}.ig-rv-box{color:#fff;border:1px solid rgba(255,255,255,.35);background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.08));-webkit-backdrop-filter:blur(34px) saturate(180%);backdrop-filter:blur(34px) saturate(180%);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.65),inset 0 -1px 0 rgba(255,255,255,.12),0 24px 70px rgba(0,0,0,.45)}.ig-rv-box h3,.ig-rv-box label,.ig-rv-note{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.3)}.ig-rv-box input,.ig-rv-box select,.ig-rv-box textarea{color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.32);box-shadow:inset 0 1px 3px rgba(0,0,0,.18)}.ig-rv-box option{color:#0f2238}.ig-rv{background:rgba(10,18,32,.45)}.ig-rv-go{background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.22));color:#0b1626;text-shadow:none}';
document.head.appendChild(st);
var path=location.pathname,cur=['ja','es','fr','en'].filter(function(l){return path.indexOf('/shuhei/'+l+'/')===0})[0]||'ja';
var lb=document.createElement('nav');lb.className='ig-lang';lb.setAttribute('aria-label','Language');
[['ja','日本語'],['es','Español'],['fr','Français'],['en','English']].forEach(function(l){var a=document.createElement('a');a.href='/shuhei/'+l[0]+'/';a.textContent=l[1];a.lang=l[0];if(l[0]===cur)a.setAttribute('aria-current','page');lb.appendChild(a);});
document.body.appendChild(lb);
var d=document.createElement('div');d.className='ig-nav';d.setAttribute('role','navigation');
var b1=document.createElement('button');b1.type='button';b1.textContent='↑ '+N[0];
var b2=document.createElement('button');b2.type='button';b2.textContent=N[1];
var bar=document.createElement('div');bar.className='ig-bar';
function go(f){var k=window.__igCtl;if(!k)return;if(k.stopAutoCenter)k.stopAutoCenter();k.scroll.targetY2=f?window.__igMx:0;}
b1.onclick=function(){go(0)};b2.onclick=function(){openRv()};
d.appendChild(b1);d.appendChild(b2);document.body.appendChild(d);document.body.appendChild(bar);
if(R&&R.hint){var hn=document.createElement('div');hn.className='ig-hint';hn.textContent=R.hint;document.body.appendChild(hn);setTimeout(function(){hn.classList.add('off')},14000);var hq=document.createElement('button');hq.type='button';hq.textContent='?';hq.setAttribute('aria-label',R.hint);hq.onclick=function(){hn.classList.remove('off');setTimeout(function(){hn.classList.add('off')},9000)};d.insertBefore(hq,b1);}
// Créditos de película al llegar al final: una sola pasada, termina en una tarjeta con contacto
var cr=null,shown=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
function buildCr(){if(!R)return;cr=el('div','ig-cr fin');cr.setAttribute('role','dialog');cr.setAttribute('aria-label',R.title);
function btn(t,f){var b=el('button','btn',t);b.type='button';b.onclick=f;return b;}
function hide(){figStop();cr.classList.remove('on');document.body.classList.remove('ig-cr-open');}
cr.appendChild(el('p','bye',R.bye));cr.appendChild(el('p','sig','Hanma Labs'));
var row=el('div','row');
row.appendChild(btn(R.rv?R.rv.t:N[1],function(){openRv();}));
row.appendChild(btn('↑ '+N[0],function(){hide();go(0);if(window.__igCollapse)window.__igCollapse(false);}));
cr.appendChild(row);document.body.appendChild(cr);}
function showCr(){if(!R)return;if(!cr)buildCr();cr.classList.add('on');document.body.classList.add('ig-cr-open');shown=true;figStart();var xb=cr.querySelector('.btn');if(xb)xb.focus();}
// Figura de Shuhei en el vacío final: nubes de puntos de color (fotos hechas con Nano Banana), varias poses por idioma.
// Movimiento: respiración y balanceo, saludo (brazo si está alzado + inclinación de cabeza y torso) y paso fluido entre poses.
// Render: «dither» (semitono Bayer 8x8 en un solo color de la paleta). ?dither=0 en la URL devuelve los puntos de color.
var fig={cv:null,raf:0,data:null,cur:0,t0:0,set:null,loading:false,fps:0};
function figSet(){var l=(document.documentElement.lang||'').slice(0,2);var m={ja:['ja-yukata','ja-suit','base'],fr:['fr-1','fr-2','base'],es:['es-1','es-2','base']};return m[l]||['base','ja-suit','es-1'];}
// Prepara una pose: decodifica, ordena por bandas de altura (así el punto j de una pose se empareja con el j de otra y el paso es fluido) y calcula pesos de cabeza y brazo.
function figPrep(bs){var n=bs.length/5,o=[],q,j;for(q=0;q<n;q++){var x=(bs.charCodeAt(q*5)/255)*1.2-0.6,y=bs.charCodeAt(q*5+1)/255;o.push([Math.floor(y*45)*10+(x+0.6)/1.2*9.99,q]);}
o.sort(function(a,b){return a[0]-b[0];});var P=new Float32Array(n*5);
for(j=0;j<n;j++){q=o[j][1];P[j*5]=(bs.charCodeAt(q*5)/255)*1.2-0.6;P[j*5+1]=bs.charCodeAt(q*5+1)/255;P[j*5+2]=bs.charCodeAt(q*5+2);P[j*5+3]=bs.charCodeAt(q*5+3);P[j*5+4]=bs.charCodeAt(q*5+4);}
var hs=[];for(j=0;j<n;j++)if(P[j*5+1]>0.88)hs.push(P[j*5]);hs.sort(function(a,b){return a-b;});P.hx=hs.length?hs[hs.length>>1]:0;
var wH=new Float32Array(n),wA=new Float32Array(n),up=0,na=0;
function ss(a,b,v){var t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);}
for(j=0;j<n;j++){var x2=P[j*5],y2=P[j*5+1];wH[j]=ss(0.83,0.89,y2);wA[j]=ss(P.hx-0.10,P.hx-0.16,x2)*ss(0.40,0.50,y2)*(1-wH[j]);if(wA[j]>0.5){na++;if(y2>0.80)up++;}}
P.wH=wH;P.wA=wA;P.raised=na?up/na:0;return P;}
function figStart(){if(!cr||fig.raf)return;if(!fig.cv){fig.cv=document.createElement('canvas');fig.cv.className='ig-fig';fig.cv.setAttribute('aria-hidden','true');cr.insertBefore(fig.cv,cr.firstChild);}
if(!fig.data){if(fig.loading)return;fig.loading=true;fetch('/shuhei/igloo/assets/poses.json').then(function(r){return r.json();}).then(function(d){for(var kk in d){d[kk]=figPrep(atob(d[kk]));}fig.data=d;fig.loading=false;if(cr&&cr.classList.contains('on'))figStart();}).catch(function(){fig.loading=false;});return;}
fig.set=figSet().filter(function(k){return fig.data[k];});if(!fig.set.length)return;
var cv=fig.cv,cx=cv.getContext('2d'),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var mv=Math.min(innerWidth,innerHeight)<600||matchMedia('(pointer:coarse)').matches;
var nav0=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};var dith=!/[?&]dither=0/.test(location.search+'&'+(nav0.name||''));
var STR=mv?2:1,N=Math.floor(fig.data[fig.set[0]].length/5/STR);
var X=new Float32Array(N),Y=new Float32Array(N),FX=new Float32Array(N),FY=new Float32Array(N),CR=new Float32Array(N*3),FC=new Float32Array(N*3),S1=new Float32Array(N),S2=new Float32Array(N);
var i;for(i=0;i<N;i++){X[i]=(Math.random()-0.5)*3;Y[i]=Math.random()*2-0.5;S1[i]=Math.random();S2[i]=Math.random();CR[i*3]=CR[i*3+1]=CR[i*3+2]=40;}
var POSE=7000,TR=1700,idx=-1,tp0=0,lt=0,done=false,lastW=0;
var pal=(C&&C.pal)||['#c4623b','#e8a15a','#f2d9b4','#9c3d2a'];var dc=pal[2]||'#f2d9b4';var dr=parseInt(dc.slice(1,3),16),dg=parseInt(dc.slice(3,5),16),db=parseInt(dc.slice(5,7),16);
// matriz Bayer 8x8 normalizada a 0..1
var BY=(function(){function bm(n){if(n===2)return [[0,2],[3,1]];var h=n/2,b=bm(h),r=[],B=[[0,2],[3,1]];for(var y=0;y<n;y++){r.push([]);for(var x=0;x<n;x++)r[y].push(4*b[y%h][x%h]+B[Math.floor(y/h)][Math.floor(x/h)]);}return r;}var m=bm(8),f=new Float32Array(64);for(var a=0;a<8;a++)for(var c=0;c<8;c++)f[a*8+c]=(m[a][c]+0.5)/64;return f;})();
var oc=document.createElement('canvas'),ox2=oc.getContext('2d'),AW=null,AL=null,img=null,CELL=mv?3:2.5;
var KR=3,KER=[];for(var ky=-KR;ky<=KR;ky++)for(var kx=-KR;kx<=KR;kx++){var d2=(kx*kx+ky*ky)/(KR*KR+0.5);if(d2<1)KER.push([kx,ky,(1-d2)*(1-d2)]);}
function frame(now){fig.raf=requestAnimationFrame(frame);if(!cr.classList.contains('on'))return;
var dtm=lt?now-lt:16;lt=now;fig.fps=fig.fps*0.95+(1000/Math.max(4,dtm))*0.05;
if(!fig.t0)fig.t0=now;var el=rm?0:now-fig.t0;
var k=rm?0:Math.floor(el/POSE),hold=rm?1e6:el-k*POSE;
if(k!==idx){idx=k;tp0=now;for(i=0;i<N;i++){FX[i]=X[i];FY[i]=Y[i];FC[i*3]=CR[i*3];FC[i*3+1]=CR[i*3+1];FC[i*3+2]=CR[i*3+2];}}
var P=fig.data[fig.set[idx%fig.set.length]],hx=P.hx,wH=P.wH,wA=P.wA;
var tr=rm?1:Math.min(1,(now-tp0)/TR);if(rm&&done&&Math.abs(cv.clientWidth-lastW)<1)return;
var gu=Math.max(0,Math.min(1,(hold-(TR+500))/2800)),e=Math.pow(Math.sin(Math.PI*gu),2);if(rm)e=0;
var tt=rm?0:el;
var bre=Math.sin(tt*6.2832/4200),swa=Math.sin(tt*6.2832/6300),hd=Math.sin(tt*6.2832/5200+1.0)*0.024+e*0.05;
var wv=P.raised>0.25?0.30:0.05,arA=Math.sin(tt*6.2832/3700)*0.03+e*wv*Math.sin(tt*6.2832*2.4/1000);
var ca=Math.cos(arA),sa=Math.sin(arA),ch=Math.cos(hd),sh=Math.sin(hd),sy=0.0;
var apx=hx-0.12,apy=0.72,hpx=hx,hpy=0.86;
for(var j=0;j<N;j++){var s=j*STR,x=P[s*5],y=P[s*5+1];
// respiración: el pecho se ensancha y sube; balanceo suave desde los pies
var ch2=Math.exp(-Math.pow((y-0.66)/0.14,2));x=hx+(x-hx)*(1+0.014*bre*ch2);y+=0.005*bre*y*y;
x+=swa*0.012*Math.pow(y,1.4)+0.004*swa;
// saludo: el torso se inclina un poco y baja la cabeza
var ub=y<0.45?0:Math.min(1,(y-0.45)/0.15);y-=0.045*e*ub*(y-0.45)*1.2;y-=0.02*e*wH[s];
var a=wA[s];if(a>0){var dx=x-apx,dy=y-apy,rx=dx*ca-dy*sa,ry=dx*sa+dy*ca;x+=(apx+rx-x)*a;y+=(apy+ry-y)*a;}
var h=wH[s];if(h>0){var dx2=x-hpx,dy2=y-hpy,hx2=dx2*ch-dy2*sh,hy2=dx2*sh+dy2*ch;x+=(hpx+hx2-x)*h;y+=(hpy+hy2-y)*h;}
// paso entre poses: cada punto sale con retraso según su altura, curvado, sin saltos
var d=0.28*(1-P[s*5+1])+0.12*S1[j],u=Math.max(0,Math.min(1,(tr-d)/(1-0.4))),ez=u*u*(3-2*u),arc=Math.sin(Math.PI*ez)*0.06;
X[j]=FX[j]+(x-FX[j])*ez+(S1[j]-0.5)*arc;Y[j]=FY[j]+(y-FY[j])*ez+(S2[j]-0.5)*arc;
CR[j*3]=FC[j*3]+(P[s*5+2]-FC[j*3])*ez;CR[j*3+1]=FC[j*3+1]+(P[s*5+3]-FC[j*3+1])*ez;CR[j*3+2]=FC[j*3+2]+(P[s*5+4]-FC[j*3+2])*ez;}
var dpr=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h2=cv.clientHeight;if(!w||!h2)return;
var sc=h2*0.94,ox=w/2,oy=h2*0.98;
if(!dith){if(cv.width!==Math.round(w*dpr)||cv.style.imageRendering){cv.width=Math.round(w*dpr);cv.height=Math.round(h2*dpr);cv.style.imageRendering='';}
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h2);
for(var q=0;q<N;q++){cx.fillStyle='rgb('+(CR[q*3]|0)+','+(CR[q*3+1]|0)+','+(CR[q*3+2]|0)+')';cx.fillRect(ox+X[q]*sc,oy-Y[q]*sc,1.7,1.7);}
}else{
// dither: se suman las partículas en una rejilla pequeña (cobertura + luminosidad) y cada celda se enciende si supera el umbral Bayer
var W=Math.ceil(w/CELL),H=Math.ceil(h2/CELL);
if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;cv.style.imageRendering='pixelated';AW=new Float32Array(W*H);AL=new Float32Array(W*H);img=cx.createImageData(W,H);}
AW.fill(0);AL.fill(0);
for(var p=0;p<N;p++){var gx=Math.round((ox+X[p]*sc)/CELL),gy=Math.round((oy-Y[p]*sc)/CELL);if(gx<KR||gy<KR||gx>=W-KR||gy>=H-KR)continue;
var lum=(0.299*CR[p*3]+0.587*CR[p*3+1]+0.114*CR[p*3+2])/255;
for(var m=0;m<KER.length;m++){var kk2=KER[m],ii=(gy+kk2[1])*W+gx+kk2[0];AW[ii]+=kk2[2];AL[ii]+=kk2[2]*lum;}}
var dd=img.data;for(var yy=0;yy<H;yy++){for(var xx=0;xx<W;xx++){var o=yy*W+xx,cvg=AW[o],v=0;if(cvg>0.05){var lm=AL[o]/cvg;v=Math.min(1,cvg*0.5)*Math.min(1,Math.pow(Math.max(0,lm-0.04)*2.6,1.15));}
var on=v>BY[(yy&7)*8+(xx&7)];var q4=o*4;dd[q4]=dr;dd[q4+1]=dg;dd[q4+2]=db;dd[q4+3]=on?255:0;}}
cx.putImageData(img,0,0);}
done=true;lastW=w;}
fig.raf=requestAnimationFrame(frame);}
function figStop(){if(fig.raf){cancelAnimationFrame(fig.raf);fig.raf=0;}}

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

(function(){
var DUR=5200,REB=2200,st={on:false,cur:1,raf:0,cb:null,tok:0};
function scene(){var k=window.__igCtl;if(!k||!k.scrollComposers||!k.scrollComposers.length)return null;var s=k.scrollComposers[k.scrollComposers.length-1].passes[0].scene;return s&&s.timeline?s:null;}
function ease(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
function hook(s){if(s.__igHook)return;s.__igHook=true;var real=s.progress;
Object.defineProperty(s,'progress',{configurable:true,get:function(){return st.on?st.cur:real;},set:function(v){real=v;}});
s.__igReal=function(){return real;};}
function stop(){if(st.raf){cancelAnimationFrame(st.raf);st.raf=0;}}
function run(from,to,ms,done){stop();var t0=performance.now(),tok=++st.tok;
function step(now){if(tok!==st.tok)return;var u=Math.min(1,(now-t0)/ms);var tgt=typeof to==='function'?to():to;st.cur=from+(tgt-from)*ease(u);if(u<1){st.raf=requestAnimationFrame(step);}else{st.raf=0;st.cur=tgt;done&&done();}}
st.raf=requestAnimationFrame(step);}
window.__igCollapse=function(on,cb){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;var s=scene();
if(on){if(rm||!s){if(cb)cb();return;}hook(s);st.cb=cb||null;st.on=true;st.cur=s.__igReal?s.__igReal():1;
run(st.cur,0,DUR,function(){var f=st.cb;st.cb=null;setTimeout(function(){if(st.on&&f)f();},350);});}
else{if(!st.on)return;st.cb=null;if(!s){st.on=false;stop();return;}
run(st.cur,function(){return s.__igReal?s.__igReal():1;},REB,function(){st.on=false;});}
};
})();

setInterval(function(){var k=window.__igCtl;if(!k||!window.__igMx)return;var v=Math.max(0,Math.min(1,k.scroll.y/window.__igMx));bar.style.width=(v*100)+'%';b1.style.visibility=v<0.04?'hidden':'visible';b2.style.visibility=v>0.9?'hidden':'visible';if(cb)cb.style.display=v>0.9?'':'none';
if(v>0.985&&!shown){shown=true;if(window.__igCollapse)window.__igCollapse(true,showCr);else showCr();}if(v<0.8){shown=false;if(window.__igCollapse)window.__igCollapse(false);}},200);
})();
})();