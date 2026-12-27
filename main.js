$('h1').innerHTML=[...'Connextium'].map((l,i)=>'<span style="animation-delay:'+i*45+'ms">'+l+'</span>').join('');
$('.strip div').innerHTML+=$('.strip div').innerHTML;
const heroArt=$('.hero .art'),stack=$('.stack');
// Clip each reflection inside its own sheet, including during the opening animation.
const sheetsHTML=many(4,i=>screen(0,i).replace('</svg>',`
 <defs><linearGradient id="glint${i}" x1="0" y1="0" x2="1" y2=".18">
  <stop stop-color="#466182" stop-opacity="0"/>
  <stop offset=".27" stop-color="#466182" stop-opacity=".09"/>
  <stop offset=".49" stop-color="white" stop-opacity=".48"/>
  <stop offset=".56" stop-color="white" stop-opacity=".7"/>
  <stop offset=".61" stop-color="white" stop-opacity=".42"/>
  <stop offset="1" stop-color="white" stop-opacity="0"/>
 </linearGradient></defs>
 <rect class="glint" width="500" height="625" fill="url(#glint${i})" style="--lag:${(3-i)*.14}s"/>
</svg>`));
stack.innerHTML=sheetsHTML;
bindLayers(heroArt,stack,['Data','Ledger','Payments','Treasury']);
$('.grid').innerHTML=projects.map(([name,type,color,info],i)=>`<a class="tile" style="--c:${color}" href="${paths[i]}"><div class="visual"></div><div class="label"><small>0${i+1}</small>${name}<em>${type}</em></div><p>${info}</p></a>`).join('');
let steps=[['Record the order','Invoice total','25,000','500 units','Ordered','500 × $50','A purchase order establishes the agreed price. The invoice matches the order, but the receiving team has yet to confirm the goods.'],['Check delivery','Accepted value','24,000','480 units','Damaged','20 × $50','Receiving staff flag 20 damaged units. The supplier and buyer agree to settle the 480 accepted units while they resolve the claim.'],['Authorize payment','Approved payment','24,000','480 units','On hold','$1,000','The approver checks available cash, the beneficiary and the selected payment route. Treasury releases only the agreed amount.'],['Reconcile the ledger','Open dispute','1,000','480 units','Payment matched','$24,000','Once payment is confirmed, match the receipt to the invoice. The remaining $1,000 stays open until a credit note or replacement resolves it.']];
$('#steps').innerHTML=steps.map(([t],i)=>'<button>0'+(i+1)+'　'+t+'</button>').join('');
let observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}));all('h2,.tile,.noteRow,.split,#about p,#about .cta').forEach(el=>{el.classList.add('appear');observer.observe(el)});

const story=$('#story'),pin=$('.pin');
pin.innerHTML='<div>'+sheetsHTML.replaceAll('fade0-','step0-')+'</div>';
story.innerHTML=steps.map(([t,label,v,q,k,amt,desc],i)=>
  '<article><small>0'+(i+1)+' — '+label+' · $'+v+'</small><h3>'+t+'</h3><p>'+desc+'</p><small>'+q+'　 /　 '+k+' '+amt+'</small></article>').join('');
const beats=all('#story article'),controls=all('#steps button');
const showInvoiceStage=bindLayers(pin,pin.firstElementChild,steps.map(([title])=>title),true);
pin.setAttribute('aria-label','Follow one invoice');
let active=-1;
function updateView(){
 const h=innerHeight,phone=innerWidth<810;
 const target=h*(phone?.7:.5);
 let nearest=0,dist=Infinity;
 beats.forEach((b,j)=>{let r=b.getBoundingClientRect(),diff=Math.abs(r.top+r.height/2-target);if(diff<dist){nearest=j;dist=diff}});
 if(nearest!==active){
   active=nearest;
   showInvoiceStage(active);
   beats.forEach((b,j)=>{
    b.classList.toggle('lit',j===active);controls[j].setAttribute('aria-pressed',j===active);
   });
 }
}
let pending=false;
function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;updateView()})}}
controls.forEach((btn,i)=>btn.onclick=()=>{
 const r=beats[i].getBoundingClientRect();
 scrollBy({top:r.top+r.height/2-innerHeight*(innerWidth<810?.7:.5),behavior:reduced?'instant':'smooth'});
});
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.fonts.ready.then(schedule);schedule();
all('h2').forEach(h=>{
 const words=h.innerText.split(' ');
 h.innerHTML=words.map((word,i)=>'<span style="--i:'+i+'">'+word+'</span>').join(' ');
});
