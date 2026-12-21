/* ==== 5.3 detail pass: small parts that make each model richer (stitching, buttons, belts, rivets, suction cups, highlights).
   Every part here is tagged as detail, so the renderer hides it when a character is drawn too small to see it.
   Tiny parts skip the ink outline, which keeps the extra draw work low. ==== */
(function(){if(!C3D.ok)return;const {S,M,DETAIL}=C3D;const D=S.det,PI=Math.PI;
  const bit=(r,c,p,s,ro)=>D(S.sph(r,M(c,{nol:1,flat:1}),p,s,ro,false));
  const flat=(w,h,d,c,p,ro,ol=false)=>D(S.box(w,h,d,M(c,{flat:1}),p,null,ro,ol));
  const blush=(hc,x,y,z,c=0xe2867a)=>{for(const s of[-1,1])hc.add(bit(.055,c,[x*s,y,z],[1.15,.62,.22],[0,.45*s,0]))};
  const soles=(r,c=0x1c140e)=>{for(const l of[r.legL,r.legR])if(l)l.add(D(S.rbox(.18,.032,.255,.014,M(c,{flat:1}),[0,-.41,.04],null,null,false)))};
  const belt=(B,y,R,sx,sz,c,buckle=0xc9a447)=>{B.add(D(S.tor(R,.028,M(c),[0,y,0],[sx,sz,1],[PI/2,0,0])));B.add(D(S.rbox(.075,.06,.03,.012,M(buckle,{flat:1}),[0,y,R*sz+.012],null,null,true)));
    B.add(flat(.03,.034,.012,0x3a2a1a,[0,y,R*sz+.03]))};
  const cuffs=(r,c,y=-.22,rad=.07)=>{for(const a of[r.armL,r.armR])if(a)a.add(D(S.cyl(rad,rad,.045,M(c),[0,y,0],null,null,true)))};
  const pantCuffs=(r,c)=>{for(const l of[r.legL,r.legR])if(l)l.add(D(S.cyl(.094,.094,.05,M(c),[0,-.29,0],null,null,true)))};
  const C=DETAIL.crew,MN=DETAIL.mon;

  /* 0 · Pip: chest buttons, vents, a battery pack, rivets, joint bolts */
  C[0]=r=>{const B=r.body,dk=0x262d36;[[-.08,0xd8442e],[0,0xe6c24a],[.08,0x3f9c95]].forEach(([x,c])=>B.add(bit(.024,c,[x,.075,.186],[1,1,.45])));
    for(const s of[-1,1])for(const y of[.2,.25,.3])B.add(flat(.012,.018,.2,dk,[.233*s,y,0]));
    B.add(D(S.rbox(.28,.24,.1,.03,M(0x2e3742),[0,.25,-.22])));B.add(flat(.18,.03,.012,0x9ff7df,[0,.31,-.272]));for(const x of[-.06,0,.06])B.add(flat(.03,.08,.012,0x1d252e,[x,.21,-.272]));
    for(const x of[-.26,.26])for(const z of[-.2,.2])r.hc.add(bit(.03,dk,[x,.33,z],[1,.5,1]));
    for(const s of[-1,1])r.hc.add(D(S.cyl(.042,.042,.02,M(0x9ff7df,{glow:1}),[.455*s,0,0],null,[0,0,PI/2],false)));
    for(const a of[r.armL,r.armR])a.add(D(S.sph(.055,M(dk),[0,0,0])));for(const l of[r.legL,r.legR])l.add(bit(.032,dk,[0,-.19,.085],[1,1,.5]));
    soles(r,0x12161b)};

  /* 1 · Ore: strap buttons, bib pocket with a pencil, belt, knee patches, rolled cuffs */
  C[1]=r=>{const B=r.body;for(const s of[-1,1])B.add(bit(.026,0xd6b04a,[.12*s,.3,.2],[1,1,.5]));
    B.add(flat(.13,.08,.012,0x325a30,[0,.2,.2],null,true));B.add(D(S.cyl(.011,.011,.1,M(0xe6c24a,{flat:1}),[.045,.25,.208],null,null,false)));B.add(bit(.012,0xe6a0a0,[.045,.302,.208]));
    belt(B,.03,.18,1.1,.86,0x4a3424);for(const l of[r.legL,r.legR]){l.add(flat(.1,.08,.02,0x8a6a42,[0,-.2,.08]));for(const x of[-.035,.035])l.add(bit(.008,0xe6dcc4,[x,-.2,.092]))}
    cuffs(r,0xd08050);blush(r.hc,.25,-.08,.31);soles(r)};

  /* 2 · Marlo: neckerchief, belt, epaulettes, trouser cuffs, whisker dots */
  C[2]=r=>{const B=r.body;B.add(D(S.cone(.1,.17,M(0xa8323a),[0,.4,.15],[1,1,.35],[PI+.25,0,0])));B.add(D(S.sph(.045,M(0xa8323a),[0,.49,.13])));
    belt(B,.03,.18,1.08,.86,0x3a2a1a);for(const a of[r.armL,r.armR]){a.add(D(S.sph(.075,M(0xc9a447),[0,.02,0],[1.2,.55,1.2])));for(let i=-2;i<=2;i++)a.add(bit(.012,0xc9a447,[i*.025,-.02,.08]))}
    pantCuffs(r,0x3b4c70);for(const s of[-1,1])for(const [x,y,z] of[[.08,-.1,.43],[.12,-.13,.415],[.09,-.16,.42]])r.hc.add(bit(.011,0x3a2418,[x*s,y,z]));
    blush(r.hc,.25,-.06,.3);soles(r)};

  /* 3 · Bastion: pauldrons, rivets, belt, gauntlet and boot cuffs */
  C[3]=r=>{const B=r.body,steel=0xaab0ba;for(const a of[r.armL,r.armR]){a.add(D(S.hemi(.11,M(steel),[0,-.01,0],[1.25,.9,1.25])));a.add(bit(.016,0x4a4f5a,[0,.06,.09]))}
    for(const [x,y] of[[-.13,.36],[.13,.36],[-.15,.12],[.15,.12]])B.add(bit(.017,0x4a4f5a,[x,y,.182]));
    belt(B,.03,.19,1.1,.9,0x5a3a24);cuffs(r,0x7d838e,-.24,.075);pantCuffs(r,0x8a909a);blush(r.hc,.24,-.1,.31,0xdc8f78);soles(r)};

  /* 4 · Octavia: suction cups under every tentacle, a tool belt with a pouch, extra spots, blush */
  C[4]=r=>{const B=r.body;B.children.filter(p=>p.userData.a!==undefined).forEach(p=>{const a=p.userData.a,sx=Math.sin(a),cz=Math.cos(a);
      const cv=new THREE.CatmullRomCurve3([[sx*.12,.5,cz*.1],[sx*.3,.32,cz*.25],[sx*.42,.12,cz*.34],[sx*.5,.05,cz*.4],[sx*.56,.1,cz*.44]].map(q=>new THREE.Vector3(...q)));
      for(const k of[.5,.66,.8]){const q=cv.getPointAt(k),rad=.07*(1-.72*k);p.add(bit(rad*.42,0xd8b8e0,[q.x,q.y-rad*.82,q.z],[1,.45,1]))}});
    B.add(D(S.tor(.33,.03,M(0x5a3a24),[0,.42,0],[1.13,1.03,1],[PI/2,0,0])));B.add(D(S.rbox(.08,.065,.03,.012,M(0xb48a3c,{flat:1}),[0,.42,.355],null,null,true)));
    const pouch=D(S.rbox(.13,.11,.07,.025,M(0x7a5232),[-.27,.39,.25]));pouch.rotation.y=-.75;pouch.add(flat(.13,.03,.075,0x5a3a24,[0,.045,0]));pouch.add(bit(.012,0xb48a3c,[0,.03,.04]));B.add(pouch);
    for(const [x,y,z] of[[.22,.56,.25],[-.12,.6,.3],[.3,.47,.18]])B.add(bit(.028,0x5d4478,[x,y,z],[1,1,.5]));blush(r.hc,.27,-.12,.34,0xc87aa8)};

  /* 5 · Vesper: trench-coat skirt with pocket flaps, double-breasted buttons, collar, buckle */
  C[5]=r=>{const B=r.body,coat=0xa98a5c;B.add(D(S.cyl(.2,.25,.2,M(coat),[0,-.04,0])));for(const s of[-1,1]){const f=flat(.1,.03,.02,0x8e7048,[.13*s,-.01,.205],[0,.55*s,0],true);B.add(f)}
    for(const x of[-.06,.06])for(const y of[.17,.27])B.add(bit(.02,0xb48a3c,[x,y,.19],[1,1,.5]));
    B.add(D(S.tor(.12,.04,M(coat),[0,.46,0],[1.1,1,1],[PI/2,0,0])));B.add(D(S.rbox(.06,.05,.02,.01,M(0xb48a3c,{flat:1}),[0,.12,.19],null,null,true)));
    blush(r.hc,.24,-.12,.3,0xe07858);soles(r)};

  /* 6 · Rook: apron pockets with tools, rolled sleeves, work goggles on the forehead */
  C[6]=r=>{const B=r.body;B.add(flat(.15,.09,.012,0x245450,[-.09,.16,.19],null,true));B.add(flat(.13,.08,.012,0x245450,[.1,.16,.19],null,true));
    B.add(D(S.cyl(.018,.018,.07,M(0xe6c24a,{flat:1}),[.07,.23,.2],null,null,false)));B.add(D(S.cyl(.008,.008,.07,M(0x9aa0aa,{flat:1}),[.07,.29,.2],null,null,false)));
    B.add(D(S.cyl(.01,.01,.12,M(0xa8323a,{flat:1}),[.13,.24,.2],null,[0,0,-.15],false)));
    cuffs(r,0x8a8b94);
    if(!r.hat){const g=S.piv(0,.24,0);g.add(D(S.tor(.31,.022,M(0x3a2a20),[0,0,0],[1.08,.95,1],[PI/2,0,0])));
      for(const s of[-1,1]){const l=S.piv(.12*s,.02,.29);l.rotation.x=-.5;l.rotation.y=.35*s;l.add(D(S.cyl(.07,.07,.06,M(0xb48a3c),[0,0,0],null,[PI/2,0,0])));l.add(D(S.sph(.056,M(0x7ff0d0,{glow:1}),[0,0,.03],[1,1,.3],null,false)));g.add(l)}r.hc.add(g)}
    soles(r)};

  /* 7 · Atlas: shirt collar, pocket protector with pens, an ID badge on a lanyard */
  C[7]=r=>{const B=r.body;for(const s of[-1,1])B.add(D(S.cone(.045,.09,M(0xefe6d2),[.06*s,.44,.18],[1,1,.4],[PI,0,.5*s])));
    B.add(flat(.1,.1,.012,0xf4efe4,[-.12,.3,.2],null,true));[[-.145,0xa8323a],[-.115,0x3a5a9a],[-.09,0x2a2a30]].forEach(([x,c])=>{B.add(D(S.cyl(.01,.01,.09,M(c,{flat:1}),[x,.36,.207],null,null,false)))});
    B.add(flat(.075,.095,.01,0xf4efe4,[.13,.22,.215],null,true));B.add(flat(.075,.025,.012,0x3a5a9a,[.13,.255,.216]));B.add(flat(.03,.03,.012,0x8a9a7a,[.13,.21,.217]));
    blush(r.hc,.24,-.1,.3,0xc98a6e);soles(r,0x2e4224)};

  /* ---- monsters ---- */
  /* Golem: glowing cracks, moss, a heavy brow, rubble at its feet */
  MN[1]=r=>{const B=r.body,glow=M(0xff7a3a,{glow:1});[[-.12,.7,.4],[-.06,.64,-.5],[.14,.38,.6],[.2,.32,-.3]].forEach(([x,y,a])=>B.add(D(S.box(.13,.016,.01,glow,[x,y,.252],null,[0,0,a],false))));
    for(const s of[-1,1])B.add(D(S.sph(.12,M(0x5e7a3a),[.3*s,.86,.04],[1.3,.32,1.1])));r.head.add(D(S.box(.46,.07,.1,M(0x5a5650),[0,.13,.18])));
    for(const [x,z,k] of[[-.42,.22,.06],[.45,.15,.05],[.3,.3,.035],[-.25,.32,.03]])B.add(D(S.sph(k,M(0x7e7a74),[x,k*.7,z],[1.2,.8,1])))};
  /* Zombie: stitches over the scar, a torn hem, a bandaged arm */
  MN[2]=r=>{const hc=r.head;for(const t of[-.06,-.02,.02,.06])hc.add(D(S.box(.012,.055,.012,M(0x2a1c12,{nol:1}),[-.05+.955*t,.2+.296*t,.295],null,[0,0,.3+PI/2],false)));
    for(let i=0;i<6;i++){const a=-1.1+i*.44;r.body.add(D(S.cone(.045,.09,M(0x5a5a6a),[Math.sin(a)*.19,.33,Math.cos(a)*.16],null,[PI,0,0])))}
    r.armR.add(D(S.tor(.07,.02,M(0xe6dcc4),[0,0,.22])));r.armR.add(D(S.tor(.068,.018,M(0xd8ccb0),[0,0,.27])))};
  /* Imp: fangs, gold horn rings */
  MN[3]=r=>{for(const s of[-1,1]){r.mouth.add(D(S.cone(.02,.06,M(0xf4efe4,{nol:1}),[.05*s,-.01,.02],null,[PI,0,0],false)));
      const g=S.piv(.26*s,.42,0);g.rotation.z=-.4*s;g.add(D(S.tor(.075,.016,M(0xc9a447),[0,-.06,0],null,[PI/2,0,0])));r.head.add(g)}};
  /* Fork Bomb: a glossy highlight and a riveted collar */
  MN[4]=r=>{const hc=r.head;hc.add(D(S.sph(.09,M(0xffffff,{glow:1,op:.55}),[-.2,.24,.36],[1,.6,.3],[0,0,.5],false)));hc.add(D(S.sph(.04,M(0xffffff,{glow:1,op:.5}),[-.3,.12,.33],[1,.7,.3],null,false)));
    hc.add(D(S.tor(.12,.018,M(0x8a8a96),[0,.43,0],null,[PI/2,0,0])));for(let i=0;i<5;i++){const a=i/5*PI*2;hc.add(bit(.014,0xc9c9d2,[Math.cos(a)*.115,.48,Math.sin(a)*.115]))}};
  /* Slime: glossy highlights, surface bubbles, a puddle and drips */
  MN[5]=r=>{const hc=r.head;hc.add(D(S.sph(.08,M(0xffffff,{glow:1,op:.6}),[-.22,.58,.37],[1.3,.7,.3],[0,0,.6],false)));hc.add(D(S.sph(.035,M(0xffffff,{glow:1,op:.5}),[-.34,.5,.33],[1,1,.3],null,false)));
    for(const [x,y,z,k] of[[.3,.45,.39,.05],[-.35,.3,.37,.04],[.12,.62,.33,.035],[.38,.22,.33,.03]])hc.add(D(S.sph(k,M(0x8cc47a),[x,y,z])));
    r.body.add(D(S.cyl(.58,.62,.03,M(0x4e8a42),[0,.015,0],[1,1,.9])));for(const [x,z] of[[-.48,.18],[.42,.26],[.1,.48]])r.body.add(D(S.sph(.05,M(0x6aa25a),[x,.03,z],[1,.6,1])))};
  /* Memory Leak: a glossy highlight, a rim on the puddle, scattered droplets */
  MN[6]=r=>{r.head.add(D(S.sph(.08,M(0xffffff,{glow:1,op:.55}),[-.17,.22,.34],[1.2,.7,.3],[0,0,.5],false)));
    r.body.add(D(S.tor(.34,.018,M(0x4a6a88),[0,.016,0],[1,.7,1],[PI/2,0,0])));for(const [x,z] of[[-.5,.1],[.48,-.05],[.36,.3],[-.3,.36]])r.body.add(D(S.sph(.035,M(0x6e8fb0),[x,.02,z],[1,.5,1])))};
  /* Gremlin: earrings, claws, a belt with a bug badge, toe claws */
  MN[7]=r=>{const B=r.body;for(const s of[-1,1])r.head.add(D(S.tor(.045,.012,M(0xc9a447),[.5*s,-.02,.03])));
    for(const a of[r.armL,r.armR])for(const x of[-.03,0,.03])a.add(D(S.cone(.014,.05,M(0xf4efe4,{nol:1}),[x,-.37,.03],null,[PI,0,0],false)));
    B.add(D(S.tor(.205,.026,M(0x4a3424),[0,.33,0],[1.08,.9,1],[PI/2,0,0])));const badge=D(S.cyl(.04,.04,.02,M(0xc9a447),[0,.33,.2],null,[PI/2,0,0]));badge.add(bit(.016,0xa8321e,[0,.012,0],[1,.6,1]));B.add(badge);
    for(const s of[-1,1])for(const x of[-.025,.025])B.add(D(S.cone(.014,.045,M(0xf4efe4,{nol:1}),[.1*s+x,.04,.1],null,[PI/2,0,0],false)))};
})();
