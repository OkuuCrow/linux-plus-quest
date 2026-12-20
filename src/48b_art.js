/* ---- Monsters: one per region. viewBox 0 0 120 120 ---- */
const MON={
1:{n:'Bad Sector Golem',hp:'stone',svg:`<g class="mb"><path class="k" d="M24 104l6-56q2-12 14-14l32-2q14 0 16 14l6 58z" fill="#8f939e"/><path d="M40 50l8 10-4 8M78 44l-6 12 8 6" stroke="#5d606a" stroke-width="3" fill="none"/>
<circle class="k" cx="60" cy="80" r="15" fill="#c9ced8"/><circle cx="60" cy="80" r="5" fill="#5d606a"/><path d="M60 65v8" stroke="#ff4d5e" stroke-width="3"/>
<g class="meye"><rect x="42" y="38" width="12" height="8" rx="2" fill="#ff4d5e"/><rect x="66" y="38" width="12" height="8" rx="2" fill="#ff4d5e"/></g><path class="k" d="M14 70l10-10 4 22zM106 70l-10-10-4 22z" fill="#8f939e"/></g>`},
2:{n:'Zombie Process',svg:`<g class="mb"><path class="k" d="M26 104V56q0-34 34-34t34 34v48l-9-8-8 8-8-8-9 8-8-8-8 8-9-8z" fill="#c7e6c9"/><path d="M40 72l8 3M44 69l-1 9M76 66l6 6M79 66l-4 8" stroke="#6a8f6c" stroke-width="2.5"/>
<g class="meye"><circle cx="48" cy="54" r="7" fill="#1b1a24"/><circle cx="72" cy="54" r="7" fill="#1b1a24"/><circle cx="50" cy="52" r="2" fill="#bfffc4"/><circle cx="74" cy="52" r="2" fill="#bfffc4"/></g><path d="M50 82q10-6 20 0" stroke="#1b1a24" stroke-width="3" fill="none"/>
<text x="92" y="26" font-family="Pixelify Sans,monospace" font-weight="700" font-size="16" fill="#6a8f6c" class="zz">Z</text><text x="102" y="14" font-family="Pixelify Sans,monospace" font-weight="700" font-size="11" fill="#6a8f6c" class="zz">z</text></g>`},
3:{n:'Brute Force Imp',svg:`<g class="mb"><path class="k" d="M40 34l-6-20 16 12M80 34l6-20-16 12" fill="#8b1e2d"/><path class="k" d="M30 70q0-38 30-38t30 38q0 30-30 30T30 70z" fill="#d23a4a"/>
<g class="meye"><path d="M42 58l12 4-12 4z" fill="#ffd34d"/><path d="M78 58l-12 4 12 4z" fill="#ffd34d"/></g><path class="k" d="M48 80q12 8 24 0l-4 6h-16z" fill="#fff"/>
<path class="k" d="M88 76q16 6 18 22" fill="none"/><circle cx="106" cy="102" r="7" fill="none" stroke="#1b1a24" stroke-width="5"/><circle cx="106" cy="102" r="7" fill="none" stroke="#f0b000" stroke-width="2.5"/><path d="M100 108l-6 6m10-3l-3 8m8-8l2 8" stroke="#f0b000" stroke-width="3" stroke-linecap="round"/>
<path class="k" d="M44 98l-4 12h10zM76 98l4 12h-10z" fill="#8b1e2d"/></g>`},
4:{n:'Fork Bomb',svg:`<g class="mb"><circle class="k" cx="58" cy="68" r="36" fill="#2b2a33"/><path d="M38 50q8-12 22-14" stroke="#6b6a78" stroke-width="5" fill="none" stroke-linecap="round"/>
<rect class="k" x="70" y="24" width="14" height="12" rx="2" fill="#6b6a78" transform="rotate(30 77 30)"/><path class="k" d="M82 26q10-14 22-8" fill="none"/><g class="spark"><circle cx="104" cy="18" r="6" fill="#ffd34d"/><path d="M104 8v-4M112 12l3-3M114 20h4M96 12l-3-3" stroke="#ff9a3c" stroke-width="3" stroke-linecap="round"/></g>
<g class="meye"><path d="M40 62l12 4M76 62l-12 4" stroke="#ff4d5e" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="70" r="4" fill="#ff4d5e"/><circle cx="70" cy="70" r="4" fill="#ff4d5e"/></g><path d="M48 84q10 6 20 0" stroke="#ff4d5e" stroke-width="3" fill="none"/>
<path d="M22 74l-12-10M10 64l-3-7M10 64l-6-2M10 64l-4 6M96 80l12 6M108 86l6-4M108 86l6 3M108 86l2 6" stroke="#b9bfcc" stroke-width="3.5" stroke-linecap="round"/></g>`},
5:{n:'Segfault Slime',svg:`<g class="mb"><path class="k" d="M14 104q-2-24 16-42q14-22 30-22t30 22q18 18 16 42z" fill="#e0479e"/><path d="M34 60q8-14 20-16" stroke="#ff9fd0" stroke-width="5" fill="none" stroke-linecap="round"/>
<path class="k" d="M22 104q0 8 6 8t6-8M84 104q0 10 7 10t7-10" fill="#e0479e"/><g class="meye"><circle cx="46" cy="72" r="8" fill="#fff" class="k"/><circle cx="74" cy="72" r="8" fill="#fff" class="k"/><circle cx="48" cy="74" r="3.5" fill="#1b1a24"/><circle cx="72" cy="74" r="3.5" fill="#1b1a24"/></g>
<path d="M52 90q8 5 16 0" stroke="#1b1a24" stroke-width="3" fill="none"/><text x="34" y="30" font-family="JetBrains Mono,monospace" font-weight="700" font-size="11" fill="#e0479e" class="zz">0x0</text></g>`},
6:{n:'Memory Leak',svg:`<g class="mb"><ellipse class="k" cx="60" cy="106" rx="40" ry="8" fill="#6fb6ff"/><path class="k" d="M60 14q30 40 30 60a30 30 0 0 1-60 0q0-20 30-60z" fill="#8fc7ff"/><path d="M48 50q-6 12-6 24" stroke="#d6ecff" stroke-width="5" fill="none" stroke-linecap="round"/>
<g class="meye"><circle cx="50" cy="74" r="5" fill="#1b1a24"/><circle cx="70" cy="74" r="5" fill="#1b1a24"/></g><path d="M52 88q8-5 16 0" stroke="#1b1a24" stroke-width="3" fill="none"/>
<g transform="rotate(-20 98 70)"><rect class="k" x="86" y="62" width="26" height="12" rx="2" fill="#1f8a4c"/><path d="M90 74v4M96 74v4M102 74v4M108 74v4" stroke="#f0b000" stroke-width="2.5"/></g><circle class="drip" cx="40" cy="104" r="3" fill="#8fc7ff"/></g>`}};
function mon(d,state='idle',sz=150){return `<svg class="mon ${state}" width="${sz}" height="${sz}" viewBox="0 0 120 120" role="img" aria-label="${MON[d].n}"><ellipse cx="60" cy="114" rx="34" ry="5" fill="rgba(0,0,0,.25)"/><g class="mw" style="transform-origin:60px 112px">${MON[d].svg}</g></svg>`}
/* ---- Treasure chest. viewBox 0 0 120 110 ---- */
function chest(r=1,open=false,sz=120){const gem=RAR[r].c;const band=r>=4?'#d9b45a':r>=3?'#b8a06a':'#8d8a84',bandHi=r>=4?'#f6e2a0':'#c9c4ba';return `<svg class="chest r${r} ${open?'open':''}" width="${sz}" height="${Math.round(sz*110/120)}" viewBox="0 0 120 110" aria-hidden="true">
<defs><linearGradient id="cw${r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5030"/><stop offset="1" stop-color="#4a2e18"/></linearGradient></defs>
<g class="rays" style="transform-origin:60px 56px">${[0,30,60,90,120,150].map(a=>`<path d="M60 56L50 -40h20z" fill="${gem}" opacity=".3" transform="rotate(${a} 60 56)"/><path d="M60 56L50 -40h20z" fill="${gem}" opacity=".3" transform="rotate(${a+180} 60 56)"/>`).join('')}</g>
<ellipse cx="60" cy="102" rx="48" ry="5" fill="rgba(0,0,0,.35)"/>
<rect class="k" x="14" y="52" width="92" height="48" fill="url(#cw${r})"/><path d="M14 64h92M14 76h92M14 88h92" stroke="#3a2212" stroke-width="1.4" opacity=".7"/>
<rect class="k" x="26" y="52" width="9" height="48" fill="${band}"/><rect class="k" x="85" y="52" width="9" height="48" fill="${band}"/><path d="M27 54v44M86 54v44" stroke="${bandHi}" stroke-width="1.5" opacity=".6"/>
<path class="k" d="M14 52h10v10H14zM96 52h10v10H96zM14 90h10v10H14zM96 90h10v10H96z" fill="#4a4643"/>
<g class="lid" style="transform-origin:60px 52px"><path class="k" d="M14 52V40q0-22 46-22t46 22v12z" fill="url(#cw${r})"/><path d="M18 34q42-18 84 0" stroke="#3a2212" stroke-width="1.4" fill="none" opacity=".7"/>
<path class="k" d="M26 52V24q4-3 9-4v32zM85 20q5 1 9 4v28h-9z" fill="${band}"/></g>
<path class="k" d="M49 42h22v22q-11 6-22 0z" fill="${band}"/><circle cx="60" cy="50" r="4" fill="${gem}" stroke="#24160c" stroke-width="1.2"/><path d="M58.6 54h2.8l1 6h-4.8z" fill="#24160c"/></svg>`}
