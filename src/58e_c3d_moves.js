/* ==== 5.3 personalities: every character moves in its own way. Each function gets the pose the shared animator
   worked out (o.aL/o.aR are arm angles [raise, forward, twist]; o.lL/o.lR leg swing) and reshapes it.
   o.s is the state: idle, wave, cheer, think, alert, boss, attack, hurt, dead, dodge, walk. ==== */
(function(){if(!C3D.ok)return;const P=C3D.PERS;const sin=Math.sin,cos=Math.cos,abs=Math.abs,PI=Math.PI;
  const step=(x,n)=>Math.round(x*n)/n;            /* robotic stepping */
  const pulse=(t,period,len)=>{const p=(t%period)/len;return p<1?sin(p*PI):0}; /* 0..1..0 once every period */

  /* 0 · Pip: stepped, mechanical motion; spins when happy */
  P.c0=o=>{const {s,t,k,A,B,H}=o;
    if(s==='idle'){if(H){H.rotation.y=step(sin(t*.5+o.ph),3)*.22*k;H.rotation.z=0}B.scale.set(1,1,1);A.position.y=.012*step(sin(t*3),2)*k}
    if(s==='wave'){o.aR=[-2.4,0,step(sin(t*8),2)*.45*k];if(H)H.rotation.z=-.15}
    if(s==='cheer'){A.rotation.y+=(t*5)%(PI*2)*k;A.position.y=abs(sin(t*6))*.1*k;o.aL=[2.6,0,0];o.aR=[-2.6,0,0]}
    if(s==='think'&&H){H.rotation.z=.25+step(sin(t*6),2)*.04*k;o.aR=[-.4,-1.4,0]}
    if(s==='attack'){const p=(sin(t*8)+1)/2*k;o.aR=[-.2,-1.55,0];o.r.armR.position.z=.15*p;A.position.z=.1*p}else if(o.r.armR)o.r.armR.position.z=0};

  /* 1 · Ore: steady miner; taps a foot, scratches the helmet, swings the pickaxe */
  P.c1=o=>{const {s,t,k,A,B,H}=o;
    if(s==='idle'){o.lR=-.25*pulse(t,3.2,.5)*k;if(H)H.rotation.x=.05*pulse(t,4.1,.6)*k}
    if(s==='wave'){o.aR=[-2.7,0,0];A.position.y=abs(sin(t*9))*.025*k;o.r.armR.rotation&&0;o.aR[1]=.3*sin(t*9)*k}
    if(s==='cheer'){const p=abs(sin(t*4.5))*k;A.position.y=p*.15;B.rotation.x=-.15+.25*p;o.aR=[-2.9,0,0];o.aL=[1.2,0,0]}
    if(s==='think'){o.aL=[2.5+.15*sin(t*12)*k,-.4,0];o.aR=[-.15,0,0];if(H)H.rotation.z=-.15}
    if(s==='attack'){const p=(t*2.2)%1;const sw=p<.6?p/.6:1-(p-.6)/.4;o.aR=[-.3,-(2.9-3.1*sw)*k,0];B.rotation.x=.3*sw*k;A.position.z=.12*sw*k}};

  /* 2 · Marlo: sways like a deck at sea, salutes, peers through the spyglass */
  P.c2=o=>{const {s,t,k,A,B,H}=o;A.rotation.z=.05*sin(t*1.3+o.ph)*k;
    if(s==='idle'){B.rotation.z=-.03*sin(t*1.3+o.ph)*k}
    if(s==='wave'){o.aR=[-2.2,-.9,0];if(H)H.rotation.x=-.12;A.position.y=0}
    if(s==='cheer'){A.rotation.y+=sin(t*3)*1.2*k;A.position.y=abs(sin(t*6))*.08*k;o.aR=[-2.6,0,0];o.aL=[2.6,0,0]}
    if(s==='think'){o.aL=[.4,-1.75,.2];if(H){H.rotation.y=.25;H.rotation.x=-.05}}
    if(s==='attack'){const p=(sin(t*9)+1)/2*k;o.aL=[.4,-1.4-.3*p,0];A.position.z=.15*p}};

  /* 3 · Bastion: at attention; sharp guard glances, a ceremonial key salute, shield charge */
  P.c3=o=>{const {s,t,k,A,B,H}=o;
    if(s==='idle'){B.scale.set(1,1+.008*sin(t*2)*k,1);if(H){const g=(t+o.ph)%6;H.rotation.y=(g>4&&g<4.6?.5:g>4.6&&g<5.2?-.5:0)*k;H.rotation.z=0}o.aL=[.08,0,0];o.aR=[-.08,0,0]}
    if(s==='wave'){o.aR=[-1.0,-1.5,0];if(H)H.rotation.x=-.08}
    if(s==='cheer'){const p=abs(sin(t*4))*k;o.lL=-.5*p;A.position.y=.04*p;o.aR=[-2.8,0,0];o.aL=[.3,-1.1*p,0]}
    if(s==='think'&&H){H.rotation.set(0,.35,0)}
    if(s==='attack'){const p=(sin(t*6)+1)/2*k;o.aL=[.3,-1.5,0];A.position.z=.28*p;B.rotation.x=.25*p}};

  /* 4 · Octavia: floats; wiggly two-armed waves, twirls, taps her head with the wrench */
  P.c4=o=>{const {s,t,k,A,B,H}=o;A.position.y+=.035*sin(t*1.9+o.ph)*k;B.rotation.z=.04*sin(t*1.2)*k;
    if(s==='wave'){o.aL=[1.6+.5*sin(t*7)*k,0,0];o.aR=[-1.6-.5*sin(t*7+1.5)*k,0,0]}
    if(s==='cheer'){A.rotation.y+=(t*4)%(PI*2)*k;A.position.y+=.1+.04*sin(t*8)*k;o.aL=[2.4,0,0];o.aR=[-2.4,0,0]}
    if(s==='think'){o.aR=[-2.2-.2*abs(sin(t*6))*k,-.4,0];if(H)H.rotation.z=-.12}
    if(s==='attack'){o.aR=[-1.4,-1.2,0];o.r.armR.rotation&&0;A.position.z=.1*(sin(t*8)+1)/2*k}};

  /* 5 · Vesper: sly head tilts, a two-finger brim tip, magnifier to the eye, a quick lunge */
  P.c5=o=>{const {s,t,k,A,B,H}=o;
    if(s==='idle'){if(H)H.rotation.z=.1*sin(t*.6+o.ph)*k;const g=pulse(t+o.ph,7,1.2);o.aR=[-.12-.4*g*k,-1.1*g*k,0]}
    if(s==='wave'){const p=pulse(t,1.4,.9);o.aR=[-2.4-.3*p,-.6,0];if(H)H.rotation.z=-.18}
    if(s==='cheer'){const p=abs(sin(t*5))*k;A.position.y=.1*p;o.aR=[-2.3-.4*p,0,0];o.aL=[.3,0,0]}
    if(s==='think'){o.aR=[-.6,-1.75,.1];B.rotation.x=.12;if(H)H.rotation.x=.08}
    if(s==='attack'){const p=(sin(t*9)+1)/2*k;o.aR=[-.4,-1.6,0];A.position.z=.3*p;B.rotation.x=.3*p}};

  /* 6 · Rook: fidgety; rubs his hands, sneaky fast finger wiggles, throws gadgets */
  P.c6=o=>{const {s,t,k,A,B,H}=o;
    if(s==='idle'){const f=sin(t*7)*.08*k;o.aL=[-.25,-.75+f,0];o.aR=[.25,-.75-f,0]}
    if(s==='wave'){o.aL=[1.4,-.3,0];o.aR=[-1.4,-.3,0];o.aL[0]+=.25*sin(t*16)*k;o.aR[0]-=.25*sin(t*16+1)*k}
    if(s==='cheer'){const f=sin(t*14)*.12*k;o.aL=[-.25,-1.0+f,0];o.aR=[.25,-1.0-f,0];A.position.y=abs(sin(t*5))*.09*k;if(H)H.rotation.z=.15*sin(t*5)*k}
    if(s==='think'){o.aL=[-.2,-1.3,0];o.aR=[.2,-1.3+.1*sin(t*5)*k,0];if(H)H.rotation.z=.2}
    if(s==='attack'){const p=(t*1.8)%1;o.aR=[-1.2,(p<.5?2:-2.4+p)*k,0];B.rotation.x=.2*p*k}};

  /* 7 · Atlas: everything at half speed; sips coffee, slow waves, checks the clipboard */
  P.c7=o=>{const {s,t,k,A,B,H}=o;const tt=t*.55;
    if(s==='idle'){B.scale.set(1,1+.012*sin(tt*2)*k,1);const sip=pulse(t+o.ph,9,2.2)*k;o.aR=[-.15-.35*sip,-1.6*sip,0];if(H){H.rotation.y=.12*sin(tt*.5)*k;H.rotation.x=-.1*sip}}
    if(s==='wave'){o.aL=[1.9+.25*sin(tt*7)*k,0,0];o.aR=[-.12,0,0]}
    if(s==='cheer'){const p=abs(sin(tt*4))*k;o.aL=[1.6+.6*p,0,0];o.aR=[-1.6-.6*p,0,0];B.rotation.z=.06*sin(tt*6)*k;A.position.y=0}
    if(s==='think'){o.aL=[.3,-1.3,0];if(H)H.rotation.x=.18}
    if(s==='attack'){const p=(sin(t*4)+1)/2*k;B.rotation.x=-.2*p;A.position.z=.2*p}};

  /* ---- monsters ---- */
  /* Golem: heavy sway; slams both fists down */
  P.m1=o=>{const {s,t,k,A,B}=o;if(s==='idle'){A.rotation.z=.04*sin(t*1.1)*k}
    if(s==='attack'||s==='boss'){const p=(t*1.6)%1;const up=p<.55?p/.55:1-(p-.55)/.45;o.aL=[2.6*up,0,0];o.aR=[-2.6*up,0,0];A.position.y=(p>.55&&p<.65?-.03:0)*k;B.rotation.x=.2*(1-up)*k}};
  /* Zombie: shambling lurch, arms reaching */
  P.m2=o=>{const {s,t,k,A}=o;if(s==='attack'){const p=(sin(t*5)+1)/2*k;A.position.z=.3*p;A.rotation.x=.2*p}if(s==='idle')A.position.x=.04*sin(t*.8)*k};
  /* Imp: darting hover and dive */
  P.m3=o=>{const {s,t,k,A}=o;if(s==='idle')A.position.x=.06*sin(t*1.7)*k;if(s==='attack'){const p=(t*1.5)%1;A.position.z=.4*sin(p*PI)*k;A.position.y-=.15*sin(p*PI)*k;A.rotation.x=.5*sin(p*PI)*k}};
  /* Fork Bomb: rocks on its round bottom, swells before it bursts */
  P.m4=o=>{const {s,t,k,A,B}=o;A.rotation.z=.12*sin(t*2.4)*k;if(s==='attack'||s==='boss'){const p=abs(sin(t*6))*k;B.scale.set(1+.12*p,1+.12*p,1+.12*p)}};
  /* Slime: squash and leap */
  P.m5=o=>{const {s,t,k,A,B}=o;if(s==='attack'){const p=(t*1.4)%1,j=sin(p*PI)*k;A.position.y=.35*j;A.position.z=.25*j;B.scale.set(1-.15*j,1+.2*j,1-.15*j)}
    if(s==='idle'){const h=pulse(t+o.ph,4,.6)*k;A.position.y=.12*h}};
  /* Memory Leak: slow swelling, drifting sideways */
  P.m6=o=>{const {s,t,k,A,B}=o;A.position.x=.05*sin(t*.6)*k;const sw=s==='attack'||s==='boss'?.1:.03;B.scale.setScalar(1+sw*sin(t*2.2)*k)};
  /* Gremlin: jittery hops, alternating scratches */
  P.m7=o=>{const {s,t,k,A}=o;if(s==='idle'){A.position.y=.05*abs(sin(t*7))*pulse(t+o.ph,2.5,.8)*k}
    if(s==='attack'||s==='boss'){const a=sin(t*12)*k;o.aL=[1.2+.8*a,-.6,0];o.aR=[-1.2+.8*a,-.6,0];A.position.z=.12*abs(a)}};
})();
