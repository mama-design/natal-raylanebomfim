// The original PDF supplies the artwork; the interactive layer stays in HTML.
const pageProducts={4:[[0,60,39.6],[1,60,91.9]],5:[[2,57,41.1],[3,60,91.4]],7:[[4,53,25],[5,46,60.9],[6,53,93.3]],9:[[7,61,61.9]],11:[[8,41,40.2],[9,60,90.2]],13:[[10,54,37.5],[11,43,62.5]],15:[[12,36,50],[13,65,91]],17:[[14,60,50.5]],19:[[15,60,50.5]],21:[[16,65,38.6],[17,40,89]]};
const chapterPages={3:0,6:1,8:2,10:3,12:4,14:5,16:6,20:7};
const pageNames={1:'Cardápio de Natal — Raylane Bomfim Confeitaria',2:'Informações: encomendas até 20/12, retiradas agendadas a partir de 08/12 na confeitaria ou em pontos de retirada em Ijuí, Pejuçara e Panambi ou entrega a domicílio em Ijuí, confirmação mediante pagamento de 50%. Pix, dinheiro e cartão.',3:'Chocotones artesanais',6:'Travessas',8:'Taça de Cristal',10:'Potes presenteáveis',12:'Caixinhas de acrílico',14:'Mini chocotones',16:'Bolo Natalino Branco',18:'Bolo Natalino Red Velvet',20:'Caixas de doces',22:'Obrigada! Tudo será preparado com carinho.'};
const cartIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h3l2.5 11h11l2-7H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/><path d="M13 2v6M10 5h6"/></svg>';
document.body.classList.add('pdf-mode');
const pdfCatalog=document.createElement('div');pdfCatalog.className='pdf-catalog';
const originalCatalog=document.getElementById('catalog');originalCatalog.hidden=true;originalCatalog.before(pdfCatalog);
// The original checkout, totals, and order composer remain unchanged.
const mobileNav=document.getElementById('categories');mobileNav.classList.add('pdf-nav');
const countdown=document.getElementById('order-countdown');countdown.classList.add('pdf-timer');
const pageHeading=document.createElement('h1');pageHeading.className='visually-hidden';pageHeading.textContent='Cardápio de Natal 2026 — Raylane Bomfim';pdfCatalog.append(pageHeading);
const selection=document.createElement('dialog');selection.className='pdf-selection';selection.setAttribute('aria-labelledby','selection-title');document.body.append(selection);
let selectionTrigger=null;
function showSelection(i,trigger){
  const p=products[i],keys=photos[p.name]||[String(p.img)];selectionTrigger=trigger;
  let qty=1,photoIndex=0;
  selection.innerHTML=`<div class="selection-top"><span>Seu pedido de Natal</span><button type="button" class="selection-close" aria-label="Fechar">×</button></div><div class="selection-photo"><img src="${photoPath(keys[0])}" alt="${p.name}">${keys.length>1?'<button type="button" class="selection-prev" aria-label="Foto anterior">‹</button><button type="button" class="selection-next" aria-label="Próxima foto">›</button>':''}</div><form class="selection-body"><h2 id="selection-title">${p.name}</h2><p>${p.desc}</p><strong class="selection-price">${money(p.price)}</strong>${p.choices.map(([label,opts],j)=>`<label>${label}<select name="variant-${j}" required><option value="">Selecione</option>${opts.map(o=>`<option>${o}</option>`).join('')}</select></label>`).join('')}<div class="selection-actions"><div class="count"><button type="button" class="selection-minus" aria-label="Diminuir quantidade">−</button><span class="selection-qty">1</span><button type="button" class="selection-plus" aria-label="Aumentar quantidade">+</button></div><button class="add" type="submit">${cartIcon}<span>Adicionar · ${money(p.price)}</span></button></div></form>`;
  const showPhoto=delta=>{photoIndex=(photoIndex+delta+keys.length)%keys.length;selection.querySelector('.selection-photo img').src=photoPath(keys[photoIndex])};
  selection.querySelector('.selection-prev')?.addEventListener('click',()=>showPhoto(-1));selection.querySelector('.selection-next')?.addEventListener('click',()=>showPhoto(1));
  const change=delta=>{qty=Math.max(1,Math.min(99,qty+delta));selection.querySelector('.selection-qty').textContent=qty;selection.querySelector('.selection-actions .add span').textContent=`Adicionar · ${money(p.price*qty)}`};
  selection.querySelector('.selection-minus').onclick=()=>change(-1);selection.querySelector('.selection-plus').onclick=()=>change(1);selection.querySelector('.selection-close').onclick=()=>selection.close();
  selection.querySelector('form').onsubmit=e=>{e.preventDefault();const variants=p.choices.map(([label],j)=>`${label}: ${selection.querySelector(`[name="variant-${j}"]`).value}`);const key=JSON.stringify([i,variants]);const line=cart.get(key)||{i,variants,qty:0};line.qty+=qty;cart.set(key,line);render();selection.close();toast()};
  selection.showModal();document.body.style.overflow='hidden';selection.querySelector('.selection-close').focus();
}
selection.addEventListener('close',()=>{document.body.style.overflow='';selectionTrigger?.focus()});
selection.addEventListener('click',e=>{if(e.target===selection){const r=selection.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)selection.close()}});
for(let page=1;page<=22;page++){
  const frame=document.createElement('section');frame.className='pdf-page';if(chapterPages[page]!==undefined){const old=document.getElementById(`g${chapterPages[page]}`);if(old)old.removeAttribute('id');frame.id=`g${chapterPages[page]}`;}
  const items=pageProducts[page]||[];const img=document.createElement('img');img.className='pdf-art';img.src=`assets/pdf/page-${String(page).padStart(2,'0')}.webp${page===2||page===4?'?v=3':''}`;img.width=1280;img.height=1904;img.loading=page<=2?'eager':'lazy';img.alt=pageNames[page]||items.map(([i])=>`${products[i].name}, ${money(products[i].price)}. ${products[i].desc}`).join(' ');frame.append(img);
  for(const [i,x,y] of items){const b=document.createElement('button');b.type='button';b.className='pdf-add';b.style.setProperty('--x',`${x}%`);b.style.setProperty('--y',`${y}%`);b.setAttribute('aria-label',`Adicionar ${products[i].name} ao carrinho — ${money(products[i].price)}`);b.title=`Adicionar ${products[i].name}`;b.innerHTML=cartIcon;b.onclick=()=>showSelection(i,b);frame.append(b)}
  pdfCatalog.append(frame);
  if(page===1){pdfCatalog.append(countdown);const hint=document.createElement('p');hint.className='pdf-hint';hint.innerHTML=`${cartIcon}<span>Toque no carrinho ao lado de cada produto para montar sua encomenda.</span>`;pdfCatalog.append(hint);}
  if(page===2){const note=document.createElement('div');note.className='pdf-hint';note.style.cssText='display:block;text-align:center;padding:16px;line-height:1.6';note.innerHTML='<strong>Retiradas na confeitaria a partir de 08/12</strong><br>Terça a sexta: 8h às 12h e 13h30 às 18h30<br>Sábados: 8h às 12h e 13h30 às 17h<br>23/12: 10h às 12h e 14h às 18h<br>24/12: 10h às 14h<br><strong>Endereços da confeitaria</strong><br>08 a 12/12: Rua Santa Terezinha, 435 – Condor<br>A partir de 15/12: ao lado da Escola Levino Lautert – Rua Osvaldo Cruz, 1280 – Piso 1 – Condor<br><strong>Pejuçara</strong><br>23/12 às 17h e 24/12 às 16h – Trevo de acesso via Ijuí (BR 285)<br><strong>Ijuí</strong><br>23/12 às 18h e 24/12 às 17h – Av. Brasil, 299 – Bairro São Geraldo<br>Entrega a domicílio em Ijuí: R$ 25,00<br><strong>Panambi</strong><br>23 e 24/12 às 9h30 ou 14h – em frente à Bruning Tecnometal<br>Tolerância de 10 minutos de atraso nas cidades vizinhas.';pdfCatalog.append(note,mobileNav);}
}


/* Public availability: only the catalog's SKU and availability are exposed. */
const availabilityEndpoint="https://yfvxetjdlwmnjgdsjify.supabase.co/rest/v1/products?select=sku,available&campaign_id=eq.natal-2026";
const availabilityKey="sb_publishable_PRdkOV_-0xuLbWXYmfsu0Q_bVqJ8apS";
let liveAvailability=new Map(),availabilityFresh=false,availabilityInFlight=null,checkoutVerified=false;
const availableButtons=[...document.querySelectorAll('.pdf-add')];
const availabilityIndices=Object.values(pageProducts).flat().map(([i])=>i);
function applyAvailability(){
  availableButtons.forEach((b,j)=>{const i=availabilityIndices[j],closed=liveAvailability.get('natal-2026-'+i)===false;
    b.disabled=closed;b.classList.toggle('is-sold-out',closed);b.innerHTML=closed?'<span style="font-size:10px;font-weight:700;line-height:1.1">Esgotado</span>':cartIcon;
    b.title=closed?'Produto esgotado':'Adicionar '+products[i].name;b.setAttribute('aria-label',closed?products[i].name+' — Esgotado':'Adicionar '+products[i].name+' ao carrinho');
    if(closed){b.style.background='#9d3b3b';b.style.opacity='1';b.style.padding='3px';b.style.color='#fff'}else{b.style.background='';b.style.opacity='';b.style.padding='';b.style.color=''}
  });
}
async function refreshAvailability(){
 if(availabilityInFlight)return availabilityInFlight;
 availabilityInFlight=(async()=>{try{
   const response=await fetch(availabilityEndpoint,{headers:{apikey:availabilityKey},cache:'no-store',signal:AbortSignal.timeout(5000)});
   if(!response.ok)throw Error('Disponibilidade indisponível');
   const data=await response.json();if(!Array.isArray(data)||data.length!==products.length)throw Error('Catálogo incompleto');
   liveAvailability=new Map(data.map(x=>[x.sku,x.available]));availabilityFresh=true;applyAvailability();return true;
 }catch(e){availabilityFresh=false;return false}finally{availabilityInFlight=null}})();
 return availabilityInFlight;
}
availableButtons.forEach((b,j)=>{const i=availabilityIndices[j];b.onclick=async()=>{b.disabled=true;await refreshAvailability();if(liveAvailability.get('natal-2026-'+i)!==false){b.disabled=false;showSelection(i,b)}else{applyAvailability();alert('Este produto está esgotado.')}}});
refreshAvailability();setInterval(refreshAvailability,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshAvailability()});
document.getElementById('checkout').addEventListener('submit',async e=>{
 if(checkoutVerified){checkoutVerified=false;return;}
 e.preventDefault();e.stopImmediatePropagation();
 const ok=await refreshAvailability();
 const closed=[...cart.values()].filter(l=>liveAvailability.get('natal-2026-'+l.i)===false);
 if(closed.length){alert('Alguns produtos estão esgotados: '+closed.map(l=>products[l.i].name).join(', ')+'. Remova-os do pedido antes de enviar.');return;}
 if(!ok&&!confirm('Não conseguimos atualizar a disponibilidade agora. Deseja enviar o pedido para a confeitaria confirmar pelo WhatsApp?'))return;
 checkoutVerified=true;document.getElementById('checkout').requestSubmit();checkoutVerified=false;
},true);
