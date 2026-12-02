(()=>{"use strict";
const card=document.getElementById("taza-pack-futbol-uruguayo-2026");if(!card)return;
const base="assets/tazas/futbol-personalizador/",clubs={"nacional":"Nacional","penarol":"Peñarol","danubio":"Danubio","racing":"Racing","defensor-sporting":"Defensor Sporting","progreso":"Progreso","cerro":"Cerro","juventud":"Juventud","central-espanol":"Central Español","boston-river":"Boston River","cerro-largo":"Cerro Largo","albion":"Albion","liverpool":"Liverpool","deportivo-maldonado":"Deportivo Maldonado","montevideo-city-torque":"Montevideo City Torque"};
const style=document.createElement("style");style.textContent=`
#go-futbol-launch{display:block;width:100%;padding:13px 10px;margin:0 0 10px;border:0;border-radius:9px;background:#ffc05c;color:#131324;font:700 15px system-ui;cursor:pointer}
#go-futbol-dialog{border:1px solid #384461;border-radius:22px;background:#11192c;color:#f8f9ff;width:min(940px,calc(100% - 24px));max-height:calc(100% - 24px);padding:clamp(16px,3vw,28px);overflow:auto;box-shadow:0 20px 80px #0009}
#go-futbol-dialog::backdrop{background:#050917c9}
#go-futbol-dialog h2{font-size:clamp(22px,4vw,32px);margin:0 40px 8px 0;color:#fff;line-height:1.1}
#go-futbol-dialog p{margin:0 0 16px;font-size:14px;color:#bdc9df;line-height:1.5}
#go-futbol-dialog .gf-close{position:absolute;right:14px;top:12px;font-size:24px;background:#28334b;color:#fff;border:0;border-radius:10px;width:37px;height:37px;cursor:pointer}
#go-futbol-dialog .gf-fields{display:grid;grid-template-columns:1.2fr 1fr .55fr;gap:12px;margin:20px 0}
#go-futbol-dialog label{font-size:13px;font-weight:700;color:#e1e7f2;display:flex;flex-direction:column;gap:7px;min-width:0}
#go-futbol-dialog input,#go-futbol-dialog select{background:#202c43;color:#fff;border:1px solid #53617c;border-radius:10px;padding:12px;font:inherit;min-width:0;width:100%}
#go-futbol-dialog canvas{display:block;width:100%;height:auto;aspect-ratio:5/2;border-radius:12px;background:#202b41}
#go-futbol-dialog .gf-status{font-size:13px;color:#cbd6e8;margin:12px 0}
#go-futbol-dialog .gf-actions{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}
#go-futbol-dialog .gf-message{display:inline-block;background:#e60023;color:#fff;border-radius:9px;padding:11px 16px;text-decoration:none;font-weight:700}
#go-futbol-dialog .gf-copy{border:1px solid #62718e;border-radius:9px;background:#202c43;color:#fff;padding:11px 14px;font-weight:700;cursor:pointer}
#go-futbol-dialog .gf-meta{font-size:12px;color:#aab9cf;margin:0}
@media(max-width:600px){#go-futbol-dialog .gf-fields{grid-template-columns:1fr 1fr}#go-futbol-dialog .gf-fields label:first-child{grid-column:1/-1}}
`;document.head.append(style);
const font=document.createElement("link");font.rel="stylesheet";font.href="https://fonts.googleapis.com/css2?family=Anton&family=Chakra+Petch:wght@700&display=swap";document.head.append(font);
const dialog=document.createElement("dialog");dialog.id="go-futbol-dialog";dialog.setAttribute("aria-labelledby","gf-title");
dialog.innerHTML='<button type="button" class="gf-close" aria-label="Cerrar">×</button><h2 id="gf-title">Generá tu taza personalizada</h2><p>Elegí tu cuadro, escribí el nombre y el número y mirá cómo queda el diseño original.</p><div class="gf-fields"><label>Club<select id="gf-club"></select></label><label>Nombre<input id="gf-name" placeholder="TU NOMBRE" maxlength="22" autocomplete="off"></label><label>Número<input id="gf-number" value="9" maxlength="3" inputmode="numeric"></label></div><canvas id="gf-preview" width="900" height="360" role="img" aria-label="Vista previa rectangular protegida"></canvas><p class="gf-status" role="status" aria-live="polite"></p><div class="gf-actions"><button class="gf-copy" type="button">Copiar personalización</button><a class="gf-message" href="https://www.pinterest.com/gvelazcamp/" target="_blank" rel="noopener noreferrer">Consultar por Pinterest</a></div><p class="gf-meta">Muestra con marca de agua · Diseño digital para sublimar · No incluye taza física.</p>';
document.body.append(dialog);
const sel=dialog.querySelector("#gf-club"),name=dialog.querySelector("#gf-name"),num=dialog.querySelector("#gf-number"),canvas=dialog.querySelector("canvas"),ctx=canvas.getContext("2d"),status=dialog.querySelector(".gf-status"),copy=dialog.querySelector(".gf-copy");
Object.entries(clubs).forEach(([id,label])=>sel.add(new Option(label,id)));
let meta=null,loadPromise=null,seq=0,images=new Map();
function init(){if(!loadPromise)loadPromise=Promise.all([fetch(base+"manifest.json").then(r=>{if(!r.ok)throw Error("No se encontraron las muestras");return r.json()}),document.fonts.load('700 100px "Chakra Petch"'),document.fonts.load('100px Anton')]).then(([m])=>{meta=m;return m}).catch(e=>{loadPromise=null;throw e});return loadPromise}
function getImage(slug){if(!images.has(slug))images.set(slug,new Promise((ok,bad)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>{images.delete(slug);bad(Error("No se pudo cargar el diseño de "+clubs[slug]))};im.src=base+meta[slug].image}));return images.get(slug)}
function text(value,layer,isName){let [l,t,r,b]=layer.bbox.map(v=>v*.3);let maxW=(isName?900:650)*.3,maxH=b-t;let f=isName?'700 100px "Chakra Petch"':'100px Anton';ctx.font=f;ctx.textBaseline="alphabetic";ctx.textAlign="left";let m=ctx.measureText(value),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;if(!w||!h)return;let size=100*Math.min(maxW/w,maxH/h);ctx.font=f.replace("100px",size+"px");m=ctx.measureText(value);let cx=(l+r)/2,cy=(t+b)/2;ctx.fillStyle="rgb("+layer.color.join(",")+")";ctx.fillText(value,cx+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,cy+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)}
function mark(){ctx.save();ctx.translate(450,180);ctx.rotate(-.42);ctx.font="700 27px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="rgba(225,225,225,.52)";ctx.strokeStyle="rgba(55,55,55,.36)";ctx.lineWidth=1;for(let y=-400;y<=400;y+=112)for(let x=-600;x<=600;x+=235){ctx.strokeText("gostoreuy",x,y);ctx.fillText("gostoreuy",x,y)}ctx.restore()}
function vals(){return [(name.value.trim()||"TU NOMBRE").toLocaleUpperCase("es-UY"),num.value||"9"]}
async function render(){const ticket=++seq,slug=sel.value;status.textContent="Cargando diseño…";copy.disabled=true;try{await init();let im=await getImage(slug);if(ticket!==seq)return;ctx.clearRect(0,0,900,360);ctx.drawImage(im,0,0,900,360);let [n,v]=vals();text(n,meta[slug].layers[0],true);text(v,meta[slug].layers[1],false);mark();status.textContent=clubs[slug]+" · "+n+" "+v;canvas.setAttribute("aria-label","Muestra protegida "+status.textContent);copy.disabled=false}catch(e){if(ticket===seq)status.textContent="No se pudo cargar la muestra. Volvé a intentarlo."}}
sel.addEventListener("change",render);name.addEventListener("input",render);num.addEventListener("input",()=>{num.value=num.value.replace(/[^0-9]/g,"").slice(0,3);render()});
copy.addEventListener("click",async()=>{let [n,v]=vals();let s="Hola GoStoreUY, quiero consultar por el diseño de taza de "+clubs[sel.value]+" con nombre "+n+" y número "+v+".";try{await navigator.clipboard.writeText(s);status.textContent="Personalización copiada. Pegala en tu mensaje de Pinterest."}catch(e){status.textContent=s}});
dialog.querySelector(".gf-close").onclick=()=>dialog.close();
const btn=document.createElement("button");btn.type="button";btn.id="go-futbol-launch";btn.textContent="Generar taza personalizada";btn.onclick=()=>{dialog.showModal();render()};
const panel=card.querySelector(".go-buy-panel");if(panel)panel.insertBefore(btn,panel.querySelector("a")||null);else card.append(btn);
})();