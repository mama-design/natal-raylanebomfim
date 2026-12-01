// The original PDF supplies the artwork; the interactive layer stays in HTML.
const pageProducts={4:[[0,60,39.6],[1,60,91.9]],5:[[2,57,41.1],[3,60,91.4]],7:[[4,53,25],[5,46,60.9],[6,53,93.3]],9:[[7,61,61.9]],11:[[8,41,40.2],[9,60,90.2]],13:[[10,54,37.5],[11,43,62.5]],15:[[12,36,50],[13,65,91]],17:[[14,60,50.5]],19:[[15,60,50.5]],21:[[16,65,38.6],[17,40,89]]};
const chapterPages={3:0,6:1,8:2,10:3,12:4,14:5,16:6,20:7};
const pageNames={1:'Cardápio de Natal — Raylane Bomfim Confeitaria',2:'Informações: encomendas até 20/12, retirada até 14h em 24/12, confirmação mediante pagamento de 50%. Pix, dinheiro e cartão.',3:'Chocotones artesanais',6:'Travessas',8:'Taça de Cristal',10:'Potes presenteáveis',12:'Caixinhas de acrílico',14:'Mini chocotones',16:'Bolo Natalino Branco',18:'Bolo Natalino Red Velvet',20:'Caixas de doces',22:'Obrigada! Tudo será preparado com carinho.'};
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
  if(page===2)pdfCatalog.append(mobileNav);
}
