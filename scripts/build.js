#!/usr/bin/env node
// Builds the single-file app from src/.
//   dist/web/index.html     web version (fonts from Google Fonts)
//   desktop/app/index.html  desktop version (bundled fonts, strict CSP, fully offline)
// Three.js (vendor/three.min.js, MIT) is inlined ahead of the app script.
// Usage: node scripts/build.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(root,'src',f),'utf8');
const {JS_ORDER,CSS_ORDER}=require('./order');
const FONTS=[['Cinzel',400,'cinzel-400','cinzel/files/cinzel-latin-400-normal'],['Cinzel',600,'cinzel-600','cinzel/files/cinzel-latin-600-normal'],['Cinzel',700,'cinzel-700','cinzel/files/cinzel-latin-700-normal'],
 ['Alegreya',400,'ale-400','alegreya/files/alegreya-latin-400-normal'],['Alegreya',500,'ale-500','alegreya/files/alegreya-latin-500-normal'],['Alegreya',700,'ale-700','alegreya/files/alegreya-latin-700-normal'],['Alegreya','400i','ale-400i','alegreya/files/alegreya-latin-400-italic'],
 ['Alegreya SC',500,'alesc-500','alegreya-sc/files/alegreya-sc-latin-500-normal'],['Alegreya SC',700,'alesc-700','alegreya-sc/files/alegreya-sc-latin-700-normal'],
 ['Atkinson Hyperlegible',400,'atk-400','atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal'],['Atkinson Hyperlegible',700,'atk-700','atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal'],
 ['Pixelify Sans','400 500','pix-400','pixelify-sans/files/pixelify-sans-latin-400-normal'],['Pixelify Sans',600,'pix-600','pixelify-sans/files/pixelify-sans-latin-600-normal'],
 ['JetBrains Mono',400,'jb-400','jetbrains-mono/files/jetbrains-mono-latin-400-normal'],['JetBrains Mono',700,'jb-700','jetbrains-mono/files/jetbrains-mono-latin-700-normal'],
 ['OpenDyslexic',400,'odf-400','opendyslexic/files/opendyslexic-latin-400-normal'],['OpenDyslexic',700,'odf-700','opendyslexic/files/opendyslexic-latin-700-normal'],
 ['Press Start 2P',400,'p2p-400','press-start-2p/files/press-start-2p-latin-400-normal'],['DotGothic16',400,'dg-400','dotgothic16/files/dotgothic16-latin-400-normal'],['VT323',400,'vt-400','vt323/files/vt323-latin-400-normal'],['Silkscreen',400,'sk-400','silkscreen/files/silkscreen-latin-400-normal']];
const WEB='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,500;0,700;1,400&family=Alegreya+SC:wght@500;700&family=Atkinson+Hyperlegible:wght@400;700&family=Cinzel:wght@400;600;700&family=JetBrains+Mono:wght@400;700&family=Pixelify+Sans:wght@400;500;600&display=swap" rel="stylesheet">';
// OpenDyslexic is not on Google Fonts, so the web build carries it inline (about 38 KB).
const ODF=[400,700].map(w=>`@font-face{font-family:"OpenDyslexic";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root,'vendor','fonts',`odf-${w}.woff2`)).toString('base64')}) format("woff2")}`).join('');
// 8.1: the retro pixel fonts are small, so the web build carries them inline too (works offline and inside sandboxed previews).
const RETRO=[['Press Start 2P','p2p-400'],['DotGothic16','dg-400'],['VT323','vt-400'],['Silkscreen','sk-400']].map(([f,n])=>`@font-face{font-family:"${f}";font-weight:400;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root,'vendor','fonts',n+'.woff2')).toString('base64')}) format("woff2")}`).join('');
const WEBF=WEB+`<style>${ODF}${RETRO}</style>`;
const META=rd('meta.html');
const VENDOR=fs.readFileSync(path.join(root,'vendor','three.min.js'),'utf8');
const JS=JS_ORDER.map(f=>rd(f).split('\n').filter(l=>!l.startsWith('if(typeof module')).join('\n')).join('\n');
// Community question packs from packs/ ship inside the app (see packs/README.md).
const PACKS=fs.readdirSync(path.join(root,'packs')).filter(f=>f.endsWith('.lpq-pack.json')).sort().map(f=>{const j=JSON.parse(fs.readFileSync(path.join(root,'packs',f),'utf8'));return {id:j.id,by:j.by,about:j.about,obj:j.obj,t:j.pack.t,qs:j.pack.qs}});
const JS2=`const COMMUNITY_PACKS=${JSON.stringify(PACKS).replace(/</g,'\\u003c')};\n`+JS;
const CSS=CSS_ORDER.map(rd).join('\n');const BODY=rd('45_body.html');
const DESK=`<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; worker-src blob:; connect-src 'self'"><style>`+
 FONTS.map(([f,w,file])=>`@font-face{font-family:"${f}";${String(w).endsWith('i')?`font-style:italic;font-weight:${parseInt(w)}`:`font-weight:${w}`};font-display:swap;src:url(fonts/${file}.woff2) format("woff2")}`).join('')+'</style>';
const page=head=>`<!DOCTYPE html><html lang="en"><head>\n${META}\n${head}\n<style>${CSS}</style></head>\n${BODY}\n<script>${VENDOR}</script>\n<script>${JS2}</script></body></html>\n`;
const out=(p,h)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,page(h));console.log(path.relative(root,p),fs.statSync(p).size,'bytes')};
out(path.join(root,'dist','web','index.html'),WEBF);
out(path.join(root,'desktop','app','index.html'),DESK);
