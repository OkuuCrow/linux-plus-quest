/* ==== 3D monsters, hats and glasses ==== */
(function(){if(!C3D.ok)return;const {S,eye,mouthPart,brow,MONB,WEAR3,FACE3,M}=C3D;const INK=0x2a1c12;
  const fresh=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op});
  function eyes(r,hc,o){const er=o.er||.08;const L=eye(er,o.iris||INK,-o.ex,o.ey,o.ez),Rr=eye(er,o.iris||INK,o.ex,o.ey,o.ez);L.userData.rad=Rr.userData.rad=er;hc.add(L,Rr);r.eyes=[L,Rr];
    if(o.brow!==false){const bL=brow(er*1.7,o.brow||INK,-o.ex,o.ey+er+.04,o.ez,-1),bR=brow(er*1.7,o.brow||INK,o.ex,o.ey+er+.04,o.ez,1);bL.userData.y0=bR.userData.y0=o.ey+er+.04;hc.add(bL,bR);r.brows=[bL,bR]}
    r.mouth=mouthPart(o.mw||.08,0,o.my,o.mz,o.inner);hc.add(r.mouth)}
  function base(h=1.3){const root=new THREE.Group(),B=S.piv(0,0,0);root.add(B);return {root,body:B,head:null,H:h,headY:h*.7,headR:.4,face:1}}
  /* 1 · Bad Sector Golem */
  MONB[1]=()=>{const r=base(1.45),B=r.body,st=0x7e7a74,dk=0x5a5650;B.add(S.rbox(.7,.6,.5,.08,st,[0,.55,0]));const hc=S.piv(0,1.0,.02);B.add(hc);r.head=hc;hc.add(S.rbox(.5,.4,.42,.08,st));
    for(const [x,y,z] of[[-.2,.6,.26],[.18,.45,.26],[.05,.75,.26]])B.add(S.box(.08,.08,.02,M(0xd8442e,{glow:1}),[x,y,z],null,null,false));
    const arm=s=>{const p=S.piv(.42*s,.75,0);p.add(S.rbox(.22,.42,.24,.06,dk,[0,-.18,0]));p.add(S.rbox(.28,.22,.28,.07,st,[0,-.45,.02]));B.add(p);return p};r.armL=arm(-1);r.armR=arm(1);
    for(const s of[-1,1])B.add(S.rbox(.24,.3,.26,.06,dk,[.18*s,.14,0]));
    const g=x=>{const e=S.piv(x,.04,.215);const p=S.piv(0,0,0);p.add(S.box(.1,.07,.02,M(0xff6a3a,{glow:1}),null,null,null,false));e.add(p);e.userData.pupil=p;e.userData.rad=.06;hc.add(e);return e};r.eyes=[g(-.12),g(.12)];
    r.mouth=S.piv(0,-.11,.215);const m=S.box(.22,.06,.02,M(0x2a1410,{nol:1}),null,null,null,false);r.mouth.add(m);r.mouth.userData.m=m;hc.add(r.mouth);r.shadow=1.3;return r};
  /* 2 · Zombie Process */
  MONB[2]=()=>{const r=base(1.55),B=r.body,sk=0x8aa27a,rag=0x5a5a6a;B.add(S.cap(.085,.22,0x4a4a52,[-.11,.2,0]));B.add(S.cap(.085,.22,0x4a4a52,[.11,.2,0]));
    const t=S.cap(.21,.22,rag,[0,.64,0],[1.05,1,.85]);B.add(t);t.add(S.box(.1,.12,.03,0x9a7a5a,[.08,.05,.18]));
    const hc=S.piv(0,1.14,.04);B.add(hc);r.head=hc;hc.add(S.sph(.32,sk,[0,0,0],[1,1.05,1]));hc.add(S.box(.18,.02,.02,M(INK,{nol:1}),[-.05,.2,.3],null,[0,0,.3],false));
    for(const s of[-1,1]){const p=S.piv(.25*s,.82,0);p.add(S.cap(.065,.28,sk,[0,0,.18],null,[Math.PI/2,0,0]));r.body.add(p);s<0?r.armL=p:r.armR=p}
    eyes(r,hc,{ex:.12,ey:.04,ez:.27,er:.075,my:-.15,mz:.29,mw:.07,brow:0x4a5a40,iris:0x7a2a2a});r.eyes[1].scale.set(1.3,1.3,1.3);r.headY=1.14;r.headR=.32;
    r.tick=(t,k)=>{hc.rotation.z=.15+.08*Math.sin(t*1.3)*k;B.rotation.z=.05*Math.sin(t*1.1)*k};return r};
  /* 3 · Brute Force Imp */
  MONB[3]=()=>{const r=base(1.3),B=r.body,red=0xa63a32,dk=0x6e2420;const hc=S.piv(0,.62,0);B.add(hc);r.head=hc;hc.add(S.sph(.42,red,[0,0,0],[1,1.05,.95]));
    for(const s of[-1,1]){hc.add(S.cone(.09,.32,dk,[.26*s,.42,0],null,[0,0,-.4*s]));const w=S.piv(.3*s,.2,-.22);w.add(S.cone(.17,.42,dk,[.16*s,.12,0],[1,1,.2],[0,0,-.75*s]));B.add(w);s<0?r.wl=w:r.wr=w;
      B.add(S.cap(.06,.12,dk,[.16*s,.12,0]))}
    const tail=S.tube([[0,.4,-.35],[.2,.25,-.55],[.38,.35,-.6]],.035,dk);B.add(tail);const keyt=S.piv(.4,.36,-.6);keyt.add(S.tor(.06,.02,0xc9a447));keyt.add(S.box(.02,.14,.02,0xc9a447,[0,-.1,0]));B.add(keyt);
    eyes(r,hc,{ex:.16,ey:.06,ez:.36,er:.085,my:-.18,mz:.39,mw:.1,iris:0x2a1c12});r.headY=.62;r.headR=.42;
    r.tick=(t,k)=>{r.root.position.y+=.06+.05*Math.sin(t*3)*k;r.wl.rotation.y=.4*Math.sin(t*12)*k;r.wr.rotation.y=-.4*Math.sin(t*12)*k};return r};
  /* 4 · Fork Bomb */
  MONB[4]=()=>{const r=base(1.3),B=r.body;const hc=S.piv(0,.5,0);B.add(hc);r.head=hc;hc.add(S.sph(.46,0x2e2e38));hc.add(S.cyl(.1,.12,.12,0x5a5a66,[0,.48,0]));
    hc.add(S.tube([[0,.52,0],[.05,.66,0],[.15,.72,.02],[.22,.68,.03]],.018,0x9a7a4a));const spark=S.sph(.05,M(0xffc24a,{glow:1}),[.23,.69,.03],null,null,false);hc.add(spark);
    eyes(r,hc,{ex:.16,ey:.04,ez:.4,er:.085,my:-.18,mz:.42,mw:.09,brow:0xd8d4cc});const minis=[0,1].map(i=>{const m=S.piv(0,0,0);m.add(S.sph(.15,0x2e2e38));m.add(S.sph(.03,M(0xffc24a,{glow:1}),[0,.17,0],null,null,false));B.add(m);return m});
    r.headY=.5;r.headR=.46;r.shadow=1.3;r.tick=(t,k)=>{spark.scale.setScalar(.7+.6*Math.abs(Math.sin(t*17)));minis.forEach((m,i)=>{const a=t*1.4*(k||0)+i*Math.PI;m.position.set(Math.cos(a)*.6,.66+.08*Math.sin(t*3+i),Math.sin(a)*.28-.12)})};return r};
  /* 5 · Segfault Slime */
  MONB[5]=()=>{const r=base(1.1),B=r.body,g=0x6aa25a;const hc=S.piv(0,0,0);B.add(hc);r.head=hc;const blob=S.sph(.5,g,[0,.36,0],[1.1,.8,1]);hc.add(blob);hc.add(S.cone(.18,.3,g,[0,.78,0]));
    for(const [x,y] of[[-.25,.2],[.3,.3]])hc.add(S.box(.06,.06,.06,M(0x2a3a20,{nol:1}),[x,y,.42],null,null,false));
    eyes(r,hc,{ex:.15,ey:.46,ez:.42,er:.09,my:.26,mz:.47,mw:.09,brow:false,iris:0x1a2a14});r.headY=.45;r.headR=.5;r.shadow=1.4;
    r.tick=(t,k)=>{const j=Math.sin(t*4)*k;blob.scale.set(1.1+.06*j,.8-.06*j,1+.04*j)};return r};
  /* 6 · Memory Leak */
  MONB[6]=()=>{const r=base(1.3),B=r.body,c=0x6e8fb0;const hc=S.piv(0,.6,0);B.add(hc);r.head=hc;hc.add(S.sph(.42,c,[0,0,0],[1,1.1,1]));hc.add(S.cone(.36,.42,c,[0,-.36,0],null,[Math.PI,0,0]));
    const pud=S.cyl(.34,.34,.015,M(0x5a7a98,{nol:1}),[0,.008,0],[1,1,.7],null,false);B.add(pud);
    const drips=[0,1,2].map(i=>{const d=S.sph(.05,fresh(c,.8),[0,0,0],[1,1.4,1],null,false);B.add(d);return d});
    eyes(r,hc,{ex:.15,ey:.06,ez:.37,er:.085,my:-.16,mz:.4,mw:.08,brow:false,iris:0x1c2a3a});r.headY=.6;r.headR=.42;
    r.tick=(t,k)=>{r.root.position.y+=.05*Math.sin(t*1.8)*k;drips.forEach((d,i)=>{const p=((t*.7+i/3)%1);d.position.set((i-1)*.16,.3-p*.3,.15);d.material.opacity=.8*(1-p)})};return r};
  /* 7 · Unpatched CVE Gremlin */
  MONB[7]=()=>{const r=base(1.3),B=r.body,g=0x6f8a62,dk=0x4e6644;B.add(S.cap(.2,.14,g,[0,.42,0],[1.1,1,.9]));const hc=S.piv(0,.92,.03);B.add(hc);r.head=hc;hc.add(S.sph(.36,g,[0,0,0],[1.1,.95,1]));
    for(const s of[-1,1]){const e=S.cone(.16,.5,g,[.45*s,.08,-.02],[1,1,.4],[0,0,-1.25*s]);e.add(S.cone(.09,.34,0xc48a8a,[0,-.02,.03],[1,1,.4]));hc.add(e);
      const p=S.piv(.22*s,.55,0);p.add(S.cap(.05,.2,g,[0,-.15,0]));p.add(S.sph(.07,dk,[0,-.3,0]));B.add(p);s<0?r.armL=p:r.armR=p;B.add(S.cap(.06,.12,dk,[.1*s,.14,0]))}
    const patch=S.piv(.12,.28,.25);patch.add(S.box(.18,.1,.02,0xe6dcc4,null,null,[0,0,-.4]));hc.add(patch);
    eyes(r,hc,{ex:.14,ey:.06,ez:.31,er:.085,my:-.16,mz:.34,mw:.11,iris:0xa8321e});for(const x of[-.06,0,.06])r.mouth.add(S.cone(.018,.05,M(0xf4efe4,{nol:1}),[x,.035,.01],null,[Math.PI,0,0],false));
    r.headY=.92;r.headR=.36;return r};
  /* ---- hats (built around a unit head at the origin, top at y=1) ---- */
  const H=WEAR3;
  H.beanie=()=>S.grp(S.hemi(1.04,0x3a5f8a,[0,.05,0],[1,.86,1]),S.tor(.98,.12,0x2e4a6a,[0,.1,0],null,[Math.PI/2,0,0]),S.sph(.2,0xe6dcc4,[0,.98,0]));
  H.party=()=>{const g=S.grp(S.cone(.45,1.1,0xa84a5e,[0,1.35,0]),S.sph(.14,0xe6c24a,[0,1.92,0]));for(let i=0;i<3;i++)g.add(S.tor(.4-i*.11,.03,0xe6dcc4,[0,1.05+i*.24,0],null,[Math.PI/2,0,0]));g.rotation.z=-.2;return g};
  H.flower=()=>{const g=S.piv(.72,.45,.35);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;g.add(S.sph(.16,0xd884a8,[Math.cos(a)*.18,Math.sin(a)*.18,0],[1,1,.5]))}g.add(S.sph(.12,0xe6c24a,[0,0,.04]));return g};
  H.bow=()=>{const g=S.piv(.55,.75,.2);g.rotation.z=-.5;g.add(S.cone(.22,.4,0xa84a5e,[-.2,0,0],[1,1,.4],[0,0,Math.PI/2]),S.cone(.22,.4,0xa84a5e,[.2,0,0],[1,1,.4],[0,0,-Math.PI/2]),S.sph(.1,0x8a3a4c));return g};
  H.chef=()=>S.grp(S.cyl(.72,.75,.5,0xf4efe4,[0,1,0]),S.sph(.5,0xf4efe4,[-.3,1.35,0]),S.sph(.55,0xf4efe4,[.25,1.4,0]),S.sph(.45,0xf4efe4,[0,1.55,.1]));
  H.tophat=()=>S.grp(S.cyl(.55,.55,1.1,0x24232b,[0,1.4,0]),S.cyl(1,1,.06,0x24232b,[0,.86,0]),S.cyl(.56,.56,.18,0x7a2a30,[0,.98,0]));
  H.cowboy=()=>S.grp(S.cyl(1.25,1.25,.06,0x9a6a3a,[0,.8,0],[1,1,.9]),S.cyl(.5,.66,.6,0x9a6a3a,[0,1.12,0]),S.cyl(.67,.67,.12,0x5a3a20,[0,.9,0]));
  H.propeller=()=>{const g=S.grp(S.hemi(1.03,0xb8553a,[0,.05,0],[1,.86,1]),S.cyl(.04,.04,.3,0x4a4a52,[0,1.0,0]));const p=S.piv(0,1.15,0);p.add(S.box(1.2,.04,.16,0xe6c24a),S.box(.16,.04,1.2,0x3a6a8a));g.add(p);g.userData.spin=p;return g};
  H.headphones=()=>S.grp(S.tor(1.02,.09,0x2a2a30,[0,.15,0],null,null,true,Math.PI),S.cyl(.32,.32,.22,0x2a2a30,[-1.02,0,0],null,[0,0,Math.PI/2]),S.cyl(.32,.32,.22,0x2a2a30,[1.02,0,0],null,[0,0,Math.PI/2]),S.cyl(.24,.24,.24,0x7a2a30,[1.04,0,0],null,[0,0,Math.PI/2]));
  H.wizard=()=>{const g=S.grp(S.cyl(1.3,1.3,.06,0x4a3a7a,[0,.82,0]),S.tube([[0,.8,0],[0,1.4,0],[.15,1.9,-.05],[.5,2.1,-.15]],.55,0x4a3a7a,true,.95));for(const [x,y] of[[-.25,1.2],[.2,1.5],[0,1.05]])g.add(S.sph(.07,M(0xe6c24a,{glow:1}),[x,y,.5],null,null,false));return g};
  H.viking=()=>S.grp(S.hemi(1.04,0x9aa0aa,[0,.1,0],[1,.85,1]),S.tor(1.0,.07,0xb48a3c,[0,.15,0],null,[Math.PI/2,0,0]),S.tube([[-.8,.5,0],[-1.3,.8,0],[-1.4,1.4,0]],.16,0xe6dcc4,true,.85),S.tube([[.8,.5,0],[1.3,.8,0],[1.4,1.4,0]],.16,0xe6dcc4,true,.85));
  H.halo=()=>{const g=S.grp(S.tor(.62,.08,M(0xf2d06a,{glow:1}),[0,1.45,0],null,[Math.PI/2,0,0],false));g.userData.spin=g.children[0];return g};
  H.crown=()=>{const g=S.grp(S.cyl(.62,.58,.32,0xc99a30,[0,1.02,0],null,null,true,16));for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.add(S.cone(.12,.3,0xc99a30,[Math.cos(a)*.56,1.3,Math.sin(a)*.56]));if(i%2===0)g.add(S.sph(.07,0x8a2a3a,[Math.cos(a)*.6,1.04,Math.sin(a)*.6]))}return g};
  H.laurel=()=>{const g=S.piv(0,.55,0);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;if(Math.abs(a-Math.PI/2)<.45)continue;const l=S.sph(.15,0x8a9a3c,[Math.cos(a)*.98,0,Math.sin(a)*.98],[.5,.3,1]);l.rotation.y=-a;g.add(l)}return g};
  H.astro=()=>S.grp(S.sph(1.45,M(0xc8e8ff,{glass:1,op:.22}),[0,-.05,0],null,null,false),S.tor(1.18,.1,0xe6e2da,[0,-.95,0],null,[Math.PI/2,0,0]));
  /* 5.3 hats */
  H.fez=()=>{const g=S.grp(S.cyl(.5,.62,.62,0xa8323a,[0,1.12,0]),S.cyl(.51,.51,.02,0x7a2028,[0,1.43,0],null,null,false));g.add(S.tube([[0,1.44,0],[.2,1.46,.05],[.42,1.3,.12],[.46,1.0,.14]],.025,0x1d1410,true));g.add(S.cone(.07,.2,0x1d1410,[.46,.92,.14]));g.rotation.z=-.12;return g};
  H.mushroom=()=>{const g=S.grp(S.cyl(.7,.75,.1,0xf2ead6,[0,.86,0]),S.hemi(1.2,0xc23a32,[0,.84,0],[1,.66,1]));
    for(const [a,e] of[[0,.5],[1.3,.9],[2.5,.4],[3.7,.85],[5,.55],[.6,1.25],[3.1,1.3]]){const x=Math.cos(a)*Math.cos(e),y=Math.sin(e),z=Math.sin(a)*Math.cos(e);g.add(S.sph(.16,0xf6efe0,[x*1.17,.84+y*.78,z*1.17],[1,.45,1],null,false))}return g};
  H.pirate=()=>{const g=S.grp(S.sph(1,0x1f1a1c,[0,1.02,0],[1.55,.72,.44]),S.tor(1,.05,0xc9a447,[0,1.02,0],[1.55,.72,1],null,true,Math.PI));
    g.add(S.sph(.17,0xf2ecdc,[0,1.24,.43],[1,1,.4],null,false));for(const s of[-1,1])g.add(S.sph(.045,M(0x1f1a1c,{nol:1}),[.06*s,1.26,.5],null,null,false));
    g.add(S.box(.36,.05,.02,M(0xf2ecdc,{nol:1}),[0,1.06,.42],null,[0,0,.6],false),S.box(.36,.05,.02,M(0xf2ecdc,{nol:1}),[0,1.06,.42],null,[0,0,-.6],false));return g};
  H.knight=()=>{const st=0xa6acb6;const g=S.grp(S.hemi(1.08,st,[0,.12,0],[1,.95,1]),S.tor(1.06,.07,0xc9a447,[0,.15,0],null,[Math.PI/2,0,0]),S.box(.16,.55,.1,st,[0,.5,.94],null,[-.3,0,0]),S.box(.08,.9,.08,0xc9a447,[0,.72,.5],null,[-.9,0,0]));
    for(const s of[-1,1])g.add(S.rbox(.4,.6,.12,.05,st,[.88*s,-.1,.32],null,[0,.7*s,0]));
    g.add(S.tube([[0,1.05,0],[0,1.4,-.25],[0,1.5,-.7],[0,1.25,-1.15]],.2,0xa8323a,true,.75));return g};
  H.dragon=()=>{const g=S.grp(S.sph(.13,M(0xff5a3a,{glow:1}),[0,.66,.78],[1,1.2,.5],null,false),S.tor(.16,.035,0xc9a447,[0,.66,.75],[1,1.2,1]));
    for(const s of[-1,1]){g.add(S.tube([[.42*s,.72,.2],[.72*s,1.08,-.05],[.82*s,1.42,-.45],[.62*s,1.62,-.85]],.2,0x3a2a40,true,.88));g.add(S.sph(.05,M(0xe6c24a,{glow:1}),[.62*s,1.62,-.85],null,null,false));
      for(const [x,y,z,k] of[[.55,.88,.1,.17],[.75,1.2,-.2,.13]])g.add(S.tor(k,.03,0xc9a447,[x*s,y,z],null,[Math.PI/2+.6,0,-.8*s]))}return g};
  /* 5.7 seasonal hats */
  H.frostcrown=()=>{const g=S.grp(S.tor(.8,.07,0xbfe6f2,[0,.78,0],null,[Math.PI/2,0,0]));for(let i=0;i<7;i++){const a=i/7*Math.PI*2,h=i%2?.32:.5;g.add(S.cone(.09,h,0x9fe0f0,[Math.sin(a)*.8,.78+h/2,Math.cos(a)*.8]))}
    g.add(S.sph(.1,M(0xe8fbff,{glow:1}),[0,.86,.84],[1,1,.5],null,false));return g};
  H.blossom=()=>{const g=S.grp(S.tor(.86,.1,0x5e8a3a,[0,.68,0],null,[Math.PI/2,0,0]));for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2,x=Math.sin(a)*.88,z=Math.cos(a)*.88;
    for(let k=0;k<5;k++){const b=k/5*Math.PI*2;g.add(S.sph(.07,i%2?0xf4a6c6:0xfbe7f0,[x+Math.cos(b)*.08,.74+Math.sin(b)*.08,z],null,null,false))}g.add(S.sph(.05,0xe8c040,[x,.74,z+.02],null,null,false))}return g};
  H.sunhat=()=>S.grp(S.cyl(1.55,1.55,.06,0xe6c47a,[0,.8,0]),S.cyl(.72,.8,.5,0xe6c47a,[0,1.06,0]),S.cyl(.81,.81,.12,0xa8323a,[0,.88,0]),S.hemi(.72,0xe6c47a,[0,1.3,0],[1,.25,1]));
  H.pumpkin=()=>{const g=S.grp(S.sph(.78,0xe07a2a,[0,1.12,0],[1.2,.82,1.2]),S.cyl(.07,.09,.24,0x4e6a2a,[0,1.74,0],null,[0,0,.2]));
    for(let i=0;i<4;i++)g.add(S.tor(.66,.05,0xc8641e,[0,1.12,0],[1.42,.98,1],[0,i/4*Math.PI,0]));
    const gl=M(0xffd34d,{glow:1});for(const s of[-1,1])g.add(S.cone(.12,.16,gl,[.28*s,1.24,.9],[1,1,.4],[0,0,0],false));g.add(S.box(.42,.08,.06,gl,[0,.98,.92],null,null,false));return g};
  /* ---- glasses (built around eyes at x = -0.5 and 0.5) ---- */
  FACE3.nerd=()=>S.grp(S.tor(.38,.07,0x24232b,[-.5,0,0]),S.tor(.38,.07,0x24232b,[.5,0,0]),S.box(.28,.06,.06,0x24232b,[0,.05,0]));
  FACE3.shades=()=>S.grp(S.rbox(.75,.48,.1,.12,0x18171d,[-.5,0,0]),S.rbox(.75,.48,.1,.12,0x18171d,[.5,0,0]),S.box(.3,.07,.06,0x18171d,[0,.1,0]));
  FACE3.monocle=()=>S.grp(S.tor(.42,.07,0xc99a30,[.5,0,0]),S.tube([[.5,-.42,0],[.6,-.9,.05],[.4,-1.4,0]],.025,0xc99a30));
  /* 5.3 face wear */
  FACE3.visor=()=>S.grp(S.rbox(1.9,.52,.1,.12,0x24232b,[0,0,-.04]),S.rbox(1.72,.34,.1,.1,M(0x4ae0d8,{glow:1}),[0,0,.03],null,null,false),S.box(1.5,.03,.02,M(0xc8fff8,{glow:1}),[0,.06,.09],null,null,false));
  FACE3.mask=()=>{const g=S.grp(S.tor(.36,.11,0x7a2a50,[-.5,0,0],[1.15,.85,1]),S.tor(.36,.11,0x7a2a50,[.5,0,0],[1.15,.85,1]),S.sph(.14,0x7a2a50,[0,.02,0],[1.2,.6,.5]));
    for(const s of[-1,1]){g.add(S.cone(.09,.55,0xc9a447,[1.0*s,.35,-.05],[1,1,.3],[0,0,-.6*s]));g.add(S.sph(.05,0xe6c24a,[.92*s,-.08,.04],null,null,false))}return g};
  FACE3.goggles=()=>{const g=S.grp(S.tor(1.38,.07,0x5a3a24,[0,0,-1.25],null,[Math.PI/2,0,0]));
    for(const s of[-1,1]){g.add(S.cyl(.36,.36,.22,0xb48a3c,[.5*s,0,.05],null,[Math.PI/2,0,0]));g.add(S.cyl(.29,.29,.04,M(0x9ad0d8,{glass:1,op:.38}),[.5*s,0,.17],null,[Math.PI/2,0,0],false));g.add(S.sph(.05,0x8a6a30,[.86*s,0,.05],null,null,false))}
    g.add(S.box(.3,.08,.08,0xb48a3c,[0,.05,.05]));return g};
})();
