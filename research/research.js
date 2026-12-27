(()=>{
 if(reduced || !('IntersectionObserver' in window))return;
 const reveal=new IntersectionObserver(batch=>{
  batch.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.add('show');reveal.unobserve(target)}
  })
 });
 for(const selector of ['.entry']){
  all(selector).forEach((item,i)=>{
   item.style.setProperty('--delay',(i*65)+'ms');
   item.classList.add('appear');
   reveal.observe(item);
  });
 }
})();
