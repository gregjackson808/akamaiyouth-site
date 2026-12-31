{
const $=i=>document.getElementById(i);
const P={
cpu:{n:'CPU',c:'Follows billions of instructions',f:'This is the computer’s main worker. It follows billions of tiny instructions every second.',
 v:'<svg viewBox="0 0 100 100"><g stroke="#ff9a4d" stroke-width="5"><path d="M25 4V96M42 4V96M58 4V96M75 4V96M4 25H96M4 42H96M4 58H96M4 75H96"/></g><rect x="13" y="13" width="74" height="74" rx="8" fill="#dfeff0"/><rect x="29" y="29" width="42" height="42" rx="5" fill="#0a5c73"/></svg>'},
fan:{n:'Fan',c:'Blows the heat away',f:'Hard work makes the CPU hot. The fan sits right on top of it and blows the heat away.',
 v:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#08302e" stroke="#a9dfe2" stroke-width="5"/><g class="spin" fill="#ff9a4d"><path d="M50 50C36 36 38 14 54 12C64 22 62 38 50 50Z"/><path d="M50 50C64 36 86 38 88 54C78 64 62 62 50 50Z"/><path d="M50 50C64 64 62 86 46 88C36 78 38 62 50 50Z"/><path d="M50 50C36 64 14 62 12 46C22 36 38 38 50 50Z"/></g><circle cx="50" cy="50" r="10" fill="#fff"/></svg>'},
ram:{n:'RAM',c:'Remembers for a short time',f:'This is short-term memory. It holds what you’re using right now, then forgets it when the power goes off.',
 v:'<svg viewBox="0 0 60 200"><rect x="6" y="4" width="48" height="192" rx="6" fill="#0a5c73"/><g fill="#a9dfe2"><rect x="16" y="18" width="26" height="34" rx="3"/><rect x="16" y="62" width="26" height="34" rx="3"/><rect x="16" y="106" width="26" height="34" rx="3"/><rect x="16" y="150" width="26" height="34" rx="3"/></g><path d="M50 14V186" stroke="#ff9a4d" stroke-width="6" stroke-dasharray="7 5"/></svg>'},
ssd:{n:'Storage',c:'Keeps files for a long time',f:'This is long-term memory. It keeps your photos, games and files, even when the computer is off.',
 v:'<svg viewBox="0 0 160 80"><rect x="4" y="6" width="152" height="68" rx="9" fill="#ff9a4d"/><rect x="20" y="20" width="74" height="40" rx="5" fill="#fff"/><path d="M30 34h50M30 46h34" stroke="#0a5c73" stroke-width="6" stroke-linecap="round"/><circle cx="126" cy="40" r="13" fill="#08302e"/></svg>'},
psu:{n:'Power',c:'Brings in electricity',f:'The power supply takes electricity from the wall and turns it into the kind the parts can use. Only grown-up experts open these!',
 v:'<svg viewBox="0 0 120 100"><rect x="4" y="5" width="112" height="90" rx="9" fill="#dfeff0"/><circle cx="44" cy="50" r="29" fill="#0a5c73"/><path d="M44 27V73M21 50H67M28 34 60 66M60 34 28 66" stroke="#a9dfe2" stroke-width="4"/><path d="M96 22 82 52h11l-5 26 17-33H94Z" fill="#ff9a4d"/></svg>'}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// Every spot is the same shape. Only the clue says which part it needs, and the spots move each round.
const XY=[[7.5,8],[36.5,8],[65.5,8],[22,57],[51,57]];
let order,spots,miss,extra,done,sel,on,t0,tick;
const secs=()=>((performance.now()-t0)/1000+extra).toFixed(1);
const go1=()=>{if(t0)return;t0=performance.now();tick=setInterval(()=>$('clock').textContent=secs()+' seconds',100)};
// The best time stays in this browser only. Nothing is sent anywhere.
const best=v=>{try{const o=+localStorage.getItem('buildBestClues')||0;if(v&&(!o||v<o))localStorage.setItem('buildBestClues',v);return o}catch{return 0}};
const party=()=>{if(calm())return;const c=['#ff9a4d','#0a5c73','#3b9c83','#fff','#08302e'];for(let i=0;i<50;i++){const b=document.createElement('i');b.className='bit';b.style.cssText=`left:${Math.random()*100}vw;background:${c[i%5]};animation-delay:${Math.random()*.6}s`;document.body.append(b);setTimeout(()=>b.remove(),3300)}};
const say=(h,t)=>{const s=$('say');s.replaceChildren();const b=document.createElement('b');b.textContent=h;s.append(b,t)};
const draw=()=>{
 $('case').classList.toggle('on',on);$('hello').hidden=!on;
 $('slots').innerHTML=spots.map((k,i)=>`<button type="button" class="slot ${done.has(k)?'full':sel?'hot':''}" data-slot="${k}" style="left:${XY[i][0]}%;top:${XY[i][1]}%" aria-label="${done.has(k)?P[k].n+', in place':'Empty spot. Clue: '+P[k].c}">${done.has(k)?P[k].v:P[k].c}</button>`).join('');
 $('tray').innerHTML=order.map(k=>`<button class="part ${sel==k?'sel':''}" data-part="${k}" ${done.has(k)?'disabled':''} aria-pressed="${sel==k}">${P[k].v}${P[k].n}</button>`).join('');
 $('power').disabled=done.size<5||on};
const place=(k,s)=>{
 if(!k||done.has(k))return;
 if(done.has(s)){sel=null;draw();return}
 if(k==s){done.add(k);sel=null;done.size==5?say('All five parts are in!',P[k].f+' Now turn it on.'):say('Yes! '+P[k].n+' is in.',P[k].f)}
 else{miss[k]=(miss[k]||0)+1;extra+=3;miss[k]<2?say('Nope! 3 seconds added.',P[k].n+' doesn’t do that job. Read the clues and try again.'):say('Here’s a hint about '+P[k].n+':',P[k].f)}
 draw()};
const start=()=>{clearInterval(tick);t0=0;order=mix(Object.keys(P));const was=spots&&spots.join();do{spots=mix(Object.keys(P))}while(spots.join()===was);miss={};extra=0;$('clock').textContent='Ready, set...';done=new Set;sel=null;on=false;draw()};
$('slots').addEventListener('click',e=>{const s=e.target.closest('[data-slot]');if(!s)return;const k=s.dataset.slot;if(sel)place(sel,k);else if(done.has(k))say(P[k].n,P[k].f);else say('Clue: '+P[k].c,'Which part does that? Pick it, then tap here.')});
let g,moved,from;
$('tray').addEventListener('pointerdown',e=>{const b=e.target.closest('.part');if(!b||b.disabled)return;go1();from=b.dataset.part;moved=false;const x=e.clientX,y=e.clientY;
 const mv=v=>{if(!moved&&Math.hypot(v.clientX-x,v.clientY-y)<8)return;if(!moved){moved=true;sel=from;g=document.createElement('div');g.className='ghost';g.innerHTML=P[from].v;document.body.append(g);document.querySelectorAll('.slot:not(.full)').forEach(s=>s.classList.add('hot'))}g.style.left=v.clientX+'px';g.style.top=v.clientY+'px'};
 const up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!moved)return;g.remove();const t=v.type=='pointerup'&&document.elementFromPoint(v.clientX,v.clientY)?.closest('[data-slot]');t?place(from,t.dataset.slot):draw()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
$('tray').addEventListener('click',e=>{const b=e.target.closest('.part');if(!b||moved){moved=false;return}go1();const k=b.dataset.part;sel=sel==k?null:k;if(sel)say('You picked: '+P[k].n,'Which clue matches its job?');draw();document.querySelector(`[data-part="${k}"]`).focus()});
$('power').onclick=()=>{on=true;clearInterval(tick);const v=+secs(),o=best(v);$('clock').textContent=v+' seconds';
 say(o&&v<o?'New best time: '+v+' seconds!':'Built in '+v+' seconds!',(o&&v>=o?'Your best is '+o+' seconds. ':'Can you go faster? ')+'At our workshop, students get to open up a real one.');draw();party()};
$('again').onclick=()=>{start();say('Go again!','The spots and parts have moved. Beat your time!')};
start();
// Know your parts: definitions and quiz. Edit the words here.
const K={
cpu:{n:'CPU',l:'Central processing unit',d:'The computer’s main worker. It follows billions of instructions every second.',a:'Like a super-fast cook following a recipe.',v:P.cpu.v},
ram:{n:'RAM',l:'Random access memory',d:'Short-term memory. It holds what you’re using right now and forgets it when the power goes off.',a:'Like your desk while you do homework.',v:P.ram.v},
mb:{n:'Motherboard',l:'The main board',d:'The big board that the other parts connect to. It lets them talk to each other.',a:'Like the roads that connect a town.',v:'<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="7" fill="#3b9c83"/><rect x="20" y="20" width="30" height="30" rx="3" fill="#dfeff0"/><rect x="27" y="27" width="16" height="16" fill="#0a5c73"/><path d="M62 18V56M71 18V56M80 18V56" stroke="#08302e" stroke-width="5"/><path d="M35 50V64L24 74M43 50V60L56 72" stroke="#ff9a4d" stroke-width="4" fill="none"/><rect x="54" y="68" width="30" height="8" fill="#08302e"/><rect x="54" y="80" width="30" height="8" fill="#08302e"/></svg>'},
fan:{n:'Fan',l:'Cooling fan',d:'Blows heat away so the parts don’t get too hot.',a:'Like a fan in your room on a hot day.',v:P.fan.v},
psu:{n:'Power supply',l:'Also called a PSU',d:'Takes electricity from the wall and turns it into the kind the parts can use. Never open one!',a:'Like food for your body.',v:P.psu.v},
hdd:{n:'Hard drive',l:'Storage type, also called an HDD',d:'Saves files on spinning discs. It holds a lot, but it’s slower and doesn’t like being dropped.',a:'Like a record player for your files.',v:'<svg viewBox="0 0 100 100"><rect x="12" y="4" width="76" height="92" rx="7" fill="#dfeff0"/><circle cx="50" cy="42" r="31" fill="#8fb3b5"/><circle cx="50" cy="42" r="31" fill="none" stroke="#08302e" stroke-width="3"/><circle cx="50" cy="42" r="20" fill="none" stroke="#fff" stroke-width="2"/><circle cx="50" cy="42" r="8" fill="#08302e"/><path d="M76 84 56 52" stroke="#ff9a4d" stroke-width="7" stroke-linecap="round"/><circle cx="76" cy="84" r="8" fill="#ff9a4d"/></svg>'},
ssd:{n:'SSD',l:'Storage type: solid-state drive',d:'Saves files on chips. Nothing inside moves, so it’s faster and tougher than a hard drive.',a:'Like a backpack that opens instantly.',v:'<svg viewBox="0 0 160 70"><rect x="4" y="8" width="152" height="54" rx="5" fill="#0a5c73"/><g fill="#08302e"><rect x="34" y="18" width="32" height="34" rx="3"/><rect x="74" y="18" width="32" height="34" rx="3"/></g><rect x="114" y="24" width="20" height="22" rx="2" fill="#a9dfe2"/><path d="M10 14V56" stroke="#ff9a4d" stroke-width="9" stroke-dasharray="5 3"/><circle cx="150" cy="35" r="6" fill="#fff"/></svg>'},
usb:{n:'USB flash drive',l:'Storage type you can carry',d:'A small stick for carrying files. Plug it into a computer’s USB port.',a:'Like a pocket for your files.',v:'<svg viewBox="0 0 160 70"><rect x="4" y="18" width="40" height="34" fill="#c3d6d8"/><rect x="14" y="25" width="10" height="7" fill="#08302e"/><rect x="14" y="38" width="10" height="7" fill="#08302e"/><rect x="42" y="9" width="110" height="52" rx="12" fill="#ff9a4d"/><circle cx="134" cy="35" r="7" fill="#fff"/><path d="M62 35h44" stroke="#08302e" stroke-width="6" stroke-linecap="round"/></svg>'},
sd:{n:'Memory card',l:'Storage type for cameras and game systems',d:'A tiny card that saves photos, videos and games.',a:'Like a sticker-sized photo album.',v:'<svg viewBox="0 0 100 100"><path d="M18 6H62L84 28V94H18Z" fill="#0a5c73"/><g fill="#ff9a4d"><rect x="26" y="14" width="7" height="18"/><rect x="37" y="14" width="7" height="18"/><rect x="48" y="14" width="7" height="18"/><rect x="59" y="22" width="7" height="12"/></g><rect x="28" y="46" width="46" height="36" rx="4" fill="#fff"/></svg>'}};
const S=['hdd','ssd','usb','sd'];
const B=[
...S.map(k=>({pic:k,q:'Name this storage type.',c:S.map(x=>K[x].n),a:K[k].n,w:K[k].d})),
{pic:'ram',q:'Do you know what RAM is?',c:['Short-term memory','A place to save photos forever','A kind of battery'],a:'Short-term memory',w:K.ram.d},
{pic:'cpu',q:'What does the CPU do?',c:['Follows instructions','Cools the computer','Plays the sound'],a:'Follows instructions',w:K.cpu.d},
{q:'Which part do the other parts connect to?',c:['Motherboard','Fan','Memory card'],a:'Motherboard',w:K.mb.d},
{q:'Which storage type has spinning discs inside?',c:['Hard drive','SSD','USB flash drive'],a:'Hard drive',w:K.hdd.d},
{q:'Which is usually faster?',c:['SSD','Hard drive'],a:'SSD',w:K.ssd.d},
{q:'Which part should you never open?',c:['Power supply','A computer case with a grown-up','A lunch box'],a:'Power supply',w:'It can hold dangerous electricity, even when it’s unplugged.'}];
const pane=$('pane'),mk=(t,x,k)=>{const e=document.createElement(t);if(x)e.textContent=x;if(k)e.className=k;pane.append(e);return e};
const pic=k=>{mk('div','','pic').innerHTML=K[k].v};
$('tiles').innerHTML=Object.entries(K).map(([k,x])=>`<button type="button" class="tile" data-k="${k}">${x.v}${x.n}</button>`).join('');
const mark=k=>document.querySelectorAll('.tile').forEach(t=>t.setAttribute('aria-pressed',t.dataset.k===k));
const show=k=>{$('parts').classList.remove('quiz');const x=K[k];mark(k);pane.replaceChildren();pic(k);mk('h3',x.n);mk('p',x.l,'long');mk('p',x.d);mk('p',x.a,'like');mk('button','Quiz me','big').onclick=quiz};
$('tiles').onclick=e=>{const t=e.target.closest('.tile');if(t)show(t.dataset.k)};
const quiz=()=>{
 // Six questions each round, always with at least two "name this storage type" pictures.
 const st=mix(B.slice(0,4)),set=mix([...st.slice(0,2),...mix([...st.slice(2),...B.slice(4)]).slice(0,4)]);let i=0,pts=0;mark('');
 $('parts').classList.add('quiz');$('parts').scrollIntoView({block:'start'});
 const ask=()=>{const q=set[i];pane.replaceChildren();mk('p','Question '+(i+1)+' of '+set.length,'long');if(q.pic)pic(q.pic);
  const h=mk('h3',q.q);h.tabIndex=-1;if(i)h.focus({preventScroll:true});
  mix(q.c).forEach(c=>{mk('button',c,'pick').onclick=()=>{const ok=c===q.a;if(ok)pts++;pane.querySelectorAll('.pick').forEach(b=>b.remove());
   const w=mk('p',ok?pickOne(Y):pickOne(N),'wow');w.tabIndex=-1;if(!ok)mk('p','Answer: '+q.a,'long');mk('p',q.w);
   mk('button',i+1<set.length?'Next':'See my score','big').onclick=()=>{i++;i<set.length?ask():end()};w.focus({preventScroll:true})}})};
 const end=()=>{pane.replaceChildren();const h=mk('h3',pts+' out of '+set.length+'!');h.tabIndex=-1;h.focus({preventScroll:true});
  mk('p',pts===set.length?'Perfect score! You’re a hardware hero.':pts>=set.length/2?'Nice work! You really know your parts.':'Good start! Look at the parts, then try again.');
  mk('button','Play again','big').onclick=quiz;mk('button','Back to the parts','big').onclick=()=>show('cpu');if(pts===set.length)party()};
 ask()};
show('ram');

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
