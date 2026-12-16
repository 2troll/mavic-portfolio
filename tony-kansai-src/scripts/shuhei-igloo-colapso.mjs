// Colapso final de la escena del igloo (JS cliente, sin backticks ni backslashes).
// Técnica: NO es una animación nueva. La última escena (sala con partículas, suelo, cilindro de texto,
// forcefield, humo) ya se construye con su propia línea de tiempo (scene.timeline.progress(p)).
// Aquí se toma el control de ese progreso y se recorre al revés de 1 a 0 (easing inOut): las partículas
// vuelven al ruido (uShowNoise), el suelo/humo/forcefield se desvanecen y la cámara se aleja, o sea
// el mismo "build" del principio en sentido inverso. Al llegar a 0 se llama al callback (créditos).
// API: window.__igCollapse(true, cb)  -> colapsa y al terminar llama cb
//      window.__igCollapse(false)     -> reconstruye (vuelve al progreso real del scroll) y cancela cb
// Con prefers-reduced-motion no hace nada y llama cb en el acto.
export const COLAPSO_JS = `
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
`;
