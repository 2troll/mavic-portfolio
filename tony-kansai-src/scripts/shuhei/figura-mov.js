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
