// 写实风格的产品模型：每个模型由可拆解的零件组成
// 返回 {parts:[{o,e:[dx,dy,dz]}], st:[静态部件]}，parts 顺序与 data.js 中 parts 一一对应
import * as THREE from 'three';
import {MAT,TEX,mesh,box,rbox,cyl,sph,lathe,grp,torus,plane,inst,waferGeo,seeded} from './kit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
// 外部真实模型（作为页面资源存储）
export const ASSET={iphone:'models/smartphone.glb',tesla:'models/ev.glb'};
const GL=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),_glb={};
export const GLBPROG={};
export function loadGLB(u){if(_glb[u])return _glb[u];GLBPROG[u]={loaded:0,total:0,done:false};
  return _glb[u]=GL.loadAsync(u,e=>{GLBPROG[u].loaded=e.loaded;if(e.total)GLBPROG[u].total=e.total;}).then(g=>{GLBPROG[u].done=true;return g;},err=>{GLBPROG[u].done=true;throw err;});}

const H=Math.PI/2;

function monitor(tex,w=1.5,h=.9){
  const g=new THREE.Group();
  g.add(rbox(w,h,.06,.03,MAT.plastic(0x15181d),0,0,0));
  const sc=plane(w-.06,h-.06,new THREE.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.031);g.add(sc);
  g.add(box(.06,.45,.05,MAT.alu(),0,-h/2-.15,-.05));
  const foot=rbox(.5,.03,.32,.01,MAT.alu(),0,-h/2-.37,-.02);g.add(foot);
  return g;
}

function cylinderBottle(col,label){
  const g=new THREE.Group();
  g.add(lathe([[0,0],[.26,0],[.28,.04],[.28,1.18],[.26,1.26],[.12,1.36],[.1,1.48],[0,1.48]],MAT.paint(0xb4bac1),0,0,0,40));
  g.add(lathe([[0,1.47],[.12,1.47],[.13,1.52],[.11,1.58],[0,1.58]],MAT.paint(col),0,0,0,32));
  g.add(cyl(.045,.045,.22,MAT.brass(),0,1.66,0,16));
  const hw=box(.16,.06,.06,MAT.brass(),.07,1.7,0);g.add(hw);
  g.add(cyl(.07,.07,.05,MAT.paint(0x222222),0,1.8,0,20));
  const lab=mesh(new THREE.CylinderGeometry(.283,.283,.36,40,1,true,-.9,1.8),MAT.tex(TEX.label('gl'+label,[[label,'bold 54px sans-serif',95,'#111']],'#f2f2f2','#111',256,140),{metalness:0,roughness:.6}),0,.75,0);g.add(lab);
  g.add(mesh(new THREE.CylinderGeometry(.285,.285,.06,40,1,true),MAT.paint(col),0,.5,0));
  return g;
}

export const BUILD={
eda(c){
  const st=[rbox(3.1,.08,1.3,.02,MAT.paint(0x3a3f47),0,.75,0),box(.06,.74,1.1,MAT.alu(),-1.45,.37,0),box(.06,.74,1.1,MAT.alu(),1.45,.37,0),
    rbox(.9,.03,.3,.01,MAT.plastic(0x2c3038),0,.805,.35),rbox(.14,.03,.2,.05,MAT.plastic(0x2c3038),.65,.805,.38)];
  const parts=[TEX.code(c),TEX.pr(),TEX.wave()].map((t,i)=>{const m=monitor(t);m.position.set((i-1)*1.0,1.57,-.25+(i===1?-.08:0));m.rotation.y=(1-i)*.38;return {o:m,e:[(i-1)*1.0,.55+(i===1?.35:0),.25]};});
  return {parts,st};
},
ip(c){
  const st=[rbox(2.6,.08,1.7,.03,MAT.plastic(0x2a2f36),0,.04,0),box(2.4,.02,1.5,MAT.plastic(0x1b1e23),0,.09,0)];
  const tile=(tex,w,d,x,z)=>{const g=grp(x,.13,z,rbox(w,.06,d,.005,MAT.siDull(),0,0,0));const t=plane(w-.03,d-.03,MAT.tex(tex,{metalness:.5,roughness:.3}),0,.031,0);t.rotation.x=-H;g.add(t);return g;};
  const p0=tile(TEX.cores(),.9,.9,-.75,0),p1=tile(TEX.io(),1.05,.32,.45,-.45),p2=tile(TEX.sram(),.7,.7,.6,.3);
  return {parts:[{o:p0,e:[-.4,.7,0]},{o:p1,e:[.2,1.1,-.3]},{o:p2,e:[.4,.45,.4]}],st};
},
ingot(c){
  const st=[lathe([[0,0],[.85,0],[.88,.06],[.88,.55],[.84,.6],[0,.6]],MAT.paint(0x4c535d),0,0,0,48),
    lathe([[.7,.08],[.72,.1],[.74,.58],[.7,.58],[.68,.12],[0,.12]],MAT.frost(0xf2f6fa,.55),0,0,0,48)];
  const ch=new THREE.Group();const r=seeded(5);
  for(let i=0;i<16;i++){const a=i*2.4,d=.1+r()*.45;const m=mesh(new THREE.DodecahedronGeometry(.11+r()*.09,0),MAT.siDull(),Math.cos(a)*d,.26+(i%3)*.1,Math.sin(a)*d);m.rotation.set(r()*3,r()*3,0);ch.add(m);}
  const body=new THREE.Group();
  body.add(lathe([[0,-1.2],[.12,-1.16],[.36,-1.0],[.48,-.82],[.5,-.7],[.5,.85],[.48,.98],[.34,1.18],[.14,1.34],[.06,1.42],[0,1.44]],MAT.steel(0xa9b2bc),0,0,0,64));
  body.position.y=2.05;body.scale.set(.55,1,.55);
  const seed=grp(0,3.6,0,cyl(.045,.045,.32,MAT.siDull(),0,0,0,16),cyl(.12,.12,.12,MAT.steel(),0,.2,0,24),cyl(.012,.012,.9,MAT.steel(0x666666),0,.7,0,6));
  return {parts:[{o:ch,e:[1.45,0,.4]},{o:seed,e:[0,.9,0]},{o:body,e:[-1.05,-.15,0]}],st};
},
foup(c){
  // Entegris Spectra FOUP：宽 416 × 深 333 × 高 335 mm，槽距 10 mm → 比例 1 单位 ≈ 238 mm
  const K=1.75/416,W=416*K,Dp=333*K,Hh=335*K,y0=.2;
  const shell=new THREE.Group();
  const sm=MAT.frost(0xd9a95a,.42);sm.side=THREE.FrontSide;const shB=rbox(W,Hh,Dp,.16,sm,0,y0+Hh/2,0);shB.renderOrder=1;shell.add(shB);
  const dm=MAT.frost(0xd9a95a,.75);dm.side=THREE.FrontSide;const door=rbox(W-.1,Hh-.1,.07,.03,dm,0,y0+Hh/2,Dp/2+.04);door.renderOrder=2;shell.add(door);
  [-.48,.48].forEach(x=>shell.add(rbox(.22,.06,.04,.02,MAT.plastic(0x8a9099),x,y0+Hh/2,Dp/2+.097)));
  [[-.35,.35],[.35,.35],[-.35,1.05],[.35,1.05]].forEach(([x,y])=>{const k=cyl(.035,.035,.02,MAT.dark(0x111317),x,y0+y,Dp/2+.087,12);k.rotation.x=Math.PI/2;shell.add(k);});
  shell.add(rbox(.82,.07,.82,.03,MAT.plastic(0x30353d),0,y0+Hh+.12,0),box(.12,.12,.12,MAT.plastic(0x30353d),0,y0+Hh+.04,0));
  shell.add(rbox(W+.04,.08,Dp+.04,.03,MAT.plastic(0x2a2e35),0,y0-.02,0));
  [-1,1].forEach(sg=>{shell.add(rbox(.07,.16,.8,.03,MAT.plastic(0x30353d),sg*(W/2+.03),y0+Hh*.62,0));shell.add(box(.05,.05,.56,MAT.plastic(0x30353d),sg*(W/2+.09),y0+Hh*.72,0));});
  // 25 片晶圆，按 10 mm 槽距排列；直径 300 mm
  const R=150*K,wg=waferGeo(R,.006);const stack=new THREE.Group();
  for(let i=0;i<24;i++){const m=mesh(wg,MAT.si(),0,y0+.12+i*10*K,0);stack.add(m);}
  const epi=grp(0,y0+.12+24*10*K,0,mesh(wg,MAT.si(),0,0,0),mesh(waferGeo(R-.005,.003),MAT.emis(0x2a55c8,.25,{metalness:.8,roughness:.15,transparent:true,opacity:.85}),0,.0062,0));
  return {parts:[{o:shell,e:[0,1.8,0]},{o:stack,e:[-1.0,.1,0]},{o:epi,e:[1.25,.35,.55]}],st:[]};
},
resist(c){
  const st=[];
  const bottle=new THREE.Group();
  bottle.add(lathe([[0,0],[.42,0],[.46,.05],[.46,1.25],[.4,1.42],[.2,1.55],[.18,1.7],[0,1.7]],MAT.amber(),0,0,0,48));
  bottle.add(lathe([[0,.03],[.41,.03],[.41,1.05],[0,1.05]],MAT.emis(0x5a2a06,.15,{roughness:.2}),0,0,0,40));
  bottle.add(cyl(.22,.22,.28,MAT.plastic(0x111315),0,1.8,0,32));
  const lab=mesh(new THREE.CylinderGeometry(.465,.465,.55,48,1,true,-1,2),MAT.tex(TEX.label('resist',[['ArF','bold 46px sans-serif',58,'#b4231e'],['PHOTORESIST','bold 24px sans-serif',94],['1 GAL · Lot 2612','16px monospace',126,'#555']],'#f6f4ee'),{metalness:0,roughness:.6}),0,.7,0);
  bottle.add(lab);bottle.position.set(-.55,0,-.25);st.push(bottle);
  const jar=grp(.55,0,-.45,lathe([[0,0],[.25,0],[.27,.03],[.27,.45],[0,.45]],MAT.glass(0xffffff,.35)),lathe([[0,.02],[.25,.02],[.25,.3],[0,.36]],P2(0xf3eee2)),cyl(.28,.28,.1,MAT.plastic(0x2d6cdf),0,.505,0,32));
  const vial=grp(.75,0,.45,cyl(.12,.12,.42,MAT.glass(0xffffff,.4),0,.21,0,24),cyl(.11,.11,.22,MAT.emis(0xffd166,.2,{transparent:true,opacity:.8}),0,.13,0,24),cyl(.13,.13,.1,MAT.plastic(0xc8322b),0,.475,0,24));
  const solv=grp(.2,0,.55,lathe([[0,0],[.2,0],[.22,.03],[.22,.6],[.1,.72],[.08,.82],[0,.82]],MAT.glass(0xcfe8ff,.35)),cyl(.2,.2,.42,MAT.glass(0x9fd3ff,.35),0,.22,0,24),cyl(.09,.09,.1,MAT.plastic(0xeeeeee),0,.86,0,20));
  return {parts:[{o:jar,e:[.2,.8,-.2]},{o:vial,e:[.5,.9,.3]},{o:solv,e:[-.2,.7,.6]}],st};
},
mask(c){
  // 6025 掩膜：152 × 152 × 6.35 mm 石英；pellicle 框高约 5 mm → 1 单位 ≈ 94 mm
  const K=1.62/152,T=6.35*K,PF=5*K;
  const st=[rbox(2.1,.16,2.1,.04,MAT.plastic(0x2b3038),0,.08,0),rbox(1.9,.05,1.9,.02,MAT.plastic(0x1a1d22),0,.18,0)];
  const q=rbox(1.62,T,1.62,.008,MAT.glass(0xd9f0ff,.5),0,.209+T/2,0);
  const crm=plane(1.42,1.42,MAT.tex(TEX.mask(),{metalness:.8,roughness:.2}),0,.209+T+.002,0);crm.rotation.x=-H;
  const pel=new THREE.Group();pel.position.y=.209+T+PF/2+.004;const fm=MAT.alu(0x8d969f);
  [[0,.63,1.3,.04],[0,-.63,1.3,.04],[.63,0,.04,1.3],[-.63,0,.04,1.3]].forEach(([x,z,w,d])=>pel.add(box(w,PF,d,fm,x,0,z)));
  const mem=plane(1.26,1.26,MAT.glass(0xb9f0ff,.18),0,PF/2,0);mem.rotation.x=-H;pel.add(mem);
  return {parts:[{o:q,e:[0,.15,0]},{o:crm,e:[0,.9,0]},{o:pel,e:[0,1.6,0]}],st};
},
gas(c){
  const fr=MAT.paint(0xdfe3e8);
  const st=[rbox(3.1,.1,1.3,.03,MAT.plastic(0x30353d),0,.05,0),box(3.1,2.2,.06,fr,0,1.15,-.62),box(.06,2.2,1.24,fr,-1.53,1.15,0),box(.06,2.2,1.24,fr,1.53,1.15,0),box(3.1,.06,1.24,fr,0,2.25,0),
    box(2.9,.04,.04,MAT.steel(),0,2.0,-.5),box(2.9,.04,.04,MAT.steel(),0,1.92,-.5)];
  const cols=[0x2f7de1,0x2bb673,0xe8a33c],labs=['NF3','SiH4','PH3'];
  const parts=cols.map((col,i)=>{const g=cylinderBottle(col,labs[i]);g.position.set((i-1)*.9,.1,0);g.rotation.y=-.25+i*.25;return {o:g,e:[[-.5,.35,1.35],[0,.55,1.45],[.5,.35,1.35]][i]};});
  return {parts,st};
},
euv(c){
  const wht=MAT.paint(0xeef0f2),gry=MAT.paint(0xc9ced4),dk=MAT.dark(0x3b424b),seam=MAT.dark(0x7d858f);
  const st=[rbox(5.5,.14,3.1,.03,MAT.dark(0x262b33),0,.07,0),rbox(4.0,.22,2.9,.04,dk,.6,.25,0)];
  // 主机：不透明白色机身，上半部是检修观察窗
  st.push(rbox(3.4,1.05,2.7,.07,wht,.6,.88,0),rbox(3.4,.3,2.7,.07,gry,.6,2.73,0));
  st.push(box(3.36,1.13,.04,MAT.glass(0xcfe3f2,.28),.6,1.985,1.33),box(.04,1.13,2.62,MAT.glass(0xcfe3f2,.28),2.28,1.985,0),box(3.36,1.13,.04,wht,.6,1.985,-1.33));
  [-1.08,.6,2.28].forEach(x=>[-1.33,1.33].forEach(z=>st.push(box(.09,1.2,.09,wht,x,1.98,z))));
  [[.05,.92],[1.15,.92]].forEach(([x,y])=>st.push(box(.9,.6,.02,gry,x,y,1.37)));
  [-.3,1.5].forEach(x=>st.push(box(.5,.2,.02,MAT.tex(TEX.vent(),{metalness:.5}),x,.49,1.372)));
  st.push(box(3.42,.03,2.74,seam,.6,1.4,0),box(3.4,.06,.02,MAT.paint(0x1b3f9a),.6,2.66,1.37));
  // 顶部检修平台、护栏与线缆桥架
  st.push(box(3.3,.04,2.6,MAT.alu(0x8d969f),.6,2.9,0));
  [[.6,1.28,3.3,.03],[.6,-1.28,3.3,.03],[-1.03,0,.03,2.6],[2.23,0,.03,2.6]].forEach(([x,z,w,d])=>{st.push(box(w,.03,d,MAT.paint(0xe3b23c),x,3.22,z));});
  for(let k=0;k<6;k++)st.push(box(.025,.32,.025,MAT.paint(0xe3b23c),-1.0+k*.64,3.06,1.28));
  st.push(box(.3,.18,2.4,MAT.alu(0x9aa3ad),1.9,3.01,0),box(.24,.1,2.34,MAT.dark(0x222831),1.9,3.13,0));
  // 状态灯塔
  st.push(cyl(.04,.04,.3,MAT.steel(),2.15,3.07,-1.1,10),cyl(.06,.06,.08,MAT.glow(0x3ee6c4),2.15,3.25,-1.1,14),cyl(.06,.06,.08,MAT.emis(0xffb000,.2),2.15,3.34,-1.1,14));
  // 光源模块（独立机柜）与激光束传输管
  const src=new THREE.Group();src.position.set(-1.75,0,0);
  src.add(rbox(1.3,2.0,2.3,.07,wht,0,1.25,0),box(1.26,.03,2.26,seam,0,1.7,0));
  src.add(box(.02,.9,1.2,MAT.glass(0xcfe3f2,.3),.668,1.65,0));
  const cone=mesh(new THREE.ConeGeometry(.45,.7,40,1,true),MAT.steel(0xcfd6de),.1,1.65,0);cone.rotation.z=-Math.PI/2;src.add(cone);
  src.add(sph(.08,MAT.glow(0xc79bff),.45,1.65,0,16));
  const pipe=cyl(.09,.09,1.6,MAT.steel(),-.35,2.5,0,16);pipe.rotation.x=Math.PI/2;src.add(pipe);
  src.add(box(1.2,.3,.6,dk,0,.4,.6),box(.3,.12,.02,MAT.glow(0x3ee6c4),.2,.5,.91));
  // 反射镜组
  const opt=new THREE.Group();opt.position.set(.4,1.95,0);
  opt.add(cyl(.5,.55,1.1,MAT.steel(0xb8c0c9),0,0,0,48));
  for(let i=0;i<4;i++){const m=cyl(.34,.34,.04,MAT.steel(0xf4f7fb),i%2?.12:-.12,-.4+i*.27,0,40);m.rotation.z=(i%2?.3:-.3);opt.add(m);}
  opt.add(torus(.53,.04,MAT.gold(),0,.56,0),torus(.53,.04,MAT.gold(),0,-.5,0));
  const ret=grp(.4,2.55,0,rbox(1.7,.14,1.5,.02,MAT.alu(),0,0,0),box(.7,.03,.7,MAT.glass(0xa9c8ff,.7),0,.09,0),box(.62,.02,.62,MAT.tex(TEX.mask(),{metalness:.8,roughness:.2}),0,.1,0));
  const ws=grp(.4,.55,0,rbox(2,.16,1.7,.02,MAT.alu(0xa7aeb7),0,0,0),box(1.5,.08,1.3,MAT.dark(0x3a3f47),0,.12,0),mesh(waferGeo(.55,.02),MAT.si(),0,.18,0));
  return {parts:[{o:src,e:[-1.5,0,0]},{o:opt,e:[2.9,.35,0]},{o:ret,e:[0,1.6,0]},{o:ws,e:[0,0,2.3]}],st};
},
etch(c){
  const wht=MAT.paint(0xe9ecef);
  const st=[rbox(3.4,.1,3.2,.03,MAT.dark(0x2a2f37),0,.05,0)];
  const hub=new THREE.Group();hub.add(cyl(.62,.62,.55,MAT.alu(0xb5bcc5),0,.75,0,6));hub.add(cyl(.6,.6,.04,MAT.glass(0xcfe6ff,.5),0,1.04,0,6));st.push(hub);
  // EFEM 与晶圆盒
  st.push(rbox(2.4,.9,.6,.04,wht,0,.55,1.25));[-.6,.6].forEach(x=>st.push(rbox(.5,.42,.44,.06,MAT.frost(0xd5dce6,.6),x,1.22,1.25)));
  st.push(rbox(.5,.4,.5,.04,MAT.alu(),-.55,.7,.7),rbox(.5,.4,.5,.04,MAT.alu(),.55,.7,.7));
  const ch=new THREE.Group(),rf=new THREE.Group();
  [[-1.1,-.2],[-.55,-1.05],[.55,-1.05],[1.1,-.2]].forEach(([x,z],i)=>{
    const g=grp(x,0,z,cyl(.38,.38,.55,MAT.alu(0xc5cbd2),0,.78,0,40),cyl(.4,.4,.08,MAT.steel(),0,1.08,0,40),torus(.385,.02,MAT.glow(0x9f7bff),0,.78,0),box(.3,.5,.3,MAT.dark(),0,.3,0));ch.add(g);
    rf.add(grp(x,1.28,z,rbox(.22,.14,.44,.03,MAT.paint(0x3a4048),0,0,0),box(.3,.04,.02,MAT.glow(0x3ee6c4),0,.06,.175),cyl(.04,.04,.2,MAT.steel(),0,-.17,0,12)));
  });
  const robot=grp(0,1.1,0,cyl(.12,.12,.1,MAT.steel(),0,0,0,20),box(.45,.05,.1,MAT.alu(0xdde2e8),.2,.06,0),box(.35,.05,.09,MAT.alu(0xdde2e8),.4,.11,.12),box(.22,.02,.16,MAT.dark(),.55,.14,.2));
  const pump=grp(1.25,0,1.0,cyl(.25,.25,.5,MAT.paint(0x2e64c9),0,.35,0,28),cyl(.27,.27,.06,MAT.steel(),0,.62,0,28),cyl(.07,.07,.3,MAT.steel(),0,.8,0,12));
  return {parts:[{o:ch,e:[0,.45,-.6]},{o:rf,e:[0,1.3,-.6]},{o:robot,e:[0,1.0,0]},{o:pump,e:[.9,0,.5]}],st};
},
soc(c){
  const st=[rbox(3.2,.12,3.2,.02,MAT.pcb(0x3b4a2c),0,.06,0),rbox(2.9,.12,2.9,.01,MAT.siDull(),0,.18,0)];
  const base=plane(2.86,2.86,MAT.tex(TEX.die('dieBase',8),{metalness:.4,roughness:.35}),0,.241,0);base.rotation.x=-H;st.push(base);
  const blk=(tex,w,d,x,z,h=.08)=>{const g=grp(x,.28,z,box(w,h,d,MAT.siDull(),0,0,0));const t=plane(w,d,MAT.tex(tex,{metalness:.45,roughness:.3,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.12}),0,h/2+.002,0);t.rotation.x=-H;g.add(t);return g;};
  const cpu=blk(TEX.cores(),1.05,1.05,-.72,-.72),gpu=blk(TEX.gpu(),1.35,1.25,.62,-.62),sram=blk(TEX.sram(),1.05,1.0,-.72,.62);
  const io=new THREE.Group();[[0,1.33,2.7,.18],[0,-1.33,2.7,.18],[1.33,0,.18,2.5],[-1.33,0,.18,2.5]].forEach(([x,z,w,d])=>{const m=blk(TEX.io(),w,d,x,z,.06);m.position.y=.27;io.add(m);});
  return {parts:[{o:cpu,e:[-.3,1.2,-.2]},{o:gpu,e:[.35,1.8,-.3]},{o:sram,e:[-.25,.85,.45]},{o:io,e:[0,2.5,0]}],st};
},
pwafer(c){
  const g=waferGeo(1.55,.1);
  const sub=mesh(g,MAT.siDull(),0,.3,0);
  const fe=mesh(waferGeo(1.55,.04),MAT.emis(0x2f8a74,.25,{metalness:.7,roughness:.25}),0,.37,0);
  const tm=MAT.si();tm.map=TEX.wafer();tm.color.set(0xffffff);tm.roughness=.16;
  const be=mesh(waferGeo(1.55,.05),[tm,MAT.copper()],0,.415,0);
  const chuck=cyl(1.65,1.7,.18,MAT.dark(0x3a3f47),0,.09,0,64);
  return {parts:[{o:sub,e:[0,0,0]},{o:fe,e:[0,.7,0]},{o:be,e:[0,1.5,0]}],st:[chuck]};
},
gaa(c){
  const st=[rbox(2.7,.3,1.5,.02,MAT.siDull(),0,.15,0),box(2.7,.06,1.5,MAT.frost(0x9aa7b8,.8),0,.336,0)];
  const gate=grp(0,.82,0,box(.5,1.0,1.05,MAT.emis(0x6f7c8f,.05,{metalness:.9,roughness:.25}),0,0,0),box(.11,.99,1.08,MAT.frost(0x8fd3ff,.55),-.315,0,0),box(.11,.99,1.08,MAT.frost(0x8fd3ff,.55),.315,0,0),box(.49,.04,1.04,MAT.gold(),0,.523,0));
  const chn=new THREE.Group();for(let i=0;i<3;i++)chn.add(rbox(1.35,.08,.55,.035,MAT.emis(0xc9d6e8,.08,{metalness:.6,roughness:.25}),0,.52+i*.25,0));
  const sd=(x)=>{const m=mesh(new THREE.OctahedronGeometry(.55,0),MAT.emis(0x3f7ee8,.25,{metalness:.3,roughness:.35}),x,.8,0);m.scale.set(.6,1,.95);return m;};
  return {parts:[{o:gate,e:[0,1.5,0]},{o:chn,e:[0,.15,1.0]},{o:sd(-.95),e:[-.85,0,0]},{o:sd(.95),e:[.85,0,0]}],st};
},
bga(c){
  const b=.12;
  const lid=new THREE.Group();lid.position.y=b+.55;
  lid.add(rbox(1.6,.1,1.6,.04,MAT.tex(TEX.marking(),{metalness:.85,roughness:.3}),0,0,0));
  [[0,.77,1.6,.06],[0,-.77,1.6,.06],[.77,0,.06,1.6],[-.77,0,.06,1.6]].forEach(([x,z,w,d])=>lid.add(box(w,.14,d,MAT.steel(0xb7bec6),x,-.1,z)));
  const die=grp(0,b+.42,0,box(.85,.06,.85,MAT.siDull(),0,0,0));const dt=plane(.84,.84,MAT.tex(TEX.die('dieB',13)),0,.031,0);dt.rotation.x=-H;die.add(dt);
  const sub=grp(0,b+.32,0,rbox(2,.12,2,.01,MAT.pcb(0x284a2e),0,0,0));
  const r=seeded(3);for(let i=0;i<10;i++){const a=r()*6.28;sub.add(box(.08,.05,.04,MAT.dark(0x8a6a3a),Math.cos(a)*.8,.08,Math.sin(a)*.8));}
  const n=13,sp=.14,L=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)L.push([(i-(n-1)/2)*sp,b+.21,(j-(n-1)/2)*sp]);
  const balls=inst(new THREE.SphereGeometry(.05,12,8),MAT.solder(),L);
  return {parts:[{o:lid,e:[0,1.6,0]},{o:die,e:[0,.95,0]},{o:sub,e:[0,.35,0]},{o:balls,e:[0,0,0]}],st:[rbox(2.3,.06,2.3,.02,MAT.dark(0x2a2f37),0,.03,0)]};
},
cowos(c){
  const gpu=new THREE.Group();gpu.position.y=.5;
  [-.27,.27].forEach(x=>{gpu.add(box(.5,.08,1.05,MAT.siDull(),x,0,0));const t=plane(.49,1.04,MAT.tex(TEX.gpu(),{emissive:0xffffff,emissiveMap:TEX.gpu(),emissiveIntensity:.1}),x,.041,0);t.rotation.x=-H;gpu.add(t);});
  // 以 NVIDIA Rubin 为例：两颗接近光罩极限的计算裸片（NV-HBI 互连），两侧各 4 颗 HBM4，每颗为 12 层 DRAM + 底部逻辑裸片
  const hbm=new THREE.Group();
  [-.95,.95].forEach(x=>[-.54,-.18,.18,.54].forEach(z=>{hbm.add(box(.34,.03,.3,MAT.dark(0x3a4048),x,.465,z));for(let i=0;i<12;i++)hbm.add(box(.34,.022,.3,i%2?MAT.siDull():MAT.steel(0x7d8590),x,.491+i*.023,z));hbm.add(box(.34,.01,.3,MAT.dark(0x1f2329),x,.766,z));}));
  // CoWoS-L 中介层：有机重布线层（RDL）中嵌入局部硅桥（LSI），而非整片硅中介层
  const ip=new THREE.Group();ip.add(box(2.4,.05,1.5,MAT.dark(0x4a3a2a),0,.425,0));
  [[0,0,.18,.5],[-.6,-.36,.2,.14],[-.6,.36,.2,.14],[.6,-.36,.2,.14],[.6,.36,.2,.14],[-.6,0,.2,.14],[.6,0,.2,.14]].forEach(([x,z,w,d])=>ip.add(box(w,.012,d,MAT.si(),x,.452,z)));
  const sub=grp(0,.33,0,rbox(2.9,.14,2.1,.01,MAT.pcb(0x2c4a2e),0,0,0));
  return {parts:[{o:gpu,e:[0,1.7,0]},{o:hbm,e:[0,.8,1.3]},{o:ip,e:[0,.6,-1.2]},{o:sub,e:[0,0,0]}],st:[rbox(3.1,.26,2.3,.02,MAT.dark(0x2a2f37),0,.13,0)]};
},
phone(c){
  // 真实外观：iPhone 18 Pro Max（Ranguel，CC BY 4.0，Sketchfab）；内部板卡为按真实布局绘制的示意
  // 模型单位为米，背面朝 +z、屏幕朝 −z；放大 14.7 倍后让背面（相机模组）朝向观众，向后倾斜
  const S=14.7,ROT=new THREE.Euler(-.32,0,0),Y0=1.22;
  const frame=()=>{const f=new THREE.Group();f.rotation.copy(ROT);f.scale.setScalar(S);f.position.set(0,Y0,0);return f;};
  const dir=(x,y,z)=>new THREE.Vector3(x,y,z).applyEuler(ROT).multiplyScalar(S);
  const anchor=(w,h,d,x,y,z)=>{const m=box(w,h,d,new THREE.MeshBasicMaterial({visible:false}),x,y,z);m.userData.anchor=true;return m;};
  const shellF=frame(),dispF=frame(),backF=frame(),boardF=frame(),batF=frame();
  shellF.add(anchor(.08,.163,.013,0,.0065,.002));
  dispF.add(anchor(.076,.16,.002,0,.0065,-.004));backF.add(anchor(.07,.11,.002,0,-.016,.004),anchor(.034,.034,.004,-.015,.065,.007));
  // 主板（位于相机模组下方）：A20 Pro SoC、C2 调制解调器、存储与电源管理芯片
  const pcb=MAT.pcb(0x1b2a24);boardF.add(rbox(.068,.038,.0012,.003,pcb,0,.064,.0004));
  boardF.add(box(.015,.015,.0016,MAT.dark(0x2b3036),.012,.066,.0018),box(.012,.012,.0002,MAT.steel(0x9aa1a8),.012,.066,.0027));
  boardF.add(box(.009,.009,.0012,MAT.mold(),-.018,.058,.0016),box(.011,.008,.0012,MAT.mold(),.026,.054,.0016),box(.007,.006,.001,MAT.mold(),-.026,.072,.0015),box(.006,.005,.001,MAT.mold(),.028,.075,.0015));
  boardF.add(anchor(.068,.038,.003,0,.064,.001));
  // 电池（占据机身中下部）
  const bat=rbox(.066,.1,.0042,.004,MAT.plastic(0x1e2127),0,-.018,.0002);batF.add(bat);
  const bl=plane(.04,.022,MAT.tex(TEX.label('bat18',[['Li-ion','bold 40px sans-serif',70,'#ddd'],['Apple','28px sans-serif',115,'#aaa']],'#1e2127','#ddd'),{metalness:0}),0,-.018,.0025);batF.add(bl);
  batF.add(anchor(.066,.1,.005,0,-.018,.0002));
  const stand=rbox(1.5,.06,.7,.03,MAT.alu(),0,.03,-.35);
  const shellMats=[];
  const ready=loadGLB(ASSET.iphone).then(gl=>{
    const root=gl.scene;root.updateMatrixWorld(true);
    const DISP=['Glass','OLED','OLED_off'],BACK=['Frosted_glass','Tinted_glass','Camera_sapphire_miror','Camera_mirror_filter','Camera_Lens','Lens_frame','Lens_Blades','Plastic_LED','Plastic_LED_INT','material'];
    const list=[];root.traverse(o=>{if(o.isMesh)list.push(o);});
    list.forEach(o=>{const mn=o.material.name;const tgt=DISP.includes(mn)?dispF:BACK.includes(mn)?backF:shellF;
      const m=o.clone();m.matrixAutoUpdate=true;o.matrixWorld.decompose(m.position,m.quaternion,m.scale);
      if(tgt===shellF){m.material=o.material.clone();m.material.userData.t0=m.material.transparent;m.material.userData.o0=m.material.opacity;shellMats.push(m.material);}
      tgt.add(m);});
  });
  return {ready,st:[shellF,stand],zoom:1.3,parts:[{o:dispF,e:dir(0,0,-.05).toArray()},{o:boardF,e:dir(0,.003,.004).toArray()},{o:batF,e:dir(0,-.002,.003).toArray()},{o:backF,e:dir(.018,0,.05).toArray()}],
    // 聚焦拆解时机身半透明（X 光视角），内部板卡原位可见，不会穿模
    fx(k){for(const m of shellMats){const on=k>.02;m.transparent=on||m.userData.t0;m.opacity=on?Math.min(m.userData.o0,1-.78*k):m.userData.o0;m.depthWrite=!on;}}};
},
server(c){
  // Supermicro SYS-822GS-NB3RT：8U，宽 449 × 高 356 × 深 950 mm → 1 单位 ≈ 380 mm；正面朝 +z
  const K=2.5/950,W=449*K,Hh=356*K,D=950*K,y0=.12,zf=D/2,zr=-D/2;
  const ch=MAT.alu(0x8f979f),dk=MAT.dark(0x262c34);
  const st=[rbox(W+.3,.1,D+.3,.02,MAT.dark(0x2a2f37),0,.05,0),box(W,.03,D,ch,0,y0,0),box(.02,Hh,D,ch,-W/2,y0+Hh/2,0),box(.02,Hh,D,ch,W/2,y0+Hh/2,0)];
  // 机架耳与把手
  [-1,1].forEach(sg=>st.push(box(.05,Hh,.03,ch,sg*(W/2+.02),y0+Hh/2,zf),box(.03,Hh*.5,.05,MAT.alu(0xc9ced4),sg*(W/2+.05),y0+Hh/2,zf+.02)));
  // GPU 托盘：HGX 基板 + 8 颗 GPU（4 × 2），每颗为高鳍片散热器
  const gpu=new THREE.Group();
  gpu.add(box(W-.06,.02,D*.55,MAT.pcb(0x1c3a2a),0,y0+.03,zf-D*.3));
  const fin=new THREE.BoxGeometry(.24,.34,.006),L=[];
  for(let r=0;r<2;r++)for(let k=0;k<4;k++){const x=-W/2+.16+k*((W-.32)/3),z=zf-.42-r*.52;
    gpu.add(box(.26,.03,.44,MAT.copper(),x,y0+.06,z));for(let f=0;f<26;f++)L.push([x,y0+.25,z-.2+f*.016]);}
  gpu.add(inst(fin,MAT.alu(0xc9cfd6),L));
  [-.18,.18].forEach(x=>gpu.add(box(.16,.12,.16,MAT.alu(0xb9c0c8),x,y0+.12,zf-D*.62)));
  // CPU 托盘（上层）：2 颗至强 + 内存条
  const cpu=new THREE.Group();
  cpu.add(box(W-.06,.02,D*.6,MAT.pcb(0x1d3f2c),0,y0+.56,zr+D*.32));
  [-.24,.24].forEach(x=>{cpu.add(box(.22,.03,.22,MAT.steel(),x,y0+.59,zr+D*.36));const L2=[];for(let f=0;f<14;f++)L2.push([x,y0+.66,zr+D*.36-.1+f*.015]);cpu.add(inst(new THREE.BoxGeometry(.2,.12,.004),MAT.copper(),L2));
    for(let k=0;k<8;k++)cpu.add(box(.01,.1,.36,MAT.dark(0x1b2026),x+(k<4?-.15-k*.022:.15+(k-4)*.022),y0+.62,zr+D*.36));});
  // 网络：后部 8 个 800G OSFP 网口 + ConnectX 网卡
  const nic=new THREE.Group();
  for(let k=0;k<8;k++){const x=-W/2+.1+k*((W-.2)/7);nic.add(box(.1,.07,.28,MAT.steel(0xb7bec6),x,y0+.33,zr+.15),box(.07,.04,.02,MAT.dark(0x0b0d10),x,y0+.33,zr+.005),box(.1,.012,.2,MAT.pcb(0x24445a),x,y0+.28,zr+.35));}
  // 机箱与散热：顶盖、前部 12 个风扇、前置 8 个 E1.S 盘位、后部 6 个电源
  const cool=new THREE.Group();
  const lid=box(W,.02,D,MAT.alu(0xa9b0b8),0,y0+Hh,0);cool.add(lid);
  const fw=new THREE.Group();fw.add(box(W-.04,Hh*.72,.06,dk,0,y0+Hh*.38,zf-.04));
  for(let r=0;r<2;r++)for(let k=0;k<6;k++){const x=-W/2+.1+k*((W-.2)/5),y=y0+.1+r*.24;
    fw.add(cyl(.075,.075,.02,MAT.dark(0x0f1216),x,y,zf-.005,24),torus(.075,.007,MAT.dark(0x4a525c),x,y,zf+.004));fw.children[fw.children.length-1].rotation.x=0;fw.children[fw.children.length-2].rotation.x=Math.PI/2;}
  cool.add(fw);
  for(let k=0;k<8;k++){const x=-W/2+.08+k*((W-.16)/7);cool.add(rbox(.1,.15,.05,.01,MAT.dark(0x2b313a),x,y0+Hh*.86,zf),box(.02,.02,.01,MAT.glow(k%3?0x3ee6c4:0xffb000),x,y0+Hh*.86+.05,zf+.03));}
  for(let k=0;k<6;k++)cool.add(box(.16,.08,.3,MAT.alu(0x7d858f),-W/2+.1+k*((W-.2)/5),y0+Hh-.06,zr+.16),box(.03,.03,.01,MAT.glow(0x3ee6c4),-W/2+.1+k*((W-.2)/5),y0+Hh-.06,zr-.01));
  return {parts:[{o:gpu,e:[0,0,1.9]},{o:cpu,e:[0,.75,-.2]},{o:nic,e:[0,0,-1.1]},{o:cool,e:[0,1.7,0]}],st};
},
car(c){
  // 真实外观：2024 款 Tesla Model 3（tonielpro520，Sketchfab，CC BY 4.0）。模型单位为米，车头朝 +z；
  // 旋转 90° 让车头朝 +x、乘客侧（手套箱一侧）朝向观众；芯片部件按 Tesla 维修手册所述位置放置
  const S=.72,ROT=new THREE.Euler(0,Math.PI/2,0);
  const frame=()=>{const f=new THREE.Group();f.rotation.copy(ROT);f.scale.setScalar(S);return f;};
  const anchor=(w,h,d,x,y,z)=>{const m=box(w,h,d,new THREE.MeshBasicMaterial({visible:false}),x,y,z);return m;};
  const shellF=frame(),compF=frame(),invF=frame(),mcuF=frame();
  shellF.add(anchor(2.0,1.44,4.7,0,.72,0));
  // 高压电池包位于地板下方（示意）
  shellF.add(rbox(1.5,.13,3.0,.03,MAT.dark(0x2a3038),0,.2,-.05));
  // 车载电脑：手套箱后方、乘客侧前围板上（LHD 车型乘客侧为 −x）
  compF.add(rbox(.34,.07,.24,.01,MAT.alu(0x9aa3ad),-.38,.66,.86),box(.3,.012,.2,MAT.dark(0x2a3039),-.38,.7,.86),box(.06,.03,.04,MAT.dark(0x101214),-.24,.66,.75));
  // 后驱电机逆变器（SiC 功率模块）：位于后驱动单元上
  // 据 2024 款维修手册：逆变器装在后驱动单元的齿轮箱上，拆卸时“从副车架与驱动单元之间向下取出”——故画在驱动单元前下方（具体安装面为示意）
  invF.add(cyl(.17,.17,.5,MAT.alu(0x8d969f),-.05,.34,-1.42,32),rbox(.2,.3,.32,.03,MAT.alu(0x9aa3ad),.3,.34,-1.42));invF.children[0].rotation.z=Math.PI/2;
  invF.add(rbox(.34,.11,.22,.02,MAT.alu(0xb5bcc4),.16,.22,-1.2),box(.28,.008,.16,MAT.copper(),.16,.28,-1.2),box(.1,.008,.06,MAT.glow(0xffb84d),.16,.285,-1.2));
  // 车身控制器（MCU）：前部（雨刮挡板下方）、左侧与右侧 A 柱附近
  [[.15,.86,1.02],[.62,.52,.72],[-.62,.52,.72]].forEach(([x,y,z])=>mcuF.add(rbox(.2,.05,.13,.01,MAT.dark(0x2b3036),x,y,z),box(.08,.01,.06,MAT.glow(0xff6ad5),x,y+.03,z)));
  const shellMats=[];
  const ready=loadGLB(ASSET.tesla).then(gl=>{
    const root=gl.scene;root.updateMatrixWorld(true);const list=[];root.traverse(o=>{if(o.isMesh)list.push(o);});
    list.forEach(o=>{const m=o.clone();o.matrixWorld.decompose(m.position,m.quaternion,m.scale);
      const mats=[].concat(o.material).map(x=>{const c=x.clone();c.userData.t0=c.transparent;c.userData.o0=c.opacity;c.userData.d0=c.depthWrite;shellMats.push(c);return c;});
      m.material=Array.isArray(o.material)?mats:mats[0];shellF.add(m);});
  });
  return {ready,zoom:1.05,st:[shellF],parts:[{o:compF,e:[0,0,0]},{o:invF,e:[0,0,0]},{o:mcuF,e:[0,0,0]}],
    // 聚焦时车身变为半透明（X 光视角），芯片部件原位显示，不会穿模
    fx(k){for(const m of shellMats){const on=k>.02;m.transparent=on||m.userData.t0;m.opacity=on?Math.min(m.userData.o0,1-.82*k):m.userData.o0;m.depthWrite=on?false:m.userData.d0;}}};
}
};
function P2b(c){return new THREE.MeshPhysicalMaterial({color:c,metalness:.85,roughness:.45});}
function P2(c){return new THREE.MeshPhysicalMaterial({color:c,roughness:.9,metalness:0});}
