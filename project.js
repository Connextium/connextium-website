const id=Number(document.body.dataset.project),nextId=(id+1)%4;
const hero=$('.band .visual'),preview=$('.next .visual');
mountArt(hero,id,'cover');
mountArt(preview,nextId,'next');
$('.wide').innerHTML=screen(id).replaceAll('fade'+id+'-','overview-');
$('.pin>div').innerHTML=many(4,k=>screen(id,k).replaceAll('#253f99',projects[id][2]).replaceAll('#314da1',projects[id][2]));
const beats=all('#story article');
const projectLayers=[
 ['Invoice','Reference','Funding','Settlement'],
 ['Price','Total cost','Limits','Savings'],
 ['Invoice','Matching','Dispute','Approval'],
 ['Cash','Timing','Delay','Shortfall']
];
const showStage=bindLayers($('.pin'),$('.pin>div'),projectLayers[id],true);
function highlight(){
 const target=innerHeight*(innerWidth<810?.7:.5);
 const distances=beats.map(el=>{const r=el.getBoundingClientRect();return Math.abs(r.top+r.height/2-target)});
 const active=distances.indexOf(Math.min(...distances));
 showStage(active);
 beats.forEach((beat,i)=>beat.classList.toggle('lit',active===i));
}
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('show');reveal.unobserve(e.target)}
}),{rootMargin:'0px 0px -3% 0px'});
all('.band .visual,figure,.writing h2,.writing p,aside,.next>div').forEach(e=>{e.classList.add('appear');reveal.observe(e)});
const motion=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('playing',e.intersectionRatio>.15)),{threshold:[0,.15,.5]});
motion.observe(hero);
$('.next .band').onpointerenter=()=>preview.classList.add('playing');
$('.next .band').onpointerleave=()=>preview.classList.remove('playing');
addEventListener('scroll',highlight,{passive:true});addEventListener('resize',highlight);document.fonts.ready.then(highlight);highlight();
