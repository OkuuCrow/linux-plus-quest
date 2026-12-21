/* ==== 3D party members: chibi proportions, built from simple shapes. Feet at y=0, head center around y=1.26. ==== */
(function(){if(!C3D.ok)return;const {S,eye,mouthPart,brow,BUILD,M,tex}=C3D;
  const INK=0x2a1c12;
  /* shared humanoid rig */
  function body(o){const root=new THREE.Group();const hipY=.42;
    const legs=S.piv(0,hipY,0);root.add(legs);
    const leg=x=>{const p=S.piv(x,0,0);p.add(S.cap(.085,.2,o.pants,[0,-.17,0]));p.add(S.rbox(.17,.1,.24,.045,o.shoe,[0,-.37,.04]));legs.add(p);return p};
    const legL=o.noLegs?null:leg(-.11),legR=o.noLegs?null:leg(.11);
    const B=S.piv(0,hipY,0);root.add(B);
    const torso=o.torso?o.torso(B):S.cap(.2,.2,o.shirt,[0,.22,0],[1.08,1,.85]);if(!o.torso)B.add(torso);
    const arm=(x,sgn)=>{const p=S.piv(x,.38,0);p.add(S.cap(.064,.2,o.sleeve||o.shirt,[0,-.14,0]));const hand=S.sph(.075,o.hand,[0,-.31,0]);p.add(hand);p.userData.hand=hand;p.rotation.z=.12*sgn;B.add(p);return p};
    const armL=o.noArms?null:arm(-.25,1),armR=o.noArms?null:arm(.25,-1);
    const neck=S.piv(0,.47,0);B.add(neck);const head=S.piv(0,0,0);neck.add(head);const hc=S.piv(0,.37,0);head.add(hc);
    return {root,body:B,legs,legL,legR,armL,armR,head,hc,H:1.7,headY:hipY+.47+.37,headR:.42}}
  /* standard animal face: two eyes, brows, mouth, anchors for hats and glasses */
  function face(rig,o){const {hc}=rig;const ey=o.ey??.03,ex=o.ex??.15,ez=o.ez??.36,er=o.er??.072;
    const eL=eye(er,o.iris||INK,-ex,ey,ez),eR=eye(er,o.iris||INK,ex,ey,ez);eL.userData.rad=eR.userData.rad=er;eL.rotation.y=-.25;eR.rotation.y=.25;hc.add(eL,eR);rig.eyes=[eL,eR];
    const bc=o.brow??INK;const bL=brow(.11,bc,-ex,ey+er+.05,ez-.01,-1),bR=brow(.11,bc,ex,ey+er+.05,ez-.01,1);bL.userData.y0=bR.userData.y0=ey+er+.05;hc.add(bL,bR);rig.brows=[bL,bR];
    rig.mouth=mouthPart(o.mw??.06,0,o.my??-.15,o.mz??.39,o.inner);hc.add(rig.mouth);
    rig.hatAt=S.piv(0,o.hy??0,o.hz??0);rig.hatAt.scale.setScalar(o.hs??.42);hc.add(rig.hatAt);
    rig.faceAt=S.piv(0,ey,ez+.03);rig.faceAt.scale.setScalar(ex*2.05);hc.add(rig.faceAt);return rig}
  const stripes=(a,b,n=8)=>tex('st'+a+b+n,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=b;for(let i=0;i<n;i++)g.fillRect(0,i*h/n,w,h/n/2)});

  /* 0 · Pip, the guide robot */
  BUILD[0]=()=>{const slate=0x3a4552,teal=0x3f9c95,glow=0x9ff7df;const r=body({pants:slate,shoe:0x262d36,shirt:slate,sleeve:teal,hand:0x262d36,
      torso:B=>{const t=S.rbox(.46,.42,.36,.1,slate,[0,.22,0]);B.add(t);t.add(S.rbox(.26,.2,.04,.04,M(0x173634),[0,0,.18]));const led=S.sph(.03,M(0xffb35c,{glow:1}),[.08,.04,.2],null,null,false);t.add(led);return t}});
    const {hc}=r;hc.add(S.rbox(.8,.66,.64,.15,slate,[0,0,0]));hc.add(S.rbox(.64,.46,.06,.06,M(0x0d2526,{nol:1}),[0,-.01,.31],null,null,false));
    hc.add(S.cyl(.07,.07,.06,0x262d36,[-.42,0,0],null,[0,0,Math.PI/2]),S.cyl(.07,.07,.06,0x262d36,[.42,0,0],null,[0,0,Math.PI/2]));
    const ant=S.piv(.12,.33,0);ant.add(S.cyl(.018,.018,.18,0x262d36,[0,.09,0]));const bulb=S.sph(.055,M(0xffa94a,{glow:1}),[0,.2,0],null,null,false);ant.add(bulb);hc.add(ant);
    const pe=x=>{const g=S.piv(x,.04,.35);const inner=S.piv(0,0,0);inner.add(S.rbox(.1,.13,.02,.03,M(glow,{glow:1}),null,null,null,false));g.add(inner);g.userData.pupil=inner;g.userData.rad=.08;hc.add(g);return g};
    r.eyes=[pe(-.14),pe(.14)];r.brows=[];
    const mg=S.piv(0,-.12,.345);const mm=S.rbox(.18,.1,.02,.02,M(glow,{glow:1}),null,null,null,false);mg.add(mm);mg.userData.m=mm;hc.add(mg);r.mouth=mg;
    r.hatAt=S.piv(0,.02,0);r.hatAt.scale.set(.46,.42,.42);hc.add(r.hatAt);r.faceAt=S.piv(0,.04,.37);r.faceAt.scale.setScalar(.3);hc.add(r.faceAt);
    r.tick=(t,k)=>{bulb.scale.setScalar(1+.18*Math.sin(t*4)*k);ant.rotation.z=.15*Math.sin(t*2.3)*k};return r};

  /* 1 · Ore, mountain goat miner */
  BUILD[1]=()=>{const fur=0xe6dcc4,green=0x3e6a3c,horn=0x8b7d6b;const r=body({pants:green,shoe:0x4a3424,shirt:0xb5653a,sleeve:0xb5653a,hand:fur,
      torso:B=>{const t=S.cap(.2,.2,0xb5653a,[0,.22,0],[1.1,1,.85]);B.add(t);t.add(S.box(.34,.26,.05,green,[0,-.05,.17]));t.add(S.box(.04,.2,.03,green,[-.12,.12,.17],null,[0,0,.1]));t.add(S.box(.04,.2,.03,green,[.12,.12,.17],null,[0,0,-.1]));return t}});
    const {hc}=r;hc.add(S.sph(.4,fur,[0,0,0],[1,1.02,.95]));hc.add(S.sph(.2,fur,[0,-.13,.26],[1,.8,1.1]));hc.add(S.sph(.05,M(0x5a3a36),[0,-.07,.47],[1.3,.8,.8]));
    hc.add(S.cone(.08,.22,fur,[0,-.34,.24],null,[Math.PI*.95,0,0]));
    for(const s of[-1,1]){hc.add(S.sph(.12,fur,[.4*s,.06,-.02],[1.4,.5,.7],[0,0,-.4*s]));hc.add(S.tube([[.18*s,.3,-.05],[.36*s,.5,-.15],[.5*s,.42,-.32],[.48*s,.24,-.38]],.055,horn,true,.6))}
    face(r,{ex:.14,ey:.06,ez:.33,my:-.2,mz:.4,mw:.05,hy:.04,hs:.44});
    /* mining helmet sits under any hat */
    if(!r.hatAt.children.length){const hm=S.piv(0,0,0);hm.add(S.hemi(.43,0xbe9435,[0,.1,0],[1,.75,1]));hm.add(S.cyl(.47,.47,.03,0xbe9435,[0,.1,0]));hm.add(S.cyl(.06,.06,.08,0x4a3424,[0,.26,.33],null,[Math.PI/2.4,0,0]));hm.add(S.sph(.05,M(0xfff2b0,{glow:1}),[0,.27,.38],null,null,false));r.helmet=hm;hc.add(hm)}
    const pick=S.piv(0,-.31,0);pick.add(S.cyl(.022,.022,.5,0x7a5532,[0,.1,.02],null,[.3,0,0]));pick.add(S.tube([[-.18,.36,.08],[0,.42,.1],[.18,.36,.08]],.03,0x8d929a,true,.5));r.armR.add(pick);
    r.tick=()=>{if(r.helmet)r.helmet.visible=!r.hat};return r};

  /* 2 · Marlo, harbor master otter */
  BUILD[2]=()=>{const fur=0x7a5236,pale=0xdcbc92,navy=0x2b3a58;const r=body({pants:navy,shoe:0x2a1f18,shirt:navy,sleeve:navy,hand:fur,
      torso:B=>{const t=S.cap(.2,.2,M(0xffffff,{map:stripes('#efe6d2','#2b3a58',10)}),[0,.22,0],[1.08,1,.85]);B.add(t);t.add(S.box(.06,.08,.02,0xc9a447,[0,.12,.18]));return t}});
    const {hc}=r;hc.add(S.sph(.4,fur,[0,0,0],[1.05,.98,.95]));hc.add(S.sph(.2,pale,[0,-.12,.27],[1.2,.85,.9]));hc.add(S.sph(.065,M(0x2a1c12),[0,-.05,.45],[1.3,.85,.8]));
    for(const s of[-1,1]){hc.add(S.sph(.09,fur,[.32*s,.27,-.02],[1,1,.6]));for(const k of[-1,1])hc.add(S.cyl(.006,.006,.22,M(0x2a1c12,{nol:1}),[.2*s,-.12+k*.025,.4],null,[0,0,Math.PI/2+.12*k*s],false))}
    face(r,{ex:.15,ey:.05,ez:.34,my:-.2,mz:.42,mw:.05,hy:.02,hs:.44});
    const cap=S.piv(0,0,0);cap.add(S.cyl(.36,.4,.16,0xf2ecdc,[0,.36,-.02],null,[-.1,0,0]));cap.add(S.cyl(.4,.4,.05,navy,[0,.29,0],null,[-.1,0,0]));cap.add(S.box(.3,.03,.18,0x1d2638,[0,.27,.34],null,[.25,0,0]));cap.add(S.sph(.045,M(0xc9a447),[0,.34,.37]));r.capm=cap;hc.add(cap);
    const tail=S.piv(0,.05,-.18);tail.add(S.cap(.09,.35,fur,[0,-.12,-.18],[1.3,1,.7],[1.1,0,0]));r.body.add(tail);
    const glass=S.piv(0,-.31,0);glass.add(S.cyl(.04,.05,.36,0xa8823a,[0,0,.08],null,[1.3,0,0]));glass.add(S.cyl(.052,.052,.05,0x5a4330,[0,.04,.24],null,[1.3,0,0]));r.armL.add(glass);
    r.tick=(t,k)=>{tail.rotation.y=.35*Math.sin(t*2)*k;cap.visible=!r.hat};return r};

  /* 3 · Bastion, hedgehog gate guard */
  BUILD[3]=()=>{const face0=0xe2c49c,spine=0x5d4330,steel=0xaab0ba,red=0x8a2a2a;const r=body({pants:0x4a4f5a,shoe:0x2a2a30,shirt:steel,sleeve:0x7d838e,hand:face0,
      torso:B=>{const t=S.cap(.21,.2,steel,[0,.22,0],[1.1,1,.9]);B.add(t);t.add(S.box(.07,.24,.03,red,[0,0,.19]));t.add(S.box(.2,.06,.03,red,[0,.04,.19]));return t}});
    const {hc}=r;hc.add(S.sph(.4,face0,[0,0,0]));hc.add(S.cone(.13,.24,face0,[0,-.08,.4],null,[Math.PI/2,0,0]));hc.add(S.sph(.05,M(0x1d1410),[0,-.08,.53]));
    for(let i=0;i<26;i++){const a=(i/26)*Math.PI*2,ring=i%2;const th=.55+ring*.5,ph=a;const x=Math.sin(ph)*Math.sin(th)*.42,y=Math.cos(th)*.42+.06,z=-Math.abs(Math.cos(ph))*Math.sin(th)*.36-.04;
      if(z>.02)continue;const c=S.cone(.08,.3,spine,[x*1.02,y,z]);c.lookAt(x*3,y*3+.2,z*3-.4);c.rotateX(Math.PI/2);hc.add(c)}
    for(let i=0;i<9;i++){const a=-1.2+i*.3;const c=S.cone(.09,.34,spine,[Math.sin(a)*.32,.33+Math.cos(a)*.1,-.12]);c.rotation.set(-.6,0,-a*.7);hc.add(c)}
    for(const s of[-1,1])hc.add(S.sph(.07,face0,[.3*s,.3,.05],[1,1.2,.6]));
    face(r,{ex:.15,ey:.06,ez:.35,my:-.2,mz:.4,mw:.05,hy:.05,hs:.44});
    const back=S.piv(0,.2,-.16);for(let i=0;i<7;i++){const c=S.cone(.07,.24,spine,[(i-3)*.07,.05+Math.abs(i-3)*-.02,0]);c.rotation.x=-1.9;back.add(c)}r.body.add(back);
    const sh=S.piv(0,-.3,.06);sh.add(S.cyl(.2,.2,.05,red,[0,0,0],null,[Math.PI/2,0,.0]));sh.add(S.tor(.2,.02,0xc9a447,[0,0,.02]));sh.add(S.box(.05,.22,.02,0xc9a447,[0,0,.03]));sh.add(S.box(.16,.05,.02,0xc9a447,[0,.03,.03]));r.armL.add(sh);
    const key=S.piv(0,-.31,0);key.add(S.cyl(.02,.02,.6,0x7a5532,[0,.12,0]));key.add(S.tor(.07,.02,0xc9a447,[0,.48,0]));r.armR.add(key);return r};

  /* 4 · Octavia, octopus engineer: a round head on a soft mantle that the tentacles and arms grow from */
  BUILD[4]=()=>{const skin=0x7c5c9c,dark=0x5d4478,brass=0xb48a3c;const root=new THREE.Group();const B=S.piv(0,0,0);root.add(B);
    B.add(S.sph(.34,skin,[0,.5,0],[1.15,.78,1.05]));
    const head=S.piv(0,.62,0);B.add(head);const hc=S.piv(0,.4,0);head.add(hc);
    hc.add(S.sph(.46,skin,[0,0,0],[1,1.08,.95]));for(const [x,y,z] of[[-.2,.26,.33],[.24,.2,.34],[.02,.4,.2],[-.31,-.04,.31]])hc.add(S.sph(.035,dark,[x,y,z],null,null,false));
    const tent=[];for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2+Math.PI/6;const sx=Math.sin(a),cz=Math.cos(a);const p=S.piv(0,0,0);
      p.add(S.tube([[sx*.12,.5,cz*.1],[sx*.3,.32,cz*.25],[sx*.42,.12,cz*.34],[sx*.5,.05,cz*.4],[sx*.56,.1,cz*.44]],.07,skin,true,.72));p.userData.a=a;B.add(p);tent.push(p)}
    const arm=s=>{const p=S.piv(.3*s,.56,.12);p.add(S.tube([[-.06*s,.02,-.04],[.08*s,-.06,.04],[.16*s,-.2,.08],[.16*s,-.34,.1]],.055,skin,true,.35));const hand=S.sph(.055,skin,[.16*s,-.36,.1]);p.add(hand);p.userData.hand=hand;B.add(p);return p};
    const armL=arm(-1),armR=arm(1);
    const r={root,body:B,head,hc,armL,armR,H:1.55,headY:1.02,headR:.46,shadow:1.15,wide:1.12};
    face(r,{ex:.16,ey:-.01,ez:.4,er:.082,my:-.21,mz:.41,mw:.055,hy:.1,hs:.48,iris:0x24324a});
    const gog=S.piv(0,.25,0);gog.add(S.tor(.41,.028,0x4a3424,[0,0,0],[1,1,.92],[Math.PI/2,0,0]));
    for(const s of[-1,1]){const lg=S.piv(.14*s,.01,.36);lg.rotation.y=.32*s;lg.rotation.x=-.3;lg.add(S.cyl(.09,.09,.07,brass,[0,0,0],null,[Math.PI/2,0,0]));lg.add(S.sph(.072,M(0xa8dce6,{glow:1}),[0,0,.035],[1,1,.35],null,false));gog.add(lg)}
    hc.add(gog);
    const wr=S.piv(.16,-.36,.1);wr.add(S.box(.035,.26,.03,0x8d929a,[0,.1,0]));wr.add(S.tor(.045,.018,0x8d929a,[0,.25,0],null,null,true,Math.PI*1.5));armR.add(wr);
    r.tick=(t,k)=>{tent.forEach((p,i)=>{p.rotation.x=.1*Math.sin(t*2+i)*k;p.rotation.z=.08*Math.cos(t*1.7+i*1.3)*k});gog.visible=!r.hat};return r};

  /* 5 · Vesper, fox detective */
  BUILD[5]=()=>{const fur=0xc0642e,white=0xf2e8d8,coat=0xa98a5c;const r=body({pants:0x4a3a2e,shoe:0x2a1f18,shirt:coat,sleeve:coat,hand:0x3a2a20,
      torso:B=>{const t=S.cap(.21,.22,coat,[0,.2,0],[1.1,1,.88]);B.add(t);for(const s of[-1,1])t.add(S.box(.08,.26,.03,0x8e7048,[.07*s,.08,.18],null,[0,0,.35*s]));t.add(S.box(.36,.04,.04,0x5a4330,[0,-.08,.17]));return t}});
    const {hc}=r;hc.add(S.sph(.4,fur,[0,0,0],[1.05,.95,.95]));hc.add(S.cone(.15,.3,white,[0,-.12,.36],[1.3,1,.8],[Math.PI/2,0,0]));hc.add(S.sph(.04,M(0x1d1410),[0,-.12,.52]));
    for(const s of[-1,1]){hc.add(S.sph(.16,white,[.2*s,-.15,.22],[1,.7,.8]));const e=S.cone(.13,.32,fur,[.24*s,.4,-.02],null,[0,0,-.35*s]);e.add(S.cone(.05,.12,0x2a1c12,[0,.12,0]));hc.add(e)}
    face(r,{ex:.15,ey:.06,ez:.33,my:-.24,mz:.4,mw:.05,hy:.03,hs:.44,iris:0x3a2a10});
    const tail=S.piv(0,.08,-.16);tail.add(S.cap(.12,.32,fur,[0,-.08,-.22],[1,1,1],[1.2,0,0]));tail.add(S.sph(.12,white,[0,-.2,-.4],[1,1.1,1]));r.body.add(tail);
    const mg=S.piv(0,-.32,.02);mg.add(S.cyl(.02,.022,.16,0x5a4330,[0,0,.08],null,[1.4,0,0]));mg.add(S.tor(.075,.016,0xb48a3c,[0,.02,.22],null,[0,0,0]));mg.add(S.cyl(.07,.07,.01,M(0xbfe3ea,{glass:1,op:.45}),[0,.02,.22],null,[Math.PI/2,0,0],false));r.armR.add(mg);
    r.tick=(t,k)=>{tail.rotation.y=.4*Math.sin(t*1.8)*k};return r};

  /* 6 · Rook, raccoon tinkerer */
  BUILD[6]=()=>{const fur=0x8b8d96,dark=0x34363e,teal=0x2f6a66;const r=body({pants:0x4a4a52,shoe:0x24242a,shirt:0x6e6f78,sleeve:0x6e6f78,hand:dark,
      torso:B=>{const t=S.cap(.2,.2,0x6e6f78,[0,.22,0],[1.08,1,.85]);B.add(t);t.add(S.box(.36,.3,.05,teal,[0,-.02,.16]));t.add(S.box(.42,.05,.05,0x5a4330,[0,-.14,.16]));t.add(S.box(.06,.08,.04,0xb48a3c,[.12,-.14,.19]));return t}});
    const {hc}=r;hc.add(S.sph(.4,fur,[0,0,0],[1.08,.95,.95]));hc.add(S.sph(.17,0xeeeae2,[0,-.14,.27],[1.1,.8,1]));hc.add(S.sph(.045,M(0x1d1410),[0,-.08,.43],[1.3,.85,.8]));
    hc.add(S.sph(.32,dark,[0,.04,.12],[1.15,.32,.85]));
    for(const s of[-1,1]){const e=S.sph(.12,fur,[.3*s,.32,-.02],[1,1.1,.5]);e.add(S.sph(.07,dark,[0,0,.03],[1,1,.4]));hc.add(e)}
    face(r,{ex:.15,ey:.05,ez:.37,my:-.22,mz:.42,mw:.05,hy:.03,hs:.44,brow:0xeeeae2});
    const tail=S.piv(0,.05,-.16);for(let i=0;i<5;i++)tail.add(S.sph(.1-i*.008,i%2?dark:fur,[0,-.05-i*.06,-.14-i*.08],[1,1,1.25]));r.body.add(tail);
    const gz=S.piv(0,-.33,.05);gz.add(S.rbox(.14,.1,.12,.02,0x4a4a52,[0,0,.06]));const lamp=S.sph(.03,M(0x7ff0d0,{glow:1}),[0,.06,.06],null,null,false);gz.add(lamp);r.armR.add(gz);
    r.tick=(t,k)=>{tail.rotation.y=.4*Math.sin(t*2.2)*k;lamp.scale.setScalar(1+.4*Math.max(0,Math.sin(t*6))*k)};return r};

  /* 7 · Atlas, tortoise sysadmin */
  BUILD[7]=()=>{const skin=0x76925e,shell=0x7a5a36,cream=0xd8c79a;
    const hex=tex('hex',(g,w,h)=>{g.fillStyle='#7a5a36';g.fillRect(0,0,w,h);g.strokeStyle='#4a3420';g.lineWidth=5;const s=22;for(let y=-1;y<8;y++)for(let x=-1;x<8;x++){const cx=x*s*1.5,cy=y*s*1.73+(x%2?s*.86:0);g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;g.lineTo(cx+s*Math.cos(a),cy+s*Math.sin(a))}g.closePath();g.stroke();g.fillStyle='rgba(255,220,150,.12)';g.fill()}});
    const r=body({pants:skin,shoe:0x4e6a3c,shirt:cream,sleeve:skin,hand:skin,
      torso:B=>{const t=S.cap(.22,.18,cream,[0,.22,0],[1.12,1,.9]);B.add(t);t.add(S.box(.06,.2,.03,0x7a2a30,[0,.0,.2]));t.add(S.cone(.045,.06,0x7a2a30,[0,-.12,.2],null,[Math.PI,0,0]));
        const sh=S.sph(.36,M(0xffffff,{map:hex}),[0,.24,-.14],[1.05,1.05,.75]);B.add(sh);B.add(S.tor(.34,.04,0x5a4024,[0,.2,-.05],[1.05,1.1,1],[0,0,0]));return t}});
    const {hc}=r;hc.add(S.sph(.38,skin,[0,0,0],[1,.92,1.05]));hc.add(S.sph(.22,skin,[0,-.12,.2],[1.1,.8,1]));
    for(const [x,y] of[[-.2,.24],[.18,.28],[.05,.33]])hc.add(S.sph(.035,0x5e7a4a,[x,y,.24],null,null,false));
    face(r,{ex:.15,ey:.04,ez:.33,er:.068,my:-.19,mz:.41,mw:.06,hy:.0,hs:.42});
    const hs=S.piv(0,0,0);hs.add(S.tor(.4,.025,0x2a2a30,[0,.04,-.02],null,[0,0,0],true,Math.PI));for(const s of[-1,1])hs.add(S.cyl(.09,.09,.06,0x2a2a30,[.39*s,0,0],null,[0,0,Math.PI/2]));
    hs.add(S.tube([[.4,-.05,.04],[.36,-.22,.2],[.16,-.26,.36]],.016,0x2a2a30));hs.add(S.sph(.035,0x2a2a30,[.15,-.26,.37]));hc.add(hs);
    const mug=S.piv(0,-.33,.06);mug.add(S.cyl(.07,.06,.13,0xe7dfcf,[0,.04,.04]));mug.add(S.tor(.035,.012,0xe7dfcf,[.08,.04,.04],null,[0,0,0]));mug.add(S.cyl(.062,.062,.01,M(0x4a2a18,{nol:1}),[0,.105,.04],null,null,false));
    const steam=[0,1,2].map(i=>{const s=S.sph(.022,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}),[0,.15,.04],null,null,false);mug.add(s);return s});r.armR.add(mug);
    const clip=S.piv(0,-.3,.05);clip.add(S.box(.2,.26,.02,0x8a6a42,[0,0,.04],null,[0,.3,0]));clip.add(S.box(.16,.2,.01,0xf2ecdc,[0,-.01,.055],null,[0,.3,0]));clip.add(S.box(.07,.03,.02,0x9aa0a8,[0,.12,.06],null,[0,.3,0]));r.armL.add(clip);
    r.tick=(t,k)=>{steam.forEach((s,i)=>{const p=((t*.6+i/3)%1);s.position.set(.02*Math.sin(t*3+i),.14+p*.22,.04);s.material.opacity=.55*(1-p)*(k||.3);s.scale.setScalar(.8+p)});hs.visible=!r.hat||r.hat.userData.keepPhones!==false};return r};
})();
