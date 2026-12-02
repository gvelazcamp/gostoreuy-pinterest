(()=>{'use strict';
const h=document.querySelector('.site-header');if(!h)return;
const nav=h.querySelector('.site-nav');
const I={star:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',bag:'<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 8H6"/>',menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',chev:'<path d="M9 6l6 6-6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mk=(tag,cls,html)=>{const n=document.createElement(tag);n.className=cls;if(html)n.innerHTML=html;return n};
const ib=(cls,label,icon)=>{const b=mk('button','gh-ib '+cls,svg(icon));b.type='button';b.setAttribute('aria-label',label);b.title=label;return b};
const hist=()=>nav&&nav.querySelector('.go-cart-toggle[aria-label="Ver mis compras"]');
const cartBtn=()=>nav&&nav.querySelector('.go-cart-toggle[aria-label="Abrir carrito de compras"]');
const count=()=>{const m=((cartBtn()||{}).textContent||'').match(/\((\d+)\)/);return m?+m[1]:0};

const brand=h.querySelector('.site-brand');
if(brand&&brand.textContent.includes('✦'))brand.innerHTML=esc(brand.textContent.replace('✦','').trim())+' <span class="gh-star" aria-hidden="true">✦</span>';

const acts=mk('div','gh-actions');
const bHist=ib('gh-hist','Mis compras',I.bag),bCart=ib('gh-cart','Carrito',I.cart),bMenu=ib('gh-menu','Abrir menú',I.menu);
const badge=mk('span','gh-badge');badge.setAttribute('aria-hidden','true');bCart.append(badge);
bMenu.setAttribute('aria-expanded','false');
acts.append(bHist,bCart,bMenu);h.append(acts);

const ov=mk('div','gh-overlay'),dr=mk('aside','gh-drawer');
dr.setAttribute('aria-label','Menú');dr.setAttribute('aria-hidden','true');dr.id='gh-drawer';bMenu.setAttribute('aria-controls','gh-drawer');
const links=[...h.querySelectorAll('.product-dropdown a')];
dr.innerHTML='<div class="gh-dtop"><strong>Menú</strong></div>'
+'<a class="gh-item" href="./"><span>'+svg(I.home)+'Inicio</span></a>'
+'<button class="gh-item gh-acc" type="button" aria-expanded="false"><span>'+svg(I.grid)+'Productos</span>'+svg(I.down)+'</button>'
+'<div class="gh-sub" hidden>'+links.map(a=>a.getAttribute('aria-disabled')==='true'?'<a role="link" aria-disabled="true" style="opacity:.58;cursor:not-allowed;pointer-events:none">'+esc(a.textContent.trim())+'</a>':'<a href="'+esc(a.getAttribute('href'))+'">'+esc(a.textContent.trim())+'</a>').join('')+'</div>'
+'<a class="gh-item" href="./?coleccion=inspiraciones#inspiraciones"><span>'+svg(I.star||I.grid)+'Inspiraciones</span></a>'
+"<a class=\"gh-item gh-contact\" href=\"https://www.pinterest.com/gvelazcamp/\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"Contactanos por mensaje en Pinterest\"><span><svg class=\"gh-pinterest-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#E60023\"/><path fill=\"#fff\" d=\"M9.04 21.53c.52-1.58.86-2.73 1.12-3.84l.84-3.34c.44.82 1.58 1.5 2.79 1.5 3.68 0 6.19-3.35 6.19-7.1C19.98 5.12 16.84 2.5 12.82 2.5c-5 0-7.65 3.57-7.65 7.04 0 1.6.85 3.58 2.22 4.21.21.1.32.05.37-.15l.36-1.44c.04-.18.02-.25-.12-.42-.45-.54-.81-1.54-.81-2.47 0-2.38 1.82-4.69 4.92-4.69 2.68 0 4.56 1.82 4.56 4.42 0 2.94-1.49 4.97-3.42 4.97-1.07 0-1.87-.88-1.61-1.97.31-1.3.9-2.7.9-3.63 0-.84-.45-1.54-1.38-1.54-1.1 0-1.98 1.14-1.98 2.67 0 .98.33 1.64.33 1.64l-1.34 5.65c-.35 1.48-.21 3.27-.08 4.4z\"/></svg>Contacto</span></a>"
+'<button class="gh-item gh-dhist" type="button"><span>'+svg(I.bag)+'Mis compras</span>'+svg(I.chev)+'</button>'
+'<div class="gh-cartbox"><small>Tu carrito</small><strong class="gh-cnt">0 productos</strong><button type="button" class="gh-go">Ver carrito '+svg(I.arrow)+'</button></div>';
dr.querySelector('a[href*="inspiraciones"]').addEventListener('click',close);
dr.querySelector('.gh-contact').addEventListener('click',close);
const bX=ib('gh-x','Cerrar menú',I.x);dr.querySelector('.gh-dtop').append(bX);
document.body.append(ov,dr);

function open(){dr.classList.add('open');ov.classList.add('open');dr.setAttribute('aria-hidden','false');bMenu.setAttribute('aria-expanded','true');document.body.classList.add('gh-lock');bX.focus()}
function close(){if(!dr.classList.contains('open'))return;dr.classList.remove('open');ov.classList.remove('open');dr.setAttribute('aria-hidden','true');bMenu.setAttribute('aria-expanded','false');document.body.classList.remove('gh-lock')}
bMenu.onclick=open;bX.onclick=close;ov.onclick=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const acc=dr.querySelector('.gh-acc'),sub=dr.querySelector('.gh-sub');
acc.onclick=()=>{const o=acc.getAttribute('aria-expanded')!=='true';acc.setAttribute('aria-expanded',String(o));sub.hidden=!o};
sub.addEventListener('click',e=>{if(e.target.closest('a'))close()});
const openHist=()=>{close();const b=hist();if(b)b.click()},openCart=()=>{close();const b=cartBtn();if(b)b.click()};
bHist.onclick=openHist;dr.querySelector('.gh-dhist').onclick=openHist;
bCart.onclick=openCart;dr.querySelector('.gh-go').onclick=openCart;

if(!hist()){bHist.remove();dr.querySelector('.gh-dhist').remove()}
if(!cartBtn()){bCart.remove();dr.querySelector('.gh-cartbox').remove()}
const cnt=dr.querySelector('.gh-cnt');
function upd(){const n=count();badge.textContent=n;badge.hidden=!n;bCart.setAttribute('aria-label','Carrito ('+n+')');if(cnt)cnt.textContent=n+(n===1?' producto':' productos')}
upd();if(nav)new MutationObserver(upd).observe(nav,{subtree:true,childList:true,characterData:true});
h.classList.add('gh-ready');
})();
