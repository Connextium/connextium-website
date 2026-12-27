for(const el of all('h1,.nextNote h2')){
 const words=el.textContent.split(' ');
 el.replaceChildren();
 words.forEach((word,i)=>{
   const span=document.createElement('span');
   span.style.setProperty('--i',i);span.style.animationDelay=i*55+'ms';
   span.textContent=word;
   if(i)el.append(' ');
   el.append(span);
 });
}
if(!reduced && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){
     entry.target.classList.add('show');
     observer.unobserve(entry.target);
   }
 }),{rootMargin:'0px 0px -1% 0px'});
 all('.reading aside,.copy>*:not(ol),.nextNote>*').forEach(el=>{
    el.classList.add('appear');
    observer.observe(el);
 });
}
