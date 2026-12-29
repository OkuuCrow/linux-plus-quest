#!/usr/bin/env node
// Checks the community question packs in packs/.
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'..','..','packs');const OBJ=/^[1-5]\.[1-6]$|^rhcsa$/;let bad=0,n=0;const seen=new Set();
const fail=(f,m)=>{bad++;console.log(`  FAIL ${f}: ${m}`)};
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort()){let j;try{j=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'))}catch(e){fail(f,'not valid JSON');continue}
  if(!f.endsWith('.lpq-pack.json'))fail(f,'file name must end in .lpq-pack.json');
  if(j.app!=='linux-plus-quest-pack')fail(f,'app must be linux-plus-quest-pack');
  if(!/^[a-z0-9-]+$/.test(j.id||'')||f!==j.id+'.lpq-pack.json')fail(f,'id must match the file name');
  if(seen.has(j.id))fail(f,'duplicate id');seen.add(j.id);
  for(const k of ['by','about'])if(typeof j[k]!=='string'||!j[k].trim())fail(f,`missing ${k}`);
  if(!OBJ.test(j.obj||''))fail(f,'obj must be an objective like 2.6, or rhcsa');
  const p=j.pack||{};if(typeof p.t!=='string'||!p.t.trim()||p.t.length>80)fail(f,'pack.t (title) missing or over 80 characters');
  const qs=Array.isArray(p.qs)?p.qs:[];if(qs.length<8||qs.length>100)fail(f,`needs 8 to 100 questions, has ${qs.length}`);
  const qset=new Set();qs.forEach((q,i)=>{const w=`question ${i+1}`;if(typeof q.q!=='string'||!q.q.trim()||q.q.length>400)fail(f,`${w}: text missing or too long`);if(qset.has(q.q))fail(f,`${w}: duplicate question`);qset.add(q.q);
    if(!Array.isArray(q.o)||q.o.length<2||q.o.length>4)fail(f,`${w}: needs 2 to 4 options`);else{if(new Set(q.o).size!==q.o.length)fail(f,`${w}: duplicate options`);if(q.o.some(o=>typeof o!=='string'||!o.trim()||o.length>200))fail(f,`${w}: empty or long option`)}
    if(typeof q.e!=='string'||!q.e.trim())fail(f,`${w}: needs an explanation (e)`);n++})}
console.log(bad?`FAILED packs (${bad} problem${bad===1?'':'s'})`:`passed packs (${seen.size} packs, ${n} questions)`);process.exit(bad?1:0);
