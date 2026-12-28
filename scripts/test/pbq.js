#!/usr/bin/env node
// Plays every hands-on task in the built app: each part must fail in its starting state (where that is
// meaningful) and pass when given the model answer. Also renders every part, before and after checking.
const C = require('./common');
const { fail, done } = C;
const { JSDOM } = C.req('jsdom');
const html = C.builtHtml('web').replace(/<link[^>]*>/g, '');
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://lpq.test/', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    w.HTMLCanvasElement.prototype.getContext = () => null; } });
const w = dom.window;
setTimeout(() => {
  const r = w.eval(`(()=>{const out=[];
    const model=(p,s)=>{if(p.k==='order')s.ord=p.s.map((_,i)=>i);else if(p.k==='match'||p.k==='pair')s.slot=p.pairs.map((_,i)=>i);
      else if(p.k==='fill')s.v=p.a.map(a=>a[0]);else if(p.k==='multi')s.pick=p.a.slice();
      else if(p.k==='fix'){for(const f of p.fix)s.lines[f.line]=f.del?'':f.show}else if(p.k==='build')s.v=p.fields.map(f=>f.right)};
    for(const T of PBQS){T.parts.forEach((p,i)=>{const id=T.id+' part '+(i+1);
      try{let s=pbqInit(p);
        if(p.k==='fix'||p.k==='build'||p.k==='fill'||p.k==='multi'){if(pbqGrade(p,s))out.push(id+': passes with no work done')}
        pbqStartFor(T,i);vPbq();
        s=pbqInit(p);model(p,s);if(!pbqGrade(p,s))out.push(id+': the model answer does not pass');
        if(p.k==='fix'){const s2=pbqInit(p);model(p,s2);const j=s2.lines.findIndex((l,k)=>!p.fix.some(f=>f.line===k));if(j>=0){s2.lines[j]+=' x';if(pbqGrade(p,s2))out.push(id+': breaking a good line still passes')}}
        V.pbq.st[i]=s;s.done=true;s.ok=true;vPbq();
      }catch(e){out.push(id+': '+e.message)}})}
    return out})()`);
  r.forEach(m => fail(m));
  console.log(`  ${w.eval('PBQS.length')} tasks, ${w.eval('PBQS.reduce((n,t)=>n+t.parts.length,0)')} parts played`);
  w.close(); done('pbq');
}, 600);
