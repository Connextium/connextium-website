const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function clock(){$('#vancouverTime').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'America/Vancouver',hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,15000);
(()=>{
 const menu=$('#menu'),nav=$('#primary'),phone=matchMedia('(max-width:809.98px)');
 function setOpen(open){
  document.documentElement.classList.toggle('menuOpen',open);
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  for(const element of all('main,footer'))element.inert=open;
  if(open)nav.querySelector('a').focus({preventScroll:true});
 }
 menu.onclick=()=>setOpen(!nav.classList.contains('open'));
 nav.addEventListener('click',()=>setOpen(false));
 $('.brand').addEventListener('click',()=>setOpen(false));
 document.addEventListener('keydown',e=>{
  if(!nav.classList.contains('open'))return;
  if(e.key==='Escape'){setOpen(false);menu.focus()}
  if(e.key==='Tab'){
   if(e.shiftKey&&document.activeElement===$('.brand')){e.preventDefault();menu.focus()}
   else if(!e.shiftKey&&document.activeElement===menu){e.preventDefault();$('.brand').focus()}
  }
 });
 phone.addEventListener('change',()=>setOpen(false));
 addEventListener('pageshow',()=>setOpen(false));
 if(reduced||!('IntersectionObserver' in window))return;
 const footerReveal=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){e.target.classList.add('show');footerReveal.unobserve(e.target)}
 });
 all('.directory>div,.wordmark').forEach((el,i)=>{
  el.style.setProperty('--stagger',i%4*65+'ms');
  el.classList.add('appear');footerReveal.observe(el)
 });
})();
const projects=[
['Global Trade Treasury','Ledger architecture','#283d7f','Trace a supplier payment from the original invoice to balanced entries.'],
['Agentic Negotiator','Sourcing alpha','#b07c27','Compare supplier offers by landed cost and payment terms.'],
['Verity','Invoice finance','#128860','Identify the amount a buyer and supplier agree is due.'],
['Finance Decision Intelligence','Treasury alpha','#ec5226','See how a late receipt changes the next supplier payment run.']
];
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function screen(id,layer=3){
let c=projects[id][2],ink='#191b21',grey='#696d76',border='#dedfe3',bg='#fbfbfa';
const rect=(x,y,w,h,f='none',s='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" rx="${r}"/>`,txt=(x,y,v,z=14,f=ink,w=450)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}">${v}</text>`;
let a=rect(0,0,1000,625,bg)+rect(0,0,173,625,'#f5f5f4',border)+many(3,i=>rect(20+i*7,37-i*6,5,8+i*6,c))+txt(48,44,'Connextium',17,ink,650);
a+=['Workspace','Overview','Payments','Receivables','Cash flow','Counterparties','Reporting','Statements','Activity log','Settings'].map((v,i)=>i%6===0?txt(20,94+i*38,v.toUpperCase(),11,grey):((i===1?rect(10,108,151,36,'#e6e8ed','none',6):'')+rect(21,82+i*38,12,12,'none',grey,2)+txt(46,94+i*38,v,14))).join('');
a+=rect(18,572,32,32,ink,'none',16)+txt(26,593,'CT',13,'white')+txt(60,584,'Treasury team',13)+txt(60,601,'Sample data',11,grey);
a+=txt(195,45,['Treasury overview','Offer comparison','Invoice review','Cash forecast'][id],23,ink,550)+rect(676,18,179,34,'white',border,5)+txt(693,40,'01 Dec – 31 Dec 2026',13)+rect(866,18,107,34,c,'none',5)+txt(891,40,'Report   ↓',14,'white');
let data=[['Available cash','$2,486,500','In transit','$186,400','Settled','1,284'],['Order quantity','500 units','Best total','$25,000','Difference','$300'],['Invoice value','$25,000','Accepted','$24,000','Disputed','$1,000'],['Cash today','$40,000','Due today','$48,000','Receipts','$15,000']][id];
a+=many(3,i=>rect(195+i*263,76,251,100,'white',border,5)+txt(211+i*263,103,data[i*2],14,grey)+txt(211+i*263,149,data[i*2+1],27,ink,550)+`<path d="M${365+i*263} 145 l8 -7 7 3 7 -11 8 4 9 -12 7 3 12 -13" stroke="${c}" fill="none" stroke-width="2"/>`);
a+=rect(195,190,510,233,'white',border,5)+txt(211,219,['Cash position','Landed cost by round','Invoice allocation','Projected liquidity'][id],16,ink,550)+rect(717,190,255,233,'white',border,5)+txt(733,219,['Payment volume','Cost components','Verification','Forecast drivers'][id],16,ink,550);
let path='M263 366 L282 358 291 362 315 342 333 344 359 326 380 333 399 315 419 322 446 290 465 305 488 292 517 309 532 300 556 275 573 280 589 266 609 277 628 259 642 264 684 238';
a+=many(5,i=>rect(260,248+i*32,425,1,'#ebebeb')+txt(210,252+i*32,id?'$'+(30-i*5)+'k':'$'+(2.5-i*.2).toFixed(1)+'m',11,grey)+txt(260+i*97,404,'Dec '+(i*7+1),11,grey));
if(id===2)a+=`<circle cx="442" cy="310" r="72" fill="none" stroke="#ddd" stroke-width="20"/><circle cx="442" cy="310" r="72" fill="none" stroke="${c}" stroke-width="20" stroke-dasharray="434 452"/>`+txt(410,321,'96%',32);
else if(id===1)a+=many(5,i=>rect(277+i*85,260+i*11,25,116-i*11,c)+rect(306+i*85,268+i*12,25,108-i*12,'#eadac5'));
else a+=`<defs><linearGradient id="fade${id}-${layer}" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${path} V380 H263Z" fill="url(#fade${id}-${layer})"/><path d="${path}" stroke="${c}" stroke-width="2.8" fill="none"/><circle cx="556" cy="275" r="5" fill="${c}"/>`+rect(495,238,116,26,ink,'none',5)+txt(507,256,id?'Base forecast':'USD 2,321,500',13,'white');
a+=many(5,i=>txt(733,248+i*35,[['Canada','United States','Singapore','United Kingdom','Other'],['Unit cost','Freight','Insurance','Storage','Handling'],['Quantity','Pricing','Delivery','Tax','Exceptions'],['Collections','Payables','Payroll','FX','Fees']][id][i],12)+rect(733,256+i*35,220,5,'#eee')+rect(733,256+i*35,[209,164,118,80,45][i],5,c));
a+=rect(195,437,777,171,'white',border,5)+txt(211,466,['Settlement activity','Supplier offers','Invoice register','Payment schedule'][id],16,ink,550)+many(4,i=>rect(210,479+i*32,748,1,border)+txt(211,500+i*32,'INV–104'+(8-i),13)+txt(360,500+i*32,['Pacific Parts','Meridian','Atlas Supply','Northshore'][i],13)+txt(565,500+i*32,'Dec '+(22-i)+', 2026',13,grey)+rect(706,484+i*32,80,21,i?'#e9eae9':ink,'none',11)+txt(719,499+i*32,i?'Pending':'Approved',11,i?ink:'white')+txt(875,500+i*32,['$24,000','$12,850','$41,560','$8,500'][i],14));
if(layer===0)a=rect(0,0,1000,625,'#f4f4ef')+many(12,i=>rect(22+i*81,0,69,625,'#d7d7d2'))+many(50,i=>rect(0,i*13,1000,1,'#f6f6f3'));
if(layer===1)a=a.replace(/<text [^>]*>.*?<\/text>/g,'').replaceAll(border,'#999').replaceAll(c,'#dcdcd8')+many(10,i=>rect(26,86+i*38,85,6,'#ccc'))+many(4,i=>rect(228+i*175,493,96,6,'#bbb'));
if(layer===2)a=a.replaceAll('#fbfbfa','#253f99').replaceAll('white','#314da1').replaceAll('#f5f5f4','#223783').replaceAll(ink,'#d9e3ff').replaceAll(grey,'#aec2ff').replaceAll(border,'#8192ce').replaceAll(c,'#b7cbff');
return `<svg aria-hidden="true" viewBox="0 0 1000 625" style="--y:${(1.5-layer)*30}%">${a}</svg>`
}
const canvas=$('canvas'),ctx=canvas.getContext('2d');let W,H,points=[],last=-100;
function init(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;points=[];for(let j=0;j<175;j++)for(let i=-20;i<W/8+20;i++)points.push([i*8, j/174,Math.random(),Math.random()*6.28]);draw(0)}
function draw(t){ctx.clearRect(0,0,W,H);ctx.fillStyle="#d1d6e8";let phase=t*.00026+scrollY*.0005;
for(let [x,y,r,f] of points){let a=x/W*4.2+phase,b=5*y+phase*.7,dx=x+Math.sin(b+a*.55)*70+Math.cos(y*12+a)*24+r*2,dy=H*(y*1.35-.2+.12*Math.sin(a+b)+.058*Math.cos(2*a-y*5))+Math.sin(f)*2;let size=(.55+r*1.78)*(1+.42*Math.sin(f+phase*3));ctx.globalAlpha=(.18+.6*r*r)*(.82+.18*Math.cos(b+a))*(.7+.3*Math.sin(a-y*9));ctx.fillRect(dx,dy,size,size)}}
function tick(t){if(!document.hidden&&t-last>32){draw(t);last=t}requestAnimationFrame(tick)}init();addEventListener('resize',init);if(!reduced)requestAnimationFrame(tick);

const paths=['/projects/global-trade-treasury/', '/projects/agentic-negotiator/', '/projects/verity/', '/projects/finance-decision-intelligence/'];
function makeArt(i,uid){
 const cover=document.createElement('div');cover.className='cover';cover.setAttribute('aria-hidden','true');
 cover.innerHTML=screen(i).replaceAll('fade'+i+'-',uid+'-');
 const el=cover;
el.insertAdjacentHTML('beforeend','<div class="device" aria-hidden="true">'+['Available cash','Best offer','Accepted value'][i%3]+'<strong>'+['$2,486,500','$25,000','$24,000'][i%3]+'</strong><i></i>'+[['In transit','186,400 USD','Recent activity','INV–1048'],['Pacific Parts','500 units','Freight included','Net 30'],['INV–1048','480 accepted','20 disputed','Review']][i%3].map(t=>'<b>'+t+'</b>').join('')+'</div>')
 if(i===3){
 const phone=cover.querySelector('.device');
 phone.firstChild.data='Forecast gap';phone.querySelector('strong').textContent='$8,000';
 phone.querySelectorAll('b').forEach((b,j)=>b.textContent=['Cash today','$40,000','Due today','$48,000'][j]);
 }
  if(i===1){
    cover.querySelector('svg').remove();
    for(const [n,v,lines] of [['Freight','$800',['Supplier A','500 units','Unit price $49','Net 30']],['Savings','$300',['Total cost','Freight included','Supplier B','Review terms']]]){
      const phone=cover.querySelector('.device').cloneNode(true);
      phone.firstChild.data=n;phone.querySelector('strong').textContent=v;
      phone.querySelectorAll('b').forEach((b,j)=>b.textContent=lines[j]);cover.append(phone)
    }
  }
  cover.insertAdjacentHTML('beforeend','<div class="legend">▪　'+projects[i][0]+'<span>CONNEXTIUM　 /　 0'+(i+1)+'</span></div>');
 return cover;
}
function mountArt(visual,i,uid){
 visual.classList.add('art'+i);visual.style.setProperty('--c',projects[i][2]);
 visual.append(makeArt(i,uid));
 const cut=document.createElement('div');cut.className='cut';cut.setAttribute('aria-hidden','true');
 cut.innerHTML=many(4,k=>screen(i,k).replaceAll('fade'+i+'-'+k,uid+'cut-'));
 visual.append(cut);
}

// A pointer or keyboard preview temporarily takes precedence over the scroll stage.
function bindLayers(heroArt,stack,layerNames,pinned=false){
 const planes=[...stack.querySelectorAll('svg')];
 let stage=-1;
 if(pinned){
  heroArt.removeAttribute('aria-hidden');
  heroArt.setAttribute('role','group');
  heroArt.setAttribute('aria-label','Explore the four layers');
  heroArt.classList.add('interactivePin');
 }
 const switches=[];
 let hovered=-1,chosen=-1,keyLayer=-1;
 function paintLayers(){
  const preview=keyLayer>=0?keyLayer:hovered>=0?hovered:chosen;
  const active=preview>=0?preview:stage;
  stack.classList.toggle('inspecting',preview>=0);
  planes.forEach((plane,i)=>{
   const on=i===active;
   const shift=preview<0?0:on?-2.2:i<active?1.1:-1.1;
   if(pinned){
    plane.style.opacity=preview>=0?(on?1:.42):on?1:i<stage?.38:.07;
    switches[i].toggleAttribute('data-current',i===stage);
   }
   plane.classList.toggle('highlight',on&&preview>=0);
   plane.style.setProperty('--lift',shift+'cqw');
   switches[i].style.setProperty('--lift',shift+'cqw');
   switches[i].classList.toggle('highlight',on);
   switches[i].setAttribute('aria-pressed',String(chosen===i));
  });
 }
 for(let i=3;i>=0;i--){
  const label=document.createElement('button');
  label.type='button';label.className='layerName';
  const caption=document.createElement('span');
  caption.textContent=layerNames[i];label.append(caption);
  label.style.setProperty('--index',i);
  label.setAttribute('aria-label','Highlight '+layerNames[i]+' layer');
  const hit=document.createElement('div');
  hit.className='planeHit';hit.setAttribute('aria-hidden','true');
  hit.style.setProperty('--y',(1.5-i)*30+'%');hit.style.zIndex=i+1;
  switches[i]=label;stack.append(hit,label);
  for(const target of [hit,label]){
   target.onpointermove=e=>{
    if(e.pointerType==='mouse'&&hovered!==i){hovered=i;keyLayer=-1;paintLayers()}
   };
   target.onclick=()=>{chosen=chosen===i?-1:i;paintLayers()};
  }
  label.onfocus=()=>{if(label.matches(':focus-visible')){keyLayer=i;paintLayers()}};
  label.onblur=()=>{keyLayer=-1;paintLayers()};
 }
 paintLayers();
 heroArt.onpointermove=e=>{
  if(e.pointerType!=='mouse')return;
  if((e.target===heroArt||e.target===stack)&&hovered!==-1){hovered=-1;paintLayers()}
  if(reduced||innerWidth<810)return;
  const r=(pinned?stack:heroArt).getBoundingClientRect();
  const x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))-.5;
  const y=(e.clientY-r.top)/r.height-.5;
  stack.style.transform='perspective(1200px) rotateY('+x*7+'deg) rotateX('+y*-6+'deg)';
 };
 heroArt.onpointerleave=()=>{hovered=-1;stack.style.transform='';paintLayers()};
 function resetLayers(){hovered=chosen=keyLayer=-1;paintLayers()}
 document.addEventListener('pointerdown',e=>{if(chosen>=0&&!heroArt.contains(e.target))resetLayers()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')resetLayers()});

 if(pinned)addEventListener('scroll',()=>{
  if(chosen>=0||hovered>=0||keyLayer>=0||stack.style.transform){
   stack.style.transform='';
   resetLayers();
  }
 },{passive:true});
 return next=>{
  if(stage!==next){stage=next;paintLayers()}
 };
}
