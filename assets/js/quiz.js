{
const $=i=>document.getElementById(i),pane=$('quiz');
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const one=a=>a[Math.floor(Math.random()*a.length)];
const mk=(p,t,x,k)=>{const e=document.createElement(t);if(x)e.textContent=x;if(k)e.className=k;p.append(e);return e};
const party=()=>{if(calm())return;const c=['#ff9a4d','#0a5c73','#3b9c83','#fff','#08302e'];for(let i=0;i<60;i++){const b=mk(document.body,'i','','bit');b.style.cssText=`left:${Math.random()*100}vw;background:${c[i%5]};animation-delay:${Math.random()*.6}s`;setTimeout(()=>b.remove(),3300)}};
const land=e=>{e.tabIndex=-1;e.focus({preventScroll:true});if(pane.getBoundingClientRect().top<0)pane.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'})};
// Questions live in assets/data. Choices are shuffled every time.
fetch(pane.dataset.src).then(r=>{if(!r.ok)throw 0;return r.json()}).then(Q=>{
 let i=0,pts=0;
 const bar=()=>{mk(mk(pane,'div','','bar'),'i').style.width=i/Q.length*100+'%'};
 const ask=()=>{const q=Q[i];pane.replaceChildren();bar();mk(pane,'p',q.topic+', question '+(i+1)+' of '+Q.length,'topic');
  const h=mk(pane,'h3',q.question);if(i)land(h);
  mix(q.choices).forEach(c=>{const b=mk(pane,'button',c,'pick');b.type='button';b.onclick=()=>{const right=q.choices[q.answer],ok=c===right;if(ok)pts++;
   pane.querySelectorAll('.pick').forEach(e=>e.remove());
   const w=mk(pane,'p',ok?one(['Yes!','Nailed it!','Boom!','You got it!']):one(q.topic==='Stay safe'?['Careful!']:['Ooh, tricky one!','Good try!','Not this time!']),'wow');
   if(!ok)mk(pane,'p','Answer: '+right,'topic');mk(pane,'p',q.why);
   const n=mk(pane,'button',i+1<Q.length?'Next question':'See my score','big');n.onclick=()=>{i++;i<Q.length?ask():end()};land(w)}})};
 const end=()=>{pane.replaceChildren();bar();const h=mk(pane,'h3',pts+' out of '+Q.length+'!');h.className='wow';
  mk(pane,'p',pts===Q.length?'Perfect score! That’s akamai. In Hawaiian, it means smart or clever.':pts>=7?'Great job! You really know your stuff.':pts>=4?'Nice work! Play again and beat your score.':'Good start! Now you know the answers, so try again.');
  mk(pane,'button','Play again','big').onclick=()=>{i=pts=0;ask()};if(pts===Q.length)party();land(h)};
 ask();
}).catch(()=>{pane.textContent='The quiz didn’t load. Please refresh the page.'});

if($('years')){
 const man='<g fill="#08302e"><circle cx="110" cy="118" r="24"/><path d="M82 150H138Q148 150 148 162V232H136V330H114V244H106V330H84V232H72V162Q72 150 82 150Z"/></g>';
 const floor='<rect y="330" width="800" height="50" fill="#8fcabf"/>';
 const cab=x=>`<g transform="translate(${x} 82)"><rect width="92" height="248" rx="4" fill="#0a5c73"/><circle cx="46" cy="52" r="30" fill="#fff"/><circle cx="46" cy="52" r="10" fill="#08302e"/><circle cx="46" cy="124" r="30" fill="#fff"/><circle cx="46" cy="124" r="10" fill="#08302e"/><g fill="#ff9a4d"><rect x="16" y="176" width="14" height="10"/><rect x="39" y="176" width="14" height="10"/><rect x="62" y="176" width="14" height="10"/></g><rect x="14" y="200" width="64" height="34" fill="#08302e"/></g>`;
 const desk='<g fill="#c9601c"><rect x="300" y="222" width="360" height="14"/><rect x="318" y="236" width="14" height="94"/><rect x="628" y="236" width="14" height="94"/></g>';
 const Y={
 1970:[ [190,288,386,484,582,680].map(cab).join(''),'A business computer could fill much of a room with cabinets as tall as a person. Some smaller ones were closer to the size of a refrigerator.'],
 1980:[desk+'<path d="M400 222 412 186H548L560 222Z" fill="#fff" stroke="#08302e" stroke-width="3"/><path d="M420 200H540M416 211H544" stroke="#0a5c73" stroke-width="5" stroke-dasharray="9 4"/><rect x="432" y="122" width="96" height="64" rx="6" fill="#0a5c73"/><rect x="442" y="131" width="60" height="46" rx="4" fill="#08302e"/><path d="M450 144h30M450 154h20" stroke="#3b9c83" stroke-width="4"/>','A home computer fit on a desk. The keyboard and the computer were often one piece, with a small screen or a TV on top.'],
 1990:[desk+'<rect x="396" y="192" width="136" height="30" rx="3" fill="#fff" stroke="#08302e" stroke-width="3"/><rect x="480" y="202" width="42" height="6" fill="#08302e"/><rect x="408" y="104" width="112" height="84" rx="6" fill="#fff" stroke="#08302e" stroke-width="3"/><rect x="418" y="113" width="92" height="62" rx="3" fill="#0a5c73"/><rect x="430" y="126" width="34" height="24" fill="#ff9a4d"/><rect x="472" y="134" width="28" height="28" fill="#a9dfe2"/><rect x="548" y="212" width="60" height="10" rx="2" fill="#fff" stroke="#08302e" stroke-width="3"/><rect x="618" y="211" width="18" height="11" rx="5" fill="#fff" stroke="#08302e" stroke-width="3"/>','Desktop computers were common at work and in more homes. They had bulky screens, and many had a mouse. Laptops existed, but they were heavy.'],
 Today:['<path d="M142 176 176 198" stroke="#08302e" stroke-width="16" stroke-linecap="round"/><rect x="172" y="172" width="15" height="28" rx="3" fill="#ff9a4d"/><g transform="translate(400 70)"><circle cx="110" cy="110" r="124" fill="#fff"/><rect x="62" y="16" width="96" height="188" rx="14" fill="#ff9a4d"/><rect x="70" y="30" width="80" height="158" rx="6" fill="#0a5c73"/><g fill="#a9dfe2"><rect x="80" y="42" width="26" height="26" rx="6"/><rect x="114" y="42" width="26" height="26" rx="6"/><rect x="80" y="76" width="26" height="26" rx="6"/></g></g><path d="M196 184H392" stroke="#0a5c73" stroke-width="4" stroke-dasharray="10 8"/>','It fits in your hand. A phone today is far more powerful than the giant computers of 1970.']};
 const show=y=>{document.querySelectorAll('#years button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===y));$('scene').innerHTML=`<svg viewBox="0 0 800 380" role="img" aria-label="A person standing next to a typical computer: ${y}">${floor}${Y[y][0]}${man}</svg>`;$('cap').textContent=Y[y][1]};
 ['1970','1980','1990','Today'].forEach(y=>{const b=mk($('years'),'button',y);b.type='button';b.onclick=()=>show(y)});show('1970');
}
if($('adds')){
 const A=[['Say who it’s for','for a 6th grader'],['Say how long','in 3 short facts'],['Get specific','about sharks in Hawaiʻi']],on=[0,0,0];
 // Key: who, length, specific. 1 means the detail is turned on.
 const T={
 '000':['Sharks are cartilaginous fishes of the clade Selachii, comprising more than 500 species distributed across marine habitats worldwide. They exhibit multiple gill slits, dermal denticles and electroreceptive organs called ampullae of Lorenzini. The group’s evolutionary origins extend back hundreds of millions of years…'],
 '100':['Sharks are fish, but they don’t have any bones! Their skeletons are made of cartilage, the bendy stuff in your ears. There are more than 500 kinds. Some are smaller than your arm, and the whale shark can be longer than a bus. They live in oceans all over the world…'],
 '010':[['Sharks have cartilaginous skeletons.','There are more than 500 described species.','Electroreceptors help them locate prey.']],
 '001':['Hawaiian waters host numerous species, including the tiger shark (Galeocerdo cuvier), the whitetip reef shark (Triaenodon obesus) and the scalloped hammerhead (Sphyrna lewini), whose juveniles use Kāneʻohe Bay as a nursery habitat…'],
 '110':[['Sharks have no bones. They’re made of cartilage, like your ears.','There are more than 500 kinds of sharks.','Sharks can sense tiny bits of electricity from other animals.']],
 '101':['Lots of sharks live around Hawaiʻi. Whitetip reef sharks like to rest in caves during the day. Tiger sharks are bigger and have stripes. Baby hammerheads grow up in Kāneʻohe Bay on Oʻahu. In Hawaiian, the word for shark is manō…'],
 '011':[['Tiger sharks (Galeocerdo cuvier) occur throughout the islands.','Whitetip reef sharks (Triaenodon obesus) are primarily nocturnal.','Kāneʻohe Bay is a nursery for scalloped hammerheads.']],
 '111':[['In Hawaiian, the word for shark is manō.','Baby hammerhead sharks grow up in Kāneʻohe Bay on Oʻahu.','Whitetip reef sharks rest in caves by day and hunt at night.']]};
 const paint=()=>{const n=on[0]+on[1]+on[2];$('me').textContent='Tell me '+(on[2]?A[2][1]:'about sharks')+(on[1]?', '+A[1][1]:'')+(on[0]?', '+A[0][1]:'')+'.';
  $('power').textContent=['Question power: just getting started','Question power: better','Question power: strong','Question power: super! You said what, who and how long.'][n];
  const x=T[on.join('')][0],it=$('it');it.replaceChildren();if(Array.isArray(x)){const u=mk(it,'ul');x.forEach(f=>mk(u,'li',f))}else mk(it,'p',x);
  document.querySelectorAll('#adds button').forEach((b,i)=>b.setAttribute('aria-pressed',!!on[i]))};
 A.forEach((a,i)=>{const b=mk($('adds'),'button',a[0]);b.type='button';b.onclick=()=>{on[i]^=1;paint()}});paint();
}
if($('stories')){
 // News lives in assets/data/news.json, newest first. The section stays hidden while the list is empty.
 fetch('assets/data/news.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).then(N=>{
  if(!N.length)return;
  N.slice(0,6).forEach(n=>{const a=mk($('stories'),'article');
   mk(a,'p',new Date(n.date+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}),'topic');
   mk(a,'h3',n.title);n.text.forEach(p=>mk(a,'p',p));mk(a,'p',n.question,'think');
   if(/^https:\/\//.test(n.sourceUrl)){const l=mk(mk(a,'p','For grown-ups: ','from'),'a',n.sourceName);l.href=n.sourceUrl}});
  $('news').hidden=false}).catch(()=>{});
}
}
