// Curated original product photographs; the first image is the catalog cover.
const photos={
  'Ninho com Nutella':['p3976','p3996','p4010'],
  'Belga ao Leite':['p4020','belga-detail','p3980'],
  'Mousse de Chocolate':['mousse'],
  'Dois Amores':['p3991','p3993'],
  'Maracujá':['p4061','p4111','p4069'],
  'Morango Trufado':['p4084','p4118','p4088','p4090'],
  'Surpresa de Uva':['p4070','p4133','p4077','p4076'],
  'Taça de Cristal':['p4137','p4145','p4148','p4173'],
  'Mini Chocotones no Pote':['p3778','choco-pot-detail','p3712'],
  'Mini Macarons no Pote':['macaron-pot','macaron-pot-detail','p3712'],
  'Macarons na Caixinha':['p3702','p3696','p3708'],
  'Brigadeiros Gourmet na Caixinha':['p3688','p3694','p3685','p3708'],
  'Casinha Natalina':['p3886','p3898','p3970'],
  'Mini no Tecido':['p3866','156'],
  'Bolo Natalino Branco':['p3835','p3848','p3842'],
  'Bolo Natalino Red Velvet':['p3797','p3804','p3803'],
  'Doces Finos':['p4041','p4045'],
  'Brigadeiros Gourmet':['p3680','p3618','p3681','p3672']
};
const photoPath=key=>`assets/${key}.webp`;
document.querySelector('header img').src=photoPath('logo-original');
const heroSlides=[['p4137','Taça de cristal',62],['p4101','Travessas natalinas',60],['p3886','Casinha natalina',61],['p3976','Chocotone recheado',58],['p3688','Brigadeiros gourmet',58],['p3702','Macarons natalinos',58]];
const heroImage=document.querySelector('.hero>img');
const heroCarousel=document.createElement('div');heroCarousel.className='hero-carousel';heroCarousel.setAttribute('role','region');heroCarousel.setAttribute('aria-label','Destaques do cardápio de Natal');
heroImage.before(heroCarousel);heroCarousel.append(heroImage);
const heroBack=document.createElement('button'),heroForward=document.createElement('button'),heroDots=document.createElement('div');
heroBack.className='hero-arrow hero-back';heroForward.className='hero-arrow hero-forward';heroBack.type=heroForward.type='button';heroBack.setAttribute('aria-label','Foto anterior');heroForward.setAttribute('aria-label','Próxima foto');heroBack.textContent='‹';heroForward.textContent='›';heroDots.className='hero-dots';heroCarousel.append(heroBack,heroForward,heroDots);
let heroIndex=0,heroTimer,heroTouch=null;
function showHero(i){heroIndex=(i+heroSlides.length)%heroSlides.length;const [key,name,y]=heroSlides[heroIndex];heroImage.src=photoPath(key);heroImage.alt=name;heroImage.style.objectPosition=`50% ${y}%`;[...heroDots.children].forEach((b,j)=>{b.classList.toggle('active',j===heroIndex);b.setAttribute('aria-current',j===heroIndex?'true':'false')})}
function stopHero(){clearInterval(heroTimer)}
function startHero(){stopHero();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)heroTimer=setInterval(()=>{if(!document.hidden)showHero(heroIndex+1)},5500)}
heroSlides.forEach(([key,name],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Mostrar ${name}`);b.onclick=()=>{showHero(i);stopHero()};heroDots.append(b);const preload=new Image();preload.src=photoPath(key)});
heroBack.onclick=()=>{showHero(heroIndex-1);stopHero()};heroForward.onclick=()=>{showHero(heroIndex+1);stopHero()};heroCarousel.addEventListener('touchstart',e=>{heroTouch=e.changedTouches[0].clientX;stopHero()},{passive:true});heroCarousel.addEventListener('touchend',e=>{if(heroTouch!==null){const delta=e.changedTouches[0].clientX-heroTouch;if(Math.abs(delta)>35)showHero(heroIndex+(delta<0?1:-1))}heroTouch=null},{passive:true});heroCarousel.addEventListener('mouseenter',stopHero);heroCarousel.addEventListener('mouseleave',startHero);heroCarousel.addEventListener('focusin',stopHero);showHero(0);startHero();
const heroCopy=document.querySelector('.hero-copy');
heroCopy.innerHTML=`<span class="hero-kicker">ESPECIAL DE NATAL &nbsp;·&nbsp; 2026</span><div class="hero-ornament" aria-hidden="true"><span></span><svg viewBox="0 0 80 32" fill="none"><g stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M40 26Q27 14 6 5M40 26Q53 14 74 5M16 9l-1-7m8 12-3-12m10 16-1-13M16 9l-9 1m16 4-10 3m17 1-9 4M64 9l1-7m-8 12 3-12m-10 16 1-13m13 4 9 1m-16 4 10 3m-17 1 9 4"/><circle cx="40" cy="10" r="3"/><circle cx="35" cy="16" r="2.5"/><circle cx="45" cy="16" r="2.5"/></g></svg><span></span></div><h1>Cardápio de <em>Natal</em></h1><p>Um Natal feito de afeto, sabores especiais e doces momentos para compartilhar.</p><div class="hero-countdown" id="order-countdown"><span class="countdown-date">Encomendas até 20 de dezembro</span><div class="countdown-clock" role="timer" aria-label="Tempo restante para encomendar">${['Dias','Horas','Min','Seg'].map((label,i)=>`<div><strong data-clock="${i}">00</strong><span>${label}</span></div>`).join('')}</div><span class="countdown-ended" hidden>Prazo de encomendas encerrado</span></div>`;
heroCopy.before(heroCarousel);
const deadline=Date.parse('2026-12-21T00:00:00-03:00');
function updateOrderCountdown(){const remaining=Math.max(0,Math.floor((deadline-Date.now())/1000));const values=[Math.floor(remaining/86400),Math.floor(remaining/3600)%24,Math.floor(remaining/60)%60,remaining%60],clock=document.getElementById('order-countdown');clock.querySelectorAll('[data-clock]').forEach((el,i)=>el.textContent=String(values[i]).padStart(2,'0'));clock.querySelector('.countdown-clock').hidden=remaining===0;clock.querySelector('.countdown-ended').hidden=remaining!==0}
updateOrderCountdown();setInterval(updateOrderCountdown,1000);
const gallery=document.createElement('dialog');gallery.className='gallery';gallery.setAttribute('aria-labelledby','gallery-title');gallery.innerHTML=`<div class="gallery-top"><h2 id="gallery-title"></h2><button class="gallery-close" type="button" aria-label="Fechar galeria">×</button></div><div class="gallery-stage"><button class="gallery-nav prev" type="button" aria-label="Foto anterior">‹</button><img alt=""><button class="gallery-nav next" type="button" aria-label="Próxima foto">›</button></div><div class="gallery-meta" aria-live="polite"></div><div class="gallery-thumbs"></div>`;document.body.appendChild(gallery);
let current=[],position=0,activeName='',lastTrigger=null,touchX=null;
const stage=gallery.querySelector('.gallery-stage'),big=stage.querySelector('img'),prev=stage.querySelector('.prev'),next=stage.querySelector('.next'),thumbs=gallery.querySelector('.gallery-thumbs');
function showPhoto(i){position=(i+current.length)%current.length;big.src=photoPath(current[position]);big.alt=`${activeName} — foto ${position+1}`;gallery.querySelector('.gallery-meta').textContent=`${position+1} de ${current.length}`;[...thumbs.children].forEach((button,j)=>{button.classList.toggle('active',position===j);button.setAttribute('aria-current',position===j?'true':'false')});}
function openGallery(name,images,trigger){activeName=name;current=images;lastTrigger=trigger;gallery.querySelector('h2').textContent=name;thumbs.replaceChildren();images.forEach((key,j)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Ver foto ${j+1}`);b.innerHTML=`<img src="${photoPath(key)}" alt="">`;b.onclick=()=>showPhoto(j);thumbs.append(b)});prev.hidden=next.hidden=thumbs.hidden=current.length<2;showPhoto(0);gallery.showModal();document.body.style.overflow='hidden';gallery.querySelector('.gallery-close').focus()}
gallery.querySelector('.gallery-close').onclick=()=>gallery.close();prev.onclick=()=>showPhoto(position-1);next.onclick=()=>showPhoto(position+1);gallery.addEventListener('close',()=>{document.body.style.overflow='';lastTrigger?.focus()});gallery.addEventListener('click',e=>{if(e.target===gallery){const r=gallery.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gallery.close()}});gallery.addEventListener('keydown',e=>{if(current.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showPhoto(position+(e.key==='ArrowRight'?1:-1))}});stage.addEventListener('touchstart',e=>touchX=e.changedTouches[0].clientX,{passive:true});stage.addEventListener('touchend',e=>{if(touchX!==null&&current.length>1){const delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>45)showPhoto(position+(delta<0?1:-1))}touchX=null},{passive:true});
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m4 17 5-5 4 4 3-3 5 5"/></svg>';
function photoButton(img,name,images){const button=document.createElement('button');button.type='button';button.className='product-photo';button.setAttribute('aria-label',`Ver fotos de ${name}`);img.src=photoPath(images[0]);img.before(button);button.append(img);const label=document.createElement('span');label.className='photo-badge';label.innerHTML=`${icon} ${images.length===1?'Ver foto':'Ver fotos'}`;button.append(label);button.onclick=()=>openGallery(name,images,button);return button}
document.querySelectorAll('article.card').forEach(card=>{const name=card.querySelector('h3').textContent;const images=photos[name];if(images)photoButton(card.querySelector('img'),name,images)});
// A group view shows the three desserts together without suggesting it is a purchasable kit.
const trav=document.getElementById('g1');const groupPhoto=document.createElement('div');groupPhoto.className='group-gallery';const groupButton=document.createElement('button');groupButton.type='button';groupButton.className='categories';groupButton.style.cssText='border:1px solid var(--line);background:#fffdf7;color:var(--red);border-radius:99px;padding:8px 14px;margin:0 0 14px;display:inline-flex;align-items:center;gap:8px;font-weight:600';groupButton.innerHTML='Ver as três travessas juntas';groupButton.onclick=()=>openGallery('Nossas travessas',['p4101','p4103'],groupButton);groupPhoto.append(groupButton);trav.querySelector('.grid').before(groupPhoto);
