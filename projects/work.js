(()=>{
 const buttons=all('.filters button'),tiles=all('.tile');
 function filter(index){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  tiles.forEach((card,i)=>{
   card.hidden=index!==0 && index!==i+1;
   if(!card.hidden&&!reduced)card.animate([{opacity:.2,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:450,easing:'ease-out'});
  });
  $('.sr').textContent=index?'Showing '+projects[index-1][0]:'Showing all four projects';
  galleryController.refresh();
 }
 buttons.forEach((button,i)=>button.onclick=()=>{if(button.getAttribute('aria-pressed')!=='true')filter(i)});
 if(reduced||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}
 }));
 for(const el of all('h1,h2')){
  const words=el.textContent.split(' ');el.replaceChildren();
  words.forEach((word,i)=>{
    const span=document.createElement('span');span.style.setProperty('--i',i);span.style.setProperty('--delay',i*80+'ms');
    span.textContent=word;if(i)el.append(' ');el.append(span);
  });
 }
 for(const sel of ['.tile','.catalogue>small','h2','.lines a']){
  all(sel).forEach((el,i)=>{
    el.style.setProperty('--delay',(sel==='.tile'?i%2*70:i*55)+'ms');
    el.classList.add('appear');observer.observe(el);
  })
 }
})();
