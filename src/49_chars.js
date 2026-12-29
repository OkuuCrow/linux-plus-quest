/* ---- The crew: one original character per region, plus Pip the guide ---- */
const CREW={
 0:{name:'Pip',role:'your guide',hello:'Hi! I keep track of your quests.'},
 1:{name:'Ore',role:'mountain goat miner',hello:'I dig down to the hardware. Boots, disks, kernels: that is my mountain.'},
 2:{name:'Marlo',role:'harbor master otter',hello:'I run the harbor: services coming and going, and who is allowed on which boat.'},
 3:{name:'Bastion',role:'hedgehog gate guard',hello:'Nobody gets through my gate without the right keys and permissions.'},
 4:{name:'Octavia',role:'octopus engineer',hello:'Eight arms, zero repeated chores. If you do it twice, we script it.'},
 5:{name:'Vesper',role:'fox detective',hello:'Every broken system leaves clues. We read the logs and follow them.'},
 6:{name:'Rook',role:'raccoon tinkerer',hello:'Not on the exam, but you will use it every day. I collect the good stuff.'}};
const LINES={
 0:['Small steps add up. One question counts.','Did you know you can press 1 to 4 to answer?','Treasure chests hold lore cards. Each one teaches you a real fact.'],
 1:['Fun fact: I name every disk I meet. sda is my favorite.','Mount first, then celebrate.','The best view in the mountains is from /.'],
 2:['Every ship in my harbor has a port number.','enable means the boat sails again after a storm.','I check the crew list in /etc/passwd every morning.'],
 3:['I keep my private keys at 600. Always.','A good guard says no first and yes on purpose.','SELinux and I have an understanding.'],
 4:['If I do it twice, I write a script. If thrice, I write a cron job.','YAML spaces only. I learned that the hard way.','My arms are all named after git branches.'],
 5:['First the logs. Then the theory.','Change one thing, test, repeat. That is the whole secret.','Disk full? Look for the file someone forgot about.'],
 6:['I keep my best tricks in my tail. And in ~/.bashrc.','Ctrl+R has saved me a thousand keystrokes.','A homelab is a playground where mistakes are free.']};
function eyes(a,b,y,m){if(m==='happy')return `<path class="k" d="M${a-5} ${y+1}q5-7 10 0M${b-5} ${y+1}q5-7 10 0" fill="none"/>`;
  const br=m==='boss'?`<path class="k" d="M${a-7} ${y-10}l11 4M${b+7} ${y-10}l-11 4" fill="none"/>`:m==='think'?`<path class="k" d="M${b-6} ${y-10}q6-4 12 0" fill="none"/>`:'';
  const dx=m==='think'?2:0,dy=m==='think'?-2:0;
  return br+`<g class="eyes"><circle cx="${a}" cy="${y}" r="5" fill="#1b1a24"/><circle cx="${b}" cy="${y}" r="5" fill="#1b1a24"/><circle cx="${a+1.6+dx}" cy="${y-1.6+dy}" r="1.7" fill="#fff"/><circle cx="${b+1.6+dx}" cy="${y-1.6+dy}" r="1.7" fill="#fff"/></g>`}
function mouth(x,y,m){return m==='happy'?`<path class="k" d="M${x-7} ${y}q7 8 14 0z" fill="#7a2b34"/>`:m==='think'?`<path class="k" d="M${x-5} ${y+1}h8" fill="none"/>`:m==='boss'?`<path class="k" d="M${x-7} ${y+3}q7-6 14 0" fill="none"/>`:`<path class="k" d="M${x-5} ${y}q5 4 10 0" fill="none"/>`}
const ART={
0:m=>`<g class="bod"><path class="k" d="M60 8v12" fill="none"/><circle class="k" cx="60" cy="8" r="5" fill="#f0b000"/>
<rect class="k" x="20" y="20" width="80" height="70" rx="20" fill="#2a2f45"/><rect x="30" y="31" width="60" height="44" rx="11" fill="#bdf2dd"/>
<path class="k" d="M38 46l7 5-7 5" fill="none" style="stroke:#14715a"/>${m==='happy'?'<path class="k" d="M62 48q7-7 14 0" fill="none" style="stroke:#14715a"/>':'<rect x="62" y="42" width="13" height="12" rx="3" fill="#14715a" class="eyes"/>'}
<path class="k" d="M48 64q12 ${m==='think'?0:7} 24 0" fill="none" style="stroke:#14715a"/>
<rect class="k" x="34" y="90" width="14" height="14" rx="4" fill="#4fc3cc"/><rect class="k" x="72" y="90" width="14" height="14" rx="4" fill="#4fc3cc"/><circle cx="92" cy="28" r="3" fill="#ff6b6b"/></g>`,
1:m=>`<g class="bod"><path class="k" d="M106 120q-46-34-92 0z" fill="#3a8f4d"/>
<path class="k" d="M44 42C30 24 16 28 14 44c7-7 15-5 22 8z" fill="#8a5a3b"/><path class="k" d="M76 42c14-18 28-14 30 2-7-7-15-5-22 8z" fill="#8a5a3b"/>
<ellipse class="k" cx="27" cy="64" rx="13" ry="6" transform="rotate(-18 27 64)" fill="#ece5d6"/><ellipse class="k" cx="93" cy="64" rx="13" ry="6" transform="rotate(18 93 64)" fill="#ece5d6"/>
<path class="k" d="M50 100l10 16 10-16z" fill="#ece5d6"/><ellipse class="k" cx="60" cy="70" rx="27" ry="31" fill="#f8f4ea"/>
<ellipse class="k" cx="60" cy="88" rx="15" ry="10" fill="#eadfcb"/><circle cx="55" cy="86" r="1.8" fill="#1b1a24"/><circle cx="65" cy="86" r="1.8" fill="#1b1a24"/>
<path class="k" d="M30 50Q60 8 90 50z" fill="#f2c230"/><rect class="k" x="24" y="47" width="72" height="8" rx="4" fill="#f2c230"/><circle class="k" cx="60" cy="33" r="6" fill="#fff6c8"/>
${eyes(49,71,68,m)}${mouth(60,94,m)}</g>`,
2:m=>`<g class="bod"><path class="k" d="M104 120q-44-30-88 0z" fill="#2f63c8"/><path d="M28 113q32-20 64 0" stroke="#fff" stroke-width="4" fill="none"/>
<circle class="k" cx="33" cy="52" r="9" fill="#8b5a36"/><circle class="k" cx="87" cy="52" r="9" fill="#8b5a36"/>
<ellipse class="k" cx="60" cy="72" rx="32" ry="29" fill="#a86b40"/><ellipse class="k" cx="60" cy="86" rx="18" ry="13" fill="#f2dfc4"/>
<ellipse cx="60" cy="79" rx="6" ry="4" fill="#1b1a24"/><path class="k" d="M44 88l-16-3M44 92l-15 3M76 88l16-3M76 92l15 3" fill="none" style="stroke-width:2"/>
<path class="k" d="M28 44Q60 6 92 44z" fill="#fbfbf7"/><rect class="k" x="30" y="40" width="60" height="11" rx="4" fill="#2f63c8"/><circle class="k" cx="60" cy="45.5" r="4" fill="#f0b000" style="stroke-width:2"/>
<path class="k" d="M36 52q24 8 48 0" fill="none"/>${eyes(48,72,67,m)}${mouth(60,93,m)}</g>`,
3:m=>`<g class="bod"><path class="k" d="M104 120q-44-28-88 0z" fill="#c8323f"/>
<path class="k" d="M22 76L10 62l14-5-7-15 16 1-1-16 14 7 5-16 9 13 9-13 5 16 14-7-1 16 16-1-7 15 14 5-12 14z" fill="#5a4636"/>
<ellipse class="k" cx="60" cy="76" rx="31" ry="27" fill="#f3dcb8"/><circle cx="40" cy="84" r="5" fill="#f2a5a0"/><circle cx="80" cy="84" r="5" fill="#f2a5a0"/>
<circle cx="60" cy="83" r="5" fill="#1b1a24"/><path class="k" d="M47 101h26v6q0 9-13 13-13-4-13-13z" fill="#e8e4dc"/><path d="M60 102v16M51 109h18" stroke="#c8323f" stroke-width="3.5"/>
${eyes(48,72,72,m)}${mouth(60,92,m)}</g>`,
4:m=>`<g class="bod"><path class="k" d="M34 84c-6 14-18 18-22 30 10 2 18-6 24-16M50 88c-2 12-6 20-2 28 8-2 8-14 10-24M70 88c2 12 6 20 2 28-8-2-8-14-10-24M86 84c6 14 18 18 22 30-10 2-18-6-24-16" fill="#8b5cd6"/>
<path class="k" d="M98 92l12-12m-4-6 8 8-6 2-4-4z" fill="#b9bfcc"/>
<path class="k" d="M26 84Q20 22 60 18q40 4 34 66z" fill="#9b6ae0"/><circle cx="40" cy="34" r="4" fill="#b896ee"/><circle cx="78" cy="30" r="5" fill="#b896ee"/><circle cx="84" cy="70" r="3.5" fill="#b896ee"/>
<rect class="k" x="27" y="38" width="66" height="7" rx="3" fill="#3b2a5a"/><circle class="k" cx="47" cy="41" r="9" fill="#c4ecff"/><circle class="k" cx="73" cy="41" r="9" fill="#c4ecff"/>
${eyes(49,71,64,m)}${mouth(60,76,m)}</g>`,
5:m=>`<g class="bod"><path class="k" d="M104 120q-44-28-88 0z" fill="#c99000"/><path class="k" d="M52 106l8 14 8-14z" fill="#fff4e6"/>
<path class="k" d="M28 56l6-38 20 22zM92 56l-6-38-20 22z" fill="#e8742c"/><path d="M33 44l3-18 10 12zM87 44l-3-18-10 12z" fill="#fbe0c8"/>
<path class="k" d="M24 56Q60 34 96 56q4 26-36 46Q20 82 24 56z" fill="#e8742c"/><path d="M27 62q4 18 22 24l-5-14zM93 62q-4 18-22 24l5-14z" fill="#fff4e6"/><ellipse class="k" cx="60" cy="86" rx="15" ry="11" fill="#fff4e6"/>
<ellipse cx="60" cy="81" rx="5" ry="3.6" fill="#1b1a24"/><path class="k" d="M34 46Q60 16 86 46z" fill="#c99000"/><path d="M44 38l32 0M40 44h40M52 28v16M68 28v16" stroke="#8a6200" stroke-width="2"/>
<path class="k" d="M30 46h60" fill="none"/><circle class="k" cx="96" cy="98" r="11" fill="#dff3ff"/><path class="k" d="M104 106l10 10" fill="none" style="stroke-width:6"/>
${eyes(47,73,64,m)}${mouth(60,90,m)}</g>`,
6:m=>`<g class="bod"><path class="k" d="M104 120q-44-28-88 0z" fill="#0f8b8d"/><path d="M42 109l18 9 18-9" stroke="#fff" stroke-width="3" fill="none"/>
<circle class="k" cx="31" cy="44" r="12" fill="#7c7f8c"/><circle cx="31" cy="44" r="5.5" fill="#e3ddd2"/><circle class="k" cx="89" cy="44" r="12" fill="#7c7f8c"/><circle cx="89" cy="44" r="5.5" fill="#e3ddd2"/>
<ellipse class="k" cx="60" cy="74" rx="35" ry="30" fill="#a3a6b4"/><path d="M54 45h12l-3 16h-6z" fill="#5f6272"/>
<path class="k" d="M25 72q8-16 25-10q10 4 20 0q17-6 25 10q-7 11-22 7q-13-5-26 0q-15 4-22-7z" fill="#3a3c48"/>
<ellipse cx="47" cy="70" rx="8.5" ry="8" fill="#fff"/><ellipse cx="73" cy="70" rx="8.5" ry="8" fill="#fff"/>
<ellipse class="k" cx="60" cy="91" rx="16" ry="10" fill="#f2efe9"/><ellipse cx="60" cy="85" rx="5" ry="3.6" fill="#1b1a24"/>
${eyes(47,73,70,m)}${mouth(60,95,m)}</g>`};
/* wearables: hats sit on the head top, face items on the eyes */
const HEAD={0:[60,21,1],1:[60,31,.9],2:[60,17,.95],3:[60,25,.95],4:[60,20,1],5:[60,27,.85],6:[60,45,1]};
const FACE={0:[56,48,.9],1:[60,68,1],2:[60,67,1],3:[60,72,1],4:[60,64,1],5:[60,64,1],6:[60,70,1]};
const WEAR={
 beanie:'<path class="k" d="M-24 0q0-30 24-30t24 30z" fill="#3f7fd0"/><rect class="k" x="-26" y="-7" width="52" height="9" rx="4" fill="#2a5aa0"/><circle class="k" cx="0" cy="-33" r="6" fill="#fff"/>',
 party:'<path class="k" d="M-16 0L0-40 16 0z" fill="#ff5c8a"/><path d="M-9-14l12 5M-5-27l8 3" stroke="#fff" stroke-width="3"/><circle class="k" cx="0" cy="-42" r="5" fill="#f0b000"/>',
 flower:'<g transform="translate(18,-6)"><circle class="k" cx="0" cy="-8" r="6" fill="#ff7eb6"/><circle class="k" cx="8" cy="0" r="6" fill="#ff7eb6"/><circle class="k" cx="0" cy="8" r="6" fill="#ff7eb6"/><circle class="k" cx="-8" cy="0" r="6" fill="#ff7eb6"/><circle class="k" cx="0" cy="0" r="5" fill="#f0b000"/></g>',
 bow:'<g transform="translate(18,-4)"><path class="k" d="M0 0l-16-10v20zM0 0l16-10v20z" fill="#ff5c8a"/><circle class="k" cx="0" cy="0" r="5" fill="#ff5c8a"/></g>',
 chef:'<rect class="k" x="-16" y="-14" width="32" height="14" fill="#fff"/><path class="k" d="M-18-14q-10-20 6-22q6-12 12-2q8-10 14 2q14 2 4 22z" fill="#fff"/>',
 tophat:'<rect class="k" x="-15" y="-38" width="30" height="35" rx="3" fill="#24232b"/><rect class="k" x="-27" y="-6" width="54" height="7" rx="3.5" fill="#24232b"/><rect x="-13" y="-15" width="26" height="6" fill="#d23a4a"/>',
 cowboy:'<path class="k" d="M-34-2q34 12 68 0q-8-8-16-7l-5-22q-13 6-26 0l-5 22q-8-1-16 7z" fill="#a8743c"/><path d="M-12-12h24" stroke="#6b4420" stroke-width="4"/>',
 propeller:'<path class="k" d="M-22 0q0-24 22-24t22 24z" fill="#f05a28"/><path class="k" d="M0-24v-8" fill="none"/><path class="k" d="M-20-34q20-9 20 2q0-11 20-2q-20 8-20-2q0 10-20 2z" fill="#3fb5e0"/>',
 headphones:'<path d="M-36 30q0-50 36-50t36 50" fill="none" stroke="#24232b" stroke-width="6"/><rect class="k" x="-44" y="20" width="15" height="25" rx="6" fill="#d23a4a"/><rect class="k" x="29" y="20" width="15" height="25" rx="6" fill="#d23a4a"/>',
 wizard:'<path class="k" d="M-15-4L6-52 15-4z" fill="#5a3fb0"/><rect class="k" x="-29" y="-7" width="58" height="8" rx="4" fill="#5a3fb0"/><path d="M2-30l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" fill="#f0b000"/>',
 viking:'<path class="k" d="M-22-12q-18-6-15-28q6 15 19 17zM22-12q18-6 15-28q-6 15-19 17z" fill="#f3e9d2"/><path class="k" d="M-24 0q0-28 24-28t24 28z" fill="#9aa3b0"/><rect class="k" x="-26" y="-6" width="52" height="7" rx="3" fill="#7a8291"/>',
 halo:'<ellipse cx="0" cy="-16" rx="23" ry="6.5" fill="none" stroke="#1b1a24" stroke-width="8"/><ellipse cx="0" cy="-16" rx="23" ry="6.5" fill="none" stroke="#ffd34d" stroke-width="4.5"/>',
 crown:'<path class="k" d="M-22 0v-24l11 11 11-19 11 19 11-11v24z" fill="#f0b000"/><circle class="k" cx="0" cy="-9" r="4" fill="#d23a4a" style="stroke-width:2"/><circle cx="-14" cy="-6" r="2.5" fill="#3fb5e0"/><circle cx="14" cy="-6" r="2.5" fill="#3fb5e0"/>',
 laurel:'<g fill="#f0b000" class="k" style="stroke-width:2">'+[0,1,2,3,4].map(i=>`<ellipse cx="${-26+i*5}" cy="${-2-i*5}" rx="7" ry="3.5" transform="rotate(${-50+i*12} ${-26+i*5} ${-2-i*5})"/><ellipse cx="${26-i*5}" cy="${-2-i*5}" rx="7" ry="3.5" transform="rotate(${50-i*12} ${26-i*5} ${-2-i*5})"/>`).join('')+'</g><circle cx="0" cy="-26" r="4" fill="#d23a4a" class="k" style="stroke-width:2"/>',
 astro:'<circle cx="0" cy="40" r="50" fill="rgba(190,232,255,.22)" stroke="#1b1a24" stroke-width="5"/><circle cx="0" cy="40" r="50" fill="none" stroke="#bfe7ff" stroke-width="2.5"/><path d="M-30 10q8-16 24-20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>',
 fez:'<g transform="rotate(-8)"><path class="k" d="M-14 0l3-26h22l3 26z" fill="#a8323a"/><path d="M0-26q12 2 14 20" stroke="#1d1410" stroke-width="2.5" fill="none"/><path class="k" d="M12-8l4 10h-8z" fill="#1d1410" style="stroke-width:2"/></g>',
 mushroom:'<path class="k" d="M-32 0q0-34 32-34t32 34z" fill="#c23a32"/><rect class="k" x="-22" y="-3" width="44" height="6" rx="3" fill="#f2ead6"/><circle cx="-16" cy="-12" r="5" fill="#f6efe0"/><circle cx="6" cy="-24" r="6" fill="#f6efe0"/><circle cx="20" cy="-10" r="4.5" fill="#f6efe0"/><circle cx="-3" cy="-9" r="3.5" fill="#f6efe0"/>',
 pirate:'<path class="k" d="M-38 0q38-48 76 0q-38-10-76 0z" fill="#1f1a1c"/><path d="M-34-2q34-9 68 0" stroke="#c9a44c" stroke-width="2.5" fill="none"/><circle cx="0" cy="-17" r="5" fill="#f2ecdc"/><path d="M-6-8l12-6M-6-14l12 6" stroke="#f2ecdc" stroke-width="2"/>',
 knight:'<path class="k" d="M-26 6q0-34 26-34t26 34v14l-10-4v-12h-32v12l-10 4z" fill="#a6acb6"/><rect class="k" x="-3" y="-8" width="6" height="18" fill="#a6acb6" style="stroke-width:2"/><path d="M-25-4h50" stroke="#c9a44c" stroke-width="3"/><path class="k" d="M0-28q14-16 28-6q-12 0-26 12z" fill="#a8323a"/>',
 dragon:'<path class="k" d="M-18-4q-14-20-8-36q6 14 16 22zM18-4q14-20 8-36q-6 14-16 22z" fill="#3a2a40"/><circle cx="-26" cy="-40" r="3" fill="#ffcf5a"/><circle cx="26" cy="-40" r="3" fill="#ffcf5a"/><ellipse class="k" cx="0" cy="-2" rx="5" ry="6" fill="#ff5a3a" style="stroke-width:2"/>',
 frostcrown:'<path class="k" d="M-22 0v-8l6-12l5 10l5-16l5 16l5-10l6 12v8z" fill="#bfe6f2"/><circle cx="0" cy="-6" r="3.5" fill="#e8fbff" stroke="#24160c" stroke-width="1.5"/>',
 blossom:'<path d="M-26 0q26-14 52 0" stroke="#5e8a3a" stroke-width="6" fill="none"/><circle cx="-18" cy="-5" r="5" fill="#f4a6c6" stroke="#24160c" stroke-width="1.5"/><circle cx="0" cy="-8" r="5.5" fill="#fbe7f0" stroke="#24160c" stroke-width="1.5"/><circle cx="18" cy="-5" r="5" fill="#f4a6c6" stroke="#24160c" stroke-width="1.5"/><circle cx="0" cy="-8" r="2" fill="#e8c040"/>',
 sunhat:'<ellipse class="k" cx="0" cy="0" rx="38" ry="7" fill="#e6c47a"/><path class="k" d="M-16 -1v-16q16-6 32 0v16z" fill="#e6c47a"/><rect x="-16" y="-7" width="32" height="5" fill="#a8323a"/>',
 pumpkin:'<ellipse class="k" cx="0" cy="-12" rx="24" ry="17" fill="#e07a2a"/><path d="M-8-27q8-4 6-12" stroke="#4e6a2a" stroke-width="4" fill="none"/><path d="M-12-16l5-7l5 7zM2-16l5-7l5 7z" fill="#ffd34d"/><path d="M-10-7q10 6 20 0" stroke="#ffd34d" stroke-width="3" fill="none"/>'};
const FACEWEAR={
 nerd:'<circle cx="-12" cy="0" r="9" fill="none" stroke="#1b1a24" stroke-width="3.5"/><circle cx="12" cy="0" r="9" fill="none" stroke="#1b1a24" stroke-width="3.5"/><path d="M-3 0h6" stroke="#1b1a24" stroke-width="3"/>',
 shades:'<rect class="k" x="-23" y="-7" width="19" height="13" rx="4" fill="#1b1a24"/><rect class="k" x="4" y="-7" width="19" height="13" rx="4" fill="#1b1a24"/><path class="k" d="M-4-2h8" fill="none"/><path d="M-19-3l5-2" stroke="#fff" stroke-width="2"/>',
 monocle:'<circle cx="12" cy="0" r="10" fill="rgba(255,255,255,.25)" stroke="#1b1a24" stroke-width="5"/><circle cx="12" cy="0" r="10" fill="none" stroke="#f0b000" stroke-width="2.5"/><path d="M21 5q5 14 0 26" stroke="#f0b000" stroke-width="2" fill="none"/>',
 goggles:'<circle class="k" cx="-12" cy="0" r="10" fill="rgba(154,208,216,.45)" stroke="#8a6a30"/><circle class="k" cx="12" cy="0" r="10" fill="rgba(154,208,216,.45)"/><circle cx="-12" cy="0" r="10" fill="none" stroke="#b48a3c" stroke-width="3"/><circle cx="12" cy="0" r="10" fill="none" stroke="#b48a3c" stroke-width="3"/><path d="M-2 0h4M-22 0h-10M22 0h10" stroke="#5a3a24" stroke-width="4"/>',
 mask:'<path class="k" d="M-26-2q2-10 14-10t12 8q0-8 12-8t14 10q-2 10-14 10t-12-8q0 8-12 8t-14-10z" fill="#7a2a50"/><circle cx="-12" cy="-1" r="4.5" fill="#1b1a24"/><circle cx="12" cy="-1" r="4.5" fill="#1b1a24"/><path class="k" d="M24-6l10-16l-2 18z" fill="#c9a44c" style="stroke-width:2"/>',
 visor:'<rect class="k" x="-27" y="-8" width="54" height="15" rx="5" fill="#24232b"/><rect x="-23" y="-5" width="46" height="9" rx="3" fill="#4ae0d8"/><path d="M-19-2h38" stroke="#c8fff8" stroke-width="1.5"/>'};
function wearSvg(d){if(typeof P==='undefined'||!P.wear)return '';let o='';const h=P.wear[d],f=(P.face||{})[d];
  if(f&&FACEWEAR[f]){const [x,y,k]=FACE[d];o+=`<g transform="translate(${x} ${y}) scale(${k})">${FACEWEAR[f]}</g>`}
  if(h&&WEAR[h]){const [x,y,k]=HEAD[d];o+=`<g transform="translate(${x} ${y}) scale(${k})">${WEAR[h]}</g>`}return o}
function chr(d,mood='idle',sz=96,extra='',nowear){return `<svg class="chr ${mood==='boss'?'angry':''} ${extra}" width="${sz}" height="${sz}" viewBox="0 0 120 120" role="img" aria-label="${CREW[d].name}, ${/^your /.test(CREW[d].role)?'':'the '}${CREW[d].role}">${ART[d](mood).replace(/<\/g>$/,(nowear?"":wearSvg(d))+"</g>")}</svg>`}
function say(d,text,mood,sz){return `<div class="dlg rise" style="--rc:${d?`var(--r${d})`:'#3b4a9a'}"><div class="portrait">${chr(d,mood,sz&&sz<100?100:(sz||100))}</div><b class="nameplate">${CREW[d].name}</b><div class="txt tw">${text}</div><span class="nxt" aria-hidden="true">▼</span></div>`}
function pip(text,mood){return say(0,text,mood)}
