{
const $=i=>document.getElementById(i);
const P={
cpu:{n:'CPU',s:'left:29%;top:15%;width:21%;height:26%',f:'This is the computer’s main worker. It follows billions of tiny instructions every second.',
 v:'<svg viewBox="0 0 100 100"><g stroke="#ff9a4d" stroke-width="5"><path d="M25 4V96M42 4V96M58 4V96M75 4V96M4 25H96M4 42H96M4 58H96M4 75H96"/></g><rect x="13" y="13" width="74" height="74" rx="8" fill="#dfeff0"/><rect x="29" y="29" width="42" height="42" rx="5" fill="#0a5c73"/></svg>'},
fan:{n:'Fan',s:'left:30.5%;top:17%;width:18%;height:22.5%',f:'Hard work makes the CPU hot. The fan sits on top and blows the heat away.',
 v:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#08302e" stroke="#a9dfe2" stroke-width="5"/><g class="spin" fill="#ff9a4d"><path d="M50 50C36 36 38 14 54 12C64 22 62 38 50 50Z"/><path d="M50 50C64 36 86 38 88 54C78 64 62 62 50 50Z"/><path d="M50 50C64 64 62 86 46 88C36 78 38 62 50 50Z"/><path d="M50 50C36 64 14 62 12 46C22 36 38 38 50 50Z"/></g><circle cx="50" cy="50" r="10" fill="#fff"/></svg>'},
ram:{n:'RAM',s:'left:61%;top:10%;width:11%;height:47%',f:'This is short-term memory. It holds what you’re using right now, then forgets it when the power goes off.',
 v:'<svg viewBox="0 0 60 200"><rect x="6" y="4" width="48" height="192" rx="6" fill="#0a5c73"/><g fill="#a9dfe2"><rect x="16" y="18" width="26" height="34" rx="3"/><rect x="16" y="62" width="26" height="34" rx="3"/><rect x="16" y="106" width="26" height="34" rx="3"/><rect x="16" y="150" width="26" height="34" rx="3"/></g><path d="M50 14V186" stroke="#ff9a4d" stroke-width="6" stroke-dasharray="7 5"/></svg>'},
ssd:{n:'Storage',s:'left:24%;top:65%;width:30%;height:19%',f:'This is long-term memory. It keeps your photos, games and files, even when the computer is off.',
 v:'<svg viewBox="0 0 160 80"><rect x="4" y="6" width="152" height="68" rx="9" fill="#ff9a4d"/><rect x="20" y="20" width="74" height="40" rx="5" fill="#fff"/><path d="M30 34h50M30 46h34" stroke="#0a5c73" stroke-width="6" stroke-linecap="round"/><circle cx="126" cy="40" r="13" fill="#08302e"/></svg>'},
psu:{n:'Power',s:'left:66%;top:64%;width:26%;height:27%',f:'The power supply takes electricity from the wall and turns it into the kind the parts can use. Only grown-up experts open these!',
 v:'<svg viewBox="0 0 120 100"><rect x="4" y="5" width="112" height="90" rx="9" fill="#dfeff0"/><circle cx="44" cy="50" r="29" fill="#0a5c73"/><path d="M44 27V73M21 50H67M28 34 60 66M60 34 28 66" stroke="#a9dfe2" stroke-width="4"/><path d="M96 22 82 52h11l-5 26 17-33H94Z" fill="#ff9a4d"/></svg>'}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let order,done,sel,on,t0,tick;
const secs=()=>((performance.now()-t0)/1000).toFixed(1);
const go1=()=>{if(t0)return;t0=performance.now();tick=setInterval(()=>$('clock').textContent=secs()+' seconds',100)};
// The best time stays in this browser only. Nothing is sent anywhere.
const best=v=>{try{const o=+localStorage.getItem('buildBest')||0;if(v&&(!o||v<o))localStorage.setItem('buildBest',v);return o}catch{return 0}};
const party=()=>{if(calm())return;const c=['#ff9a4d','#0a5c73','#3b9c83','#fff','#08302e'];for(let i=0;i<50;i++){const b=document.createElement('i');b.className='bit';b.style.cssText=`left:${Math.random()*100}vw;background:${c[i%5]};animation-delay:${Math.random()*.6}s`;document.body.append(b);setTimeout(()=>b.remove(),3300)}};
const say=(h,t)=>{const s=$('say');s.replaceChildren();const b=document.createElement('b');b.textContent=h;s.append(b,t)};
const draw=()=>{
 $('case').classList.toggle('on',on);$('hello').hidden=!on;
 $('slots').innerHTML=Object.entries(P).filter(([k])=>k!='fan'||done.has('cpu')).map(([k,p])=>`<button class="slot ${k} ${done.has(k)?'full':sel?'hot':''}" data-slot="${k}" style="${p.s}" aria-label="${done.has(k)?p.n+', in place':'Empty spot for: '+p.n}">${done.has(k)?p.v:p.n}</button>`).join('');
 $('tray').innerHTML=order.map(k=>`<button class="part ${sel==k?'sel':''}" data-part="${k}" ${done.has(k)?'disabled':''} aria-pressed="${sel==k}">${P[k].v}${P[k].n}</button>`).join('');
 $('power').disabled=done.size<5||on};
const place=(k,s)=>{
 if(!k||done.has(k))return;
 if(k=='fan'&&!done.has('cpu')){say('Almost!','The fan sits on top of the CPU, so put the CPU in first.')}
 else if(k==s||(k=='fan'&&s=='cpu')){done.add(k);sel=null;done.size==5?say('All five parts are in!',P[k].f+' Now turn it on.'):say(P[k].n+' is in!',P[k].f)}
 else say('Not quite!','That spot says '+P[s].n+'. Look for the one marked '+P[k].n+'.');
 draw()};
const start=()=>{clearInterval(tick);t0=0;order=mix(Object.keys(P));$('clock').textContent='Ready, set...';done=new Set;sel=null;on=false;draw()};
$('slots').addEventListener('click',e=>{const s=e.target.closest('[data-slot]');if(!s)return;const k=s.dataset.slot;if(sel)place(sel,k);else if(done.has(k))say(P[k].n,P[k].f);else say('This is the '+P[k].n+' spot','Pick a part first, then tap here.')});
let g,moved,from;
$('tray').addEventListener('pointerdown',e=>{const b=e.target.closest('.part');if(!b||b.disabled)return;go1();from=b.dataset.part;moved=false;const x=e.clientX,y=e.clientY;
 const mv=v=>{if(!moved&&Math.hypot(v.clientX-x,v.clientY-y)<8)return;if(!moved){moved=true;sel=from;g=document.createElement('div');g.className='ghost';g.innerHTML=P[from].v;document.body.append(g);document.querySelectorAll('.slot:not(.full)').forEach(s=>s.classList.add('hot'))}g.style.left=v.clientX+'px';g.style.top=v.clientY+'px'};
 const up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!moved)return;g.remove();const t=v.type=='pointerup'&&document.elementFromPoint(v.clientX,v.clientY)?.closest('[data-slot]');t?place(from,t.dataset.slot):draw()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
$('tray').addEventListener('click',e=>{const b=e.target.closest('.part');if(!b||moved){moved=false;return}go1();const k=b.dataset.part;sel=sel==k?null:k;if(sel)say('You picked: '+P[k].n,'Now tap its spot inside the computer.');draw();document.querySelector(`[data-part="${k}"]`).focus()});
$('power').onclick=()=>{on=true;clearInterval(tick);const v=+secs(),o=best(v);$('clock').textContent=v+' seconds';
 say(o&&v<o?'New best time: '+v+' seconds!':'Built in '+v+' seconds!',(o&&v>=o?'Your best is '+o+' seconds. ':'Can you go faster? ')+'At our workshop, students get to open up a real one.');draw();party()};
$('again').onclick=()=>{start();say('Go again!','The parts are mixed up. Beat your time!')};
start();
const Y=['Yes!','Nailed it!','Boom!','You got it!'],N=['Ooh, tricky one!','So close!','Good try!'];
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
fetch('assets/data/questions.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(Q=>{
 // One question a day, in order. After the last one, it starts again from the top.
 const d=new Date(),day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%Q.length;
 const list=Q.map((_,i)=>Q[(day+i)%Q.length]),row=$('row');let right=0,tried=0;
 list.forEach((q,i)=>{const c=document.createElement('div');c.className='card'+(i?'':' today');
  const add=(t,x,k)=>{const e=document.createElement(t);e.textContent=x;if(k)e.className=k;c.append(e);return e};
  add('small',i?q.topic:'Today’s question');add('h3',q.question);
  q.choices.forEach((x,n)=>{const b=add('button',x,'pick');b.type='button';b.onclick=()=>{const ok=n===q.answer;tried++;if(ok)right++;
   c.className='card done';c.querySelectorAll('button').forEach(e=>e.remove());
   const w=add('p',ok?pickOne(Y):q.topic==='Staying safe'?'Careful!':pickOne(N),'wow');w.tabIndex=-1;if(!ok)add('p','Answer: '+q.choices[q.answer]+'.').style.fontWeight=700;add('p',q.why);w.focus({preventScroll:true});
   $('score').textContent='Score: '+right+' out of '+tried;if(right===Q.length)party()}});
  row.append(c)});
 const go=n=>row.scrollBy({left:n*(row.children[0].offsetWidth+18),behavior:calm()?'auto':'smooth'});
 $('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
}).catch(()=>{$('cards').hidden=true});
}
