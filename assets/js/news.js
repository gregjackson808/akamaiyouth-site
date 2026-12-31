{
// Stories live in assets/data/news.json, newest first.
const $=i=>document.getElementById(i);
const mk=(p,t,x,k)=>{const e=document.createElement(t);if(x)e.textContent=x;if(k)e.className=k;p.append(e);return e};
const slug=t=>'story-'+t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const day=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
fetch('assets/data/news.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(N=>{
 const list=$('stories'),box=$('ticker');
 if(list){
  if(!N.length)mk(list,'p','New stories are on the way. Check back soon!');
  N.forEach(n=>{const a=mk(list,'article');a.id=slug(n.title);a.tabIndex=-1;
   mk(a,'p',day(n.date),'topic');mk(a,'h2',n.title);n.text.forEach(p=>mk(a,'p',p));mk(a,'p',n.question,'think');
   if(/^https:\/\//.test(n.sourceUrl)){const l=mk(mk(a,'p','For grown-ups: ','from'),'a',n.sourceName);l.href=n.sourceUrl}});
  const go=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t&&t.tagName==='ARTICLE'){t.scrollIntoView({block:'center',behavior:'instant'});t.focus({preventScroll:true})}};
  go();addEventListener('hashchange',go);
 }
 if(box&&N.length){
  // One story at a time from the five newest. It waits while someone is pointing at it or using it.
  const S=N.slice(0,5),still=matchMedia('(prefers-reduced-motion:reduce)');let i=0,paused=still.matches,hold=false;
  mk(box,'p','AI news for kids','tag');const stack=mk(box,'div','','stack');
  const A=S.map(n=>{const a=mk(stack,'a','','slide');a.href='news.html#'+slug(n.title);mk(a,'strong',n.title);mk(a,'span',n.text[0].match(/^.*?[.?!](?=\s|$)/)?.[0]||n.text[0]);mk(a,'em','Read the story');return a});
  const show=k=>{i=(k+A.length)%A.length;A.forEach((a,j)=>a.classList.toggle('now',j===i));c.textContent=(i+1)+' of '+A.length};
  const row=mk(box,'div','','ctl'),btn=(p,l)=>{const b=mk(row,'button');b.type='button';b.setAttribute('aria-label',l);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';return b};
  const prev=btn('M15 5l-7 7 7 7','Previous story'),stop=btn('',''),next=btn('M9 5l7 7-7 7','Next story'),c=mk(row,'span');
  const face=()=>{stop.setAttribute('aria-label',paused?'Start rotating stories':'Pause rotating stories');stop.querySelector('path').setAttribute('d',paused?'M8 5v14l11-7z':'M8 5v14M16 5v14')};
  prev.onclick=()=>{paused=true;face();show(i-1)};next.onclick=()=>{paused=true;face();show(i+1)};stop.onclick=()=>{paused=!paused;face()};
  box.onmouseenter=box.onfocusin=()=>hold=true;box.addEventListener('focusin',()=>hold=true);box.onmouseleave=()=>hold=false;box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget))hold=false});
  if(A.length<2)row.hidden=true;
  face();show(0);box.hidden=false;setInterval(()=>{if(!paused&&!hold&&!document.hidden)show(i+1)},8000);
  const all=mk(box,'a','See all AI news','all');all.href='news.html';row.append(all);
 }
}).catch(()=>{if($('stories'))$('stories').textContent='The stories didn’t load. Please refresh the page.'});
}
