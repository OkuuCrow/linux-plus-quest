#!/usr/bin/env node
// Builds the single-file app from src/.
//   dist/web/index.html     web version (fonts from Google Fonts)
//   desktop/app/index.html  desktop version (bundled fonts, strict CSP, fully offline)
// Three.js (vendor/three.min.js, MIT) is inlined ahead of the app script.
// Usage: node scripts/build.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(root,'src',f),'utf8');
const JS_ORDER=['10_lessons_a.js','11_lessons_b.js','14_lessons_c.js','15_lessons_d.js','17_ent.js','19_lessons_wilds.js','12_q_a.js','13_q_b.js','16_q_c.js','18_q_ent.js','19b_q_wilds.js','19c_plus_data.js','19d_deep_1.js','19e_deep_2.js','19f_deep_3.js','19g_deep_4.js','19h_deep_5.js','19i_obj_lessons.js','19j_why.js','19k_q_obj.js','19l_more_a.js','19l_more_b.js','19m_q_more.js','19n_wilds_a.js','19n_wilds_b.js','19o_q_wilds.js','20_engine_a.js','21_engine_b.js','22_engine_c.js','23_engine_d.js','24_engine_e.js','25_engine_f.js','26_engine_g.js','27_engine_ent.js','28_engine_plus.js','30_labs_a.js','31_labs_b.js','32_labs_c.js','33_labs_d.js','34_labs_ent.js','35_labs_plus.js','49_chars.js','48_sprites.js','50_state.js','51_views_a.js','52_views_b.js','53_views_c.js','55_items.js','48b_art.js','48c_map.js','49c_atlas.js','56_meta.js','57_meta_views.js','59_icons.js','58_c3d_core.js','58b_c3d_crew.js','58c_c3d_mon.js','58d_c3d_detail.js','58e_c3d_moves.js','64_arcade.js','66_plus.js','67_scene3d.js','68a_six_data.js','68_six.js','69_deep.js','54_events.js'];
const CSS_ORDER=['60_base.css','61_ui.css','62_screens.css','63_art.css','64_arcade.css','65_detail.css','66_plus.css','67_six.css','69_deep.css'];
const FONTS=[['Cinzel',400,'cinzel-400','cinzel/files/cinzel-latin-400-normal'],['Cinzel',600,'cinzel-600','cinzel/files/cinzel-latin-600-normal'],['Cinzel',700,'cinzel-700','cinzel/files/cinzel-latin-700-normal'],
 ['Alegreya',400,'ale-400','alegreya/files/alegreya-latin-400-normal'],['Alegreya',500,'ale-500','alegreya/files/alegreya-latin-500-normal'],['Alegreya',700,'ale-700','alegreya/files/alegreya-latin-700-normal'],['Alegreya','400i','ale-400i','alegreya/files/alegreya-latin-400-italic'],
 ['Alegreya SC',500,'alesc-500','alegreya-sc/files/alegreya-sc-latin-500-normal'],['Alegreya SC',700,'alesc-700','alegreya-sc/files/alegreya-sc-latin-700-normal'],
 ['Atkinson Hyperlegible',400,'atk-400','atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal'],['Atkinson Hyperlegible',700,'atk-700','atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal'],
 ['Pixelify Sans','400 500','pix-400','pixelify-sans/files/pixelify-sans-latin-400-normal'],['Pixelify Sans',600,'pix-600','pixelify-sans/files/pixelify-sans-latin-600-normal'],
 ['JetBrains Mono',400,'jb-400','jetbrains-mono/files/jetbrains-mono-latin-400-normal'],['JetBrains Mono',700,'jb-700','jetbrains-mono/files/jetbrains-mono-latin-700-normal']];
const WEB='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,500;0,700;1,400&family=Alegreya+SC:wght@500;700&family=Atkinson+Hyperlegible:wght@400;700&family=Cinzel:wght@400;600;700&family=JetBrains+Mono:wght@400;700&family=Pixelify+Sans:wght@400;500;600&display=swap" rel="stylesheet">';
const META=rd('meta.html');
const VENDOR=fs.readFileSync(path.join(root,'vendor','three.min.js'),'utf8');
const JS=JS_ORDER.map(f=>rd(f).split('\n').filter(l=>!l.startsWith('if(typeof module')).join('\n')).join('\n');
const CSS=CSS_ORDER.map(rd).join('\n');const BODY=rd('45_body.html');
const DESK=`<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:"><style>`+
 FONTS.map(([f,w,file])=>`@font-face{font-family:"${f}";${String(w).endsWith('i')?`font-style:italic;font-weight:${parseInt(w)}`:`font-weight:${w}`};font-display:swap;src:url(fonts/${file}.woff2) format("woff2")}`).join('')+'</style>';
const page=head=>`<!DOCTYPE html><html lang="en"><head>\n${META}\n${head}\n<style>${CSS}</style></head>\n${BODY}\n<script>${VENDOR}</script>\n<script>${JS}</script></body></html>\n`;
const out=(p,h)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,page(h));console.log(path.relative(root,p),fs.statSync(p).size,'bytes')};
out(path.join(root,'dist','web','index.html'),WEB);
out(path.join(root,'desktop','app','index.html'),DESK);
