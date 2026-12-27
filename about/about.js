const methodCards=all('.steps article');
if(reduced){
 all('.sheet').forEach((el,i)=>el.innerHTML=screen(0,i));
}else{
 const story=$('.steps');
 const journey=document.createElement('div');
 journey.className='journey agreement';
 const pin=document.createElement('div');
 pin.className='pin';
 const stack=document.createElement('div');
 stack.innerHTML=many(4,i=>screen(0,i));
 pin.append(stack);
 story.before(journey);
 journey.append(pin,story);
 story.classList.remove('four');
 story.id='story';
 const names=methodCards.map(card=>card.querySelector('h3').textContent);
 const showStage=bindLayers(pin,stack,names,true);
 pin.setAttribute('aria-labelledby','method');
 pin.removeAttribute('aria-label');
 let frame=0,current=-1;
 function updateStage(){
  frame=0;
  const mid=(innerHeight+(innerWidth<810?pin.offsetHeight:0))/2;
  let next=0;
  methodCards.forEach((card,i)=>{if(card.getBoundingClientRect().top<=mid)next=i});
  if(current===next)return;
  current=next;
  showStage(next);
  methodCards.forEach((card,i)=>card.classList.toggle('lit',i===next));
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(updateStage)}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 document.fonts.ready.then(schedule);
 updateStage();
}
if(!reduced && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries) if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}
 },{rootMargin:'0px 0px -3% 0px'});
 function watch(el,delay=0){
  el.style.setProperty('--d',delay+'ms');
  el.classList.add('appear');observer.observe(el);
 }
 for(const el of all('h1,h2')){
  const words=el.textContent.split(' ');el.replaceChildren();
  words.forEach((word,i)=>{
   const span=document.createElement('span');span.style.setProperty('--i',i);span.textContent=word;
   if(i)el.append(' ');el.append(span)
  });
  if(el.tagName==='H2')watch(el)
 }
 all('.statement p').forEach((p,i)=>p.style.setProperty('--d',260+90*i+'ms'));
 const cols=innerWidth>=1200?4:innerWidth>580?2:1;
 for(const sel of ['.topics a','.projects a'])all(sel).forEach((el,i)=>watch(el,100*(i%cols)));
 all('.agreement article').forEach(el=>watch(el));
 all('.disciplines>div').forEach((el,i)=>watch(el,i*45));
 all('section>small').forEach(el=>watch(el))
}
