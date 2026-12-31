{
// Events live in assets/data/events.json. Each one disappears after its hideAfter date. No events, no bar.
const bar=document.getElementById('events');
const mk=(p,t,x,k)=>{const e=document.createElement(t);if(x)e.textContent=x;if(k)e.className=k;p.append(e);return e};
fetch('assets/data/events.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).then(E=>{
 const now=new Date(),t=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
 E=E.filter(e=>!e.hideAfter||e.hideAfter>=t);if(!E.length)return;
 mk(bar,'strong','Coming up');
 const view=mk(bar,'div','','view'),run=mk(view,'div','','run');
 const set=hide=>{const u=mk(run,'ul');if(hide)u.setAttribute('aria-hidden','true');E.forEach(e=>{const li=mk(u,'li'),ok=/^(#|https:\/\/)/.test(e.link||''),a=mk(li,ok?'a':'span');if(ok)a.href=e.link;if(hide)a.tabIndex=-1;mk(a,'b',e.when);a.append(' '+e.title)});return u};
 bar.hidden=false;
 const still=matchMedia('(prefers-reduced-motion:reduce)'),first=set(false);
 const b=mk(bar,'button');b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path/></svg>';
 let paused=false;const face=()=>{bar.classList.toggle('paused',paused);b.setAttribute('aria-label',paused?'Start the events moving':'Pause the events');b.querySelector('path').setAttribute('d',paused?'M8 5v14l11-7z':'M8 5v14M16 5v14')};
 b.onclick=()=>{paused=!paused;face()};face();
 // Repeat the list until it fills the bar, then slide by exactly one list so the loop has no jump.
 const fit=()=>{[...run.children].slice(1).forEach(u=>u.remove());const w=first.offsetWidth;b.hidden=still.matches;bar.classList.toggle('still',still.matches);if(still.matches||!w)return;
  for(let n=Math.ceil(view.offsetWidth/w)+1;n>1;n--)set(true);if(run.children.length<2)set(true);run.style.setProperty('--w',-w+'px');run.style.animationDuration=w/45+'s'};
 document.fonts.ready.then(fit);fit();let q;addEventListener('resize',()=>{clearTimeout(q);q=setTimeout(fit,200)});still.addEventListener('change',fit);
}).catch(()=>{});
}
