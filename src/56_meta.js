/* ---- Engagement layer: bits, capsules, dailies, streak, fever, lucky drops, friendship ---- */
REGION_NAME[6]="Tinker's Wilds";
const pTxt=d=>DOMAINS[d].track?'Enterprise track · RHEL-family skills':DOMAINS[d].bonus?'Bonus · not on the exam':`${DOMAINS[d].p}% of exam`;
function metaInit(){const M={bits:0,tix:3,shards:0,own:{},wear:{},face:{},title:null,term:'def',pity:{e:0,l:0},pulls:0,daily:null,streak:{n:0,last:null,best:0,shields:2},aff:{},affL:{},sets:{},lucky:0,ach:{}};
  for(const k in M)if(P[k]===undefined)P[k]=M[k]}
metaInit();
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dayNum=s=>Math.round(new Date(s+'T12:00:00').getTime()/864e5);
/* currency */
function addBits(n,why){if(!n)return;P.bits+=n;save();toast(`+${n} bits${why?'  ·  '+why:''}`,'bits');paintWallet()}
function addTix(n,why){if(!n)return;P.tix+=n;save();toast(`+${n} ticket${n>1?'s':''}${why?'  ·  '+why:''}`,'tix');beep(1046,.12);paintWallet()}
/* streak: shields cover missed days; breaks never shame */
function markActive(){const t=today(),S=P.streak;if(S.last===t)return;
  if(!S.last)S.n=1;else{const gap=dayNum(t)-dayNum(S.last);if(gap===1)S.n++;else if(gap>1){const miss=gap-1;if(S.shields>=miss){S.shields-=miss;S.n++;toast(`Streak shield used for ${miss} day${miss>1?'s':''}. Streak safe.`,'tix')}else{S.n=1}}}
  S.last=t;S.best=Math.max(S.best,S.n);if([3,7,14,30,60,100].includes(S.n)){addTix(S.n>=30?3:S.n>=14?2:1,`${S.n}-day streak`)}if(S.n%7===0&&S.shields<3){S.shields++;toast('+1 streak shield','tix')}save();paintWallet()}
/* daily quests: 3 per day, picked by date */
const DQ=[{k:'correct',t:'Answer {n} questions right',n:[8,10,12]},{k:'steps',t:'Finish {n} lab steps',n:[4,6,8]},{k:'lesson',t:'Read {n} lesson',n:[1]},{k:'cards',t:'Flip {n} command cards',n:[10]},
 {k:'combo',t:'Hit a combo of 5',n:[1]},{k:'xp',t:'Earn {n} XP',n:[120,180]},{k:'boss',t:'Challenge a region boss',n:[1]},{k:'bonus',t:'Do anything in Tinker\'s Wilds',n:[1]},{k:'pull',t:'Open {n} treasure chest',n:[1]},{k:'arcade',t:'Win {n} Training Hall drills',n:[2,3]}];
function seeded(seed){let x=seed%2147483647;if(x<=0)x+=2147483646;return()=>(x=x*16807%2147483647)/2147483647}
function daily(){const t=today();if(P.daily&&P.daily.date===t)return P.daily;const R=seeded(dayNum(t)*7919);const pool=DQ.slice();const qs=[];
  while(qs.length<3){const q=pool.splice(Math.floor(R()*pool.length),1)[0];const n=q.n[Math.floor(R()*q.n.length)];qs.push({k:q.k,t:q.t.replace('{n}',n),n,p:0,done:0})}
  P.daily={date:t,qs,all:0};save();return P.daily}
function track(k,n=1){const D=daily();let changed=false;for(const q of D.qs)if(q.k===k&&!q.done){q.p=Math.min(q.n,q.p+n);changed=true;if(q.p>=q.n){q.done=1;setTimeout(()=>{toast('Daily quest done: '+q.t,'tix');addBits(40,'daily quest')},300)}}
  if(changed&&!D.all&&D.qs.every(q=>q.done)){D.all=1;setTimeout(()=>{addTix(1,'all daily quests');confetti()},900)}if(changed)save()}
/* friendship with the crew */
const AFF=[0,60,160,300,480,700,960,1260,1600];
const affLvl=d=>{const x=P.aff[d]||0;let l=1;while(l<AFF.length&&x>=AFF[l])l++;return l};
function addAff(d,n){if(!d)return;const before=affLvl(d);P.aff[d]=(P.aff[d]||0)+n;const after=affLvl(d);
  if(after>before){P.affL[d]=after;setTimeout(()=>{toast(`${CREW[d].name}'s friendship is now level ${after}!`,'tix');addTix(1,'friendship');addBits(30)},500)}}
/* lucky drops: a variable reward on good actions */
function lucky(chance,xp){if(Math.random()>chance)return;P.lucky++;const r=Math.random();
  if(r<.55){const b=[15,20,25,40][Math.floor(Math.random()*4)];addBits(b,'lucky drop!')}else if(r<.85){if(xp){P.xp+=xp;toast(`CRITICAL! +${xp} bonus XP`,'crit');paintHeader()}else addBits(20,'lucky drop!')}else addTix(1,'lucky drop!');beep(1318,.15)}
/* central event hook */
function emit(ev,a={}){markActive();
  switch(ev){
  case 'answer':if(a.ok){addBits(a.fever?10:5);track('correct');if(a.d===6)track('bonus');addAff(a.d,8);if(a.combo===5)track('combo');lucky(.08,a.xp)}break;
  case 'lesson':addBits(25,'lesson');track('lesson');addAff(a.d,25);if(a.d===6)track('bonus');break;
  case 'step':addBits(8);track('steps');addAff(a.d,10);if(a.d===6)track('bonus');lucky(.05,10);break;
  case 'labdone':addBits(40,'lab complete');addAff(a.d,30);break;
  case 'arcade':track('arcade');addAff(a.d,15);lucky(.06,10);break;
  case 'boss':track('boss');if(a.win&&a.first){addBits(150,'boss defeated');addTix(1,'boss')}break;
  case 'card':track('cards');if(a.ok)addBits(2);break;
  case 'xp':track('xp',a.n);break;
  case 'focus':addBits(30,'focus session');break;
  case 'exam':addBits(Math.round(a.score/5),'practice exam');break;
  case 'level':addTix(1,'level up');addBits(50);break}}
/* capsule machine */
const RATES={1:.60,2:.28,3:.10,4:.02};
function rollRarity(){const P_=P.pity;if(P_.l>=59)return 4;if(P_.e>=9)return Math.random()<.17?4:3;const x=Math.random();return x<RATES[4]?4:x<RATES[4]+RATES[3]?3:x<RATES[4]+RATES[3]+RATES[2]?2:1}
const SHARD={1:5,2:15,3:50,4:150},PRICE={1:30,2:90,3:240,4:600};
function pullOne(){const r=rollRarity();P.pity.e=r>=3?0:P.pity.e+1;P.pity.l=r===4?0:P.pity.l+1;P.pulls++;
  const pool=ITEMS.filter(i=>i.r===r&&!i.ev),fresh=pool.filter(i=>!P.own[i.id]);const src=fresh.length&&Math.random()<.7?fresh:pool;const it=src[Math.floor(Math.random()*src.length)];
  const isNew=!P.own[it.id];P.own[it.id]=(P.own[it.id]||0)+1;let sh=0;if(!isNew){sh=SHARD[r];P.shards+=sh}return {it,isNew,sh}}
function canPull(n){return P.tix>=n||P.bits>=(n===10?900:100)}
function pay(n){if(P.tix>=n){P.tix-=n;return 'tickets'}const cost=n===10?900:100;if(P.bits>=cost){P.bits-=cost;return 'bits'}return null}
function checkSets(){for(const r of [1,2,3,4]){const all=ITEMS.filter(i=>i.r===r);if(!P.sets[r]&&all.every(i=>P.own[i.id])){P.sets[r]=1;setTimeout(()=>{toast(`Set complete: every ${RAR[r].n} item!`,'crit');addTix(r*2,'set bonus')},1500)}}
  const cards=ITEMS.filter(i=>i.type==='card');if(!P.sets.cards&&cards.every(i=>P.own[i.id])){P.sets.cards=1;setTimeout(()=>addTix(10,'all lore cards'),1800)}}
function shopBuy(id){const it=ITEM[id];if(!it||P.own[id]||P.shards<PRICE[it.r])return false;P.shards-=PRICE[it.r];P.own[id]=1;save();checkSets();return true}
