(()=>{'use strict';
const id="Tazas:assets/pinterest/tazas/pack-futbol-uruguayo-2026.jpg",clubs={"nacional":"Nacional","penarol":"Peñarol","defensor-sporting":"Defensor Sporting","danubio":"Danubio","racing":"Racing","progreso":"Progreso","cerro":"Cerro","juventud":"Juventud","central-espanol":"Central Español","boston-river":"Boston River","cerro-largo":"Cerro Largo","albion":"Albion","liverpool":"Liverpool","deportivo-maldonado":"Deportivo Maldonado","montevideo-city-torque":"Montevideo City Torque"};
const el=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
const prefix='/storage/v1/object/sign/stickers-originales/pack-futbol-2026/';
function valid(f){try{const u=new URL(f.url),ext=f.filename.split('.').at(-1);if(!Object.hasOwn(clubs,f.club)||!['pdf','png','psd','zip'].includes(ext)||f.filename!==f.club+'.'+ext||!Number.isInteger(f.bytes)||f.bytes<=0||f.bytes>=50000000)return false;const expected=ext==='zip'?f.filename:f.club+'/'+f.filename;return u.origin===new URL(window.GOSTORE_PAYPAL.endpoint).origin&&decodeURIComponent(u.pathname)===prefix+expected&&u.searchParams.has('token')}catch{return false}}
function link(f){const a=el('a','go-add',f.label||f.filename);a.href=f.url;a.rel='noreferrer';a.style.cssText='display:block;text-align:center;text-decoration:none;min-width:0';return a}
async function merge(zips,status){
 const locals=[],central=[];let offset=0,centralSize=0,count=0;
 for(const [i,f] of zips.entries()){
  status.textContent='Preparando ZIP completo · '+(i+1)+'/15 · '+clubs[f.club];
  const res=await fetch(f.url,{credentials:'omit'});if(!res.ok)throw Error('Enlace vencido o descarga interrumpida');
  const buf=await res.arrayBuffer();if(buf.byteLength!==f.bytes)throw Error('Archivo incompleto');
  const dv=new DataView(buf);let end=-1;
  for(let p=buf.byteLength-22;p>=Math.max(0,buf.byteLength-65557);p--){if(dv.getUint32(p,true)===0x06054b50&&p+22+dv.getUint16(p+20,true)===buf.byteLength){end=p;break}}
  if(end<0||dv.getUint16(end+4,true)||dv.getUint16(end+6,true)||dv.getUint16(end+8,true)!==3||dv.getUint16(end+10,true)!==3)throw Error('ZIP inesperado');
  const start=dv.getUint32(end+16,true),size=dv.getUint32(end+12,true);if(start+size!==end)throw Error('Directorio ZIP inválido');
  const names=new Set();let pos=start;
  for(let j=0;j<3;j++){
   if(pos+46>end||dv.getUint32(pos,true)!==0x02014b50)throw Error('Entrada ZIP inválida');
   const n=dv.getUint16(pos+28,true),len=46+n+dv.getUint16(pos+30,true)+dv.getUint16(pos+32,true),local=dv.getUint32(pos+42,true);
   if(pos+len>end||local+4>start||dv.getUint32(local,true)!==0x04034b50)throw Error('Entrada ZIP incompleta');
   const name=new TextDecoder().decode(new Uint8Array(buf,pos+46,n));if(!['pdf','png','psd'].some(ext=>name===f.club+'/'+f.club+'.'+ext)||names.has(name))throw Error('Contenido ZIP inesperado');names.add(name);
   const entry=buf.slice(pos,pos+len);new DataView(entry).setUint32(42,offset+local,true);central.push(entry);centralSize+=len;count++;pos+=len;
  }
  if(pos!==end||names.size!==3)throw Error('Directorio ZIP incompleto');
  locals.push(buf.slice(0,start));offset+=start;
 }
 if(count!==45||offset+centralSize>=0xffffffff)throw Error('Pack incompleto');
 const end=new ArrayBuffer(22),v=new DataView(end);v.setUint32(0,0x06054b50,true);v.setUint16(8,count,true);v.setUint16(10,count,true);v.setUint32(12,centralSize,true);v.setUint32(16,offset,true);
 const url=URL.createObjectURL(new Blob([...locals,...central,end],{type:'application/zip'}));const a=el('a');a.href=url;a.download='GoStoreUY-pack-futbol-uruguayo-2026.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);status.textContent='ZIP completo listo · 45 archivos.';
}
function render(parent,item){
 if(!item||item.id!==id||item.kind!=='football-pack')return;
 parent.querySelector('.go-football-downloads')?.remove();
 const files=Array.isArray(item.files)?item.files.filter(valid):[],byClub=new Map();for(const f of files){if(!byClub.has(f.club))byClub.set(f.club,new Map());byClub.get(f.club).set(f.filename.split('.').at(-1),f)}
 const box=el('section','go-football-downloads');box.style.cssText='display:grid;gap:9px;padding:12px;border:1px solid #ffffff25;border-radius:10px;min-width:0';box.append(el('strong','','Tu pack de fútbol · 15 clubes'),el('small','go-digital','PDF y PNG listos para imprimir + PSD editable. Sin marca de agua.'));
 const complete=Object.keys(clubs).every(c=>byClub.get(c)?.size===4);
 if(!complete){box.append(el('p','go-payment-note','Faltan enlaces. Actualizá las descargas sin volver a pagar.'));parent.append(box);return}
 const status=el('small','go-digital','Los enlaces privados duran 15 minutos.'),btn=el('button','go-checkout','Descargar pack completo (ZIP)');btn.type='button';
 btn.addEventListener('click',async()=>{btn.disabled=true;try{await merge(Object.keys(clubs).map(c=>byClub.get(c).get('zip')),status)}catch(e){status.textContent='No se pudo reunir el ZIP completo. Usá los ZIP por club o renová los enlaces.'}finally{btn.disabled=false}});
 const details=el('details');details.append(el('summary','','Descargar por club · PDF, PNG, PSD o ZIP'));for(const [slug,name] of Object.entries(clubs)){const row=el('div');row.style.cssText='display:grid;gap:5px;margin-top:10px';row.append(el('small','',name));const g=el('div');g.style.cssText='display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px';for(const ext of ['pdf','png','psd','zip'])g.append(link(byClub.get(slug).get(ext)));row.append(g);details.append(row)}
 box.append(btn,status,details);parent.append(box);
}
window.GoStoreFootballDownloads={id,render};
})();