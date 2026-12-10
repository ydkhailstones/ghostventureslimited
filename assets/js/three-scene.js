
(()=>{
const $=s=>document.querySelector(s),T=window.THREE,root=document.documentElement;
const mobile=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||innerWidth<760;
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,p)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
// renderer
let R;try{R=new T.WebGLRenderer({canvas:$("#c"),alpha:true,antialias:!mobile,powerPreference:"high-performance"})}catch(e){}
if(!R){document.body.classList.add("nogl");return}
let pr=Math.min(devicePixelRatio||1,mobile?1.5:2);R.setPixelRatio(pr);
const scene=new T.Scene();scene.background=null;scene.fog=new T.FogExp2(0x000000,.08);
const cam=new T.PerspectiveCamera(40,1,.05,1200);scene.add(cam);
const amb=new T.AmbientLight(0x8fa0c8,.7);scene.add(amb);
const rim=new T.DirectionalLight(0x5b88ff,1.5);rim.position.set(-3,3,-3);scene.add(rim);
const red=new T.PointLight(0xff1830,1.8,9);red.position.set(1.6,1.5,1.6);scene.add(red);
const key=new T.PointLight(0x9fb4ff,.9,9);key.position.set(-1.4,1.8,2.4);scene.add(key);
const M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
const cyl=(a,b,h,s=10)=>new T.CylinderGeometry(a,b,h,s),sp=r=>new T.SphereGeometry(r,20,14);
const gt=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d"),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)");r.addColorStop(.3,"rgba(255,255,255,.4)");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const glow=(c,s,o=1)=>{const p=new T.Sprite(new T.SpriteMaterial({map:gt,color:c,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false}));p.scale.set(s,s,1);return p};

// character (black silhouette, glowing red eyes)
const B=new T.MeshStandardMaterial({color:0,roughness:.55,metalness:0});
const man=new T.Group();scene.add(man);
const hull=m=>{const h=new T.Mesh(m.geometry,new T.MeshBasicMaterial({color:0x4a0812,side:T.BackSide}));h.position.copy(m.position);h.rotation.copy(m.rotation);h.scale.copy(m.scale).multiplyScalar(1.05);m.parent.add(h)};
const tor=M(cyl(.42,.64,1.3,20),B,0,.55,0);man.add(tor);hull(tor);
const shd=M(new T.SphereGeometry(.5,18,12),B,0,1.05,0);shd.scale.set(1.3,.55,.8);man.add(shd);hull(shd);
const head=new T.Group();head.position.y=1.55;man.add(head);
const sk=M(new T.SphereGeometry(.3,28,20),B);sk.scale.set(1.1,1.2,1.1);head.add(sk);hull(sk);
const es=new T.Shape();es.moveTo(-.07,.03);es.quadraticCurveTo(-.01,.052,.075,-.012);es.quadraticCurveTo(0,-.026,-.07,.03);
const eg=new T.ShapeGeometry(es),em=new T.MeshBasicMaterial({color:0xff1a1a,side:T.DoubleSide}),hm=new T.MeshBasicMaterial({color:0xff0000,transparent:true,opacity:.22,side:T.DoubleSide,fog:false,depthWrite:false});
const irises=[];[-1,1].forEach(s=>{const g=new T.Group();g.position.set(s*.1,-.02,.325);g.scale.x=-s;g.rotation.y=s*.3;g.add(M(eg,em));const h=M(eg,hm,0,0,-.003);h.scale.set(1.7,1.9,1);g.add(h);head.add(g);irises.push(g)});
const lh=M(cyl(.09,.07,.95,10).translate(0,-.475,0),B,-.56,1.12,0);lh.rotation.z=-.1;man.add(lh);man.add(M(new T.SphereGeometry(.08,12,10),B,-.6,.14,0));
const sh=new T.Group();sh.position.set(.56,1.12,0);man.add(sh);sh.add(M(cyl(.09,.08,.5).translate(0,-.25,0),B));
const el=new T.Group();el.position.y=-.5;sh.add(el);el.add(M(cyl(.075,.06,.45).translate(0,-.225,0),B));
const hand=new T.Group();hand.position.y=-.45;el.add(hand);hand.add(M(new T.BoxGeometry(.14,.14,.045),B,0,-.07,0));
const fs=[];const finger=(x,y,l)=>{const g=new T.Group();g.position.set(x,y,0);g.add(M(cyl(.017,.015,l,8).translate(0,-l/2,0),B));const g2=new T.Group();g2.position.y=-l;g2.add(M(cyl(.015,.012,l*.8,8).translate(0,-l*.4,0),B));g.add(g2);hand.add(g);fs.push([g,g2]);return g};
[[-.05,.09],[-.017,.1],[.017,.095],[.05,.08]].forEach(([x,l])=>finger(x,-.14,l));finger(.08,-.04,.07).rotation.z=.6;

const LAP=(()=>{
R.localClippingEnabled=true;
const rnd=n=>{const s=Math.sin(n*12.9898)*43758.5453;return s-Math.floor(s)};
const W=.46,D=.32,H=.018,LH=.29,LT=.01,TL=-.21,SCW=.43,SW=1080,SH=608,K=2,SCH=SCW*SH/SW,TOP=H+.004+LH*Math.cos(TL)+.01,
S1=4.6,BE=9.4,FZ=.45,GL=.85,FL=.2,BL=1.1,RV=BE+FZ+GL+FL+BL;
const lap=new T.Group();scene.add(lap);lap.visible=false;
const clip=new T.Plane(new T.Vector3(0,-1,0),9);
const metal=new T.MeshStandardMaterial({color:0x1c1c22,roughness:.4,metalness:.7,clippingPlanes:[clip]});
const add=(g,m,x,y,z,par)=>{const o=M(g,m,x,y,z);(par||lap).add(o);return o};
// procedural red-backlit keyboard
const kc=document.createElement("canvas");kc.width=640;kc.height=440;
{const x=kc.getContext("2d");x.fillStyle="#08080b";x.fillRect(0,0,640,440);x.shadowColor="#ff1830";x.shadowBlur=7;x.strokeStyle="#ff2a3c";x.lineWidth=2;let y=22;
[15,14,14,13,12].forEach(n=>{const w=600/n;for(let i=0;i<n;i++)x.strokeRect(20+i*w+3,y,w-6,38);y+=46});
x.strokeRect(150,y,340,38);x.shadowBlur=0;x.strokeStyle="#34343c";x.lineWidth=3;x.strokeRect(215,y+58,210,104)}
const deck=new T.MeshStandardMaterial({color:0x050507,emissive:0xffffff,emissiveMap:new T.CanvasTexture(kc),emissiveIntensity:.95,roughness:.7,clippingPlanes:[clip]});
add(new T.BoxGeometry(W,H,D),metal,0,H/2,0);
add(new T.PlaneGeometry(W-.02,D-.02),deck,0,H+.0006,.002).rotation.x=-Math.PI/2;
add(new T.BoxGeometry(W*.98,.0025,.0025),new T.MeshBasicMaterial({color:0xff2038,clippingPlanes:[clip],fog:false}),0,.0013,D/2+.0005);
add(new T.CylinderGeometry(.007,.007,W*.86,12),metal,0,H+.004,-D/2).rotation.z=Math.PI/2;
const lid=new T.Group();lid.position.set(0,H+.004,-D/2);lid.rotation.x=TL;lap.add(lid);
add(new T.BoxGeometry(W,LH,LT),metal,0,LH/2,0,lid);
add(new T.PlaneGeometry(W*.985,LH*.97),new T.MeshBasicMaterial({color:0x020203,clippingPlanes:[clip],fog:false}),0,LH/2,LT/2+.0003,lid);
// screen canvas
const scv=document.createElement("canvas");scv.width=SW*K;scv.height=SH*K;const sx=scv.getContext("2d");
const sct=new T.CanvasTexture(scv);const MM=!mobile&&R.capabilities.isWebGL2;sct.generateMipmaps=MM;sct.minFilter=MM?T.LinearMipmapLinearFilter:T.LinearFilter;sct.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());
add(new T.PlaneGeometry(SCW,SCH),new T.MeshBasicMaterial({map:sct,fog:false,clippingPlanes:[clip]}),0,LH/2-.004,LT/2+.0006,lid);
const fzc=document.createElement("canvas");fzc.width=SW*K;fzc.height=SH*K;const fzx=fzc.getContext("2d");
const SCR=new Image(),EYE=new Image();SCR.src="assets/images/image-01-71a048b538bdd689.webp";SCR.onload=()=>{HR=null};EYE.src="assets/images/image-15-98ed5ba510394000.png";
// crisp vector rebuild of the GHOST screen: text is drawn at K x resolution so it stays sharp when zoomed
let HR=null,FOK=false;
Promise.all(["800 100px Montserrat","600 30px Montserrat"].map(f=>document.fonts?document.fonts.load(f):0)).catch(()=>{}).then(()=>{FOK=true;HR=null});
const dS=(...a)=>a.length<6?sx.drawImage(HR,0,0,SW,SH):sx.drawImage(HR,a[1]*K,a[2]*K,a[3]*K,a[4]*K,a[5],a[6],a[7],a[8]);
const buildHR=()=>{const c=document.createElement("canvas");c.width=SW*K;c.height=SH*K;const g=c.getContext("2d");g.scale(K,K);g.fillStyle="#080709";g.fillRect(0,0,SW,SH);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";if(SCR.complete&&SCR.naturalWidth){const maxH=430,maxW=360,fit=Math.min(maxW/SCR.naturalWidth,maxH/SCR.naturalHeight),w=SCR.naturalWidth*fit,h=SCR.naturalHeight*fit,x=150,y=(SH-h)/2;g.save();g.beginPath();g.rect(0,0,SW,SH);g.clip();g.drawImage(SCR,x,y,w,h);g.restore();}const fade=g.createLinearGradient(470,0,590,0);fade.addColorStop(0,"rgba(8,7,9,0)");fade.addColorStop(1,"#080709");g.fillStyle=fade;g.fillRect(440,0,160,SH);g.fillStyle="#e31b36";g.fillRect(574,92,3,420);g.textBaseline="alphabetic";g.shadowColor="rgba(225,24,51,.35)";g.shadowBlur=18;g.fillStyle="#ffffff";g.font="800 58px Montserrat,Arial,sans-serif";g.fillText("HAILSTONES",620,218);g.shadowBlur=0;g.fillStyle="#e33a50";g.font="700 20px Montserrat,Arial,sans-serif";g.fillText("SOFTWARE DEVELOPER",624,265);g.fillStyle="#b9b5bd";g.font="500 18px Inter,Arial,sans-serif";g.fillText("Building digital products",624,330);g.fillText("and intelligent systems.",624,360);g.fillStyle="#77727c";g.font="600 13px Inter,Arial,sans-serif";g.fillText("BACKEND  /  FULL-STACK  /  AI",624,420);g.fillStyle="#e31b36";g.fillRect(624,454,112,3);return c};

const lapL=new T.PointLight(0xff2038,.3,2.2);lapL.position.set(0,.2,.35);lap.add(lapL);
// particles, rings, sparks
const NP=mobile?900:1700,PP=new Float32Array(NP*3),PC=new Float32Array(NP*3),P0=new Float32Array(NP*3),P1=new Float32Array(NP*3),PH=new Float32Array(NP);
const lm=new T.Matrix4().compose(new T.Vector3(0,H+.004,-D/2),new T.Quaternion().setFromEuler(new T.Euler(TL,0,0)),new T.Vector3(1,1,1)),v=new T.Vector3(),rr=Math.random;
for(let i=0;i<NP;i++){const r=rr(),j=i*3;
 if(r<.28)v.set((rr()-.5)*W,H,(rr()-.5)*D);
 else if(r<.4){const f=rr()<.5;v.set(f?(rr()<.5?-W/2:W/2):(rr()-.5)*W,rr()*H,f?(rr()-.5)*D:(rr()<.5?-D/2:D/2))}
 else if(r<.46)v.set((rr()-.5)*W*.86,H+.004,-D/2);
 else{const e=rr()<.45;let x=(rr()-.5)*W,y=rr()*LH;if(e){if(rr()<.5)x=x<0?-W/2:W/2;else y=y<LH/2?0:LH}v.set(x,y,rr()<.5?-LT/2:LT/2).applyMatrix4(lm)}
 P1[j]=v.x;P1[j+1]=v.y;P1[j+2]=v.z;PH[i]=Math.min(1,v.y/TOP);
 const a=rr()*6.28,b=rr()*3.14,R2=.22+rr()*.4;P0[j]=Math.sin(b)*Math.cos(a)*R2;P0[j+1]=.15+Math.cos(b)*R2;P0[j+2]=Math.sin(b)*Math.sin(a)*R2}
const pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(PP,3));pg.setAttribute("color",new T.BufferAttribute(PC,3));
const pts=new T.Points(pg,new T.PointsMaterial({size:.016,map:gt,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));pts.frustumCulled=false;lap.add(pts);
const rg2=new T.RingGeometry(.24,.246,64),rings=[0,1,2].map(()=>{const m=new T.Mesh(rg2,new T.MeshBasicMaterial({color:0xff2038,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.rotation.x=-Math.PI/2;lap.add(m);return m});
const SPN=16,SPA=new Float32Array(SPN*6),sg=new T.BufferGeometry();sg.setAttribute("position",new T.BufferAttribute(SPA,3));
const sparks=new T.LineSegments(sg,new T.LineBasicMaterial({color:0xff6070,transparent:true,opacity:.6,blending:T.AdditiveBlending,fog:false}));sparks.frustumCulled=false;lap.add(sparks);
// screen painters
const CODE=["import os, sys, time, socket","from ghost.core import Kernel, Shield","","class Boot(Kernel):","    def __init__(self, node='CTS-4'):","        self.node = node; self.ok = False","    def probe(self, port):","        s = socket.socket()","        s.settimeout(0.2)","        return s.connect_ex(('127.0.0.1', port)) == 0","","$ sudo ./ghost --deploy --cts4","[ OK ] mounting /dev/sda1","[ OK ] loading kernel modules","[WARN] unsigned module: dark_net.ko","[ OK ] starting shield.service","[FAIL] watchdog: handshake timeout","[ OK ] network: eth0 up 1Gbps","for tick in range(9999):","    mem = Shield.scan(tick)","    if mem.hash != KEY[tick % 64]:","        raise IntegrityError(tick)","    print(f'node {tick:04d} ok')","# cpu 87%  mem 61%  temp 71C","[ OK ] decrypting payload ...","[FAIL] checksum mismatch 0x7F3A","[ OK ] retry 2/3 ...","def deploy(player):","    player.hp = 100","    while player.alive:","        yield Combat.next()"];
const scan=(tt,a)=>{sx.fillStyle="rgba(0,0,0,"+a+")";for(let y=0;y<SH;y+=3)sx.fillRect(0,y,SW,1);const by=((tt*90)%(SH+120))-60,g=sx.createLinearGradient(0,by,0,by+60);g.addColorStop(0,"rgba(255,40,60,0)");g.addColorStop(.5,"rgba(255,40,60,.07)");g.addColorStop(1,"rgba(255,40,60,0)");sx.fillStyle=g;sx.fillRect(0,by,SW,60)};
const paintBoot=u=>{sx.fillStyle="#030607";sx.fillRect(0,0,SW,SH);sx.fillStyle="#0e1a1c";sx.fillRect(0,0,SW,30);sx.fillStyle="#6a7d80";sx.font="13px monospace";sx.fillText("ghost@system: ~/cts4  -  bash",14,20);
 ["#ff5f56","#ffbd2e","#27c93f"].forEach((c,i)=>{sx.fillStyle=c;sx.beginPath();sx.arc(SW-70+i*20,15,5,0,7);sx.fill()});
 sx.font="15px monospace";const lh=19,off=u*34,n=Math.ceil((SH-44)/lh)+1,b=Math.floor(off/lh);let ly=0,ll="";
 for(let i=0;i<n;i++){const idx=b+i,L=CODE[idx%CODE.length],y=58+i*lh-(off%lh);
  sx.fillStyle="#34464a";sx.fillText(String(idx%1000).padStart(3,"0"),12,y);
  sx.fillStyle=/FAIL|Error|raise/.test(L)?"#ff4a4a":/\[ OK|ok'/.test(L)?"#3df58a":/WARN/.test(L)?"#ffc24a":/^\$|^#/.test(L)?"#8ab4ff":/def |class |import |from |for |while /.test(L)?"#d79bff":"#b8e6c8";sx.fillText(L,52,y);ly=y;ll=L}
 if(Math.floor(u*2.4)%2===0){sx.fillStyle="#3df58a";sx.fillRect(52+ll.length*9,ly-12,9,15)}
 const px=SW-260;sx.fillStyle="rgba(8,20,22,.92)";sx.fillRect(px,44,246,150);sx.strokeStyle="#1c3a3e";sx.strokeRect(px,44,246,150);sx.font="13px monospace";
 [["CPU",.87,"#ff4a4a"],["MEM",.61,"#3df58a"],["NET",.74,"#3df58a"],["SHD",.32,"#ff4a4a"]].forEach(([k2,f2,c],i)=>{const y=70+i*34,fl=.5+.5*Math.sin(u*7+i*2);sx.fillStyle="#8fb3b8";sx.fillText(k2,px+12,y);sx.fillStyle="#12292c";sx.fillRect(px+54,y-11,140,10);sx.fillStyle=c;sx.fillRect(px+54,y-11,140*Math.min(1,f2*(.85+.15*fl)),10);sx.beginPath();sx.arc(px+218,y-6,5,0,7);sx.globalAlpha=.4+.6*(Math.sin(u*9+i*1.7)>0);sx.fill();sx.globalAlpha=1});
 for(let i=0;i<3;i++){sx.fillStyle="rgba(255,255,255,.05)";sx.fillRect(0,rnd(Math.floor(u*20)+i)*SH,SW,2)}scan(u,.2)};
const paintGlitch=u=>{sx.fillStyle="#000";sx.fillRect(0,0,SW,SH);const N=18,fr2=Math.floor(u*24);
 for(let i=0;i<N;i++){const y0=Math.floor(i*SH/N),h=Math.ceil(SH/N)+1,o=(rnd(i*7.7+fr2*3.1)-.5)*(60+u*300);sx.drawImage(fzc,0,y0*K,SW*K,h*K,o,y0,SW,h)}
 for(let i=0;i<30;i++){const w=10+rnd(i+fr2)*120,h=3+rnd(i*2+fr2)*16;sx.fillStyle=i%3?"rgba(255,30,50,.8)":"rgba(255,255,255,.75)";sx.fillRect(rnd(i*3+fr2*.7)*SW,rnd(i*5+fr2*1.3)*SH,w,h)}
 sx.fillStyle="rgba(0,0,0,"+Math.min(1,u/GL*u/GL)+")";sx.fillRect(0,0,SW,SH)};
const flash=u=>{sx.fillStyle="#000";sx.fillRect(0,0,SW,SH);const a=1-u/FL;sx.fillStyle=u<FL*.4?"rgba(255,255,255,"+a+")":"rgba(255,30,45,"+a+")";sx.fillRect(0,0,SW,SH)};
const COLS=[[516,654],[654,736],[736,822],[822,904],[904,1030]];let nbk=3,bk0=-9,ngl=2.5,gl0=-9,gsd=0;
const paintGhost=(r,t2)=>{sx.globalCompositeOperation="source-over";sx.globalAlpha=1;sx.fillStyle="#080709";sx.fillRect(0,0,SW,SH);if(!SCR.complete||!SCR.naturalWidth)return;if(!HR)HR=buildHR();sx.drawImage(HR,0,0,SW,SH);sx.fillStyle="rgba(255,255,255,.025)";for(let y=0;y<SH;y+=4)sx.fillRect(0,y,SW,1);};
let sq0=-1,lastPh=-1,lastP=-9,fr=0;
return(t,dt,e,g)=>{let tt;
 if(reduced)tt=e>.3?99:-1;else{if(e>.5&&sq0<0)sq0=t;if(e<.1)sq0=-1;tt=sq0<0?-1:t-sq0}
 if(tt<0){lap.visible=false;lastPh=-1;return}
 lap.visible=true;const sc=Math.min(1,cam.aspect*.7)*(mobile?1.4:1)*1.2;lap.scale.setScalar(sc);lap.position.set(hw.x,hw.y+.07+(reduced?0:Math.sin(t*1.3)*.004),hw.z+.02);
 const s1=cl(tt/S1);clip.constant=lap.position.y+(tt>=S1+.3?9:TOP*cl((s1-.38)/.62)*1.02*sc);
 if(tt<S1+.6){pts.visible=true;
  for(let i=0;i<NP;i++){const a=PH[i]*.62,j=i*3;let x,y,z,b;
   if(s1<a){const d=Math.sin(t*1.6+i)*.012;x=P0[j]+d;y=P0[j+1]+Math.cos(t*1.3+i*2)*.012;z=P0[j+2]+d;b=.45*cl(s1*8)}
   else if(s1<a+.38){const q=(s1-a)/.38,w=q*q*(3-2*q),sw=(1-w)*.05;x=lerp(P0[j],P1[j],w)+Math.sin(i+t*6)*sw;y=lerp(P0[j+1],P1[j+1],w)+Math.cos(i*1.3+t*5)*sw;z=lerp(P0[j+2],P1[j+2],w)+Math.sin(i*.7+t*7)*sw;b=.7+.5*w}
   else{x=P1[j];y=P1[j+1];z=P1[j+2];b=1.1*cl(1-(s1-a-.38)/.14)}
   if(tt>S1)b*=cl(1-(tt-S1)/.5);PP[j]=x;PP[j+1]=y;PP[j+2]=z;PC[j]=b;PC[j+1]=b*.12;PC[j+2]=b*.18}
  pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true}else pts.visible=false;
 const on=s1<1&&s1>.02;rings.forEach((r,i)=>{r.visible=on;if(on){const q=(tt*.8+i/3)%1;r.position.y=TOP*s1;r.scale.setScalar(1+q*.9);r.material.opacity=.45*(1-q)}});
 sparks.visible=on;if(on&&(fr++%3===0)){for(let i=0;i<SPN;i++){const cx=(rr()-.5)*W,cy=rr()*TOP*cl(s1+.1),cz=(rr()-.5)*D*1.2,L=.02+rr()*.05,an=rr()*6.28;SPA.set([cx,cy,cz,cx+Math.cos(an)*L,cy+Math.sin(an)*L,cz+(rr()-.5)*L],i*6)}sg.attributes.position.needsUpdate=true;sparks.material.opacity=rr()<.5?.15:.85}
 let ph=6,u=1;
 if(ph!==lastPh||((ph===1||ph===3||ph===4||ph===6)&&t-lastP>.032)){sx.setTransform(K,0,0,K,0,0);
  if(ph===0||ph===5){sx.fillStyle="#000";sx.fillRect(0,0,SW,SH)}
  else if(ph===1){paintBoot(u);if(u<.35){sx.fillStyle="rgba(255,40,50,"+(.8*(1-u/.35))+")";sx.fillRect(0,0,SW,SH)}}
  else if(ph===2){if(lastPh!==2){paintBoot(BE-S1);fzx.drawImage(scv,0,0)}sx.drawImage(fzc,0,0,SW,SH)}
  else if(ph===3){if(lastPh<2){paintBoot(BE-S1);fzx.drawImage(scv,0,0)}paintGlitch(u)}
  else if(ph===4)flash(u);else paintGhost(u,t);
  sct.needsUpdate=true;lastP=t;lastPh=ph}
 lapL.intensity=ph===1&&u<.35?2.4:ph===6?.7:ph===1||ph===3||ph===2?.55:.25;
}})();



// rain
const N=reduced?150:mobile?450:1200,rp=new Float32Array(N*6);
const seed=i=>{const x=(Math.random()-.5)*16,y=Math.random()*14-7,z=1-Math.random()*14;rp.set([x,y,z,x+.05,y-.5,z],i*6)};
for(let i=0;i<N;i++)seed(i);
const rg=new T.BufferGeometry();rg.setAttribute("position",new T.BufferAttribute(rp,3));
const rain=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xbbbbbb,transparent:true,opacity:.35}));cam.add(rain);

// input and scroll
let mx=0,my=0,p=0,ps=0,sH=1,frameId=null,loopReady=false;
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth*2-1;my=-(e.clientY/innerHeight*2-1)},{passive:true});
const stage=$("#stage");
const onScroll=()=>{sH=Math.max(1,stage.offsetHeight-innerHeight);p=cl(scrollY/sH)*.84;if(loopReady&&scrollY<=stage.offsetHeight&&!document.hidden&&frameId===null)frameId=requestAnimationFrame(loop)};
addEventListener("scroll",onScroll,{passive:true});
const size=()=>{R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();onScroll()};
addEventListener("resize",size);size();
// The orb remains a visual 3D element; no external navigation is attached.

// frame
const A=new T.Vector3(.15,1.58,.95),PB=new T.Vector3(0,1.3,3.4),hw=new T.Vector3(),lk=new T.Vector3(),cp=new T.Vector3(),lk0=new T.Vector3(),lk1=new T.Vector3();
const k=[$("#k0"),$("#k1")],hint=$("#hint"),oh=$("#oh"),GH=document.querySelector(".introbg span"),TG=document.querySelector(".introtag");let gT=-1;
const bump=(a,b,c,d)=>sm(a,b,ps)*(1-sm(c,d,ps));
let ob0=-1,nb=2,bt=-9,lbn=1.5,lbt=-9,last=performance.now(),acc=0,fr=0;
function loop(now){frameId=null;const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
if(scrollY>stage.offsetHeight||document.hidden)return; // stop rendering when the intro is covered or the tab is hidden
acc+=dt;fr++;if(acc>2.5){if(fr/acc<28&&pr>1){pr=1;R.setPixelRatio(1);size()}acc=0;fr=0}
ps+=(p-ps)*(reduced?1:.08);
const a=sm(0,.14,ps),b=sm(.14,.3,ps),c=sm(.3,.5,ps),d=sm(.48,.58,ps),e=sm(.56,.66,ps),f=sm(.62,.8,ps),g=sm(.7,.82,ps);
head.rotation.y=lerp(-1.2,0,a)+mx*.3*a;head.rotation.x=lerp(.12,0,a)-my*.12*a;head.rotation.z=reduced?0:Math.sin(t*.5)*.02;
if(t>nb){bt=t;nb=t+(Math.random()<.25?.35:2.2+Math.random()*4)}const q=t-bt,bk=q<.15?1-Math.sin(q/.15*Math.PI)*.94:1;
irises.forEach(i=>{i.position.x=Math.sign(i.position.x)*.1+mx*.015*a;i.scale.y=bk});
man.position.y=reduced?0:Math.sin(t*1.2)*.006;
sh.rotation.x=lerp(0,-1.45,c);sh.rotation.z=lerp(.12,0,c);el.rotation.x=lerp(0,-.2,c);hand.rotation.x=lerp(0,-.15,c);
const cu=lerp(-1.4,-.08,d);fs.forEach(([x,y],i)=>{x.rotation.x=cu+Math.sin(t*1.5+i)*.03*d;y.rotation.x=cu*.9});
scene.updateMatrixWorld();hand.getWorldPosition(hw);
LAP(t,dt,e,g);
red.intensity=1.8+g*1.2;
cp.lerpVectors(A,PB,b);lk0.set(0,lerp(1.55,1.15,b),0);cp.x=lerp(cp.x,.35,f);cp.y=lerp(cp.y,1.45,f);cp.z=lerp(cp.z,2.4,f);lk1.copy(hw).add(new T.Vector3(0,.26,0));lk.lerpVectors(lk0,lk1,f);
cam.position.set(cp.x+mx*.2,cp.y+my*.1,cp.z);cam.lookAt(lk);
const rpa=rg.attributes.position.array;for(let i=0;i<N;i++){const j=i*6;rpa[j+1]-=dt*14;rpa[j]+=dt*1.2;if(rpa[j+1]<-7)seed(i);else{rpa[j+4]=rpa[j+1]-.5;rpa[j+3]=rpa[j]+.05}}rg.attributes.position.needsUpdate=true;
k[0].style.opacity=1-sm(.04,.13,ps);hint.style.opacity=1-sm(.02,.07,ps);oh.style.opacity=sm(.66,.7,ps).toFixed(2);if(ps>=.6){if(gT<0)gT=now}else gT=-1;const gv=gT<0?0:cl((now-gT-5000)/900);if(GH)GH.style.opacity=gv.toFixed(2);if(TG)TG.style.opacity=gv.toFixed(2);k[1].style.opacity=bump(.16,.22,.3,.38);
R.render(scene,cam);if(scrollY<=stage.offsetHeight&&!document.hidden)frameId=requestAnimationFrame(loop)}
loopReady=true;frameId=requestAnimationFrame(loop);
document.addEventListener("visibilitychange",()=>{if(document.hidden){if(frameId!==null)cancelAnimationFrame(frameId);frameId=null}else if(scrollY<=stage.offsetHeight&&frameId===null){last=performance.now();frameId=requestAnimationFrame(loop)}});
addEventListener("pagehide",()=>{if(frameId!==null)cancelAnimationFrame(frameId);R.dispose()});
})();
