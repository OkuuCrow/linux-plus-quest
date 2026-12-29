/* ==== 3D characters: one shared WebGL renderer draws every on-screen character into its own small canvas.
   spr()/chr()/mon() return <canvas class="c3d"> placeholders when WebGL works, and the original SVG art otherwise. ==== */
const C3D=(()=>{
  const T=typeof THREE!=='undefined'?THREE:null;let ok=false,R=null,RW=0,RH=0,scene,cam,lights;
  let soft=false;try{if(T&&typeof document!=='undefined'){const t=document.createElement('canvas');const g=t.getContext&&(t.getContext('webgl2')||t.getContext('webgl'));ok=!!g;if(g){const di=g.getExtension('WEBGL_debug_renderer_info');const nm=String(g.getParameter(di?di.UNMASKED_RENDERER_WEBGL:g.RENDERER));soft=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(nm);const lc=g.getExtension('WEBGL_lose_context');lc&&lc.loseContext()}}}catch(e){ok=false}
  const stages=new Map();let raf=0,last=0,mouseX=0,mouseY=0,slow=0;
  /* ---------- materials ---------- */
  let GRAD=null;const MATS={};
  function grad(){if(GRAD)return GRAD;const d=new Uint8Array([84,84,84,255,140,140,140,255,196,196,196,255,236,236,236,255,255,255,255,255]);GRAD=new T.DataTexture(d,5,1,T.RGBAFormat);GRAD.minFilter=GRAD.magFilter=T.NearestFilter;GRAD.needsUpdate=true;return GRAD}
  function M(c,o={}){const k=c+(o.map?o.map.uuid:'')+JSON.stringify({...o,map:0});if(MATS[k])return MATS[k];let m;
    if(o.glow)m=new T.MeshBasicMaterial({color:c,transparent:!!o.op,opacity:o.op||1});
    else if(o.glass)m=new T.MeshPhongMaterial({color:c,transparent:true,opacity:o.op||.3,shininess:90,depthWrite:false});
    else{m=new T.MeshToonMaterial({color:c,gradientMap:grad(),map:o.map||null,transparent:!!o.op,opacity:o.op||1});look(m,o.flat)}
    m.userData.nol=!!(o.glow||o.glass||o.nol);return MATS[k]=m}
  /* 5.3 look: a painted grain from object-space value noise (skipped on software rendering) and a warm toon rim band.
     Both run in the shader, so they add detail without adding a single vertex. */
  const NOISE='varying vec3 vLP;float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}'+
    'float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
  function look(m,flat){const grain=!soft&&!flat;m.customProgramCacheKey=()=>'lpq'+(grain?1:0);
    m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('void main() {','varying vec3 vLP;\nvoid main() {').replace('#include <begin_vertex>','#include <begin_vertex>\nvLP=position;');
      sh.fragmentShader=sh.fragmentShader.replace('void main() {',NOISE+'void main() {')
        .replace('#include <color_fragment>','#include <color_fragment>\n'+(grain?'float gr=.62*vn(vLP*22.)+.38*vn(vLP*57.);diffuseColor.rgb*=.92+.14*gr;':''))
        .replace('#include <opaque_fragment>','{float rimF=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.,.88,.66)*smoothstep(.6,.76,rimF)*.32;}\n#include <opaque_fragment>')}}
  const OUT=()=>MATS.__out||(MATS.__out=new T.ShaderMaterial({uniforms:{t:{value:.018},c:{value:new T.Color(0x2a1c12)}},side:T.BackSide,
    vertexShader:'uniform float t;void main(){vec3 p=position+normalize(normal)*t;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}',
    fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.0);}'}));
  /* canvas textures (stripes, hex shells, rings) */
  const TEX={};function tex(key,draw,w=128,h=128){if(TEX[key])return TEX[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return TEX[key]=t}
  /* ---------- geometry helpers ---------- */
  const G={};const geo=(k,f)=>G[k]||(G[k]=f());
  function rbox(w,h,d,r){return geo(`rb${w},${h},${d},${r}`,()=>{const g=new T.BoxGeometry(w,h,d,8,8,8),p=g.attributes.position,v=new T.Vector3(),hw=w/2-r,hh=h/2-r,hd=d/2-r;
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const ix=Math.max(-hw,Math.min(hw,v.x)),iy=Math.max(-hh,Math.min(hh,v.y)),iz=Math.max(-hd,Math.min(hd,v.z));const n=new T.Vector3(v.x-ix,v.y-iy,v.z-iz);if(n.lengthSq()>0)n.normalize().multiplyScalar(r);p.setXYZ(i,ix+n.x,iy+n.y,iz+n.z)}
    g.computeVertexNormals();return g})}
  function mesh(g,m,pos,scl,rot,outline=true){const o=new T.Mesh(g,m);if(pos)o.position.set(...pos);if(scl)typeof scl==='number'?o.scale.setScalar(scl):o.scale.set(...scl);if(rot)o.rotation.set(...rot);
    if(outline&&!m.userData.nol){const ol=new T.Mesh(g,OUT());ol.userData.ol=1;o.add(ol)}return o}
  const S={
    sph:(r,c,p,s,ro,o)=>mesh(geo('s'+r,()=>new T.SphereGeometry(r,26,18)),typeof c==='object'?c:M(c),p,s,ro,o),
    hemi:(r,c,p,s,ro,o)=>mesh(geo('h'+r,()=>new T.SphereGeometry(r,22,9,0,Math.PI*2,0,Math.PI/2)),typeof c==='object'?c:M(c),p,s,ro,o),
    cap:(r,l,c,p,s,ro,o)=>mesh(geo(`c${r},${l}`,()=>new T.CapsuleGeometry(r,l,6,14)),typeof c==='object'?c:M(c),p,s,ro,o),
    cyl:(rt,rb,h,c,p,s,ro,o,seg=18)=>mesh(geo(`y${rt},${rb},${h},${seg}`,()=>new T.CylinderGeometry(rt,rb,h,seg)),typeof c==='object'?c:M(c),p,s,ro,o),
    cone:(r,h,c,p,s,ro,o,seg=18)=>mesh(geo(`k${r},${h},${seg}`,()=>new T.ConeGeometry(r,h,seg)),typeof c==='object'?c:M(c),p,s,ro,o),
    box:(w,h,d,c,p,s,ro,o)=>mesh(geo(`b${w},${h},${d}`,()=>new T.BoxGeometry(w,h,d)),typeof c==='object'?c:M(c),p,s,ro,o),
    rbox:(w,h,d,r,c,p,s,ro,o)=>mesh(rbox(w,h,d,r),typeof c==='object'?c:M(c),p,s,ro,o),
    tor:(R,t,c,p,s,ro,o,arc=Math.PI*2)=>mesh(geo(`t${R},${t},${arc}`,()=>new T.TorusGeometry(R,t,8,22,arc)),typeof c==='object'?c:M(c),p,s,ro,o),
    tube:(pts,r,c,o=true,taper=0)=>{const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const g=new T.TubeGeometry(cv,24,r,10,false);
      if(taper){const p=g.attributes.position,n=g.attributes.normal,seg=25,rad=11;for(let i=0;i<p.count;i++){const k=Math.floor(i/rad)/(seg-1),sc=1-taper*k;const cp=cv.getPointAt(Math.min(1,k));p.setXYZ(i,cp.x+(p.getX(i)-cp.x)*sc,cp.y+(p.getY(i)-cp.y)*sc,cp.z+(p.getZ(i)-cp.z)*sc)}g.computeVertexNormals()}
      const tm=mesh(g,typeof c==='object'?c:M(c),null,null,null,o);
      /* round caps so no open tube end ever shows its hollow inside */
      const p0=cv.getPointAt(0),p1=cv.getPointAt(1);const m0=typeof c==='object'?c:M(c);
      tm.add(mesh(geo('s'+r,()=>new T.SphereGeometry(r,14,10)),m0,[p0.x,p0.y,p0.z],null,null,o));
      const r1=Math.max(.004,r*(1-taper));tm.add(mesh(geo('s'+r1,()=>new T.SphereGeometry(r1,14,10)),m0,[p1.x,p1.y,p1.z],null,null,o));
      return tm},
    grp:(...kids)=>{const g=new T.Group();kids.forEach(k=>k&&g.add(k));return g},
    piv:(x,y,z,...kids)=>{const g=new T.Group();g.position.set(x,y,z);kids.forEach(k=>k&&g.add(k));return g},
    det:o=>{o.userData.det=1;return o},M,tex};
  /* ---------- shared face parts ---------- */
  function eye(r,iris=0x2a1c12,x=0,y=0,z=0){const g=S.piv(x,y,z);g.add(S.sph(r,0xfbf6ea,[0,0,0],[1,1.15,.7]));const pu=S.piv(0,0,r*.55);pu.add(S.sph(r*.62,M(iris,{nol:1}),[0,0,0],[1,1.1,.5],null,false));pu.add(S.sph(r*.2,M(0xffffff,{glow:1}),[r*.22,r*.28,r*.25],null,null,false));pu.add(S.det(S.sph(r*.08,M(0xffffff,{glow:1}),[-r*.2,-r*.24,r*.27],null,null,false)));g.add(pu);g.userData.pupil=pu;return g}
  function mouthPart(w,x,y,z,inner=0x4a1a16){const g=S.piv(x,y,z);const m=S.sph(w,M(inner,{nol:1}),[0,0,0],[1,1,.45],null,false);const tg=S.sph(w*.6,M(0xc45a5a,{nol:1}),[0,-w*.45,w*.1],[1,.5,.5],null,false);m.add(tg);g.add(m);g.userData.m=m;return g}
  function brow(w,c,x,y,z,side){const b=S.box(w,w*.22,w*.25,M(c,{nol:1}),[x,y,z],null,null,false);b.userData.side=side;return b}
  /* builders are registered by other files */
  const BUILD={},MONB={},WEAR3={},FACE3={},DETAIL={crew:{},mon:{}},PERS={};
  function build(kind,d,wear,face){const B=kind==='mon'?MONB[d]:BUILD[d];if(!B)return null;const rig=B();rig.kind=kind;rig.d=d;
    if(kind!=='mon'){if(wear&&WEAR3[wear]&&rig.hatAt){const h=WEAR3[wear]();rig.hatAt.add(h);rig.hat=h}if(face&&FACE3[face]&&rig.faceAt){const f=FACE3[face]();rig.faceAt.add(f)}}
    const D=DETAIL[kind==='mon'?'mon':'crew'][d];if(D)try{D(rig)}catch(e){console.error(e)}
    rig.dets=[];rig.root.traverse(o=>{o.frustumCulled=false;if(o.userData.det)rig.dets.push(o)});return rig}
  /* ---------- animation ---------- */
  const lerp=(a,b,k)=>a+(b-a)*k;const MOODOF={idle:'idle',walk:'idle',attack:'boss',hurt:'hurt',cheer:'happy',think:'think',boss:'boss',alert:'happy',wave:'happy',dodge:'think',happy:'happy',angry:'boss',dead:'hurt'};
  function vowel(ch){if(!ch)return 0;const c=ch.toLowerCase();if('aeiouy'.includes(c))return 1;if('mbp'.includes(c))return .05;if(/[a-z0-9]/.test(c))return .55;return .1}
  function animate(st,t,dt,live){const r=st.rig;if(!r)return;let s=st.state;const now=performance.now();
    const poke=st.poke&&now-st.poke<1700;if(poke&&s==='idle')s='wave';
    const mood=MOODOF[s]||'idle';const A=r.root,B=r.body,H=r.head;const k=live?1:0;const ph=st.seed;
    /* defaults */
    A.position.set(0,0,0);A.rotation.set(0,st.flip?-.5:(st.kind==='mon'?-.35:.32)*(st.face||1),0);B.rotation.set(0,0,0);B.scale.set(1,1,1);if(H){H.rotation.set(0,0,0)}
    const br=Math.sin(t*2.1+ph)*k;B.scale.y=1+.018*br;B.scale.x=B.scale.z=1-.008*br;
    if(H){H.rotation.z=.05*Math.sin(t*.9+ph)*k;H.rotation.y=.18*Math.sin(t*.47+ph)*k;H.rotation.x=.04*Math.sin(t*.7)*k}
    let aL=[.12,0,0],aR=[-.12,0,0],lL=0,lR=0;
    if(r.arm2){aL=[.35,0,0];aR=[-.35,0,0]}
    const sw=Math.sin(t*1.6+ph)*.05*k;aL[0]+=sw;aR[0]-=sw;
    switch(s){
      case 'wave':aR=[-2.5+.35*Math.sin(t*9)*k,0,-.2];if(H)H.rotation.z=-.12;break;
      case 'cheer':A.position.y=Math.abs(Math.sin(t*5.2))*.13*k;aL=[2.55+.2*Math.sin(t*10)*k,0,0];aR=[-2.55-.2*Math.sin(t*10)*k,0,0];if(H)H.rotation.x=-.12;break;
      case 'alert':A.position.y=Math.abs(Math.sin(t*3.4))*.06*k;aR=[-2.2,0,-.3];break;
      case 'think':if(H){H.rotation.z=.2;H.rotation.x=-.06}aR=[-.5,-1.2,0];aL=[.45,-.6,0];break;
      case 'boss':case 'attack':B.rotation.x=.16;if(H)H.rotation.x=-.12;aL=[.75,0,.3];aR=[-.75,0,.3];A.position.y=Math.abs(Math.sin(t*6))*.02*k;
        if(s==='attack'){const p=(Math.sin(t*7)+1)/2*k;A.position.z=.25*p;aR=[-1.6+p,-.6,0]}break;
      case 'hurt':case 'dead':{const e=Math.max(0,1-((now-st.born)/700));A.position.x=Math.sin(t*45)*.05*e*k;B.rotation.x=-.18;if(H)H.rotation.x=.15;
        if(s==='dead'){const f=Math.min(1,(now-st.born)/450);A.rotation.x=-1.3*f;A.position.z=-.3*f;A.position.y=.04*f;A.position.x=0}break}
      case 'dodge':B.rotation.x=-.25;A.position.x=-.12;break;
      case 'walk':lL=.5*Math.sin(t*7);lR=-lL;A.position.y=Math.abs(Math.sin(t*7))*.03;break}
    /* 5.3: each character's own way of moving overrides the shared poses */
    const pf=PERS[(st.kind==='mon'?'m':'c')+st.d];if(pf){const o={s,t,k,A,B,H,r,aL,aR,lL,lR,now,st,ph,born:st.born};pf(o);aL=o.aL;aR=o.aR;lL=o.lL;lR=o.lR}
    if(r.armL){r.armL.rotation.set(aL[1],aL[2],-aL[0]);r.armR.rotation.set(aR[1],aR[2],-aR[0])}
    if(r.legL){r.legL.rotation.x=lL;r.legR.rotation.x=lR}
    /* eyes: blink + follow the pointer */
    if(r.eyes){let bl=1;if(live){if(now>st.nextBlink){st.blinkAt=now;st.nextBlink=now+2200+Math.random()*3200}const b=(now-st.blinkAt)/130;if(b<1)bl=.12+.88*Math.abs(b*2-1)}
      if(mood==='hurt')bl=Math.min(bl,.35);if(mood==='happy'&&s==='cheer')bl=Math.min(bl,.55);
      let lx=0,ly=0;if(live&&st.rect){const cx=st.rect.left+st.rect.width/2,cy=st.rect.top+st.rect.height*.3;lx=Math.max(-1,Math.min(1,(mouseX-cx)/400))*(st.flip?-1:1);ly=Math.max(-1,Math.min(1,(mouseY-cy)/400))}
      if(s==='think'){lx=.5;ly=-.8}
      for(const e of r.eyes){e.scale.y=bl;const p=e.userData.pupil;if(p){p.position.x=lerp(p.position.x,lx*e.userData.rad*.35,.2);p.position.y=lerp(p.position.y,-ly*e.userData.rad*.3,.2)}}}
    if(r.brows)for(const b of r.brows){const sd=b.userData.side;b.rotation.z=mood==='boss'?-.45*sd:mood==='think'?(sd>0?.25:-.05):mood==='happy'?.12*sd:0;b.position.y=b.userData.y0+(mood==='happy'?.03:mood==='boss'?-.02:0)}
    /* mouth: synced to dialog typing, a hello on hover, a grin when happy */
    if(r.mouth){let target=mood==='happy'?.35:mood==='boss'?.18:mood==='hurt'?.5:0;
      const dlg=st.el.closest&&st.el.closest('.dlg');const talking=live&&dlg&&dlg.classList.contains('typing');
      if(talking)target=.15+.85*vowel(typeof TW!=='undefined'?TW.ch:'a')*(.7+.3*Math.sin(now/37));
      else if(poke&&now-st.poke<900)target=.25+.6*Math.abs(Math.sin((now-st.poke)/70));
      if(s==='cheer')target=Math.max(target,.6);
      st.mo=lerp(st.mo||0,target,live?.45:1);const m=r.mouth.userData.m;m.scale.y=.12+st.mo*.95;m.scale.x=(mood==='happy'?1.15:mood==='boss'?.85:1)*(1-.15*st.mo)}
    if(r.hat&&r.hat.userData.spin)r.hat.userData.spin.rotation.y=t*(r.hat.userData.spin===r.hat.children[0]?.8:9)*k;
    if(r.tick)r.tick(t,k,s,st)}
  /* ---------- stage management ---------- */
  function ensure(){if(R)return true;try{const cv=document.createElement('canvas');R=new T.WebGLRenderer({canvas:cv,antialias:!soft,alpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
    R.setClearColor(0,0);R.outputColorSpace=T.SRGBColorSpace;scene=new T.Scene();cam=new T.PerspectiveCamera(26,1,.1,50);
    const hemi=new T.HemisphereLight(0xfff3dc,0x5a3e2a,1.25);const key=new T.DirectionalLight(0xfff0d6,2.1);key.position.set(-2.5,4,5);const rim=new T.DirectionalLight(0xd9b26a,1.1);rim.position.set(3,2.5,-3);
    scene.add(hemi,key,rim);lights={key};
    const sh=new T.Mesh(new T.CircleGeometry(.5,32),new T.MeshBasicMaterial({map:tex('shadow',(g,w,h)=>{const r=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);r.addColorStop(0,'rgba(30,18,10,.45)');r.addColorStop(1,'rgba(30,18,10,0)');g.fillStyle=r;g.fillRect(0,0,w,h)}),transparent:true,depthWrite:false}));
    sh.rotation.x=-Math.PI/2;sh.position.y=.002;scene.add(sh);scene.userData.shadow=sh;
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;fallbackAll()});return true}catch(e){ok=false;return false}}
  function fallbackAll(){for(const [el,st] of stages){const span=document.createElement('span');span.innerHTML=st.kind==='mon'?MON_SVG(st.d,st.state,st.w):st.kind==='bust'?CHR_SVG(st.d,st.state,st.w):SPR_SVG(st.d,st.state,st.h);el.replaceWith(span.firstChild)}stages.clear()}
  function register(el){if(stages.has(el))return;const d=+el.dataset.d,kind=el.dataset.k;const st={el,d,kind,state:el.dataset.s||'idle',w:+el.dataset.w,h:+el.dataset.h,flip:el.dataset.flip==='1',face:1,
      seed:Math.random()*6,born:performance.now(),nextBlink:performance.now()+800+Math.random()*2500,blinkAt:-1e9,mo:0,dirty:true};
    st.rig=build(kind==='mon'?'mon':'crew',d,el.dataset.hat,el.dataset.face);if(!st.rig)return;st.ctx=el.getContext('2d');
    el.addEventListener('pointerenter',()=>{if(motionOn()){st.poke=performance.now();st.dirty=true}});
    stages.set(el,st);loop()}
  function frame(st,cw,ch){const r=st.rig;const kind=st.kind,H=r.H||1.6,hy=r.headY||1.15,hr=r.headR||.42;let cy,fh;
    if(kind==='bust'){const hat=r.hat?1:0;cy=hy-hr*.12+hat*hr*.32;fh=hr*(3.2+hat*.75)}else{cy=H*.53;fh=H*1.14}
    if(kind==='mon'){cy=H*.5;fh=H*1.25}
    if(kind==='body'&&r.hat){fh*=1.16;cy+=H*.07}
    if(kind!=='bust'&&r.wide)fh*=r.wide;
    const asp=cw/ch;const fov=cam.fov*Math.PI/180;let dist=(fh/2)/Math.tan(fov/2);if(asp<.62)dist*=.62/asp;
    cam.aspect=asp;cam.position.set(0,cy+(kind==='bust'?.04:.22),dist);cam.lookAt(0,cy,0);cam.updateProjectionMatrix()}
  function draw(st){const el=st.el,rc=st.rect;const dpr=window.C3DPX?window.C3DPX:soft?Math.min(1.25,window.devicePixelRatio||1):Math.min(2,window.devicePixelRatio||1);const cw=Math.max(8,Math.round(rc.width*dpr)),ch=Math.max(8,Math.round(rc.height*dpr));
    if(el.width!==cw||el.height!==ch){el.width=cw;el.height=ch}
    if(cw>RW||ch>RH){RW=Math.max(RW,cw,256);RH=Math.max(RH,ch,256);R.setSize(RW,RH,false)}
    R.setViewport(0,0,cw,ch);R.setScissor(0,0,cw,ch);R.setScissorTest(true);R.clear();
    const small=rc.width<76;if(st.small!==small){st.small=small;st.rig.dets.forEach(o=>o.visible=!small)}
    frame(st,cw,ch);scene.add(st.rig.root);scene.userData.shadow.scale.setScalar(st.rig.shadow||1);scene.userData.shadow.visible=st.kind!=='bust';
    R.render(scene,cam);scene.remove(st.rig.root);st.ctx.clearRect(0,0,cw,ch);st.ctx.drawImage(R.domElement,0,RH-ch,cw,ch,0,0,cw,ch)}
  function tick(ts){raf=0;if(!ok)return;const live=motionOn()&&document.visibilityState==='visible';const minGap=soft?90:(slow>3?50:33);
    if(live&&ts-last<minGap){raf=requestAnimationFrame(tick);return}const dt=Math.min(.1,(ts-last)/1000);last=ts;if(!ensure())return;const t0=performance.now();
    const vh=window.innerHeight,vw=window.innerWidth;let any=false;const due=[];
    for(const [el,st] of stages){if(!el.isConnected){stages.delete(el);continue}any=true;
      const rc=el.getBoundingClientRect();if(rc.width<2||rc.bottom<-40||rc.top>vh+40||rc.right<-40||rc.left>vw+40)continue;
      const resized=!st.rect||rc.width!==st.rect.width||rc.height!==st.rect.height;st.rect=rc;
      if(!live&&!st.dirty&&!resized)continue;
      const dlg=el.closest('.dlg');st.pri=(dlg&&dlg.classList.contains('typing'))||(st.poke&&performance.now()-st.poke<1700)?0:(st.dirty||resized?1:2);due.push(st)}
    due.sort((a,b)=>a.pri-b.pri||(a.drawn||0)-(b.drawn||0));
    const budget=soft?28:10;let n=0;
    for(const st of due){if(n>0&&performance.now()-t0>budget&&st.pri>0)break;animate(st,live?ts/1000:0,dt,live);try{draw(st)}catch(e){console.error(e);ok=false;fallbackAll();return}st.dirty=false;st.drawn=ts;n++}
    const took=performance.now()-t0;slow=took>24?slow+1:Math.max(0,slow-.5);
    if(any&&(live||due.length>n))raf=requestAnimationFrame(tick)}
  function loop(){if(!raf&&typeof requestAnimationFrame==='function')raf=requestAnimationFrame(tick)}
  function scan(root){if(!ok)return;(root.querySelectorAll?root.querySelectorAll('canvas.c3d'):[]).forEach(register);if(root.matches&&root.matches('canvas.c3d'))register(root)}
  if(ok&&typeof MutationObserver!=='undefined'){new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>n.nodeType===1&&scan(n));for(const s of stages.values())s.dirty=true;loop()}).observe(document.documentElement,{childList:true,subtree:true});
    addEventListener('pointermove',e=>{mouseX=e.clientX;mouseY=e.clientY},{passive:true});addEventListener('resize',()=>{for(const s of stages.values())s.dirty=true;loop()});
    addEventListener('scroll',()=>{for(const s of stages.values())s.dirty=true;loop()},{passive:true,capture:true});document.addEventListener('visibilitychange',loop)}
  /* replay an animation on an existing stage (used for lab step cheers) */
  function cue(sel,state,ms=1500){const el=document.querySelector(sel);const st=el&&stages.get(el);if(!st)return false;const prev=st.state;st.state=state;st.born=performance.now();st.dirty=true;loop();setTimeout(()=>{st.state=prev;st.dirty=true;loop()},ms);return true}
  let SPR_SVG,CHR_SVG,MON_SVG;
  function hook(spr0,chr0,mon0){SPR_SVG=spr0;CHR_SVG=chr0;MON_SVG=mon0}
  return {get ok(){return ok},get soft(){return soft},S,eye,mouthPart,brow,BUILD,MONB,WEAR3,FACE3,DETAIL,PERS,hook,cue,stages,tex,M,refresh:()=>{for(const s of stages.values())s.dirty=true;loop()}};
})();
/* ---- swap the SVG character functions for 3D placeholders ---- */
(function(){const spr0=spr,chr0=chr,mon0=mon;C3D.hook(spr0,chr0,mon0);if(!C3D.ok)return;
  const wearOf=d=>typeof P!=='undefined'&&P.wear?[P.wear[d]||'',(P.face||{})[d]||'']:['',''];
  const lbl=d=>`${CREW[d].name}, ${BIO[d]?BIO[d].cls:''}`;
  spr=function(d,state='idle',h=150,extra=''){const w=Math.round(h*120/165);const [hat,face]=wearOf(d);
    return `<canvas class="c3d spr ${state} ${extra}" data-k="body" data-d="${d}" data-s="${state}" data-w="${w}" data-h="${h}" data-hat="${hat}" data-face="${face}" ${/flip/.test(extra)?'data-flip="1"':''} width="${w}" height="${h}" style="width:${w}px;height:${h}px;aspect-ratio:${w}/${h}" role="img" aria-label="${lbl(d)}"></canvas>`};
  chr=function(d,mood='idle',sz=96,extra='',nowear){const [hat,face]=nowear?['','']:wearOf(d);
    return `<canvas class="c3d chr ${mood} ${extra}" data-k="bust" data-d="${d}" data-s="${mood==='boss'?'boss':mood}" data-w="${sz}" data-h="${sz}" data-hat="${hat}" data-face="${face}" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px;aspect-ratio:1" role="img" aria-label="${CREW[d].name}"></canvas>`};
  mon=function(d,state='idle',sz=150){return `<canvas class="c3d mon ${state}" data-k="mon" data-d="${d}" data-s="${state}" data-w="${sz}" data-h="${sz}" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px;aspect-ratio:1" role="img" aria-label="${MON[d].n}"></canvas>`}})();
/* full-body sprite inside an SVG (world map) */
function sprSvg(d,state,h){if(!C3D.ok)return spr(d,state,h);const w=Math.round(h*120/165);return `<foreignObject x="0" y="0" width="${w}" height="${h}" style="overflow:visible">${spr(d,state,h)}</foreignObject>`}
