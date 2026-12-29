#!/usr/bin/env node
// Exercises the 7.0 features in the built app: an output drill with the evidence step, Just one card,
// the confidence rating, the drills setting in region battles, and every new Options button.
const C = require('./common');
const { fail, done } = C;
const { JSDOM } = C.req('jsdom');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const errs = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://lpq.test/', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    w.HTMLCanvasElement.prototype.getContext = () => null; w.addEventListener('error', e => errs.push(e.message)); } });
const w = dom.window, $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
const click = s => { const b = $(s); if (!b) throw new Error('missing ' + s); b.click(); };
setTimeout(() => {
  try {
    // drills
    w.eval("go('drills')"); click('[data-act=px-drill][data-d="0"]');
    if (!$('.odterm')) fail('drill battle shows no terminal');
    const ev = w.eval('V.quiz.list[0].q.ev');
    w.eval('(()=>{const it=V.quiz.list[0];pick(it.q.a)})()');
    if (!$('[data-act=px-evl]')) fail('no evidence step after answering a drill');
    for (const i of ev) click(`[data-act=px-evl][data-i="${i}"]`);
    click('[data-act=px-ev]');
    if (!w.eval('V.quiz.list[0].evOk')) fail('picking the right evidence lines was not accepted');
    if ($$('.odl.ev').length !== ev.length) fail('evidence lines are not highlighted');
    // wrong evidence
    w.eval("startQuiz('drills','0',3);go('practice',1)"); w.eval('(()=>{const it=V.quiz.list[0];pick(it.q.a)})()');
    const bad = w.eval('(()=>{const q=V.quiz.list[0].q;return q.out.split("\\n").findIndex((_,i)=>!q.ev.includes(i))})()');
    if (bad >= 0) { click(`[data-act=px-evl][data-i="${bad}"]`); click('[data-act=px-ev]'); if (w.eval('V.quiz.list[0].evOk')) fail('a wrong evidence line was accepted'); }
    // mixDrills off keeps drills out of region battles
    w.eval("P.set.mixDrills=false"); let leaks = 0;
    for (let i = 0; i < 30; i++) { w.eval("startQuiz('quiz',1,5)"); leaks += w.eval('V.quiz.list.filter(x=>x.q.drill).length'); }
    if (leaks) fail(`${leaks} drills showed up in battles with drills turned off`);
    w.eval("P.set.mixDrills=true");
    // Just one card + confidence
    w.eval("P.set.conf=true;go('practice')"); click('[data-act=px-one]');
    if (w.eval('V.quiz.list.length') !== 1) fail('Just one card did not make a one-question battle');
    w.eval('(()=>{const it=V.quiz.list[0];pick(it.q.a)})()'); click('[data-act=px-conf][data-c=guess]');
    const sr = w.eval('(()=>{const k=V.quiz.list[0].q.q;return P.sr[k]&&P.sr[k].due-Date.now()})()');
    if (!(sr > 80000000 && sr < 90000000)) fail('a lucky guess was not scheduled for tomorrow');
    if (w.eval('S6().conf.guess.n') !== 1) fail('confidence was not recorded');
    // every Options button
    w.eval("go('settings')"); const keys = $$('[data-act=set]').map(b => [b.dataset.k, b.dataset.v]);
    for (const [k, v] of keys) { w.eval(`go('settings')`); const b = $(`[data-act=set][data-k="${k}"][data-v="${v}"]`); b.click(); if (String(w.eval(`P.set[${JSON.stringify(k)}]`)) !== v) fail(`setting ${k}=${v} did not stick`); }
    w.eval("go('settings')"); click('[data-act=set][data-k=font][data-v=odf]'); if (!/OpenDyslexic/.test(w.document.documentElement.style.getPropertyValue('--body'))) fail('OpenDyslexic was not applied');
    click('[data-act=set][data-k=hc][data-v=true]'); if (!w.document.documentElement.classList.contains('hc')) fail('high contrast class missing');
    click('[data-act=set][data-k=one][data-v=true]'); if (!w.document.documentElement.classList.contains('onething')) fail('one-thing class missing');
    click('[data-act=set][data-k=lh][data-v="2.1"]'); if (w.document.documentElement.style.getPropertyValue('--lh') !== '2.1') fail('line spacing not applied');
    // deep-dive cards: finish two lessons, review, check scheduling and the daily cap
    w.eval("P.set.cap=5;P.lessons.lvm=1;P.lessons.tmux=1;V.dc=null;go('deepcards')");
    const n0 = w.eval('dcCount()'); if (n0 !== 5) fail(`expected 5 new deep cards under a cap of 5, got ${n0}`);
    click('[data-act=px-dcflip]'); click('[data-act=px-dcr][data-g=good]');
    const k = w.eval('Object.keys(S6().dc)[0]'), due = w.eval(`S6().dc[${JSON.stringify(k)}].due-Date.now()`);
    if (!/^deep:(lvm|tmux):\d+$/.test(k)) fail('deep card key has the wrong form: ' + k);
    if (!(due > 80000000 && due < 90000000)) fail('a Good first review should come back in about a day');
    // cheat sheets
    for (const d of ['1', '5', '6', '7', 'rh']) { w.eval("go('cheat')"); click(`[data-act=px-cheat][data-d="${d}"]`); if ($$('.cheatsheet section').length < 5) fail(`cheat sheet ${d} is nearly empty`); }
    if (!/<!DOCTYPE html>/.test(w.eval('cheatHTML(2,true)'))) fail('downloadable cheat sheet is not a full page');
    // RHCSA modal shows its deep dive
    w.eval("rhRead('rh-boot')"); if (!$('#modal .deep')) fail('RHCSA lesson modal has no deep dive'); w.eval('closeModal()');
    // classroom: a teacher code, a student joins, the progress file round-trips, CSV export
    w.eval("V.clsTab='teacher';go('classroom')"); w.document.getElementById('clsname').value = 'Period 3'; click('[data-act=px-clsnew]');
    const code = w.eval('V.clsSel');
    if (!w.eval(`clsValid(${JSON.stringify(code)})`)) fail('a new class code does not validate');
    const broken = code.slice(0, -1) + (code.slice(-1) === 'A' ? 'B' : 'A'); if (w.eval(`clsValid(${JSON.stringify(broken)})`)) fail('a mistyped class code was accepted');
    w.eval("V.clsTab='student';go('classroom')"); w.document.getElementById('clscode').value = code.toLowerCase(); click('[data-act=px-clsjoin]');
    if (w.eval('clsS().join') !== code) fail('student could not join with a lower-case code');
    const file = w.eval("P.name='Robin';JSON.stringify(clsProgress())");
    w.eval(`(()=>{const j=clsReadFile(${JSON.stringify(file)});clsS().teach[${JSON.stringify(code)}].students[j.student]=j})()`);
    const edited = w.eval(`clsReadFile(${JSON.stringify(file.replace('"xp":', '"xp":1'))}).edited`); if (!edited) fail('an edited progress file was not flagged');
    const csv = w.eval(`clsCSV(${JSON.stringify(code)})`); if (!/^"Student"/.test(csv) || !/"Robin"/.test(csv)) fail('CSV export is missing the student');
    w.eval("V.clsTab='teacher';go('classroom')"); if (!/Robin/.test(w.document.querySelector('.clstable').textContent)) fail('dashboard does not show the student');
    // assignments
    w.eval("V.clsTab='teacher';go('classroom')");
    const lid = w.eval("LESSONS.find(l=>l.d===2&&!P.lessons[l.id]).id");
    w.eval(`V.asgDraft={t:'Week 1',due:'2099-01-01',note:'',k:'lesson',items:[{k:'lesson',id:${JSON.stringify(lid)}},{k:'case',id:'case-tls'}]};render()`);
    w.document.getElementById('asgt').value = 'Week 1'; w.document.getElementById('asgdue').value = '2099-01-01';
    w.eval('window.__dl=null;lpqDownload=async(fn,data)=>{window.__dl={fn,data}}');
    click('[data-act=px-asgmake]'); const af = w.eval('window.__dl');
    if (!af || !/assignment-week-1/.test(af.fn)) fail('assignment file was not made');
    else {
      const A = w.eval(`asgRead(${JSON.stringify(af.data)})`); if (A.items.length !== 2) fail('assignment file lost items');
      let bad = false; try { w.eval(`asgRead(${JSON.stringify(af.data.replace('Week 1', 'Week 9'))})`) } catch (e) { bad = true } if (!bad) fail('a changed assignment file was accepted');
      w.eval(`(()=>{const A=asgRead(${JSON.stringify(af.data)});A.loaded=dayKey();asgMine().push(A)})()`);
      w.eval("V.clsTab='student';go('classroom')"); if (!/0\/2/.test(w.document.querySelector('.asgcard').textContent)) fail('assignment does not start at 0/2');
      w.eval(`P.lessons[${JSON.stringify(lid)}]=1;S6().cases=S6().cases||{};S6().cases['case-tls']=S6().cases['case-tls']||{best:2,n:1};go('classroom')`);
      if (!/2\/2/.test(w.document.querySelector('.asgcard').textContent)) fail('assignment did not tick off finished items');
      const pf = JSON.parse(w.eval('JSON.stringify(clsProgress())')); const st = pf.assign && Object.values(pf.assign)[0];
      if (!st || st.n !== 2 || !st.at) fail('progress file does not carry the assignment status');
      if (w.eval(`clsReadFile(${JSON.stringify(JSON.stringify(pf))}).edited`)) fail('progress file with assignments reads as edited');
      w.eval(`(()=>{const j=clsReadFile(${JSON.stringify(JSON.stringify(pf))});clsS().teach[${JSON.stringify(code)}].students[j.student]=j})();V.clsTab='teacher';go('classroom')`);
      if (!/done/.test([...w.document.querySelectorAll('.dtable')].pop().textContent)) fail('teacher table does not show the finished assignment');
    }
    // community packs and Anki
    w.eval("go('community')"); const ncp = w.eval('CPACKS().length'); if (ncp < 4) fail('community packs are not in the build');
    click('[data-act=px-cpadd]'); if (!w.eval("S6().packs.some(p=>p.cp)")) fail('adding a community pack did not work');
    const tsv = w.eval("ankiTSV('d2')"); const lines = tsv.trim().split('\n');
    if (lines[0] !== '#separator:tab' || !lines.some(l => l.startsWith('#deck:'))) fail('Anki file headers are wrong');
    const cards = lines.filter(l => !l.startsWith('#')); if (cards.length < 50 || cards.some(l => l.split('\t').length !== 3)) fail('Anki cards are not three tab-separated fields');
    if (!cards.every(l => /domain2/.test(l.split('\t')[2]))) fail('Anki domain filter is wrong');
    if (w.eval("ankiCards('cmds').length") < 30) fail('Anki command cards missing');
    w.eval("go('anki')"); if (!w.document.querySelector('[data-act=px-anki]')) fail('Anki page missing');
    console.log(`  classroom assignments, ${ncp} community packs and Anki export checked`);
    for (const v of ['install', 'library']) { w.eval(`go('${v}')`); }
    if (!$('[data-go=classroom]') || !$('[data-go=install]') || !$('[data-go=cheat]')) fail('Library is missing the new cards');
    // back-button logic
    w.eval("NAVSTACK.length=0;go('home');go('library');go('cheat')"); w.eval('lpqBack()'); if (w.eval('V.view') !== 'library') fail('back did not return to the previous screen');
    // Debian vs RHEL: the toggle rebuilds the lab as the other family
    w.eval("go('labs','fam-web')"); click('[data-act=px-fam][data-f=debian]');
    if (w.eval('V.lab.def.playedAs') !== 'debian' || w.eval('V.lab.def.steps.length') !== 6) fail('the Debian version of fam-web did not load');
    if (!/Debian/.test(w.eval("runLine(V.lab.sys,'cat /etc/os-release')"))) fail('the Debian lab machine is not Debian');
    click('[data-act=px-fam][data-f=rhel]'); if (w.eval('V.lab.def.playedAs') !== 'rhel') fail('switching back to Rocky did not work');
    w.eval("go('distros')"); if (!w.document.querySelector('.dtable')) fail('Debian vs RHEL page has no table');
    // log detective: play one case through all four steps
    w.eval("csStart('case-tls')"); w.eval('(()=>{const o=V.cs.ord;for(let i=0;i<o.length;i++){const j=o.indexOf(i);[o[i],o[j]]=[o[j],o[i]]}})()');
    click('[data-act=px-csord]'); if (w.eval('V.cs.step') !== 1) fail('case timeline in the right order was not accepted');
    w.eval("V.cs.tab=CASES.find(c=>c.id==='case-tls').proof[0];render()"); click(`[data-act=px-csline][data-i="${w.eval("CASES.find(c=>c.id==='case-tls').proof[1]")}"]`); click('[data-act=px-csproof]');
    if (w.eval('V.cs.step') !== 2) fail('the proof line was not accepted');
    click('[data-act=px-csmc][data-k="0"][data-q=cause]'); click('[data-act=px-csnext]'); click('[data-act=px-csmc][data-k="0"][data-q=fix]'); click('[data-act=px-csnext]');
    if (w.eval('V.cs.step') !== 4 || w.eval("S6().cases['case-tls'].best") !== 4) fail('the case did not finish with 4/4');
    // study tools
    const ex = w.eval("JSON.stringify(explain('sudo tar -czvf /root/b.tgz /etc 2>/dev/null | wc -l'))");
    for (const want of ['root', 'gzip', 'pipe', 'throw error', 'lines']) if (!ex.includes(want)) fail('command explainer misses: ' + want);
    w.eval("go('explain')"); if (!w.document.querySelector('.expltab tr')) fail('explainer page is empty');
    const inDays = n => w.eval(`(()=>{const d=new Date();d.setDate(d.getDate()+${'$'}{n});return d.toISOString().slice(0,10)})()`.replace('${n}', n));
    w.eval(`S6().plan={date:'${inDays(3)}',min:45,rest:[]};P.streak.last='2026-01-01';go('home')`);
    const home = w.document.getElementById('app').textContent;
    if (!/Final week/.test(home)) fail('final week card missing 3 days before the exam');
    if (!/Welcome back/.test(home)) fail('welcome back card missing after a long gap');
    if (!/How much energy/.test(home)) fail('energy check-in missing');
    click('[data-act=px-energy][data-e=low]'); if (!/Energy: Low/.test(w.document.getElementById('app').textContent)) fail('energy choice not shown');
    click('[data-act=px-wbk-hide]'); if (/Welcome back</.test(w.document.getElementById('app').innerHTML)) fail('welcome back did not hide');
    const ics = w.eval('planICS(19)'); if (!/BEGIN:VCALENDAR/.test(ics) || !/DTSTART:\d{8}T190000/.test(ics) || !/CompTIA Linux\+ exam/.test(ics)) fail('calendar file is wrong');
    w.eval("go('studyroom')"); click('[data-act=px-roomgo]'); if (!w.eval('ROOM.on')) fail('study room did not start'); click('[data-act=px-roomstop]');
    w.eval('S6().plan=null;P.streak.last=null');
    console.log(`  drills, evidence, Just one card, confidence and ${keys.length} option buttons checked`);
  } catch (e) { fail(e.message); }
  errs.forEach(e => fail(e)); w.close(); done('features');
}, 600);
