// Textos y colores de la escena 3D (copia autorizada de igloo.inc adaptada a Shuhei).
// Cada entrada: [desde, hasta] sobre el bundle MINIFICADO mirror/assets/App3D-d68cb154.js.
// Regla de Luigi (16-12): TODO ocurre dentro de la propia escena igloo; ningun enlace a las paginas HTML internas.
// Solo se enlaza a LINE (contacto/reserva), que abre fuera.
// Fuente: CON_FUENTE_EXT = true usa tildes y japonés reales (atlas IBMPlexMono-Medium-ext que genera shuhei-igloo-fuente.mjs);
// false pasa es/fr/en/root a ASCII (el japonés no tiene versión ASCII).
// Cubos: la matriz `cubes` de la config Be admite cualquier número de entradas (aF, nF, interior, detalle y suelo del
// scroll se calculan con Be.cubes.length); los cubos extra se añaden tras el segundo, reutilizando cube1/cube3.
// Uso: for (const [a, b] of [...T.reemplazos, ...T.colores]) src = src.split(a).join(b)
// Verificacion: node shuhei-igloo-textos.mjs <ruta bundle>  (comprueba nº de apariciones de cada `desde`).

export const CON_FUENTE_EXT = process.env.IGLOO_FUENTE_EXT !== '0'

const LINE = 'https://line.me/ti/p/HVsSYrtFPd'

// Cadenas originales (el cuerpo de cada resumen es un literal de plantilla del bundle)
const D = {
  manifesto: 'manifesto:{title:"////// Manifesto",text:"Our mission is to build the next generation of consumer brands at the intersection of Community, AI, and crypto."}',
  copy: 'copyright:"// Copyright © 2026",rights:`Igloo, Inc.\nAll Rights Reserved.`',
  ui: 'scroll:"Scroll down to discover.",follow:"/// Follow Us",click:"Click to explore",clickDisabled:"???????????????",close:"Close"',
  social: 'social:[{name:"X",link:"https://twitter.com/iglooinc"},{name:"LI",link:"https://www.linkedin.com/company/igloo-incorporated"}],cubes:',
  c1head: 'title:"PORTFOLIO_CO_01 Pudgy Penguins",hash:"pudgy-penguins",date:"01/02/2020"',
  c1body: "`Pudgy Penguins, a creative venture founded in 2021, quickly gained attention for its unique IP and engaging community. In 2022, the company was acquired by Igloo Inc., a strategic move aimed at expanding its reach and capabilities. The acquisition by Igloo Inc. was part of a broader vision to transform and reposition Pudgy Penguins as a next-generation entertainment company and the face of Web3 worldwide.\n\nWe believe in a future where intellectual property, digital collectibles, and communities are born and thrive on the blockchain. Since our acquisition, Pudgy Penguins has leveraged its onchain origins to create a new model for consumer brands, shifting from a brand-and-consumer approach to a brand-and-participant model. Our business strategy focuses on expanding a vast range of content mediums, products, and experiences, driving people onchain into the new era of the internet. By harnessing the power of our vibrant community and the rich and whimsical universe of Pudgy Penguins, we're revolutionizing the way IP is created and experienced.`",
  c1soc: 'socialTitle:"/// Discover",social:[{name:"X",link:"https://x.com/pudgypenguins"},{name:"IG",link:"https://instagram.com/pudgypenguins"},{name:"LI",link:"https://www.linkedin.com/company/pudgy-penguins"},{name:"TK",link:"https://www.tiktok.com/@pudgypenguins"}],linkTitle:"/// Visit",links:[{name:"website",link:"https://www.pudgypenguins.com"}]',
  c2head: 'title:"PORTFOLIO_CO_02 Overpass",hash:"overpass",date:"06/01/2023"',
  c2body: "`OverpassIP was established as a solution to a significant licensing challenge faced by Pudgy Penguins, marking its inception with a crucial breakthrough in NFT licensing. The company empowers NFT holders by allowing them to submit their digital assets for potential licensing opportunities, offering a platform where collections can significantly amplify their growth and engagement. By participating in OverpassIP, collections open up a realm of possibilities for their brands, bringing their holders along for the ride through expansive licensing avenues.\n\nMoreover, brands seeking to enhance their initiatives can access a curated pool of NFTs on OverpassIP, selecting the intellectual property that best aligns with their strategic goals. This innovative approach not only facilitates dynamic partnerships between NFT creators and brands but also pioneers new frontiers in the utilization of digital assets within the broader market.`",
  c2soc: 'socialTitle:"/// Discover",social:[{name:"X",link:"https://twitter.com/OverpassIP"}],linkTitle:"/// Visit",links:[{name:"website",link:"https://www.overpassip.com"}]',
  links: 'links:[{title:"LinkedIn",url:"https://www.linkedin.com/company/igloo-incorporated",vdb:"peachesbody_64",scale:1.2},{title:"X / Twitter",url:"https://www.twitter.com/iglooinc",vdb:"x_64",scale:1.3},{title:"Medium",url:"https://medium.com/@iglooinc",vdb:"medium_32",scale:1.25}]'
}

// Sustituciones comunes (generadas por scripts/shuhei-igloo-ui-assets.py en images/ui/):
//  - logo grande: textura MSDF "SHUHEI" en lugar de la de IGLOO (mismo shader/animacion)
//  - cubos: el objeto interior (pinguino pudgy / overpass_logo) ya no se muestra dentro del cubo (mesh3 oculto, sin cargar sus archivos)
//    y el objeto del visor interior es la forma cristalina shattered_ring (copiada a ui/ para no tocar el resto de assets)
// Piedrecitas 3D del interior (orden de Luigi 17-12): por cada trozo de texto (titulo+cuerpo separados por §) una piedrecita
// que es un CLON de la malla del cubo con su MISMO material (hielo/piedra + tinte propio). Brillo suave = malla clonada
// en aditivo que sube al entrar (en cascada), al pasar el puntero y al fijarla con clic; el texto de ese trozo se resalta y el resto se atenua.
// Sin figuras, sin imagenes, sin backticks ni barras invertidas en el codigo cliente.
const PIEDRECITAS_JS = `function __pb(cu){
var sc=cu.scene,ix=cu.options.index,cf=Be.cubes[ix]&&Be.cubes[ix].interior,parts=cf&&cf.content?String(cf.content).split("§"):[];
var n=Math.min(8,Math.floor(parts.length/2));if(!n)return null;
var GC=["#35c9ff","#ff5fae","#34f08a","#ffb02e","#b36bff","#ff4d5e","#c8ff3a","#2ee6c4"],NL=String.fromCharCode(10),tint=cu.options.tint||"#cfe6ff",root=null,wasOpen=false,AC=null;
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function clean(s){return String(s).replace(/^[\\/\\s]+/,"").trim()}
function cl(v,a,z){return Math.max(a,Math.min(z,v))}
function chime(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();[660,990].forEach(function(f,k){var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+k*0.07;o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.04,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.35);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+0.4)})}catch(e){}}
var slOn=!1;function loadSl(){if(slOn)return;slOn=!0;var bs=document.createElement("script");bs.type="text/plain";bs.setAttribute("data-shoelace","/shuhei/igloo/sl");document.head.appendChild(bs);try{import("/shuhei/igloo/sl/shoelace-autoloader.js")}catch(e){}}
function build(){
root=mk("div","ig-pb");root.style.setProperty("--tn",GC[0]);
root.appendChild(mk("h3","ig-pb-h",clean(cf.title||"")));
var tg=document.createElement("sl-tab-group");tg.setAttribute("placement","start");
for(var i=0;i<n;i++){(function(i){
var tb=document.createElement("sl-tab");tb.slot="nav";tb.setAttribute("panel","p"+i);tb.textContent=clean(parts[2*i]);tb.style.setProperty("--tn",GC[i%GC.length]);tg.appendChild(tb);
var pn=document.createElement("sl-tab-panel");pn.setAttribute("name","p"+i);
var blocks=String(parts[2*i+1]).split(NL+NL),first=true;
blocks.forEach(function(blk){var ls=blk.split(NL),q=ls[0].trim();if(!q)return;
if(ls.length>1){var d=document.createElement("sl-details");d.setAttribute("summary",q);if(first)d.setAttribute("open","");first=false;d.appendChild(mk("p","ig-pb-a",ls.slice(1).join(" ").trim()));pn.appendChild(d)}else{pn.appendChild(mk("p","ig-pb-a",q))}});
tg.appendChild(pn)})(i)}
tg.addEventListener("sl-tab-show",function(e){var k=parseInt(String(e.detail.name).slice(1),10)||0;root.style.setProperty("--tn",GC[k%GC.length]);chime()});
var bd=mk("div","ig-pb-body");bd.appendChild(tg);
var X=window.__igSC||{SCP:{},SCK:["base"]},lg=(document.documentElement.lang||"en").slice(0,2),ph=X.SCP[lg]||X.SCP.en||[],fc=mk("div","ig-pbf"),fi=document.createElement("img"),fcap=mk("p","ig-pbf-cap",""),fd=mk("div","ig-pbf-dots"),fk=0,ft=0;
fi.alt="";fi.draggable=!1;fc.appendChild(fi);fc.appendChild(fcap);fc.appendChild(fd);
X.SCK.forEach(function(k,j){var im=new Image();im.src="/shuhei/igloo/assets/fig-"+k+".webp";var d=mk("button","ig-pbf-dt","");d.type="button";d.setAttribute("aria-label",String(j+1));d.onclick=function(){fset(j);frst()};fd.appendChild(d)});
function fset(j){fk=(j+X.SCK.length)%X.SCK.length;fi.classList.remove("in");void fi.offsetWidth;fi.src="/shuhei/igloo/assets/fig-"+X.SCK[fk]+".webp";fi.classList.add("in");fcap.textContent=ph[fk]||"";Array.prototype.forEach.call(fd.children,function(d,m){d.classList.toggle("on",m===fk)})}
function frst(){clearInterval(ft);ft=setInterval(function(){if(root.classList.contains("on"))fset(fk+1)},4200)}
var FB={es:"Hola, soy Shuhei. Doy clases de japonés, traduzco y ayudo con trámites y gestiones en Japón.",fr:"Bonjour, je suis Shuhei. Je donne des cours de japonais, je traduis et je vous aide dans vos démarches au Japon.",ja:"こんにちは、しゅうへいです。フランス語とスペイン語を日本語で教えています。お子さまのレッスンもご相談ください。",en:"Hello, I am Shuhei. I teach Japanese, translate and help with paperwork and errands in Japan."};var bk=mk("div","ig-pbf-bk",FB[lg]||FB.en);fc.appendChild(bk);fc.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("button"))return;fc.classList.toggle("fl")});fset(0);frst();bd.appendChild(fc);
root.appendChild(bd);document.body.appendChild(root);
var st=document.createElement("style");
st.textContent=".ig-pb{position:fixed;z-index:65;left:50%;top:50%;transform:translate(-50%,-50%);width:min(1120px,88vw);height:min(70vh,600px);box-sizing:border-box;padding:18px 20px;display:none;overflow:auto;border-radius:22px;border:1px solid var(--tn);background:linear-gradient(120deg,rgba(255,255,255,.26),rgba(255,255,255,.05) 35%,rgba(185,225,255,.12) 60%,rgba(255,255,255,.2));backdrop-filter:blur(28px) saturate(2);-webkit-backdrop-filter:blur(28px) saturate(2);box-shadow:0 18px 60px rgba(40,70,120,.25),inset 0 1px 1px rgba(255,255,255,.85),inset 0 0 26px rgba(190,225,255,.18);color:#fff;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;animation:igpbo .55s cubic-bezier(.2,.8,.2,1)}.ig-pb.on{display:block}@keyframes igpbo{from{opacity:0;clip-path:inset(0 0 0 100%)}to{opacity:1;clip-path:inset(0 0 0 0)}}.ig-pb-h{margin:0 0 10px;font:inherit;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:var(--tn)}.ig-pb-body{display:flex;gap:18px;height:calc(100% - 34px)}.ig-pb-body sl-tab-group{flex:1;min-width:0;height:100%}.ig-pbf{flex:none;width:min(300px,26vw);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;border-radius:16px;padding:10px;background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.5);box-shadow:inset 0 1px 1px rgba(255,255,255,.8)}.ig-pbf img{flex:1;min-height:0;max-width:100%;object-fit:contain;filter:drop-shadow(0 10px 14px rgba(30,60,110,.45))}.ig-pbf img.in{animation:igpbfi .6s ease-out}@keyframes igpbfi{from{opacity:0;transform:translateX(24px) rotateY(25deg)}to{opacity:1;transform:none}}.ig-pbf-cap{margin:0;min-height:2.6em;text-align:center;font-size:13px;line-height:1.35;color:#fff;text-shadow:0 1px 6px rgba(30,60,110,.45)}.ig-pbf-dots{display:flex;gap:6px}.ig-pbf-dt{width:8px;height:8px;border-radius:50%;border:0;padding:0;background:rgba(255,255,255,.45);cursor:pointer}.ig-pbf-dt.on{background:#fff;box-shadow:0 0 8px #fff}sl-tab-group{--indicator-color:var(--tn);--track-color:rgba(255,255,255,.25);--track-width:2px}sl-tab::part(base){color:#dff1ff;font-size:12px;padding:8px 12px;letter-spacing:.04em}sl-tab[active]::part(base){color:#fff;background:linear-gradient(135deg,rgba(255,255,255,.4),rgba(255,255,255,.12));border-radius:12px;box-shadow:inset 0 1px 1px rgba(255,255,255,.8)}sl-tab-panel{--padding:0 0 0 22px}sl-tab-panel::part(base){padding:0 0 0 22px;display:grid;grid-template-columns:1fr;gap:12px;align-items:start}sl-tab::part(base){white-space:normal;text-align:left;width:230px;font-size:14px;padding:14px}sl-tab-group::part(tabs){overflow:auto}sl-details{--sl-panel-background-color:transparent;margin:0;--sl-panel-border-color:rgba(255,255,255,.3);--sl-border-radius-medium:12px;}sl-details::part(base){background:linear-gradient(135deg,rgba(255,255,255,.34),rgba(255,255,255,.1) 55%,rgba(210,235,255,.2));border:1px solid rgba(255,255,255,.55);box-shadow:inset 0 1px 1px rgba(255,255,255,.8),0 4px 14px rgba(40,70,120,.12);backdrop-filter:blur(14px) saturate(1.8);-webkit-backdrop-filter:blur(14px) saturate(1.8)}sl-details::part(header){background:transparent;padding:12px 16px}sl-details::part(summary){color:#fff;text-shadow:0 1px 6px rgba(30,60,110,.45);font-weight:700;font-size:13px;line-height:1.4}sl-details[open]::part(summary){color:#fff}sl-details::part(content){color:#fff;padding:0 16px 8px}.ig-pb-a{margin:0 0 8px;font-size:14px;line-height:1.65;color:#fff;text-shadow:0 1px 6px rgba(30,60,110,.45)}/* tarjeta con brillo: idea de Glowing Card (animata.design, MIT), en CSS puro */sl-details::part(base){border:2px solid transparent;border-radius:18px;background:linear-gradient(135deg,rgba(12,28,58,.62),rgba(20,44,84,.42)) padding-box,linear-gradient(90deg,var(--tn),#bff0ff,var(--tn)) border-box;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 10px 28px rgba(10,24,52,.35);transition:box-shadow .5s ease,filter .5s ease,transform .5s ease}sl-details:hover::part(base){box-shadow:0 0 24px var(--tn),0 10px 28px rgba(10,24,52,.35);filter:brightness(1.22);transform:translateY(-2px)}sl-details[open]::part(base){box-shadow:0 0 16px var(--tn),0 10px 28px rgba(10,24,52,.35)}@media(prefers-reduced-motion:reduce){sl-details::part(base){transition:none}}/* tarjeta que gira: idea de Flip Card (animata.design, MIT), en CSS puro */.ig-pbf{position:relative;cursor:pointer;transform-style:preserve-3d;transition:transform .6s ease-out}.ig-pbf>*{backface-visibility:hidden;-webkit-backface-visibility:hidden}.ig-pbf:hover,.ig-pbf.fl{transform:perspective(1000px) rotateY(180deg)}.ig-pbf-bk{position:absolute;inset:0;transform:rotateY(180deg);display:flex;align-items:center;justify-content:center;padding:22px;text-align:center;font-size:15px;line-height:1.7;color:#fff;border-radius:16px;background:linear-gradient(160deg,rgba(12,28,58,.7),rgba(30,64,110,.5));border:1px solid rgba(255,255,255,.4)}@media(prefers-reduced-motion:reduce){.ig-pbf{transition:none}}@media(max-width:899px){.ig-pbf{display:none}.ig-pb{top:auto;bottom:70px;transform:translateX(-50%);width:calc(100vw - 20px);height:62vh}sl-tab-panel::part(base){grid-template-columns:1fr}sl-tab::part(base){width:110px;font-size:11px;padding:8px}}";document.head.appendChild(st);loadSl()}
var api={upd:function(){
var c=sc.controller,z=window.__igZf,open=!!(c&&c.isDetailOpen&&c.detailIndex===ix&&z&&z.index===ix&&!z.__hid);
var k=open?cl(-sc.cameraZoom.value/3.5,0,1):0,on=open&&k>0.7;
if(on&&!root)build();
wasOpen=on;
if(root)root.classList.toggle("on",on);
if(open&&z&&z.elements){var j,el,u;for(j=0;j<z.elements.length;j++){el=z.elements[j];if(el.__p===undefined||!el.mesh||!el.mesh.material)continue;u=el.mesh.material.uniforms.uOpacity;if(u.value>0.005)u.value+=(0-u.value)*0.5}}
}};
(function lp(){requestAnimationFrame(lp);try{api.upd()}catch(e){}})();
return api}
`

const SIN_IGLOO = [
  ['le.load("ui/logo-datatexture.ktx2","datatexture")', 'le.load("ui/logo-shuhei-datatexture.ktx2","datatexture")'],
  ['zt.load(`${this.options.innerobject}.drc`)', 'zt.load("cubes/cube3.drc")'],
  ['map:le.load(`cubes/${this.options.innerobject}_color.ktx2`)', 'map:le.load("cubes/cube1_roughness.ktx2")'],
  ['this.mesh3.renderOrder=10,this.add(this.mesh3)', 'this.mesh3.renderOrder=10,this.mesh3.visible=!1,this.add(this.mesh3)'],
  // Interior: el texto se parte por § en minipiedras (titulo, cuerpo, titulo, cuerpo...), cada una un bloque que se ilumina al entrar con el mismo show() escalonado
  ['new Yh({parent:this,text:e.content,options:{...t,color:Be.colorProjectText}}),', '...e.content.split("§").map((x,i)=>{const y=new Yh({parent:this,text:x,options:{...t,color:i%2?Be.colorProjectText:Be.colorProjectTitle}});y.__p=i>>1;return y}),'],
  // Piedrecitas interiores: clones de la malla del cubo (mismo material), una por trozo de texto; ver PIEDRECITAS_JS
  ['class nF extends Gi{', PIEDRECITAS_JS + 'class nF extends Gi{'],
  ['this.plexus=new sF(this),this.texts=new KL(this),', 'this.pb=__pb(this),this.plexus=new sF(this),this.texts=new KL(this),'],
  ['this.texts.update(s,n,r),this.plexus.update(s,n,r)', 'this.texts.update(s,n,r),this.plexus.update(s,n,r),this.pb&&this.pb.upd()'],
  ['hide(){Promise.all(this.elements.map', 'hide(){this.__hid=!0,Promise.all(this.elements.map'],
  ['show(){this.group.visible=!0,this.scrollY=0', 'show(){window.__igZf=this,this.__hid=!1,this.group.visible=!0,this.scrollY=0'],
  ['console.log("🧊 by https://abeto.co")', 'console.log("by https://abeto.co")'],
  [' 😰 ', ' '],
  ['innerobject:"pudgy"', 'innerobject:"cubo"'],
  ['innerobject:"overpass_logo"', 'innerobject:"cubo"'],
  // Final real: el scroll ya no da la vuelta; se queda en la escena de reserva (arriba tope en 0)
  ['this.scroll.total+=A.height});const s=this.scroll.y%this.scroll.total', 'this.scroll.total+=A.height});{const L=this.scrollComposers[this.scrollComposers.length-1].passes[0].scene,mx=L.__top+(L.finalScrollAutocenter||.76)*(L.height+1),cl=v=>Math.min(Math.max(v,0),mx);this.scroll.targetY2=cl(this.scroll.targetY2);this.scroll.targetY1=cl(this.scroll.targetY1);this.scroll.y=cl(this.scroll.y);window.__igCtl=this;window.__igMx=mx}const s=this.scroll.y%this.scroll.total'],
  ['const e=this.scene.small?18:24,t=500', 'const e=this.scene.small?23:30,t=500'],
  ['s.material.roughnessMap=le.load(`cubes/${this.options.obj}_roughness.ktx2`)', 'this.options.tint&&s.material.color.setStyle(this.options.tint),s.material.roughnessMap=le.load(`cubes/${this.options.obj}_roughness.ktx2`)'],
  ['obj:"pudgy",objScale:1.1', 'obj:"../images/ui/shuhei_ring",objScale:1.1']
]

const q = s => JSON.stringify(s)
const bt = s => '`' + s + '`'

const RING = '../images/ui/shuhei_ring'
// Un cubo nuevo con el mismo formato que los dos originales (modelo cube1/cube3 alternos; sin objeto interior propio)
// Tinte por pieza: el tono base depende del idioma y gira según el servicio (n); root = sin tinte (original)
const HUE = { root: 0, ja: 0, es: 3, en: 9, fr: 6 }
// Gemas: lila, rosa, verde fosforescente, cian, ámbar, rubí, zafiro, lima, naranja, violeta, turquesa, fucsia
const GEMA = ['#b36bff', '#ff5fae', '#34f08a', '#35c9ff', '#ffb02e', '#ff4d5e', '#5b7bff', '#c8ff3a', '#ff8a3d', '#9b5cff', '#2ee6c4', '#ff7ad9']
// Obra que va "congelada" dentro de cada gema (grabados/pinturas: dominio público o generadas con Nano Banana)
const GEMAS = { ja: ['ja_nami', 'ja_samurai', 'ja_hiroshige', 'ja_himeji'], es: ['es_colon', 'es_sagrada', 'es_quijote', 'es_flamenco'], fr: ['fr_eiffel', 'fr_notredame', 'fr_jeanne'], en: ['en_shake', 'en_bigben', 'en_tower'] }
// Piedras limpias (orden de Luigi 16-12): sin tinte, sin gemas ni figuras
const tintar = (t, n) => t.hue == null ? '' : `,tint:${q(GEMA[(t.hue + n) % GEMA.length])}`
const cuboNuevo = (t, c, n) => `{title:${q(c.title)},hash:${q(c.hash)}${tintar(t, n)},date:"16/12/2026",temp:${n % 2 ? -3 : 0},obj:${q(n % 2 ? 'cube1' : 'cube3')},innerobject:"cubo",interior:{enabled:!0,title:${q(t.sum)},content:${bt(c.body)},socialTitle:${q(t.discover)},social:[{name:"LINE",link:${q(LINE)}}],linkTitle:${q(t.visit)},links:[{name:${q(t.book)},link:${q(LINE)}}],obj:${q(RING)},objScale:1.2}}`

// Construye los reemplazos de texto de un idioma
function textos(t) {
  const cube = (head, body, soc, n) => [
    [head, `title:${q(t.cubes[n].title)},hash:${q(t.cubes[n].hash)}${tintar(t, n)},date:"16/12/2026"`],
    [body, bt(t.cubes[n].body)],
    [soc, `socialTitle:${q(t.discover)},social:[{name:"LINE",link:${q(LINE)}}],linkTitle:${q(t.visit)},links:[{name:${q(t.book)},link:${q(LINE)}}]`]
  ]
  // Cubos 3..N: se cuelan al final del 2º cubo; las dos llaves finales las cierra el `}}]` original del bundle
  const extra = t.cubes.slice(2).map((c, i) => cuboNuevo(t, c, i + 2)).join(',').slice(0, -2)
  return [
    ['title:"////// Summary",content:', `title:${q(t.sum)},content:`],
    [D.manifesto, `manifesto:{title:${q(t.manTitle)},text:${q(t.manText)}}`],
    [D.copy, `copyright:"// Shuhei",rights:\`tonykansaiguide.com\``],
    [D.ui, `scroll:${q(t.scroll)},follow:${q(t.follow)},click:${q(t.click)},clickDisabled:"- - - - - - -",close:${q(t.close)}`],
    [D.social, `social:[{name:"LINE",link:${q(LINE)}}],cubes:`],
    ...cube(D.c1head, D.c1body, D.c1soc, 0),
    ...cube(D.c2head, D.c2body, D.c2soc, 1),
    ['obj:"overpass_logo",objScale:1.2', `obj:${q(RING)},objScale:1.2}},${extra}`],
    // Esfera final: los tres volumenes llevan el texto grande de reserva y abren LINE (no hay paginas internas)
    [D.links, `links:[{title:${q(t.links[0])},url:${q(LINE)},vdb:"peachesbody_64",scale:1.2},{title:${q(t.links[1])},url:${q(LINE)},vdb:"peachesbody_64",scale:1.3},{title:${q(t.links[2])},url:${q(LINE)},vdb:"peachesbody_64",scale:1.25}]`],
    ...SIN_IGLOO
  ]
}

// ---- Colores: se conserva la luminosidad original y se cambia el tono/saturacion ----
const hex2hsl = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn
  if (!d) return [0, 0, l]
  const s = d / (1 - Math.abs(2 * l - 1))
  const hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [(hh * 60 + 360) % 360, s, l] }
const hsl2hex = (h, s, l) => { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]
  return '#' + [r, g, b].map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('') }

// Colores de escena (cielo, niebla, domo, cubos, shaders, nieve, nube) tal como aparecen entre comillas en el bundle
export const ESCENA = ['#e1e6f1', '#6a6f7d', '#d1e3ff', '#d1d6e3', '#c9d0df', '#afb6c7', '#a7b2d6', '#e0e8ef', '#d7ebfa', '#bdc6d4',
  '#b5d5ff', '#b3bac9', '#8b909d', '#83a1c5', '#6b7685', '#545b6b', '#222b42', '#09121f', '#2d3133', '#cda05e', '#ab8349', '#886a3d', '#904619']
// Colores de la config Be (titulos y textos)
const CONFIG = ['#3C3C54', '#67707E', '#A1AAB7']

// tono/saturacion por idioma; sat = factor sobre la saturacion de acento
function paleta(acento, satMax, hueOverride) {
  const [h, s] = hex2hsl(acento)
  return orig => { const [, os, l] = hex2hsl(orig); const sat = Math.min(satMax, Math.max(os * 0.6, s * (l < 0.25 ? 0.5 : 0.55)))
    return hsl2hex(hueOverride ?? h, sat, l) } }
const colores = (fn, conf) => [
  ...ESCENA.map(c => [q(c), q(fn(c))]),
  ...CONFIG.map((c, k) => [q(c), q(conf[k])])
]

const IDIOMAS = {
  ja: { acento: '#5645d4', fn: paleta('#5645d4', 0.55), conf: ['#5645d4', '#7a6fd8', '#b9b3ea'], loader: '#b3add9' },
  es: { acento: '#cc785c', fn: paleta('#cc785c', 0.55), conf: ['#cc785c', '#d9937c', '#ecc9bc'], loader: '#e1bfb2' },
  // en: gris tinta #141413 sobre base azul gris original (solo se oscurecen los textos)
  en: { acento: '#141413', fn: o => { const [h, s, l] = hex2hsl(o); return hsl2hex(h || 215, Math.min(s, 0.18), l < 0.5 ? l * 0.8 : l) }, conf: ['#141413', '#4d5460', '#a1aab7'], loader: '#a0a5b1' },
  fr: { acento: '#e0214a', fn: paleta('#e0214a', 0.55), conf: ['#e0214a', '#e8687f', '#f3b9c4'], loader: '#e3b3bd' }
}

// ---- Contenido por idioma ----
// Solo textos ya aprobados de shuhei-contenido.mjs (sin precios, sin reseñas, sin pronombres: «Shuhei»).
// Se escribe con tildes/kana reales; si CON_FUENTE_EXT es false se pasan a ASCII (ver plano()).
const ul = (...a) => a.map(x => '- ' + x).join('\n')
const P2 = (...a) => a.join('\n\n')

const ES = {
  sum: '////// Resumen', discover: '/// Contacto', visit: '/// Reserva', book: 'RESERVAR',
  man: ['////// Shuhei', 'Hablante nativo de japonés que habla francés (C1), español (B2, en curso) e inglés (TOEIC 880). Clases, traducción e interpretación, trámites y apoyo a empresas. Online o en persona. Precio acordado antes. Reserva por LINE.'],
  scroll: 'Baja para descubrir.', follow: '/// Contacto', click: 'Clic para abrir', close: 'Cerrar',
  links: ['JAPONÉS', 'FRANCÉS', 'ESPAÑOL'],
  cubes: [
    ['SERVICIO_01 Clases de japonés', 'clases', P2(
      'Aprender con alguien que habla japonés de nacimiento y que, además, ha estudiado idiomas, ayuda a entender por qué se dice cada cosa. Shuhei explica en español, francés o inglés según prefieras.',
      'Qué se puede trabajar:\n' + ul('Conversación para viajar o vivir en Japón', 'Pronunciación y entonación naturales', 'Frases útiles: restaurantes, transporte, compras, médico', 'Preparar una entrevista, un viaje o una mudanza', 'Práctica de conversación paseando, si se quedan en persona'),
      'Antes de empezar: dinos tu nivel, tu objetivo y cuánto tiempo tienes. No es una academia con título oficial de profesor de japonés: es práctica y conversación con un nativo, adaptada a ti. Si buscas preparación específica de un examen como el JLPT, pregúntalo antes.',
      'Online o en persona. El precio se acuerda antes de empezar.')],
    ['SERVICIO_02 Traducción', 'traduccion', P2(
      'Para entender un documento o hacerte entender por escrito en japonés. Japonés con español, francés o inglés.',
      'Casos habituales:\n' + ul('Correos y mensajes a proveedores o alojamientos', 'Menús, folletos, páginas web y documentos', 'Textos para web, carteles y presentaciones', 'Preparar y revisar mensajes en japonés'),
      'Importante: las traducciones no son juradas ni tienen validez oficial. Para trámites oficiales te indicamos qué se necesita antes de empezar.',
      'El precio se acuerda antes de empezar.')],
    ['SERVICIO_03 Interpretación', 'interpretacion', P2(
      'Para hablar con una empresa japonesa y hacerte entender en una gestión. Shuhei trabaja con japonés y español, francés o inglés.',
      'Casos habituales:\n' + ul('Reuniones y visitas con empresas japonesas', 'Llamadas a hoteles, restaurantes o tiendas', 'Llamadas a empresas con interpretación', 'Por teléfono o videollamada, según el caso'),
      'Cuéntanos con quién hablas, de qué y para cuándo. Se te propone cómo hacerlo y el precio antes de empezar.')],
    ['SERVICIO_04 Trámites y acompañamiento', 'tramites', P2(
      'Si necesitas ir a una ventanilla, llamar a una empresa o entender un papel en japonés, Shuhei puede acompañarte o ayudarte a distancia con el idioma.',
      'Ejemplos:\n' + ul('Ayuntamiento, banco, teléfono móvil, hospital', 'Preguntas a inmobiliarias y visitas a pisos', 'Explicar el contenido de un aviso o formulario', 'Llamadas a empresas con interpretación'),
      'Lo que no es: Shuhei no es abogado ni gestor administrativo (gyosei shoshi). No presenta trámites en tu nombre ni da asesoría legal: ayuda con el idioma y la comunicación.',
      'Dónde puede acompañar depende de la ciudad: escribe dónde estás y para cuándo, y se confirma. El precio se acuerda antes, según horas y lugar.')],
    ['SERVICIO_05 Intermediario con empresas', 'intermediario', P2(
      'Para quien trabaja con compañías y proveedores japoneses y necesita hablar claro, también en japonés. Shuhei puede hacer de intermediario entre tú y la empresa japonesa.',
      'Qué se puede hacer:\n' + ul('Comunicación con proveedores y clientes japoneses', 'Preparar y revisar mensajes en japonés', 'Reuniones y llamadas con interpretación'),
      'Agencias de viajes y otros agentes también pueden recibir ayuda con la comunicación en japonés.',
      'Cuéntanos qué necesitas y para cuándo. El precio se propone y se acuerda antes de empezar.')],
    ['SERVICIO_06 Para empresas y agencias', 'empresas', P2(
      'Para agencias, tiendas, hoteles y empresas que trabajan con clientes o proveedores japoneses y necesitan comunicarse con claridad en japonés.',
      'Apoyo de idiomas:\n' + ul('Reuniones y llamadas con interpretación', 'Traducción de textos para web, carteles y presentaciones', 'Comunicación con proveedores y clientes japoneses', 'Preparar y revisar mensajes en japonés'),
      'Cómo empezar: cuéntanos qué empresa eres, qué necesitas y para cuándo. Se te propone un formato (por horas o por proyecto) y el precio antes de empezar.')],
    ['RESERVA Escribir por LINE', 'reserva', P2(
      'Escribe por LINE con lo que necesitas, para cuándo y tu nivel de japonés. Se te responde con una propuesta.',
      'Condiciones:\n' + ul('Precio: depende del servicio, la duración y el lugar; se acuerda por escrito antes de empezar', 'Online desde cualquier país; en persona, según la ciudad y a consultar', 'Las traducciones no son juradas ni oficiales (si necesitas una, dilo antes)', 'Shuhei no es abogado ni gestor administrativo (gyosei shoshi)'),
      'Idiomas:\n' + ul('Japonés: lengua materna', 'Francés: C1 (certificado)', 'Español: B2 (certificado previsto en unos 2 meses)', 'Inglés: TOEIC 880 (sin prueba oral)'),
      'Pulsa LINE o el botón RESERVAR para abrir la conversación.')]
  ]
}

const EN = {
  sum: '////// Summary', discover: '/// Contact', visit: '/// Booking', book: 'BOOK',
  man: ['////// Shuhei', 'A native Japanese speaker who also speaks French (C1), Spanish (B2, in progress) and English (TOEIC 880). Lessons, interpreting and translation, errands and business support. Online or in person. Price agreed first. Book on LINE.'],
  scroll: 'Scroll down to discover.', follow: '/// Contact', click: 'Click to explore', close: 'Close',
  links: ['JAPANESE', 'FRENCH', 'SPANISH'],
  cubes: [
    ['SERVICE_01 Japanese lessons', 'lessons', P2(
      'Learning with someone who speaks Japanese from birth and has studied other languages helps you understand why things are said the way they are. Shuhei explains in English, French or Spanish.',
      'What you can practise:\n' + ul('Conversation for travel or living in Japan', 'Natural pronunciation and intonation', 'Useful phrases: restaurants, transport, shopping, clinics', 'Preparing for an interview, a trip or a move', 'Walking conversation practice, if we meet in person'),
      'What this is: conversation practice with a native speaker, adapted to you. It is not an accredited Japanese-language school. Tell us your level and goal when you write.',
      'Online or in person. The price is agreed before starting.')],
    ['SERVICE_02 Translation', 'translation', P2(
      'For understanding a document or getting your point across in writing in Japanese. Japanese with English, French or Spanish.',
      'Typical jobs:\n' + ul('Emails and messages to suppliers or accommodation', 'Menus, brochures, websites and documents', 'Text for websites, signs and presentations', 'Preparing and checking messages in Japanese'),
      'Please note: translations are not sworn and have no official validity. For official procedures we tell you what is required before starting.',
      'The price is agreed before starting.')],
    ['SERVICE_03 Interpreting', 'interpreting', P2(
      'For talking to a Japanese company and getting your point across. Shuhei works between Japanese and English, French or Spanish.',
      'Typical jobs:\n' + ul('Meetings and visits with Japanese companies', 'Phone calls to hotels, restaurants or shops', 'Phone calls with interpreting', 'By phone or video call, depending on the case'),
      'Tell us who you are talking to, about what and when. You get a proposal and a price before anything starts.')],
    ['SERVICE_04 Paperwork and errands', 'errands', P2(
      'If you need to go to a counter, call a company or understand a Japanese document, Shuhei can come with you or help you remotely with the language.',
      'Examples:\n' + ul('City office, bank, mobile phone shop, hospital', 'Questions to real-estate agents and apartment viewings', 'Explaining a notice or a form', 'Phone calls with interpreting'),
      'What this is not: Shuhei is not a lawyer or an administrative scrivener (gyosei shoshi). Shuhei does not file procedures on your behalf or give legal advice. Shuhei helps with language and communication.',
      'Where Shuhei can go with you depends on the city: tell us where you are and when, and we confirm. The price is agreed beforehand, by hours and place.')],
    ['SERVICE_05 Go-between with companies', 'go-between', P2(
      'For people who work with Japanese companies and suppliers and need to speak clearly, in Japanese too. Shuhei can act as the go-between with the Japanese company.',
      'What can be done:\n' + ul('Communication with Japanese suppliers and clients', 'Preparing and checking messages in Japanese', 'Meetings and calls with interpreting'),
      'Travel agencies and other agents can also get help with communication in Japanese.',
      'Tell us what you need and when. The price is proposed and agreed before starting.')],
    ['SERVICE_06 For businesses and agencies', 'business', P2(
      'For agencies, shops, hotels and companies that work with Japanese clients or suppliers and need to communicate clearly in Japanese.',
      'Language support:\n' + ul('Meetings and calls with interpreting', 'Translation of text for websites, signs and presentations', 'Communication with Japanese suppliers and clients', 'Preparing and checking messages in Japanese'),
      'How to start: tell us which company you are, what you need and when. You get a format (by the hour or by project) and a price before starting.')],
    ['BOOKING Message on LINE', 'booking', P2(
      'Write on LINE with what you need, the dates and your Japanese level. You get a proposal back.',
      'Conditions:\n' + ul('Price: depends on the service, length and place; agreed in writing before starting', 'Online from anywhere; in person depends on the city and is to be confirmed', 'Translations are not sworn or official (tell us first if you need one)', 'Shuhei is not a lawyer or an administrative scrivener (gyosei shoshi)'),
      'Languages:\n' + ul('Japanese: native', 'French: C1 (certified)', 'Spanish: B2 (certificate expected in about 2 months)', 'English: TOEIC 880 (no speaking test)'),
      'Click LINE or the BOOK button to open the conversation.')]
  ]
}

const FR = {
  sum: '////// Résumé', discover: '/// Contact', visit: '/// Réservation', book: 'RÉSERVER',
  man: ['////// Shuhei', 'Japonais natif qui parle français (C1), espagnol (B2 en cours) et anglais (TOEIC 880). Cours, interprétariat et traduction, démarches et soutien aux entreprises. En ligne ou en personne. Prix convenu avant. Réservez sur LINE.'],
  scroll: 'Faites défiler pour découvrir.', follow: '/// Contact', click: 'Cliquer pour ouvrir', close: 'Fermer',
  links: ['JAPONAIS', 'FRANÇAIS', 'ESPAGNOL'],
  cubes: [
    ['SERVICE_01 Cours de japonais', 'cours', P2(
      'Apprendre avec quelqu\'un dont le japonais est la langue maternelle, et qui parle français au niveau C1, aide à comprendre pourquoi on dit les choses ainsi. Les explications se font en français, en anglais ou en espagnol.',
      'Ce qu\'on peut travailler :\n' + ul('Conversation pour voyager ou vivre au Japon', 'Prononciation et intonation naturelles', 'Phrases utiles : restaurant, transports, achats, médecin', 'Préparer un entretien, un voyage ou un déménagement'),
      'À savoir : il s\'agit de pratique et de conversation avec un natif, adaptées à votre niveau. Ce n\'est pas une école de langue accréditée. Indiquez votre niveau et votre objectif en écrivant.',
      'En ligne ou en personne. Le prix est convenu avant de commencer.')],
    ['SERVICE_02 Traduction', 'traduction', P2(
      'Pour comprendre un document ou vous faire comprendre par écrit en japonais. Japonais avec français, anglais ou espagnol.',
      'Cas fréquents :\n' + ul('Courriels et messages à des fournisseurs ou hébergements', 'Menus, brochures, sites web et documents', 'Textes pour sites web, affiches et présentations', 'Préparer et relire des messages en japonais'),
      'Important : les traductions ne sont pas assermentées et n\'ont pas de valeur officielle. Pour les démarches officielles, nous vous indiquons ce qui est requis avant de commencer.',
      'Le prix est convenu avant de commencer.')],
    ['SERVICE_03 Interprétariat', 'interpretariat', P2(
      'Pour parler à une entreprise japonaise et vous faire comprendre lors d\'une démarche. Shuhei travaille entre le japonais et le français, l\'anglais ou l\'espagnol.',
      'Cas fréquents :\n' + ul('Réunions et visites avec des entreprises japonaises', 'Appels à des hôtels, restaurants ou boutiques', 'Appels à des entreprises avec interprétariat', 'Par téléphone ou en visio, selon le cas'),
      'Dites-nous à qui vous parlez, de quoi et pour quand. Vous recevez une proposition et un prix avant de commencer.')],
    ['SERVICE_04 Démarches et accompagnement', 'demarches', P2(
      'Si vous devez aller à un guichet, appeler une entreprise ou comprendre un papier en japonais, Shuhei peut vous accompagner ou vous aider à distance pour la langue.',
      'Exemples :\n' + ul('Mairie, banque, téléphonie mobile, hôpital', 'Questions aux agences immobilières et visites d\'appartements', 'Expliquer le contenu d\'un avis ou d\'un formulaire', 'Appels à des entreprises avec interprétariat'),
      'Ce que ce n\'est pas : Shuhei n\'est ni avocat ni conseiller administratif (gyosei shoshi). Shuhei ne dépose pas de dossiers à votre place et ne donne pas de conseil juridique : Shuhei aide pour la langue et la communication.',
      'Où Shuhei peut vous accompagner dépend de la ville : écrivez où vous êtes et pour quand, et nous confirmons. Le prix est convenu avant, selon les heures et le lieu.')],
    ['SERVICE_05 Intermédiaire avec les entreprises', 'intermediaire', P2(
      'Pour ceux qui travaillent avec des entreprises et fournisseurs japonais et doivent parler clairement, aussi en japonais. Shuhei peut servir d\'intermédiaire avec l\'entreprise japonaise.',
      'Ce qui peut être fait :\n' + ul('Communication avec fournisseurs et clients japonais', 'Préparer et relire des messages en japonais', 'Réunions et appels avec interprétariat'),
      'Les agences de voyages et autres agents peuvent aussi être aidés pour la communication en japonais.',
      'Dites-nous votre besoin et vos dates. Le prix est proposé et convenu avant de commencer.')],
    ['SERVICE_06 Pour entreprises et agences', 'entreprises', P2(
      'Pour les agences, boutiques, hôtels et entreprises qui travaillent avec des clients ou fournisseurs japonais et doivent communiquer clairement en japonais.',
      'Soutien linguistique :\n' + ul('Réunions et appels avec interprétariat', 'Traduction de textes pour sites web, affiches et présentations', 'Communication avec fournisseurs et clients japonais', 'Préparer et relire des messages en japonais'),
      'Pour commencer : dites-nous quelle entreprise vous êtes, ce dont vous avez besoin et pour quand. Vous recevez un format (à l\'heure ou par projet) et un prix avant de commencer.')],
    ['RÉSERVATION Écrire sur LINE', 'reservation', P2(
      'Écrivez sur LINE votre besoin, les dates et votre niveau de japonais. Vous recevez une proposition.',
      'Conditions :\n' + ul('Prix : dépend du service, de la durée et du lieu ; convenu par écrit avant de commencer', 'En ligne de n\'importe où ; en personne selon la ville, à convenir', 'Les traductions ne sont ni assermentées ni officielles (précisez-le avant si vous en avez besoin)', 'Shuhei n\'est ni avocat ni conseiller administratif (gyosei shoshi)'),
      'Langues :\n' + ul('Japonais : langue maternelle', 'Français : C1 (certifié)', 'Espagnol : B2 (certificat prévu dans environ 2 mois)', 'Anglais : TOEIC 880 (sans épreuve orale)'),
      'Cliquez sur LINE ou sur le bouton RÉSERVER pour ouvrir la conversation.')]
  ]
}

const JA = {
  sum: '////// まとめ', discover: '/// 連絡先', visit: '/// 予約', book: '予約する',
  man: ['////// しゅうへい', '日本語が母語。フランス語（C1）、スペイン語（B2）、英語（TOEIC 880）を話します。語学レッスン、通訳・翻訳、手続きサポート、企業の外国語対応。オンラインも対面も相談可。料金は事前にご相談。ご予約はLINEで。'],
  scroll: 'スクロールしてください。', follow: '/// LINE', click: 'クリックで開く', close: 'とじる',
  links: ['日本語', 'フランス語', 'スペイン語'],
  cubes: [
    ['サービス_01 フランス語レッスン', 'furansugo', P2(
      'フランス語C1の証明書を持つ日本人によるレッスン。文法を日本語で整理しながら、あいさつ・買い物・レストラン・旅行など、すぐ使える会話を中心に練習します。',
      'レッスン内容：\n' + ul('発音とあいさつから始める入門', '旅行・日常会話（ホテル、レストラン、道案内）', '留学や仕事に向けた会話練習', '文法のつまずきを日本語で整理'),
      '最初に目的とレベルを聞き、あなたに合わせて内容を決めます。試験対策は、試験の種類と日程を教えてください。',
      '料金は内容に応じて、事前にご相談します。')],
    ['サービス_02 スペイン語レッスン', 'supeingo', P2(
      'スペイン語はB2です（証明書は約2か月後に取得予定）。日本語で文法のポイントを説明しながら、旅行や日常でよく使う表現を練習します。',
      'レッスン内容：\n' + ul('あいさつ・自己紹介・買い物などの基本表現', '旅行会話（空港、ホテル、レストラン）', '動詞の活用など、つまずきやすい文法の整理', 'スペイン語圏の方との会話の準備'),
      '初心者の方には日本語で丁寧に、慣れてきたらなるべくスペイン語で話す時間を増やします。')],
    ['サービス_03 英語・TOEIC対策', 'eigo', P2(
      'TOEIC 880（リスニング・リーディング）です。スコアを伸ばしたい方、仕事や旅行で英語を使いたい方に、目的に合わせて練習をサポートします。',
      'レッスン内容：\n' + ul('TOEICのリスニング・リーディング対策', '日常英会話、旅行英語', '仕事で使うメールや表現の確認'),
      'お伝えしておくこと：TOEIC 880はスピーキング試験を含まないスコアです。スピーキングの公式スコアはありません。')],
    ['サービス_04 オンライン・対面', 'taimen', P2(
      '教室にこだわらず、あなたに合う形でレッスンをします。続けやすい方法を一緒に決めましょう。',
      '形式：\n' + ul('オンライン（ビデオ通話）', '対面（カフェ、公園など。地域は相談）', '短時間の会話練習や、試験前の集中レッスン'),
      '対面は、お住まいの地域によってお受けできるか相談になります。海外からのオンラインも可能です。時差は相談で調整します。')],
    ['サービス_05 通訳・翻訳', 'tsuyaku', P2(
      '日本語とフランス語・スペイン語・英語の間の通訳・翻訳をお手伝いします。',
      '対応できること：\n' + ul('商談・打ち合わせ・案内での通訳', 'メール、ウェブサイト、資料の翻訳', '店舗やホテルの案内文、メニューの翻訳', '旅行会社・ガイドの外国語対応の補助'),
      'ご注意：宣誓翻訳や公的機関に提出する認証付き翻訳は承っていません。必要な場合は先にお伝えください。')],
    ['サービス_06 外国人の生活サポート', 'sapoto', P2(
      '日本語が不安な外国の方のために、窓口への同行、電話のやり取り、書類の読み解きをお手伝いします。フランス語・スペイン語・英語に対応します。',
      'サポート例：\n' + ul('役所・銀行・携帯ショップ・病院への同行と通訳', '不動産会社への問い合わせや内見の通訳', '書類や通知の内容の説明', '電話での問い合わせの代行（通訳）'),
      'ご注意：弁護士・行政書士ではありません。法律上の代理や申請書類の作成代行はできません。ことばの面での同行・通訳・説明が中心です。')],
    ['サービス_07 企業の外国語対応', 'kigyo', P2(
      '企業・旅行会社・店舗の外国語対応をお手伝いします。',
      '例：\n' + ul('外国のお客様や取引先への対応', '商談・打ち合わせの通訳', 'メール・案内文・資料の翻訳'),
      'まずは内容と日程を送ってください。進め方と料金をご提案します。')],
    ['予約 LINEで相談', 'yoyaku', P2(
      '内容・希望日時・レベルを書いてくだされば、折り返し調整します。',
      'ご案内：\n' + ul('料金は内容（レッスンか通訳か、時間、場所）に応じて、事前にご相談のうえお伝えします', 'オンラインは全国どこでも、対面は地域によって相談', '宣誓翻訳は承っていません', '弁護士・行政書士ではありません'),
      '語学力：\n' + ul('日本語：母語', 'フランス語：C1（証明書あり）', 'スペイン語：B2（約2か月後に証明書取得予定）', '英語：TOEIC 880（スピーキング試験は未受験）'),
      'LINEか「予約する」から、会話を始めてください。')]
  ]
}

// Portada multilingüe: en inglés, sin tildes; nombres de cada idioma en su forma ASCII.
const ROOT = {
  sum: '////// Summary', discover: '/// Contact', visit: '/// Booking', book: 'BOOK',
  man: ['////// Shuhei', 'Native Japanese speaker. French C1, Spanish B2 (in progress), English TOEIC 880. Nihongo / Espanol / English / Francais. Lessons, interpreting, translation, errands and business support. Online or in person. Price agreed first. Book on LINE.'],
  scroll: 'Scroll down. Nihongo - Espanol - English - Francais.', follow: '/// Contact', click: 'Click to open', close: 'Close',
  links: ['JAPANESE', 'FRENCH', 'SPANISH'],
  cubes: [
    EN.cubes[0], EN.cubes[1], EN.cubes[3], EN.cubes[5], EN.cubes[6]
  ]
}
const NUM = ['SERVICE_01', 'SERVICE_02', 'SERVICE_03', 'SERVICE_04', 'BOOKING']
ROOT.cubes = ROOT.cubes.map((c, i) => [c[0].replace(/^\S+/, NUM[i]), c[1], c[2]])
const DATOS = { root: ROOT, ja: JA, es: ES, en: EN, fr: FR }
// Historias del día a día en Japón: cubos extra antes del último (reserva), mismo formato
import { HISTORIAS } from './shuhei-igloo-historias.mjs'
const PRECIOS = {
  ja: ['料金_01 料金と予約の流れ', 'precios', '料金\n\nフランス語・スペイン語・英語のレッスン：オンライン1時間 20,000円、対面1時間 30,000円（交通費別）。\n\n日本語レッスン（外国の方向け）：1時間 6,000円。\n\n翻訳、通訳、同行、手続きのサポート、企業・旅行会社向けの対応：内容によって変わるので、始める前に相談して決めます。\n\nオンラインレッスン\n\nビデオ通話で、どこからでも受けられます。日本語、フランス語、スペイン語、英語（TOEIC 880、会話は除く）で対応します。対面は場所と時間を相談して決めます。公園で話しながら学ぶこともできます。\n\n予約の流れ\n\n- 1. LINEでメッセージを送る\n- 2. 内容、レベル、希望の日時を知らせる\n- 3. 料金と日時を確認する\n- 4. 始める\n\n同行や手続きの件では、公的な書類の翻訳（宣誓翻訳）や法律・行政書士の仕事はできません。'],
  es: ['PRECIOS_01 Precios y cómo reservar', 'precios', 'Precios\n\nClases de japonés (online o en persona): 6.000 ¥ por hora.\n\nTraducción, interpretación, acompañamiento, trámites y apoyo a empresas y agencias: el precio depende del trabajo y se acuerda antes de empezar.\n\nClases virtuales\n\nPor videollamada, desde donde estés. Japonés con apoyo en español, francés o inglés (TOEIC 880, sin oral). Las clases en persona se acuerdan según lugar y hora; también se puede aprender conversando en un parque.\n\nCómo reservar\n\n- 1. Escribe por LINE\n- 2. Cuéntanos qué necesitas, tu nivel y tu horario\n- 3. Confirmamos precio y horario\n- 4. Empezamos\n\nLímites: no hacemos traducciones juradas ni trabajo de abogado o gyōsei shoshi.'],
  en: ['PRICES_01 Prices and how to book', 'precios', 'Prices\n\nJapanese lessons (online or in person): 6,000 yen per hour.\n\nTranslation, interpreting, accompaniment, paperwork help and support for companies and agencies: the price depends on the job and is agreed before we start.\n\nVirtual lessons\n\nBy video call, from wherever you are. Japanese with support in Spanish, French or English (TOEIC 880, no speaking section). In-person lessons are arranged by place and time; you can also learn by chatting in a park.\n\nHow to book\n\n- 1. Message us on LINE\n- 2. Tell us what you need, your level and your schedule\n- 3. We confirm price and time\n- 4. We start\n\nLimits: no sworn translations and no lawyer or gyoseishoshi work.'],
  fr: ['PRIX_01 Tarifs et réservation', 'precios', 'Tarifs\n\nCours de japonais (en ligne ou en personne) : 6 000 ¥ de l\u2019heure.\n\nTraduction, interprétariat, accompagnement, démarches et appui aux entreprises et agences : le prix dépend du travail et se fixe avant de commencer.\n\nCours virtuels\n\nPar appel vidéo, d\u2019où vous voulez. Japonais avec appui en français, espagnol ou anglais (TOEIC 880, sans oral). Les cours en personne se fixent selon le lieu et l\u2019heure ; on peut aussi apprendre en discutant dans un parc.\n\nComment réserver\n\n- 1. Écrivez sur LINE\n- 2. Dites-nous votre besoin, votre niveau et vos horaires\n- 3. Nous confirmons prix et horaire\n- 4. On commence\n\nLimites : pas de traduction assermentée ni de travail d\u2019avocat ou de gyōsei shoshi.']
}
for (const l of ['ja', 'es', 'en', 'fr']) { const cs = DATOS[l].cubes; cs.splice(cs.length - 1, 0, PRECIOS[l]) }
const DATOSCLAVE = {
  ja: [['数字_01 しゅうへいの言語', 'datos', '日本語\n母語\n\nフランス語\nC1\n\nスペイン語\nB2（勉強中・2か月後に取得予定）\n\n英語\nTOEIC 880（会話の試験なし）\n\nフランス語・スペイン語・英語レッスン\nオンライン1時間 20,000円、対面1時間 30,000円\n\n対応\nレッスン・通訳・翻訳・同行・手続き・企業・旅行会社'],
       ['連絡_01 連絡先', 'contacto', '連絡方法\n\n- LINE：下の「LINE」ボタン\n- WhatsApp：+34 665 777 507（下の「WA」ボタン）\n\nメッセージに、内容、希望日時、レベルを書いてください。確認のうえ、料金と日時をお知らせします。']],
  es: [['DATOS_01 Idiomas y cifras', 'datos', 'Japonés\nNativo\n\nFrancés\nC1\n\nEspañol\nB2 (en curso, listo en unos 2 meses)\n\nInglés\nTOEIC 880 (sin prueba oral)\n\nClases de japonés\n6.000 ¥ por hora\n\nServicios\nClases, interpretación, traducción, acompañamiento, trámites, empresas y agencias'],
       ['CONTACTO_01 Cómo contactar', 'contacto', 'Cómo contactar\n\n- LINE: botón «LINE» de abajo\n- WhatsApp: +34 665 777 507 (botón «WA» de abajo)\n\nEscribe qué necesitas, para cuándo y tu nivel. Confirmamos precio y horario.']],
  en: [['FACTS_01 Languages and numbers', 'datos', 'Japanese\nNative\n\nFrench\nC1\n\nSpanish\nB2 (in progress, ready in about 2 months)\n\nEnglish\nTOEIC 880 (no speaking section)\n\nJapanese lessons\n6,000 yen per hour\n\nServices\nLessons, interpreting, translation, accompaniment, paperwork, companies and agencies'],
       ['CONTACT_01 How to reach us', 'contacto', 'How to reach us\n\n- LINE: the \u201cLINE\u201d button below\n- WhatsApp: +34 665 777 507 (the \u201cWA\u201d button below)\n\nTell us what you need, when and your level. We confirm price and time.']],
  fr: [['DONNEES_01 Langues et chiffres', 'datos', 'Japonais\nLangue maternelle\n\nFrançais\nC1\n\nEspagnol\nB2 (en cours, prêt dans environ 2 mois)\n\nAnglais\nTOEIC 880 (sans oral)\n\nCours de japonais\n6 000 ¥ de l\u2019heure\n\nServices\nCours, interprétariat, traduction, accompagnement, démarches, entreprises et agences'],
       ['CONTACT_01 Nous contacter', 'contacto', 'Nous contacter\n\n- LINE : bouton « LINE » ci-dessous\n- WhatsApp : +34 665 777 507 (bouton « WA » ci-dessous)\n\nDites-nous votre besoin, vos dates et votre niveau. Nous confirmons prix et horaire.']]
}
for (const l of ['ja', 'es', 'en', 'fr']) { const cs = DATOS[l].cubes; cs.splice(cs.length - 1, 0, ...DATOSCLAVE[l]) }
const ETQ = { ja: '物語', es: 'HISTORIA', en: 'STORY', fr: 'HISTOIRE' }
for (const l of ['ja', 'es', 'en', 'fr']) {
  const nuevos = HISTORIAS[l].map((h, i) => [`${ETQ[l]}_0${i + 1} ${h.titulo}`, `historia-${h.id}`, `${h.resumen}\n\n${h.cuerpo}`])
  const cs = DATOS[l].cubes
  cs.splice(cs.length - 1, 0, ...nuevos)
}

// ---- Piedras LIMPIAS (orden de Luigi 16-12): 4 piedras grandes, cada una con 3-4 minipiedras de texto ----
// Minipiedra = bloque de texto (titulo + cuerpo) que el interior muestra y enciende escalonado. Separador § (se quita al medir glifos).
// Fuente de texto: scripts/data/faq-<idioma>.mjs (ja/es/fr, escritos por otros agentes; no se editan aqui). Si falta o falla, se usa el material ya presente.
const SEP = '§'
const FAQ = {}
for (const l of ['ja', 'es', 'fr']) {
  try { const d = (await import(`./data/faq-${l}.mjs`)).default; FAQ[l] = Array.isArray(d) && d.length ? d : null } catch { FAQ[l] = null }
}
const PREF = { ja: 'サービス_', es: 'SERVICIO_', fr: 'SERVICE_', en: 'SERVICE_' }
const qa = items => items.map(i => i.q + '\n' + i.a).join('\n\n')
// Un solo canal de contacto: LINE (sin WhatsApp)
const sinWA = b => b.split('\n').filter(x => !/WhatsApp/.test(x)).join('\n')
DATOS.root.cubes = DATOS.en.cubes.map(c => [...c])
for (const l of ['root', 'ja', 'es', 'en', 'fr']) {
  const C = DATOS[l].cubes.map(c => [c[0], c[1], sinWA(c[2])])
  const pref = PREF[l === 'root' ? 'en' : l]
  const mini = c => ({ h: '/// ' + c[0].replace(/^\S+\s/, ''), b: c[2] })
  const reserva = C[C.length - 1]
  const hist = C.filter(c => c[1].startsWith('historia-'))
  const precios = C.find(c => c[1] === 'precios'), contacto = C.find(c => c[1] === 'contacto')
  let grupos
  const F = FAQ[l]
  if (F) {
    const n = F.length, base = Math.floor(n / 4)
    const tam = [0, 1, 2, 3].map(i => Math.min(4, base + (i < n % 4 ? 1 : 0)))
    const extras = [precios, contacto, hist[0], hist[1], hist[3], hist[5], hist[2], reserva].filter(Boolean).map(mini)
    let k = 0
    grupos = tam.map(m => { const g = F.slice(k, k + m).map(x => ({ h: '/// ' + x.t, b: qa(x.items) })); k += m; return g })
    // se rellena cada piedra hasta 4 minipiedras con material ya existente
    grupos.forEach(g => { while (g.length < 4 && extras.length) g.push(extras.shift()) })
    grupos.forEach((g, i) => { g.nombre = F[tam.slice(0, i).reduce((a, b) => a + b, 0)].t })
  } else {
    const svc = C.filter(c => c !== reserva && c !== precios && c !== contacto && !c[1].startsWith('historia-') && c[1] !== 'datos').slice(0, 6)
    const datos = C.find(c => c[1] === 'datos')
    const todo = [...svc, precios, datos, contacto, reserva, ...hist].filter(Boolean).slice(0, 16).map(mini)
    grupos = [0, 1, 2, 3].map(i => todo.slice(i * 4, i * 4 + 4))
    grupos.forEach((g, i) => { g.nombre = g[0].h.slice(4) })
  }
  DATOS[l].cubes = grupos.filter(g => g.length).map((g, i) => [`${pref}0${i + 1} ${g.nombre}`, ['piedra-1', 'piedra-2', 'piedra-3', 'piedra-4'][i], g.map(m => m.h + SEP + m.b).join(SEP)])
}

// Sin fuente ampliada: ASCII (ES/FR/EN/root). El japonés no tiene versión ASCII: con la bandera en false se verá con glifos vacíos.
export function plano(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿¡]/g, '').replace(/[«»“”]/g, '"').replace(/[‘’]/g, "'")
    .replace(/[–—]/g, '-').replace(/œ/g, 'oe').replace(/ñ/g, 'n').replace(/Ñ/g, 'N').replace(/ /g, ' ')
}
const fx = id => s => (CON_FUENTE_EXT || id === 'ja' ? s : plano(s))
const T_ = {}
for (const [id, d] of Object.entries(DATOS)) {
  const f = fx(id)
  T_[id] = {
    hue: HUE[id], vi: id === 'root' ? 'ja' : id, gemas: GEMAS[id === 'root' ? 'ja' : id], sum: f(d.sum), discover: f(d.discover), visit: f(d.visit), book: f(d.book), home: id === 'root' ? '/shuhei/' : `/shuhei/${id}/`,
    manTitle: f(d.man[0]), manText: f(d.man[1]), scroll: f(d.scroll), follow: f(d.follow), click: f(d.click), close: f(d.close),
    links: d.links.map(f), cubes: d.cubes.map(([title, hash, body]) => ({ title: f(title), hash, body: f(body) }))
  }
}

// root: paleta original (gris azulado); solo cambian los textos
export const TEXTOS = {
  root: { reemplazos: textos(T_.root), colores: [] }
}
for (const l of ['ja', 'es', 'en', 'fr']) {
  const c = IDIOMAS[l]
  TEXTOS[l] = { reemplazos: textos(T_[l]), colores: colores(c.fn, c.conf) }
}
// Lista de textos visibles (para el generador de la fuente y la verificacion)
export const TEXTO_VISIBLE = Object.fromEntries(Object.entries(T_).map(([id, t]) =>
  [id, [t.sum, t.discover, t.visit, t.book, t.manTitle, t.manText, t.scroll, t.follow, t.click, t.close, ...t.links, ...t.cubes.flatMap(c => [c.title, c.body.split(SEP).join('')])].join('')]))
// Fondo del cargador (ig.html, hoy #A0A5B1) por idioma
export const CARGADOR = { root: '#A0A5B1', ja: IDIOMAS.ja.loader, es: IDIOMAS.es.loader, en: IDIOMAS.en.loader, fr: IDIOMAS.fr.loader }
export const CARGADOR_ORIGINAL = '#A0A5B1'

// ---- Verificacion: node shuhei-igloo-textos.mjs <bundle> ----
import fs from 'fs'
import { fileURLToPath } from 'url'
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const bundle = fs.readFileSync(process.argv[2] || process.env.HOME + '/projects/shuhei-idiomas/igloo/mirror/assets/App3D-d68cb154.js', 'utf8')
  const json = CON_FUENTE_EXT ? new URL('../public/shuhei/igloo/assets/fonts/IBMPlexMono-Medium-ext.json', import.meta.url).pathname
    : process.env.HOME + '/projects/shuhei-idiomas/igloo/mirror/assets/fonts/IBMPlexMono-Medium.json'
  const glifos = new Set(JSON.parse(fs.readFileSync(json, 'utf8')).glyphs.map(g => g.unicode))
  console.log('CON_FUENTE_EXT =', CON_FUENTE_EXT)
  let mal = 0
  for (const [idioma, t] of Object.entries(TEXTOS)) {
    let s = bundle
    for (const [a, b] of [...t.reemplazos, ...t.colores]) {
      const n = s.split(a).length - 1
      if (n < 1) { console.log('FALTA', idioma, a.slice(0, 60)); mal++ }
      s = s.split(a).join(b)
    }
    // rastros prohibidos, enlaces internos y glifos fuera de la fuente en el texto nuevo
    const rastro = (s.match(/pudgypenguins|overpassip|iglooinc|igloo-incorporated|Copyright \u00a9|Igloo, Inc|\bNFTs?\b|crypto|blockchain|Pudgy Penguins|Overpass|https?:\/\/tonykansaiguide|\/shuhei\/(ja|es|en|fr)?\//g) || [])
    const sinGlifo = [...new Set([...TEXTO_VISIBLE[idioma]].filter(ch => ch !== '\n' && !glifos.has(ch.codePointAt(0))))]
    console.log(idioma, 'reemplazos', t.reemplazos.length, 'cubos', T_[idioma].cubes.length, 'rastros:', rastro.join(',') || 'ninguno', 'sin glifo:', sinGlifo.join('') || 'ninguno')
    if (rastro.length || sinGlifo.length) mal++
  }
  process.exit(mal ? 1 : 0)
}
