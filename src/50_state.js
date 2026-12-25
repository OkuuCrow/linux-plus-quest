/* ---- Saved progress (this browser / this app only) ---- */
const KEY='linuxplus-quest-v2';
const DEF={v:2,name:'',xp:0,lessons:{},labs:{},q:{},cards:{},badges:{},boss:{},exams:[],stats:{cmds:0,hints:0,cards:0,focus:0,best:0},
  sr:{},pbq:{},rush:{best:0,clears:0},rt:{day:'',done:{},cards:0},story:{},ev:{},runes:{},
  set:{size:1,font:'atk',theme:'auto',fx:'full',sound:false,focusMin:25,breakMin:5,quiet:false,routine:false,nudge:false}};
let P=JSON.parse(JSON.stringify(DEF));
try{const r=localStorage.getItem(KEY);if(r){const x=JSON.parse(r);P=Object.assign(P,x);P.set=Object.assign({},DEF.set,x.set);P.stats=Object.assign({},DEF.stats,x.stats)}
  else{const o=localStorage.getItem('linuxplus-calm-v1');if(o){const x=JSON.parse(o);P.lessons=x.lessons||{};for(const k in x.labs||{})P.labs[k]={done:1};P.q=x.q||{};
    P.xp=Object.keys(P.lessons).length*20+Object.keys(P.labs).length*80}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pct=(a,b)=>b?Math.round(a/b*100):0;
/* ---- Levels and ranks ---- */
const RANKS=['Fresh Login','Prompt Rookie','Path Finder','Pipe Fitter','Permission Pro','Service Tamer','Log Detective','Script Smith','Root Ranger','Kernel Keeper','Linux+ Legend'];
const need=n=>50*n*(n+1); // XP needed to reach level n+1 from 0
function lvl(xp){let n=0;while(xp>=need(n+1))n++;return {n:n+1,rank:RANKS[Math.min(n,RANKS.length-1)],from:need(n),to:need(n+1)}}
/* ---- Badges ---- */
const BADGES=[
['first-lesson','First page','Finish your first lesson','1'],['pbq-all','Hands on','Clear every hands-on task','PBQ'],['rush','Unbroken','Clear the boss rush','7'],['runes','Rune reader','Find all five runestones on the realm server','R'],['stories','Storyteller','Read 10 story chapters','10'],['scholar','Scholar','Finish every lesson','33'],
['first-cmd','Hello, shell','Type your first command in a lab','>_'],['cmd-100','Busy fingers','Type 100 lab commands','100'],['cmd-500','Terminal native','Type 500 lab commands','500'],
['lab-1','First mission','Finish a lab','L1'],['lab-5','Field agent','Finish 5 labs','L5'],['lab-all','Every mission','Finish every lab','ALL'],
['solo','Solo run','Finish a lab without opening a hint','S'],['hints','Uses the map','Open 10 hints. Hints are tools, and using them is smart','?'],
['combo5','On a roll','Answer 5 in a row correctly','x5'],['combo10','Unstoppable','Answer 10 in a row correctly','x10'],['comeback','Comeback','Get right a question you missed before','R'],
['cards-50','Card shark','Review 50 command cards','C'],['boss-1','Gatekeeper','Beat a region boss','B'],['boss-5','All gates open','Beat all five region bosses','B5'],
['final','Exam ready','Score 720 or more on the practice exam','720'],['shop','Weekend hero','Finish the boss mission lab','!'],
['focus','Deep focus','Finish a focus session','F'],['train-1','Sparring partner','Win a Training Hall drill','T'],['train-25','Drill master','Win 25 Training Hall drills','T25'],['spell-all','Spellbook','Solve every Spellcraft puzzle','SP'],['tactician','Tactician','Use 20 battle skills','MP'],['lvl5','Level 5','Reach level 5','5'],['lvl10','Level 10','Reach level 10','10']];
const toastBox=()=>document.getElementById('toasts');
function toast(t,kind){if(!toastBox())return;const d=document.createElement('div');d.className='toast '+(kind||'');d.textContent=t;const b=toastBox();b.append(d);while(b.children.length>2)b.firstChild.remove();setTimeout(()=>d.remove(),2000)}
function badge(id){if(P.badges[id])return;P.badges[id]=Date.now();save();const b=BADGES.find(x=>x[0]===id);if(b){toast('Badge unlocked: '+b[1]);beep(880,.12);setTimeout(()=>beep(1175,.15),120)}}
function addXP(n,why){if(!n)return;const before=lvl(P.xp).n;P.xp+=n;save();toast(`+${n} XP${why?'  ·  '+why:''}`);beep(660,.07);paintHeader();
  const after=lvl(P.xp);if(typeof emit==='function')emit('xp',{n});if(after.n>before)levelUp(after);if(after.n>=5)badge('lvl5');if(after.n>=10)badge('lvl10')}
function checkBadges(){const nl=Object.keys(P.lessons).length,nb=LABS.filter(l=>P.labs[l.id]&&P.labs[l.id].done).length;
  if(nl>=1)badge('first-lesson');if(nl>=LESSONS.length)badge('scholar');if(P.stats.cmds>=1)badge('first-cmd');if(P.stats.cmds>=100)badge('cmd-100');if(P.stats.cmds>=500)badge('cmd-500');
  if(nb>=1)badge('lab-1');if(nb>=5)badge('lab-5');if(nb>=LABS.length)badge('lab-all');if(P.stats.hints>=10)badge('hints');if(P.stats.cards>=50)badge('cards-50');
  const bw=Object.values(P.boss).filter(x=>x>=70).length;if(bw>=1)badge('boss-1');if(bw>=5)badge('boss-5');if(P.labs.boss&&P.labs.boss.done)badge('shop')}
/* ---- Sound (off unless chosen) ---- */
let AC=null;function beep(f,d){if(!P.set.sound||P.set.quiet)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(.06,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
/* ---- Confetti (only when celebrations are "full" and motion is allowed) ---- */
function confetti(){if(P.set.fx!=='full'||P.set.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.id='fx';document.body.append(c);
  let x=null;try{x=c.getContext("2d")}catch(e){}if(!x){c.remove();return}c.width=innerWidth;c.height=innerHeight;const cs=['#0d7a84','#3460c9','#c2404f','#7552c2','#e3a31c'];
  const ps=Array.from({length:110},()=>({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*12,vy:Math.random()*-11-2,s:4+Math.random()*5,c:cs[Math.floor(Math.random()*5)],r:Math.random()*6}));
  let t=0;(function f(){x.clearRect(0,0,c.width,c.height);for(const p of ps){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()}
    if(++t<90)requestAnimationFrame(f);else c.remove()})()}
/* ---- Region (domain) helpers and readiness ---- */
const RC=d=>`var(--r${d})`;
function regionStats(d){d=+d;const ls=LESSONS.filter(l=>l.d===d),bs=LABS.filter(l=>l.d===d),qs=QS.filter(q=>q.d===d);
  const lD=ls.filter(l=>P.lessons[l.id]).length,bD=bs.filter(l=>P.labs[l.id]&&P.labs[l.id].done).length,qD=qs.filter(q=>P.q[q.q]&&P.q[q.q].ok).length;
  const score=Math.round(100*(.2*(ls.length?lD/ls.length:0)+.4*(qs.length?qD/qs.length:0)+.25*(bs.length?bD/bs.length:0)+.15*Math.min(1,(P.boss[d]||0)/70)));
  return {ls,bs,qs,lD,bD,qD,score}}
function readiness(){let t=0;for(const d in DOMAINS)t+=regionStats(d).score*DOMAINS[d].p/100;return Math.round(t)}
const REGION_ART={
1:'<circle cx="20" cy="20" r="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20 4v6M20 30v6M4 20h6M30 20h6M8.7 8.7l4.2 4.2M27.1 27.1l4.2 4.2M8.7 31.3l4.2-4.2M27.1 12.9l4.2-4.2" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
2:'<circle cx="14" cy="14" r="5" fill="currentColor"/><circle cx="27" cy="16" r="4" fill="currentColor" opacity=".7"/><path d="M4 33c1-7 5-10 10-10s9 3 10 10zM22 33c.5-5 3-8 6-8s5.5 3 6 8z" fill="currentColor"/>',
3:'<path d="M20 4l13 5v9c0 9-6 15-13 18C13 33 7 27 7 18V9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 20l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
4:'<rect x="5" y="8" width="30" height="24" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 16l5 4-5 4M19 25h9" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>',
5:'<path d="M27 5a8 8 0 0 0-8 10L6 28a3 3 0 0 0 0 4l2 2a3 3 0 0 0 4 0l13-13a8 8 0 0 0 10-8l-5 2-4-4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>'};
const regionIcon=(d,sz=40)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 40 40" style="color:${RC(d)}" aria-hidden="true">${REGION_ART[d]}</svg>`;
const REGION_NAME={1:'Kernel Peaks',2:'Service Harbor',3:'Fortress Gate',4:'Automation Works',5:'Fix-It Canyon'};
