/* ==== 7.0 Phase 4: comfort settings ====
   Line and letter spacing, OpenDyslexic, high contrast, "one thing on screen", confidence rating, Just one card,
   and the switches for the 7.0 drills. All are plain settings in P.set, so old saves simply get the defaults. */
const SET7={lh:1.58,ls:0,hc:false,one:false,conf:false,evidence:true,mixDrills:true,cap:15};
const _applySet7=applySet;applySet=function(){for(const k in SET7)if(P.set[k]===undefined)P.set[k]=SET7[k];_applySet7();const r=document.documentElement,S=P.set;
  if(S.font==='odf')r.style.setProperty('--body',"'OpenDyslexic','Atkinson Hyperlegible',system-ui,sans-serif");
  r.style.setProperty('--lh',S.lh||1.58);r.style.setProperty('--ls',(S.ls||0)+'em');
  r.classList.toggle('hc',!!S.hc);r.classList.toggle('onething',!!S.one);r.classList.toggle('spaced',!!(S.lh&&S.lh!==1.58)||!!S.ls)};
function setRows7(rb,row){const S=P.set,c=S6().conf||{},cs=['sure','think','guess'].filter(k=>c[k]&&c[k].n);
  return `${row('Line spacing',rb('lh',1.58,'Normal')+rb('lh',1.8,'Roomy')+rb('lh',2.1,'Extra roomy'),'More space between lines makes it easier to keep your place.')}
${row('Letter spacing',rb('ls',0,'Normal')+rb('ls',.04,'Wider')+rb('ls',.08,'Widest'),'Wider spacing helps some readers tell letters apart.')}
${row('High contrast',rb('hc',false,'Off')+rb('hc',true,'On'),'Stronger text and borders, no patterned backgrounds. Works with Parchment and Night.')}
${row('One thing on screen',rb('one',false,'Off')+rb('one',true,'On'),'Hides the menu, the characters and the decorations so only the task in front of you shows. Camp and Options stay at the top.')}
${row('How sure were you?',rb('conf',false,'Off')+rb('conf',true,'On'),`After each battle answer, tap Sure, Think so or Guessed. Lucky guesses come back for review sooner.${cs.length?' So far: '+cs.map(k=>`${({sure:'Sure',think:'Think so',guess:'Guessed'})[k]} ${Math.round(c[k].ok*100/c[k].n)}% right`).join(', ')+'.':''}`)}
${row('Read the Signs evidence step',rb('evidence',true,'On')+rb('evidence',false,'Off'),'After an output drill, point at the lines that prove the answer.')}
${row('Output drills in battles',rb('mixDrills',true,'On')+rb('mixDrills',false,'Off'),'Region battles can include output-reading drills. Turn off to keep battles to plain questions.')}
${row('Daily deep-dive cards',rb('cap',5,'5')+rb('cap',15,'15')+rb('cap',30,'30'),'How many "Check yourself" cards from lesson deep dives can join your review each day.')}
${row('Exam day time',[1,1.5,2,0].map(a=>`<button class="btn ${(S.examAccom??1)===a?'':'alt'}" data-act="px-e7-acc" data-v="${a}" aria-pressed="${(S.examAccom??1)===a}">${EX7_ACC[a]}</button>`).join(''),'The amount of time you practise with in Exam day.')}`}

/* confidence rating */
function confPanel(Q,it,q){if(!P.set.conf||it.pick===null||it.pick===-1||Q.kind==='exam')return '';
  if(it.conf)return `<p class="small muted conf">You said: ${({sure:'Sure',think:'Think so',guess:'Guessed'})[it.conf]}.${it.conf==='guess'&&it.pick===q.a?' Nice guess. It will come back tomorrow to make it stick.':it.conf==='sure'&&it.pick!==q.a?' A confident miss is worth noticing: it means something you believe needs a small fix.':''}</p>`;
  return `<div class="conf row" role="group" aria-label="How sure were you before you saw the answer?"><span class="small">Before you saw the answer, how sure were you?</span>${['sure','think','guess'].map(c=>`<button class="btn alt small" data-act="px-conf" data-c="${c}">${({sure:'Sure',think:'Think so',guess:'Guessed'})[c]}</button>`).join('')}</div>`}
/* Just one card: for days when a full battle is too much */
function oneCardPick(){const due=srDue();if(due.length)return due[0];const fresh=QS.filter(q=>q.d<=5&&!P.q[q.q]);return shuf(fresh.length?fresh:QS.filter(q=>q.d<=5))[0]}
const _sq7c=startQuiz;startQuiz=function(kind,d,n){if(kind==='one'){const q=oneCardPick();V.quiz={mode:'run',kind:'quick',one:true,d:0,list:[{q,ord:shuf([0,1,2,3]),pick:null}],i:0,ok:0,combo:0,best:0,gained:0,mp:2,guard:false,timed:false,end:0};return}return _sq7c(kind,d,n)};
const _pp7c=plusPractice;plusPractice=function(){return `<div class="card titled onecard" style="--rc:#556b2f"><span class="wtitle">Just one card</span><p style="margin-top:0">One question, then you are done. It still counts toward your streak. Some days that is enough.</p><button class="btn" data-act="px-one">Draw one card</button></div>`+_pp7c()};
const _sixAct7c=sixAct;sixAct=function(a,d,b){switch(a){
  case 'px-one':V.lastK='one';startQuiz('one',0,1);go('practice',1);return;
  case 'px-conf':{const Q=V.quiz;if(!Q||!Q.list)return;const it=Q.list[Q.i],q=it.q,c=d.c,S=S6();S.conf=S.conf||{};const r=S.conf[c]=S.conf[c]||{n:0,ok:0};r.n++;if(it.pick===q.a)r.ok++;it.conf=c;
    if(c==='guess'&&it.pick===q.a){const s=P.sr[q.q]=P.sr[q.q]||{b:0,due:0};s.b=Math.min(s.b||0,1);s.due=Date.now()+86400000}
    if(c==='sure'&&it.pick!==q.a){S.confMiss=(S.confMiss||[]).filter(k=>k!==q.q).concat(q.q).slice(-50)}save();render();return}
}return _sixAct7c(a,d,b)};
