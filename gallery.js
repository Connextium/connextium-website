const galleryController=(()=>{
// Only the active card animates. Each project has its own resting frame.
const cards=all('.tile'),gallery=$('#projects');
const wash=document.createElement('div');
wash.className='wash';wash.setAttribute('aria-hidden','true');gallery.prepend(wash);
cards.forEach((card,i)=>{
 const visual=card.querySelector('.visual');
 mountArt(visual,i,'card'+i);
 const cover=visual.querySelector('.cover');
 visual.append(cover.querySelector('.legend'));
 cover.remove();
});
let hoverCard=null,focusCard=null,current=null;
function selectCard(card){
  if(current===card)return;
  current?.classList.remove('playing');current=card;
  wash.classList.toggle('visible',!!card);
  if(!card)return;
  card.classList.add('playing');
  const tint=document.createElement('div');tint.className='tint';tint.style.setProperty('--c',card.style.getPropertyValue('--c'));
  tint.dataset.index=cards.indexOf(card);wash.append(tint);
  while(wash.childElementCount>2)wash.firstChild.remove();
}
function updateView(){
 const h=innerHeight;
 let preferred=null,min=Infinity;
 for(const card of cards){
   if(card.hidden)continue;
   const r=card.getBoundingClientRect();
   if(r.bottom<.14*h||r.top>.86*h)continue;
   const distance=Math.abs(r.top+card.querySelector('.visual').offsetHeight*.5-h*.5);
   const score=card===focusCard?-2:card===hoverCard?-1:distance;
   if(score<min){min=score;preferred=card}
 }
 selectCard(preferred);
}
let pending=false;
function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;updateView()})}}
cards.forEach(card=>{
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>=810){hoverCard=card;schedule()}});
 card.addEventListener('pointerleave',()=>{hoverCard=null;schedule()});
 card.onfocus=()=>{if(card.matches(':focus-visible'))focusCard=card;schedule()};
 card.onblur=()=>{focusCard=null;schedule()};
});
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.fonts.ready.then(schedule);schedule();
return {refresh:schedule};
})();
