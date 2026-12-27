(()=>{
 if(reduced)return;
 const cards=all('#story article');
 $('.pin>div').innerHTML=many(4,i=>screen(2,i));
 const showStage=bindLayers($('.pin'),$('.pin>div'),['Question','Evidence','Prototype','Evaluation'],true);
 let current=-1,frame;
 function update(){
  frame=0;
  const mid=(innerHeight+(innerWidth<810?$('.pin').offsetHeight:0))/2;
  let next=0;
  cards.forEach((card,i)=>{if(card.getBoundingClientRect().top<=mid)next=i});
  if(next===current)return;
  current=next;showStage(next);
  cards.forEach((card,i)=>{
   card.classList.toggle('lit',i===next);
  });
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 document.fonts.ready.then(schedule);update();
 if(!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}
 });
 for(const h of all('h2')){
  const words=h.textContent.split(' ');h.replaceChildren();
  words.forEach((word,i)=>{
   const span=document.createElement('span');span.style.setProperty('--i',i);
   span.textContent=word;if(i)h.append(' ');h.append(span);
  });
 }
 for(const el of all('section>small,h2,.tests article,.closing p,.closing .actions')){
  el.classList.add('appear');observer.observe(el);
 }
})();
