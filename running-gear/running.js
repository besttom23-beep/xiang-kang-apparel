'use strict';
const $ = s=>document.querySelector(s);
const byId = id=>range.find(item=>item.id===id);
const selected = new Set();
const msg = $('#announce');
let timer, part='All', item;
try {
  const stored = JSON.parse(sessionStorage.getItem('xk-running-kit') || '[]');
  stored.filter(id=>byId(id)).forEach(id=>selected.add(id));
} catch {}
const styles=$('#styles');
const entry=$('#brief');
const book='<svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20"><path d="M3 2H15V18L9 14 3 18Z" stroke="currentColor" stroke-width="1.5"/></svg>';
for(const p of range){
  const card=document.createElement('article');
  card.dataset.id=p.id;
  card.innerHTML='<button type="button" class="view" aria-label="View '+p.name+' details"><span class="photo"><img width="583" height="887" src="'+p.image+'" alt="'+p.colour+' '+p.name+', on-model concept" '+(styles.children.length<4?'':'loading="lazy"')+'></span><span class="productName">'+p.name+'</span><span class="meta"><i style="--swatch:'+p.hex+'"></i>'+p.colour+'<span>'+p.code+'</span></span></button><button class="save" data-add="'+p.id+'">'+book+'</button>';
  card.querySelector('.view').onclick=()=>show(p);
  styles.append(card);
}
function filter(){
 const season=$('#season').value;
 let n=0,a=0;
 for(const c of styles.children){
   const p=byId(c.dataset.id);
   const inSeason=season==='All'||p.season===season;
   if(inSeason) a++;
   c.hidden=!inSeason||(part!=='All'&&p.part!==part);
   if(!c.hidden)n++;
 }
 $('#total').textContent=a;
 $('#filterStatus').textContent=n+' styles shown';
 document.querySelectorAll('[data-part]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.part===part)));
}
document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{part=b.dataset.part;filter()});
$('#season').onchange=filter;
const modal=$('#detail');
function show(p){
 item=p;
 $('#detailimage').src=p.image;
 $('#detailimage').alt=p.colour+' '+p.name;
 $('#ref').textContent=p.code+'  /  '+p.season+'  /  '+p.use;
 $('#itemTitle').textContent=p.name;
 $('#description').textContent=p.description;
 $('.spec').innerHTML=[['Colour',p.colour],['Fit',p.fit],['Fabric option',p.fabric],['Club artwork',p.mark]].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('');
 syncModal();
 modal.showModal();
 modal.scrollTop=0;
}
function syncModal(){
 if(!item)return;
 $('#additem').textContent=selected.has(item.id)?'Remove from kit':'Add to my kit';
}
$('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
function notify(s){msg.textContent=s;msg.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>msg.classList.remove('on'),2000)}
function toggle(id,force=false){
 const add=force||!selected.has(id);
 if(add)selected.add(id);else selected.delete(id);
 try{sessionStorage.setItem('xk-running-kit',JSON.stringify([...selected]))}catch{}
 syncKit();
 clearResponse();
 if(!modal.open)notify(byId(id).name+(add?' added to kit':' removed'));
}
function syncKit(){
 $('#kitnum').textContent='('+selected.size+')';
 document.querySelectorAll('[data-add]').forEach(b=>{
  const p=byId(b.dataset.add), saved=selected.has(p.id);
  b.setAttribute('aria-pressed',saved);
  b.setAttribute('aria-label',(saved?'Remove '+p.name+' from kit':'Add '+p.name+' to kit'));
  b.title=b.getAttribute('aria-label');
  if(b.id==='customAdd')b.textContent=saved?'Remove singlet':'Add singlet to kit';
 });
 const chosen=$('#chosen');
 chosen.innerHTML=[...selected].map(id=>{
  const p=byId(id);
  return '<div class="chosen"><img alt="" src="'+p.image+'"><button type="button" data-review="'+id+'">'+p.name+'<small>'+p.code+' · '+p.colour+'</small></button><button class="remove" data-remove="'+id+'" type="button" aria-label="Remove '+p.name+'">×</button></div>';
 }).join('')||'<p class="empty">Save a style using the bookmark, or describe your own design below.</p>';
 syncModal();
}
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>toggle(b.dataset.add));
$('#chosen').addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn)return;
 if(btn.dataset.review)show(byId(btn.dataset.review));
 if(btn.dataset.remove){toggle(btn.dataset.remove);($('#chosen button')||$('#intent')).focus({preventScroll:true})}
});
$('#additem').onclick=()=>toggle(item.id);
$('#quote').onclick=()=>{toggle(item.id,true);modal.close()};
function preview(){
 const ink=$('input[name="ink"]:checked').value;
 const printed=$('#print');
 printed.textContent=($('#clubname').value.trim()||'').toUpperCase();
 printed.setAttribute('fill',({White:'#fff',Black:'#151715',Cream:'#f7dfa7'})[ink]);
 printed.style.fontSize='44px';
 const width=printed.getComputedTextLength();
 if(width>298)printed.style.fontSize=(44*298/width)+'px';
 clearResponse();
}
$('#clubname').oninput=preview;
document.querySelectorAll('[name="ink"]').forEach(b=>b.onchange=preview);
function clearResponse(){
 $('#response').textContent='';
 $('#fallback').hidden=true;
 $('#fallback').value='';
}
function bulk(){
 const type=$('#intent').value;
 const qty=Number($('#qty').value);
 const need=type==='Bulk quote';
 $('#qty').placeholder=need?'300':type==='Sample request'?'1':'Estimate';
 const low=need&&qty>0&&qty<300;
 $('#qtyhint').textContent=low?'Bulk production starts at 300 units per colour across sizes. We’ll flag this as a quantity discussion.':'';
 return low;
}
entry.addEventListener('input',()=>{bulk();clearResponse()});
function draft(){
 const lines=[...selected].map(id=>{const p=byId(id);return p.code+' '+p.name+' ('+p.colour+')'});
 const name=$('#clubname').value.trim(), ink=$('input[name="ink"]:checked').value;
 const qty=$('#qty').value, req=bulk()?'Quantity discussion':$('#intent').value;
 const subject='Running Gear | '+req+(name?' | '+name:'');
 const body=['Hi Tom,','',name?'I’m getting in touch on behalf of '+name+'.':'I’m interested in custom running kit from XK.',
  'Enquiry: '+req, 'Styles: '+(lines.join('\n')||'Open to your suggestions'),
  'Pieces per colour: '+(qty||'To discuss'), 'Colours: '+($('#colours').value.trim()||'To discuss'),
  'Delivery: '+($('#where').value.trim()||'To discuss')];
 if(selected.has('01')&&name)body.push('Singlet print preview: '+name.toUpperCase()+' / '+ink+' / upper back');
 if($('#notes').value.trim())body.push('',$('#notes').value.trim());
 body.push('','Could you confirm the sample cost, bulk pricing, freight and timing?','','Thanks'+(name?',\n'+name:''));
 return {body:body.join('\n'),subject};
}
const to='besttom23@gmail.com';
function reveal(d){
 const t=$('#fallback');
 t.hidden=false;
 t.value='To: '+to+'\nSubject: '+d.subject+'\n\n'+d.body;
 return t;
}
entry.onsubmit=e=>{
 e.preventDefault();
 const d=draft();
 reveal(d);
 $('#response').textContent='Check your email app to review and send. You can also copy the draft below.';
 location.href='mailto:'+to+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.body);
};
$('#copy').onclick=async()=>{
 if(!entry.reportValidity())return;
 const t=reveal(draft());
 try{await navigator.clipboard.writeText(t.value);$('#response').textContent='Enquiry copied. Paste it into your email app and send it to '+to+'.'}
 catch{t.focus();t.select();$('#response').textContent='Select and copy the draft below.'}
};
filter();syncKit();preview();bulk();
const focusStyle=new URLSearchParams(location.search).get('style');
if(focusStyle&&byId(focusStyle))show(byId(focusStyle));
$('#customQuote').onclick=()=>{
 if(!selected.has('01'))toggle('01',true);
 if($('#intent').value==='Sample request')$('#intent').value='Bulk quote';
 clearResponse();bulk();
};
