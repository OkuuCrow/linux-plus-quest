#!/usr/bin/env node
// Runs every lab against the simulated terminal: for each step it checks the
// step is not already passing, runs the step's model answer, and checks it passes.
// Usage: node scripts/test-labs.js          (V=<labid> to print one lab's transcript)
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=f=>path.join(__dirname,'..','src',f);
const FILES=['10_lessons_a.js','11_lessons_b.js','14_lessons_c.js','15_lessons_d.js','17_ent.js','19_lessons_wilds.js',
 '20_engine_a.js','21_engine_b.js','22_engine_c.js','23_engine_d.js','24_engine_e.js','25_engine_f.js','26_engine_g.js','27_engine_ent.js',
 '30_labs_a.js','31_labs_b.js','32_labs_c.js','33_labs_d.js','34_labs_ent.js'];
let code=FILES.map(f=>fs.readFileSync(src(f),'utf8').split('\n').filter(l=>!l.startsWith('if(typeof module')).join('\n')).join('\n');
code+=`
let fails=0;for(const L of LABS){const s=newSys(L.setup);let bad=null;
  L.steps.forEach((st,i)=>{if(bad)return;if(st.ok(s)){bad=L.id+' step '+(i+1)+' already passes';return}
    const o=runLine(s,st.ans);if(V===L.id)console.log('$ '+st.ans+'\\n'+o);if(!st.ok(s))bad=L.id+' step '+(i+1)+' FAILS: '+st.ans+'\\n'+o});
  if(bad)fails++;console.log(bad?'FAIL '+bad:'ok   '+L.id)}
console.log(LABS.length+' labs, '+fails+' failing');exitCode=fails?1:0;`;
const ctx={console,V:process.env.V,exitCode:0};vm.createContext(ctx);vm.runInContext(code,ctx);process.exit(ctx.exitCode);
