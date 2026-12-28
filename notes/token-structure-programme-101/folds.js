(()=>{
// Adapted from Connextium/TSP-101, dist/book.js. Native page scroll drives vertical hinges.
const chapters=[
['tokenization','Asset Digitalization Mechanisms & Representation','Which record establishes a holder’s claim when an asset changes hands?',5],
['rwa','Real-World Assets & Securities','Who holds the underlying asset, and who receives its income?',3],
['money','Funding & Settlement Instruments','When can a seller redeem the payment and use the proceeds?',2],
['capital','Asset & Capital Flow Architecture','Follow investor funds from the first commitment to the final distribution.',3],
['liquidity','Liquidity & FX Market Structures','How do spreads, exchange rates and market hours affect the cost of a trade?',2],
['settlement','Settlement, Finality & Synchronization','What evidence shows that both parties have fulfilled their obligations?',2],
['dlt','DLT & Ledger Coordination','How can separate ledgers agree on the same transfer of value?',2],
['controls','Institutional Controls & Resilience','Who can move an asset, and how can an auditor verify the full position?',2],
['governance','Governance & Autonomous Financial Operations','How far can a financial agent act under a signed mandate?',3]]
const domains=['Instruments & Assets','Capital & Markets','Infrastructure & Assurance'],num=n=>String(n).padStart(2,'0'),base='/reports/tokenization/',brief=base+'eu-token-framework-brief/',cases=base+'rights-lifecycle-eu-framework/'
const pages=[['/reports/tokenization/eu-token-framework-brief/',`<h3>Asset<br>Framework</h3><div class="sub">Independent research on asset digitalization and financial structures.</div><p class="push">Trace an asset through the markets where it trades. Check the rights it represents, what backs it and which records prove settlement.</p><div class="meta">TSP–01 &nbsp; / &nbsp; Research Edition 02 <b>↗</b></div>`],...chapters.map(([slug,title,q,n],i)=>['/research/'+slug+'/',`<canvas class="figure" width="704" height="692"></canvas><h3>${title}</h3><p>${q}</p><div class="push"></div><div class="meta">Chapter ${num(i+1)} &nbsp; / &nbsp; ${n} reports <b>↗</b></div>`]),['/reports/',`<h3>Reports</h3>${domains.map((d,i)=>'<div class="entry"><small>0'+(i*3+1)+' – 0'+(i*3+3)+'</small>'+d+'</div>').join('')}<div class="push"></div><div class="meta">All 24 reports & references <b>↗</b></div>`]]

const root=document.querySelector('#framework'),book=root.querySelector('.folio');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const names=['Asset Framework',...chapters.map(c=>c[1]),'Reports & references'];
const sheets=pages.map(([path,html],i)=>{
 const sheet=document.createElement('a');
 sheet.className='leaf'+(i===10?' dark':'');
 sheet.innerHTML=html;
 sheet.href=new URL(path,'https://tsp101.connextium.xyz/');
 sheet.setAttribute('aria-label','Open '+names[i]+' on TSP–01');
 book.append(sheet);
 return sheet;
});
const captions=['Rights mapping','Asset backing','Funding paths','Capital circulation','FX liquidity surface','Paired settlement','Ledger alignment','Control boundaries','Delegated authority']
const drawings=Array.from(book.querySelectorAll('canvas'),(c,i)=>{
 const g=c.getContext('2d'),{sin,cos,PI}=Math
 c.setAttribute('aria-label',captions[i]);c.setAttribute('role','img')
 const dark=[2,5,7].includes(i),blue=[0,3,4,6].includes(i)
 c.parentElement.classList.toggle('dark',dark)
 const paper=dark?'#101010':'#F7F7F7',ink=dark?'#FFFFFF':'#171717',accent=blue?'#1763B2':ink
 function draw(progress){
 const p=progress*progress*(3-2*progress),wave=sin(PI*p),delay=(n)=>Math.max(0,Math.min(1,(p-n)/(1-n)))
 g.setTransform(2,0,0,2,0,0)
 g.globalAlpha=1
 g.fillStyle=paper;g.fillRect(0,0,352,346)
 g.translate(176,173);g.lineJoin='round'
 function line(points,alpha=.65,width=1,dash=[]){
  g.beginPath();g.setLineDash(dash);g.strokeStyle=ink;g.globalAlpha=alpha;g.lineWidth=width
  points.forEach(([x,y])=>g.lineTo(x,y));g.stroke();g.globalAlpha=1
 }
 function curve(f,a,w){line(Array.from({length:101},(_,k)=>f(k/100)),a,w)}
 function dot([x,y],r=3,open=false,color=ink){
  g.setLineDash([]);g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=open?paper:color;g.fill()
  g.strokeStyle=color;g.lineWidth=1;g.stroke()
 }
 function plane(x,y,r,a=.7){
  line([[x-r,y],[x,y-r*.48],[x+r,y],[x,y+r*.48],[x-r,y]],a)
 }
 function guide(a,b){line([a,b],.38,.85,[3,4])}
 function cross(x,y){line([[x-4,y],[x+4,y]],.6);line([[x,y-4],[x,y+4]],.6)}
 switch(i){
 case 0: // One registered claim mapped to distinct fractional interests
  for(let j=0;j<12;j++){
   let k=j-5.5,p=[-115,k*7+40],q=[113,k*(10+7*delay(j*.03))-23]
   curve(t=>[p[0]+228*t,p[1]+(q[1]-p[1])*(3*t*t-2*t*t*t)],.32+j*.046,1.1)
   dot(q,2.5,j%3!==0,j===3?accent:ink)
  }
  line([[-115,-58],[-115,97]],.8);dot([-115,40],5)
  guide([-115,-58],[113,-117]);cross(-115,-58);break
 case 1: // Three layers of custody and ownership
  const gap=40+24*p;for(const y of [gap,0,-gap]){
   plane(0,y,110)
   for(let j=-4;j<=4;j++){let x=j*11;line([[x-55,y-26.4-x*.48],[x+55,y+26.4-x*.48]],.25,.8)}
  }
  for(const [x,y] of [[-110,0],[0,52.8],[110,0],[0,-52.8]]){guide([x,y-gap],[x,y+gap]);dot([x,y-gap],2.6,true)}
  dot([0,gap]);dot([0,-gap]);guide([0,-gap],[0,gap]);break
 case 2: // Sources of funding converge on a single settlement rail
  for(let j=0;j<9;j++){
   let y=(j-4)*23
   line([[-120,y],[-88+Math.abs(y)*.45,y],[26,y*.15],[66,y*.15],[120,-52+y*.15]],.35+j*.055,1.1)
   dot([-120,y],2.6,j%4!==0)
   if(j%4===0&&wave>.001){
    const x=-120+240*p,b=-88+Math.abs(y)*.45
    dot([x,x<b?y:x<26?y*(1-.85*(x-b)/(26-b)):y*.15-Math.max(0,x-66)*52/54],2.7*wave)
   }
  }
  guide([66,-103],[66,94]);cross(66,-103);dot([66,0],4);break
 case 3: // Outbound capital and returning proceeds
  for(let j=0;j<13;j++){
   let a=PI*(j/12-.5)
   curve(t=>[115*cos(2*PI*t),67*sin(4*PI*t)+29*sin(a+2*PI*t)],.35+.4*j/12,.95)
  }
  dot([115*cos(2*PI*p),67*sin(4*PI*p)+29*sin(2*PI*p)],3+wave,false,accent);for(let x of [-115,0,115]){guide([x,-105],[x,105]);dot([x,0],3.5,x!==0)}break
 case 4: // Liquidity by price and time
  function surface(u,v){return [88*u+43*v,38*v-37*u-57*sin(2.7*u+1.65*v+.43*wave)*cos(1.2*v)]}
  for(let k=-9;k<=9;k++)curve(t=>surface(2*t-1,k/9),.65,1)
  for(let k=-7;k<=7;k++)curve(t=>surface(k/7,2*t-1),.26,.8)
  dot(surface(2*p-1,0),3.4,false,accent);for(let u of [-1,1])for(let v of [-1,1])dot(surface(u,v),2.5,true)
  break
 case 5: // Two legs of a delivery-versus-payment transaction
  for(let d of [-1,1])for(let j=0;j<7;j++){
   let y=d*(46+8*j)
   line([[-119,y],[-Math.abs(y),y],[0,0],[Math.abs(y),-y],[119,-y]],.38+.07*j,1)
  }
  guide([0,-110],[0,110]);dot([0,0],5+2*wave,true);dot([0,0],1.6)
  const dx=119*(1-p)
  if(dx>3)for(const d of [-1,1])dot([dx*d,Math.min(dx,70)*d],3)
  for(let d of [-1,1]){dot([-119,d*46]);dot([119,d*46],3,true)}break
 case 6: // Matching records across asynchronous ledgers
  for(let j=0;j<4;j++){
   let x=j*60-90
   line([[x,-97],[x,97]],.52)
   for(let k=-3;k<=3;k++){
    let record=[x,k*26+11*sin(j*3+k)*(k===0?1-p:1)]
    if(j<3)line([record,[x+60,k*26+11*sin(j*3+3+k)*(k===0?1-p:1)]],k===0?.95:.32,k===0?1.5:1)
    dot(record,3.2,k!==0,k===0?accent:ink)
   }
  }break
 case 7: // Nested limits and an authorization checkpoint
  for(let j=0;j<10;j++){
   let r=115-j*9+6*(1-delay(.055*j)),x=2*j
   line([[x+r,0],[x,-r],[x-r,0],[x,r],[x+r,0]],.3+j*.055,1)
  }
  guide([-130,62],[130,-62]);dot([-130+62*p,62-30*p],3,true);dot([18,-8.6],4);dot([78,-37],3,true);break
 case 8: // Branching mandates and reporting lines
  function branch(x,y,span,level){
   if(level<4)for(let s of [-1,1]){
    let b=x+s*span*(.72+.28*delay(level*.17))
    line([[x,y],[b,y+49]],.85-level*.13,1.1)
    branch(b,y+49,span/2,level+1)
   }
   dot([x,y],4.6-level*.65,level%2===1)
  }
  for(let j=0;j<5;j++)guide([-125,j*49-98],[125,j*49-98])
  branch(0,-98,63,0);break
 }
 g.fillStyle=dark?'#DEDEDE':'#525252';g.font='11px monospace'
 g.fillText('FIG. '+num(i+1),-160,-146)
 g.textAlign='right';g.fillText(captions[i],160,154)
 }
 draw(1)
 return draw
})

let active=0,animation=0
function animateChapter(index){
 if(index===active)return
 cancelAnimationFrame(animation)
 drawings[active-1]?.(1)
 active=index
 const draw=drawings[index-1]
 if(!draw||reduce.matches)return
 let start
 function update(now){
  if(reduce.matches){draw(1);return}
  start??=now
  const t=clamp((now-start)/1450)
  draw(t)
  if(t<1)animation=requestAnimationFrame(update)
 }
 animation=requestAnimationFrame(update)
}

const panel=root.querySelector('.stage'),counter=root.querySelector('output'),picker=root.querySelector('select');
const [prev,next]=root.querySelectorAll('button');
names.forEach((name,i)=>picker.add(new Option((i>0&&i<10?num(i)+' · ':'')+name,i)));
let current=-1,frame=0,position=null,lastFrame=0;
function jump(i){
 const offset=root.getBoundingClientRect().top+scrollY;
 window.scrollTo({top:offset+clamp(i,0,10)*(root.offsetHeight-panel.offsetHeight)/10,behavior:reduce.matches?'instant':'smooth'});
}
picker.onchange=()=>jump(picker.selectedIndex);
prev.onclick=()=>jump(current-1);
next.onclick=()=>jump(current+1);
book.onkeydown=e=>{
 if(!['ArrowDown','ArrowUp'].includes(e.key))return;
 e.preventDefault();
 jump(current+(e.key==='ArrowDown'?1:-1));
};
sheets.forEach((sheet,i)=>sheet.onclick=e=>{
 if(i!==current){e.preventDefault();jump(i)}
});
function render(now=performance.now()){
 frame=0;
 const t=clamp(-root.getBoundingClientRect().top/(root.offsetHeight-panel.offsetHeight))*10;
 // Settle on a readable sheet even when a wheel gesture stops between hinges.
 const index=Math.round(t);
 if(position===null||reduce.matches||Math.abs(position-index)>1.5)position=index;
 const dt=clamp(now-lastFrame,1,55);
 lastFrame=now;
 position+=(index-position)*(1-Math.exp(-dt/95));
 if(Math.abs(index-position)<.001)position=index;
 else schedule();
 const pos=position;
 if(index!==current){
  const focused=book.contains(document.activeElement);
  current=index;
  picker.selectedIndex=index;
  counter.textContent=num(index+1)+' / 11';
  prev.disabled=index===0;next.disabled=index===10;
  sheets.forEach((s,i)=>{s.tabIndex=i===index?0:-1;s.setAttribute('aria-hidden',String(i!==index))});
  if(focused)sheets[index].focus({preventScroll:true});
  animateChapter(index);
 }
 const scale=Math.min(book.clientWidth/400,book.clientHeight/850,1.12);
 const edges=[],axis=[0],depth=[];
 for(let i=0;i<=11;i++){
  const bend=clamp((Math.abs(i-pos-.5)-.5)/1.3);
  edges.push(scale*(400-(i%2?62:0)*bend));
  if(i===11)break;
  let d=clamp(Math.abs(i-pos));
  depth.push(d);
  axis.push(axis[i]+scale*(640-572*d));
 }
 const k=Math.floor(pos),center=axis[k]+(axis[k+1]-axis[k])/2+(pos-k)*354;
 sheets.forEach((s,i)=>{
  const a=edges[i],ratio=a/edges[i+1],h=axis[i+1]-axis[i],y=axis[i]-center;
  s.style.transform='translateY('+y+'px) matrix3d('+[a/400,0,0,0,0,(h+.55)*ratio/640,0,(ratio-1)/640,0,0,1,0,-a/2,0,0,1]+')';
  s.style.setProperty('--shade',depth[i]*(i%2?.46:.26));
 });
}
function schedule(){if(!frame)frame=requestAnimationFrame(render)}
addEventListener('resize',schedule);
reduce.addEventListener('change',schedule);
const watch=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){addEventListener('scroll',schedule,{passive:true});schedule()}
 else removeEventListener('scroll',schedule)
});
watch.observe(root);
render();
})();
