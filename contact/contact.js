const form=$('#inquiry'), draft=$('#draft'), output=$('#output'), statusText=$('#status');
const fields=form.elements;
const address=$('dl .address'),compose=$('#compose');
$('.recipient').textContent=address.textContent;
$('.mobileEmail .address').href=address.href;
$('.mobileEmail .address').textContent=address.textContent;
function hideDraft(){draft.hidden=true;compose.removeAttribute('href');output.value='';statusText.textContent=''}
form.addEventListener('input',()=>{hideDraft();fields.message.setCustomValidity('')});
form.addEventListener('submit',e=>{
 e.preventDefault();
 const values=Object.fromEntries(Array.from(new FormData(form),([key,value])=>[key,value.trim()]));
 if(!values.message){fields.message.setCustomValidity('Please describe your inquiry.');fields.message.reportValidity();return}
 const subject=values.kind+' — '+values.area;
 const body=['Hello Connextium,', '', values.message,'',values.sender,values.org,values.reply].filter((line,i)=>i!==5||line).join('\n');
 output.value=subject+'\n\n'+body;
 compose.href=address.href+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replaceAll('\n','\r\n'));
 draft.hidden=false;
 output.focus({preventScroll:true});draft.scrollIntoView({block:'nearest'});
});
$('#copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(output.value);
  statusText.textContent='Inquiry copied. Nothing has been sent.';
 }catch{
  output.focus();output.select();statusText.textContent='Your draft is selected. Use your device’s Copy command.';
 }
};
$('#edit').onclick=()=>{hideDraft();fields.message.focus()};
all('[data-kind]').forEach(a=>a.onclick=()=>{hideDraft();fields.kind.value=a.dataset.kind;fields.sender.focus({preventScroll:true})});
if(!reduced){
 const title=$('h1'),words=title.textContent.split(' ');title.replaceChildren();
 words.forEach((word,i)=>{
  const span=document.createElement('span');span.textContent=word;
  span.style.setProperty('--wait',(90+i*80)+'ms');
  if(i)title.append(' ');title.append(span);
 });
 all('dl>div').forEach((row,i)=>row.style.setProperty('--wait',400+i*65+'ms'));
 all('form>:not(#draft)').forEach((row,i)=>row.style.setProperty('--wait',120+i*85+'ms'));
}

(()=>{
 const art=$('.collaboration'),stack=art.querySelector('.stack');
 const kinds=all('footer [data-kind]').map(link=>link.dataset.kind);
 const papers=['#f7f7f7','#444','#bbb','#202020'];
 const motifs=[
  many(36,i=>`<path d="M0 ${200+i*9} C260 ${-380+i*34} 520 ${1060-i*27} 1000 ${100+i*10}"/>`),
  many(20,i=>`<ellipse cx="${345+16*i}" cy="313" rx="210" ry="${190-4*i}"/>`),
  many(16,i=>`<rect x="${220+i*18}" y="${113+i*9}" width="${560-i*36}" height="${400-i*18}" transform="rotate(${i*4} 500 313)"/>`),
  many(24,i=>`<path d="M0 ${115+16*i} H300 L${520+i*5} ${505-16*i} H1000"/>`)
 ];
 stack.innerHTML=many(4,i=>{
  const n=3-i,ink=n%2?'#fff':'#151515';
  return `<svg aria-hidden="true" viewBox="0 0 1000 625" style="--y:${(1.5-i)*30}%" fill="${ink}">
   <rect width="1000" height="625" fill="${papers[n]}"/>
   <g font-family="M,monospace" font-size="24"><text x="42" y="57">CONNEXTIUM / 0${n+1}</text><text x="958" y="57" text-anchor="end">${kinds[n].toUpperCase()}</text></g>
   <g fill="none" stroke="${ink}" stroke-width="3">${motifs[n]}</g>
   <path d="M42 575H958" stroke="${ink}" stroke-width="2"/>
   ${many(4,k=>`<rect x="${42+29*k}" y="550" width="21" height="16" opacity="${k<=n?1:.25}"/>`)}
  </svg>`;
 });
 bindLayers(art,stack,kinds.slice().reverse());
})();
