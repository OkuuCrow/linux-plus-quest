#!/usr/bin/env node
// Builds the single-file app from src/.
//   dist/web/index.html      -> web version (Google Fonts)
//   desktop/app/index.html   -> desktop version (bundled fonts, strict CSP)
// Usage: node scripts/build.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),src=f=>path.join(root,'src',f);
const META="<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Linux+ Quest</title>\n<meta name=\"claude:search\" content=\"An RPG-style study app for the CompTIA Linux+ XK0-006 exam with an illustrated overworld map, turn-based quiz battles against Linux monsters, dungeon labs in a simulated terminal, treasure chests and an animated party of characters. Learners earn XP and badges across a five-region quest map, read short plain-language lessons, answer quizzes, fight region boss quizzes, take a weighted practice exam, flip command cards and complete hands-on labs in a simulated Linux terminal. Calm, low-pressure design with a friendly robot guide. Also called a Linux+ trainer or Linux certification practice game.\">";
const JS_ORDER=["10_lessons_a.js", "11_lessons_b.js", "14_lessons_c.js", "15_lessons_d.js", "17_ent.js", "12_q_a.js", "13_q_b.js", "16_q_c.js", "18_q_ent.js", "20_engine_a.js", "21_engine_b.js", "22_engine_c.js", "23_engine_d.js", "24_engine_e.js", "25_engine_f.js", "26_engine_g.js", "27_engine_ent.js", "30_labs_a.js", "31_labs_b.js", "32_labs_c.js", "33_labs_d.js", "34_labs_ent.js", "49_chars.js", "48_sprites.js", "50_state.js", "51_views_a.js", "52_views_b.js", "53_views_c.js", "55_items.js", "48b_art.js", "48c_map.js", "49c_atlas.js", "56_meta.js", "57_meta_views.js", "54_events.js"];
const CSS_ORDER=["40_rpg_base.css", "41_rpg_ui.css", "42_rpg_screens.css", "46_rpg_art.css"];
const WEB_FONTS="<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin><link href=\"https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Pixelify+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap\" rel=\"stylesheet\">";
const FF=(fam,w,file)=>`@font-face{font-family:"${fam}";font-weight:${w};src:url(fonts/${file}.woff2) format("woff2")}`;
const DESK_FONTS=`<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self' data:"><style>`+
 [FF('Atkinson Hyperlegible',400,'atk-400'),FF('Atkinson Hyperlegible',700,'atk-700'),FF('Pixelify Sans','400 500','pix-400'),FF('Pixelify Sans',600,'pix-600'),FF('Pixelify Sans',700,'pix-700'),FF('JetBrains Mono',400,'jb-400'),FF('JetBrains Mono',700,'jb-700')].join('\n')+'</style>';
const JS=JS_ORDER.map(f=>fs.readFileSync(src(f),'utf8').split('\n').filter(l=>!l.startsWith('if(typeof module')).join('\n')+'\n').join('\n');
const CSS=CSS_ORDER.map(f=>fs.readFileSync(src(f),'utf8')).join('\n');
const BODY=fs.readFileSync(src('45_body.html'),'utf8');
const page=head=>'<!DOCTYPE html><html lang="en"><head>\n'+META+'\n'+head+'\n<style>'+CSS+'</style></head>\n'+BODY+'\n<script>'+JS+'</script></body></html>\n';
const out=(p,h)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,page(h));console.log(p.replace(root+path.sep,''),fs.statSync(p).size,'bytes')};
out(path.join(root,'dist','web','index.html'),WEB_FONTS);
out(path.join(root,'desktop','app','index.html'),DESK_FONTS);
