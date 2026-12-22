// 8 段“制造流程”动画。每段返回 {root, cams:[[相机位置],[目标点]] 每步一个, update(P,time,i)}
// P[j] 是第 j 步的进度（0–1）：已完成的步骤为 1，未开始的为 0，所以任意跳步都能画出正确状态。
import * as THREE from 'three';
import {CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {MAT,TEX,box,rbox,cyl,sph,lathe,grp,torus,plane,mesh,inst,waferGeo,seeded,bind,tr} from './kit.js';
import {loadGLB,ASSET} from './models.js';

const H=Math.PI/2;
const sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const seg=(p,a,b)=>sm((p-a)/(b-a));
const L=(a,b,k)=>a+(b-a)*k;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);

function kit(){
  const root=new THREE.Group(),labs=[];
  // 标注：在 from–to 步之间显示
  const lab=(txt,pos,from,to=from)=>{const el=document.createElement('div');el.className='cl';bind(el,()=>`${tr(txt)}<small>${tr([txt[1],txt[0]])}</small>`);
    const o=new CSS2DObject(el);o.position.copy(pos);root.add(o);labs.push({el,from,to,o});return o;};
  const showLabs=i=>labs.forEach(l=>{const on=i>=l.from&&i<=l.to;l.el.style.opacity=on?1:0;l.o.visible=on;});
  const vis=(o,v)=>{o.visible=v>0.001;};
  return {root,lab,showLabs,vis};
}
// 可按进度“画出来”的光束
function beam(pts,col,r=.05){
  const cv=new THREE.CatmullRomCurve3(pts,false,'catmullrom',0);
  const g=new THREE.TubeGeometry(cv,Math.max(8,pts.length*16),r,8,false);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,toneMapped:false,transparent:true,opacity:.9}));
  m.userData.noShadow=true;m.castShadow=false;
  const tot=g.index.count,per=8*6;
  m.prog=k=>{m.visible=k>0.001;g.setDrawRange(0,Math.floor(tot/per*Math.min(1,k))*per);};
  m.prog(0);return m;
}
function glowSprite(col,s){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));sp.scale.setScalar(s);return sp;}
function setInst(m,i,x,y,z,s=1,rx=0,ry=0,rz=0,sx,sy,sz){const o=setInst.o||(setInst.o=new THREE.Object3D());o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(sx??s,sy??s,sz??s);o.updateMatrix();m.setMatrixAt(i,o.matrix);}

export const PROCS={

/* ---------------- EDA：版图是怎么画出来的 ---------------- */
eda(){
  const K=kit(),R=K.root;
  const die=rbox(5,.16,5,.02,MAT.siDull(),0,.08,0);R.add(die);
  R.add(box(5.2,.04,5.2,MAT.dark(0x2a3039),0,.0,0));
  const scr=grp(0,2.4,-3.6,rbox(4.2,2.5,.12,.05,MAT.plastic(0x14171c),0,0,0),plane(4.05,2.35,new THREE.MeshBasicMaterial({map:TEX.code(0x4da3ff),toneMapped:false}),0,0,.065),box(.2,1.1,.12,MAT.alu(),0,-1.7,-.1),rbox(1.4,.06,.8,.02,MAT.alu(),0,-2.27,0));R.add(scr);
  const r=seeded(21),N=144,cols=[0x4da3ff,0x3ee6c4,0xffb84d,0xff6ad5];
  const cells=[];for(let i=0;i<N;i++){const row=Math.floor(i/12),col=i%12;cells.push({c:V(L(-2,2,r()),L(1.6,3.2,r()),L(-2.6,-1.2,r())),t:V(-2.15+col*.39,.24,-2.15+row*.39),k:cols[i%4],w:.22+r()*.12});}
  const cm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),MAT.emis(0xffffff,.35,{metalness:.3}),N);
  cells.forEach((c,i)=>cm.setColorAt(i,new THREE.Color(c.k)));R.add(cm);
  const wires=[];for(let i=0;i<40;i++){const hz=i%2;wires.push({hz,a:L(-2.2,2.2,r()),b:L(-2.2,2.2,r()),len:L(1.2,4.2,r()),y:hz?.36:.42,d:r()*.5});}
  const wm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),MAT.copper(),wires.length);R.add(wm);
  const errs=[];for(let i=0;i<7;i++){const m=sph(.14,MAT.glow(0xff3344),L(-2,2,r()),.55,L(-2,2,r()),16);errs.push(m);R.add(m);}
  const layers=[0x2f6fb3,0x2a8f74,0xc4784a,0x9a6aff].map((c,i)=>{const m=box(5,.02,5,MAT.frost(c,.45),0,.3,0);R.add(m);return m;});
  K.lab(['硬件描述语言 RTL','RTL code'],V(0,4.0,-3.5),0);
  K.lab(['逻辑门（标准单元）','Logic gates (standard cells)'],V(0,3.6,-1.9),1);
  K.lab(['芯片面积','Die area'],V(2.5,.4,2.5),2,3);
  K.lab(['金属导线','Metal wires'],V(-2.4,.8,-2.4),3);
  K.lab(['设计规则违规','Rule violations'],V(0,1.2,0),4);
  K.lab(['GDSII：每一层的图形','GDSII: geometry per layer'],V(2.7,2.4,0),5);
  return {root:R,cams:[[[0,3.2,4.5],[0,2.2,-3]],[[0,5,6],[0,2,-1.5]],[[0,7,6.5],[0,0,0]],[[4,6,5],[0,0,0]],[[0,7.5,4],[0,0,0]],[[7,4.5,6.5],[0,1.5,0]]],
  update(P,t,i){K.showLabs(i);
    const p1=P[1],p2=P[2];
    cells.forEach((c,j)=>{const ap=seg(p1,j/N*.7,j/N*.7+.3),pl=seg(p2,(j%12)/12*.6,(j%12)/12*.6+.4);
      const x=L(L(0,c.c.x,ap),c.t.x,pl),y=L(L(2.4,c.c.y,ap),c.t.y,pl),z=L(L(-3.5,c.c.z,ap),c.t.z,pl);
      const s=ap*(1-pl)*.16+pl*.3;setInst(cm,j,x,y+(pl>0&&pl<1?Math.sin(pl*Math.PI)*.6:0),z,1,0,0,0,s*(pl>.5?c.w/.3:1),pl>.5?.12:s,s);});
    cm.instanceMatrix.needsUpdate=true;
    wires.forEach((w,j)=>{const k=seg(P[3],j/wires.length*.6,j/wires.length*.6+.4),l=Math.max(.001,w.len*k);
      if(w.hz)setInst(wm,j,-2.2+l/2+w.d,w.y,w.a,1,0,0,0,l,.035,.05);else setInst(wm,j,w.a,w.y,-2.2+l/2+w.d,1,0,0,0,.05,.035,l);});
    wm.instanceMatrix.needsUpdate=true;
    errs.forEach((e,j)=>{const on=P[4]>0&&P[4]<1;const fix=seg(P[4],.45+j*.06,.55+j*.06);e.visible=on&&fix<1;e.scale.setScalar(.6+.4*Math.sin(t*6+j));e.material.color.setHex(fix>.5?0x3ee6c4:0xff3344);});
    scr.position.y=2.4;scr.scale.setScalar(1-.3*P[2]);
    const ex=P[5];layers.forEach((m,j)=>{m.visible=ex>0;m.position.y=.3+ex*(.7+j*.65);});
    cm.position.y=ex*.3;wm.position.y=ex*1.6;
  }};
},

/* ---------------- 芯片设计：从想法到流片 ---------------- */
design(){
  const K=kit(),R=K.root;
  const die=grp(0,0,0,rbox(5,.16,5,.02,MAT.siDull(),0,.08,0));R.add(die);
  const bars=[[['性能','Performance'],0x4da3ff,2.2],[['功耗','Power'],0x3ee6c4,1.3],[['面积','Area'],0xffb84d,1.6],[['成本','Cost'],0xff6ad5,1.0]].map(([n,c,h],j)=>{const m=box(.6,1,.6,MAT.emis(c,.4),-1.8+j*1.2,0,3.4);R.add(m);K.lab(n,V(-1.8+j*1.2,h+.5,3.4),0);return {m,h};});
  const B=[[['CPU 集群','CPU cluster'],TEX.cores(),-1.3,-1.3,2.1,2.1],[['GPU','GPU'],TEX.gpu(),1.2,-1.3,2.3,2.1],[['NPU（AI）','NPU (AI)'],TEX.gpu(),1.2,1.1,2.3,2.0],[['缓存 SRAM','SRAM cache'],TEX.sram(),-1.3,1.1,2.1,2.0]];
  const blocks=B.map(([n,tx,x,z,w,d],j)=>{const g=grp(x,0,z);const b=box(w,.14,d,MAT.emis([0x4da3ff,0x3ee6c4,0x9f7bff,0xffb84d][j],.3,{transparent:true,opacity:.85}),0,0,0);g.add(b);
    const tp=plane(w,d,MAT.tex(tx,{transparent:true,opacity:0,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.15}),0,.072,0);tp.rotation.x=-H;g.add(tp);R.add(g);K.lab(n,V(x,.5,z),1,2);return {g,tp,b};});
  const sweep=box(5.1,.5,.06,MAT.glow(0x3ee6c4),0,.4,0);sweep.material.transparent=true;sweep.material.opacity=.6;R.add(sweep);
  const bugs=[];const r=seeded(8);for(let j=0;j<10;j++){const m=sph(.09,MAT.glow(0xff3344),L(-2.2,2.2,r()),.35,L(-2.2,2.2,r()),12);bugs.push(m);R.add(m);}
  const fab=grp(7,0,0,rbox(2.6,1.4,2.2,.05,MAT.paint(0xe9ecef),0,.7,0),box(2.7,.12,2.3,MAT.dark(),0,1.46,0),box(.3,.9,.3,MAT.paint(0xc9ced4),.8,1.9,.6),box(.3,.7,.3,MAT.paint(0xc9ced4),.3,1.8,.6));R.add(fab);
  K.lab(['晶圆厂','Fab'],V(7,2.6,0),4,5);
  const file=rbox(1.2,.06,1.5,.02,MAT.glow(0x4da3ff),0,.4,0);R.add(file);K.lab(['GDSII 版图文件','GDSII file'],V(3.5,1.6,0),4);
  const masks=[];for(let j=0;j<14;j++){const m=grp(4.2,0,-2.6,rbox(1.6,.06,1.6,.01,MAT.glass(0xd9f0ff,.45),0,0,0),plane(1.4,1.4,MAT.tex(TEX.mask(),{metalness:.7}),0,.032,0));m.children[1].rotation.x=-H;masks.push(m);R.add(m);}
  K.lab(['一套掩膜：几十张','A mask set: dozens of plates'],V(4.2,2.2,-2.6),5);
  return {root:R,cams:[[[0,4,9],[0,1,2]],[[0,8,6],[0,0,0]],[[1,5,4.5],[0,0,0]],[[0,7,5],[0,0,0]],[[3.5,6,8],[3.5,.5,0]],[[8.5,4.5,4.5],[5.5,.8,-1.2]]],
  update(P,t,i){K.showLabs(i);
    bars.forEach(({m,h},j)=>{const k=seg(P[0],j*.15,j*.15+.5)*(1-seg(P[1],0,.4));m.visible=k>0;m.scale.y=Math.max(.001,h*k);m.position.y=h*k/2;});
    blocks.forEach(({g,tp,b},j)=>{const k=seg(P[1],.2+j*.15,.45+j*.15);g.visible=k>0;g.position.y=.23+(1-k)*3;tp.material.opacity=P[2];b.material.opacity=.85*(1-P[2]*.6);});
    const v=P[3]>0&&P[3]<1;sweep.visible=v;sweep.position.z=-2.5+((t*.6)%1)*5;
    bugs.forEach((m,j)=>{m.visible=v&&seg(P[3],.1+j*.05,.15+j*.05)>0&&P[3]<.75+j*.02;m.scale.setScalar(.7+.3*Math.sin(t*8+j));});
    const tp=P[4];file.visible=tp>0&&P[5]<1;file.position.set(L(0,6.8,seg(tp,.3,1)),.4+Math.sin(seg(tp,.3,1)*Math.PI)*2,0);file.scale.setScalar(L(3.2,1,seg(tp,0,.3)));
    die.position.y=0;masks.forEach((m,j)=>{const k=seg(P[5],j/14*.8,j/14*.8+.2);m.visible=k>0;m.position.y=.05+j*.09+(1-k)*2;});
  }};
},

/* ---------------- 硅片：从沙子到晶圆 ---------------- */
wafer(){
  const K=kit(),R=K.root;
  // 拉晶炉
  const furnace=new THREE.Group();R.add(furnace);
  furnace.add(cyl(1.7,1.7,.3,MAT.steel(0x8d959f),0,.15,0,48));
  furnace.add(mesh(new THREE.CylinderGeometry(1.5,1.5,3.2,48,1,true),new THREE.MeshStandardMaterial({color:0xcfe6ff,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide,roughness:.1}),0,1.9,0));
  furnace.add(torus(1.5,.05,MAT.steel(),0,3.5,0));furnace.add(torus(1.5,.05,MAT.steel(),0,.32,0));
  const susc=lathe([[0,.35],[1.0,.35],[1.05,.4],[1.05,1.25],[.98,1.25],[.95,.45],[0,.45]],MAT.dark(0x2b2b2e),0,0,0,48);furnace.add(susc);
  const cru=lathe([[0,.46],[.92,.46],[.94,.5],[.94,1.3],[.9,1.3],[.88,.52],[0,.52]],MAT.frost(0xf5f8fa,.75),0,0,0,48);furnace.add(cru);
  const heat=mesh(new THREE.CylinderGeometry(1.15,1.15,.7,48,1,true),MAT.emis(0xff6a1a,0,{side:THREE.DoubleSide,color:0x3a2a22}),0,.8,0);furnace.add(heat);
  const melt=cyl(.87,.87,.5,MAT.emis(0xffa24a,.0,{metalness:1,roughness:.1,color:0xd0d6dc}),0,.78,0,48);furnace.add(melt);
  const glow=glowSprite('rgba(255,140,40,.6)',2.2);glow.position.set(0,1.0,0);furnace.add(glow);
  const r=seeded(4),chunks=new THREE.Group();furnace.add(chunks);
  for(let j=0;j<26;j++){const a=j*2.4,d=.1+r()*.65;const m=mesh(new THREE.DodecahedronGeometry(.13+r()*.1,0),MAT.siDull(),Math.cos(a)*d,.66+(j%4)*.12,Math.sin(a)*d);m.rotation.set(r()*3,r()*3,0);chunks.add(m);}
  const sand=lathe([[0,0],[1.1,0],[.9,.18],[.5,.45],[0,.6]],new THREE.MeshStandardMaterial({color:0xd9c29a,roughness:1}),-3.8,0,0,40);R.add(sand);
  const quartz=new THREE.Group();quartz.position.set(-3.8,0,0);R.add(quartz);for(let j=0;j<6;j++)quartz.add(mesh(new THREE.OctahedronGeometry(.18,0),MAT.glass(0xffffff,.6),L(-.5,.5,r()),.7+r()*.2,L(-.4,.4,r())));
  const cable=cyl(.015,.015,3,MAT.steel(0x777777),0,5,0,6);R.add(cable);
  const seedG=grp(0,3.6,0,cyl(.05,.05,.35,MAT.siDull(),0,-.17,0,12),cyl(.13,.13,.14,MAT.steel(),0,.05,0,20));R.add(seedG);
  const ingG=lathe([[0,0],[.06,-.05],[.3,-.25],[.48,-.45],[.5,-.55],[.5,-2.05],[.42,-2.25],[.2,-2.45],[0,-2.52]],MAT.steel(0xb3bcc6),0,0,0,64);
  const ingot=new THREE.Group();ingot.add(ingG);R.add(ingot);
  // 切片与抛光
  const saw=new THREE.Group();saw.position.set(5,0,0);R.add(saw);
  saw.add(box(3.6,.2,1.6,MAT.dark(),0,.1,0));
  const hIng=lathe([[0,-1.5],[.5,-1.5],[.5,1.5],[0,1.5]],MAT.steel(0xb3bcc6),0,.9,0,48);hIng.rotation.z=H;saw.add(hIng);
  const wires=new THREE.Group();saw.add(wires);for(let j=0;j<11;j++)wires.add(box(.012,.012,1.8,MAT.glow(0xd8f3ff),-1.35+j*.27,1.6,0));
  [-1.7,1.7].forEach(x=>{const m=cyl(.25,.25,1.8,MAT.steel(),x,1.6,0,24);m.rotation.x=H;saw.add(m);});
  const wg=waferGeo(.5,.02);const slices=[];for(let j=0;j<10;j++){const m=mesh(wg,MAT.siDull(),0,0,0);slices.push(m);saw.add(m);}
  const pad=grp(5,0,3.2,cyl(1.3,1.3,.15,MAT.dark(0x3a3f47),0,.25,0,48),cyl(1.25,1.25,.02,new THREE.MeshStandardMaterial({color:0xc8a882,roughness:.9}),0,.34,0,48));R.add(pad);
  const pw=mesh(waferGeo(.55,.02),MAT.siDull(),5,.37,3.2),pw2=mesh(waferGeo(.55,.022),MAT.si(),5,.37,3.2);R.add(pw,pw2);
  const head=grp(5.4,.75,3.1,box(1.4,.06,.08,MAT.steel(),-.9,.3,-.9),cyl(.04,.03,.35,MAT.steel(),-.25,.15,-.9,8));R.add(head);
  const foup=grp(8.4,0,1.5,rbox(1.6,1.35,1.45,.16,MAT.frost(0xd5dce6,.4),0,.75,0),rbox(1.65,.1,1.5,.03,MAT.plastic(0x2a2e35),0,.05,0));R.add(foup);
  const door=rbox(1.5,1.22,.08,.03,MAT.plastic(0x3d434c),8.4,.75,2.3);R.add(door);
  const stk=[];for(let j=0;j<8;j++){const m=mesh(waferGeo(.58,.015),MAT.si(),0,0,0);stk.push(m);R.add(m);}
  K.lab(['石英砂 SiO₂','Quartz sand (SiO₂)'],V(-3.8,1.2,0),0);
  K.lab(['电子级多晶硅','Electronic-grade polysilicon'],V(1.1,1.5,.6),0,1);
  K.lab(['加热器 ~1420°C','Heater ~1420°C'],V(1.6,.9,0),1);
  K.lab(['籽晶','Seed crystal'],V(.5,3.2,0),2);
  K.lab(['单晶硅棒','Single-crystal ingot'],V(.8,2.2,0),3);
  K.lab(['金刚线','Diamond wires'],V(5,2.3,.9),4);
  K.lab(['抛光垫 + 研磨液','Polishing pad + slurry'],V(6.4,.9,3.2),5);
  K.lab(['FOUP 晶圆盒','FOUP pod'],V(8.4,2,1.5),6);
  return {root:R,cams:[[[-1.5,3.5,7],[-1.6,1,0]],[[0,3.4,5],[0,1,0]],[[2,4.5,5.5],[0,2.4,0]],[[3,3.5,6.5],[0,2.4,0]],[[5,3.5,5.5],[5,1,0]],[[6.5,3,6.5],[5,.4,3]],[[9,3.6,6.5],[8,.8,1.5]]],
  update(P,t,i){K.showLabs(i);
    const p0=P[0],p1=P[1],p2=P[2],p3=P[3],p4=P[4];
    sand.scale.setScalar(Math.max(.001,1-p0*.7));quartz.visible=p0<1;quartz.rotation.y=t*.3;
    chunks.visible=p0>0&&p1<1;chunks.scale.setScalar(Math.max(.001,Math.min(seg(p0,.3,1),1-seg(p1,.3,1))));
    const molten=seg(p1,0,.8);melt.visible=molten>0;melt.scale.set(1,Math.max(.01,molten*(1-p3*.75)),1);melt.position.y=.53+.25*molten*(1-p3*.75);
    melt.material.emissiveIntensity=.5*molten;heat.material.emissiveIntensity=.9*seg(p1,0,.5)*(i<4?1:0);glow.visible=molten>0&&i<4;glow.material.opacity=.7*molten;
    const meltTop=.53+.5*molten*(1-p3*.75);
    const sy=L(3.6,meltTop+.36,seg(p2,0,.8))+p3*2.6;
    seedG.position.y=sy;seedG.rotation.y=t*.8;cable.position.y=sy+1.6;
    const grow=p3;ingot.visible=grow>0&&p4<.05;ingot.position.y=sy-.35;ingot.scale.set(Math.min(1,.1+grow*1.4),Math.max(.01,grow),Math.min(1,.1+grow*1.4));ingot.rotation.y=-t*.6;
    furnace.visible=true;
    saw.visible=p4>0||i>=4;hIng.visible=p4<.8;
    wires.position.y=L(1.6,.3,seg(p4,.1,.6))-1.6;wires.visible=p4<1;
    slices.forEach((m,j)=>{const k=seg(p4,.6,1);m.visible=p4>.6;m.rotation.set(0,0,H);m.position.set(L(-1.35+j*.3,-1.8+j*.4,k),.9,0);});
    pw.visible=P[5]>0&&P[6]<.2;pw2.visible=pw.visible;pw2.material.opacity=seg(P[5],.2,1);pw2.material.transparent=true;pad.rotation.y=t*2*(P[5]>0&&P[5]<1?1:0);head.visible=P[5]>0&&P[5]<1;pw.rotation.y=pad.rotation.y;pw2.rotation.y=pad.rotation.y;
    stk.forEach((m,j)=>{const k=seg(P[6],j*.08,j*.08+.35);m.visible=P[6]>0;m.position.set(L(5,8.4,k),L(.4+j*.02,.35+j*.13,k)+Math.sin(k*Math.PI)*.8,L(3.2,1.5,k));});
    door.position.z=L(2.6,2.25,seg(P[6],.75,1));door.visible=P[6]>0;
  }};
},

/* ---------------- 材料：掩膜与光刻胶 ---------------- */
mat(){
  const K=kit(),R=K.root;
  // 左：掩膜制作
  R.add(rbox(3,.3,3,.03,MAT.dark(0x2a3039),-3,.15,0));
  const blank=rbox(2.2,.12,2.2,.01,MAT.glass(0xd9f0ff,.6),-3,.36,0);R.add(blank);
  const pat=plane(2,2,MAT.tex(TEX.mask(),{metalness:.8,roughness:.2}),-3,.425,0);pat.rotation.x=-H;R.add(pat);
  const chrome=box(2,.012,2,MAT.steel(0x5b6068),-3,.43,0);R.add(chrome);
  const col=grp(-3,0,0,lathe([[0,0],[.06,0],[.18,.5],[.26,1.4],[.26,2.2],[0,2.2]],MAT.steel(0x8d959f),0,.9,0,32),cyl(.02,.02,.5,MAT.glow(0x7fe6ff),0,.65,0,8));R.add(col);
  const pel=new THREE.Group();pel.position.set(-3,.62,0);R.add(pel);
  [[0,.98,2,.06],[0,-.98,2,.06],[.98,0,.06,2],[-.98,0,.06,2]].forEach(([x,z,w,d])=>pel.add(box(w,.18,d,MAT.alu(0x8d969f),x,0,z)));
  const mem=plane(1.86,1.86,MAT.glass(0xb9f0ff,.25),0,.085,0);mem.rotation.x=-H;pel.add(mem);
  // 右：涂胶与曝光
  R.add(cyl(1.7,1.8,.3,MAT.dark(0x2a3039),3,.15,0,48));
  const bowl=mesh(new THREE.CylinderGeometry(1.55,1.4,.5,48,1,true),MAT.dark(0x5d6670),3,.55,0);bowl.material.side=THREE.DoubleSide;R.add(bowl);
  const chuck=cyl(.3,.3,.3,MAT.steel(),3,.45,0,24);R.add(chuck);
  const wf=mesh(waferGeo(1.2,.03),MAT.si(),3,.62,0);R.add(wf);
  const film=cyl(1.2,1.2,.012,MAT.emis(0xff8a1a,.2,{transparent:true,opacity:.75,roughness:.2}),3,.643,0,64);R.add(film);
  const patR=mesh(new THREE.CircleGeometry(1.18,64),new THREE.MeshStandardMaterial({map:TEX.mask(),alphaMap:TEX.mask(),color:0xffb36b,transparent:true,opacity:0,roughness:.3,metalness:.2,depthWrite:false}),3,.652,0);patR.rotation.x=-H;R.add(patR);
  const nozzle=grp(3,0,0,box(1.6,.08,.08,MAT.steel(),-.8,2.4,0),cyl(.04,.02,.4,MAT.steel(),0,2.2,0,12));R.add(nozzle);
  const drop=sph(.09,MAT.emis(0xff8a1a,.3),3,2,0,16);R.add(drop);
  const spray=new THREE.InstancedMesh(new THREE.SphereGeometry(.03,6,4),MAT.emis(0xff8a1a,.4),40);R.add(spray);
  const lens=grp(3,3.4,0,cyl(.9,.7,1.2,MAT.steel(0x9aa3ad),0,0,0,40),cyl(.6,.6,.04,MAT.glass(0xa9c8ff,.8),0,-.62,0,40));R.add(lens);
  const maskUp=grp(3,2.4,0,rbox(1.4,.06,1.4,.01,MAT.glass(0xd9f0ff,.6),0,0,0),plane(1.3,1.3,MAT.tex(TEX.mask(),{metalness:.8}),0,.032,0));maskUp.children[1].rotation.x=-H;R.add(maskUp);
  const light=mesh(new THREE.CylinderGeometry(.5,1.2,1.7,40,1,true),new THREE.MeshBasicMaterial({color:0xb48cff,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}),3,1.5,0);light.userData.noShadow=true;R.add(light);
  K.lab(['电子束“笔”','Electron-beam “pen”'],V(-3,3.6,0),0);
  K.lab(['镀铬石英板','Chrome-coated quartz'],V(-1.7,.6,1.1),0);
  K.lab(['保护膜 Pellicle','Pellicle'],V(-1.7,1.1,1),1);
  K.lab(['光刻胶','Photoresist'],V(3,2.3,.6),2);
  K.lab(['数千转/分','Thousands of rpm'],V(4.4,.9,1),3);
  K.lab(['掩膜','Mask'],V(4,2.6,.8),4);
  K.lab(['显影后留下的电路图形','Circuit pattern after developing'],V(3,1.3,1.4),5);
  return {root:R,cams:[[[-3,4.5,4.6],[-3,.8,0]],[[-1.5,3.5,4.5],[-3,.6,0]],[[1.5,3.5,4.6],[3,1.2,0]],[[3,3.2,4.2],[3,.6,0]],[[6.6,3.2,4.6],[3,1.6,0]],[[3,3.6,2.6],[3,.6,0]]],
  update(P,t,i){K.showLabs(i);
    const w=P[0],ww=w>0&&w<1;
    chrome.scale.z=Math.max(.001,1-w);chrome.position.z=w*1;
    col.position.set(-3+(ww?Math.sin(t*9)*.9:0),0,-1+w*2);col.visible=i===0&&P[0]<1;col.children[1].visible=ww;chrome.visible=w<.999;
    pel.position.y=L(2.2,.58,seg(P[1],0,.8));pel.visible=P[1]>0;
    const d=P[2];nozzle.position.x=L(4.5,3,seg(d,0,.3));nozzle.visible=d>0&&P[3]<.3;
    drop.visible=d>.3&&d<.7;drop.position.y=L(1.95,.7,seg(d,.3,.7));
    const sp=P[3],spin=sp>0&&sp<1;wf.rotation.y+=spin?.6:0;
    const rad=d>=.7?L(.15,.25,seg(d,.7,1)):0;const fr=sp>0?L(.25,1,seg(sp,0,.6)):rad;film.visible=fr>0&&P[5]<1;film.scale.set(Math.max(.001,fr/1.0),1,Math.max(.001,fr/1.0));film.material.opacity=.75*(1-P[5]*.9);
    for(let j=0;j<40;j++){const a=j*.157*4+t*3,rr=1.2+((t*2+j*.1)%1)*1.2;setInst(spray,j,3+Math.cos(a)*rr,.7,Math.sin(a)*rr,spin&&sp<.7?1:0);}spray.instanceMatrix.needsUpdate=true;
    const e=P[4];lens.visible=i>=4;maskUp.visible=i>=4;light.visible=e>0&&e<1;light.material.opacity=.18+.1*Math.sin(t*10);
    patR.material.opacity=Math.max(seg(e,.3,1)*.35,P[5]);patR.material.color.setHex(P[5]>0?0xff8a1a:0xfff1c2);
    lens.position.y=3.4;maskUp.position.y=2.4;
  }};
},

/* ---------------- 设备：EUV 光刻机里的一束光 ---------------- */
equip(){
  const K=kit(),R=K.root,PU=0xb48cff;
  R.add(rbox(12,.3,5,.05,MAT.dark(0x262b33),1,.15,0));
  R.add(box(12,6.4,.12,MAT.dark(0x1e242c),1,3.35,-2.4));[1.2,2.6,4.0,5.4].forEach(y=>R.add(box(12,.04,.04,MAT.steel(0x5a626c),1,y,-2.32)));
  K.lab(['真空腔内部（示意）','Inside the vacuum vessel (schematic)'],V(-4.6,6.2,-2.2),0,7);
  const F=V(-3.4,1.8,0);
  // 液滴发生器与锡滴
  R.add(grp(-3.4,4.2,0,cyl(.18,.12,.8,MAT.steel(),0,0,0,20),box(.5,.3,.5,MAT.paint(0x6b7380),0,.5,0)));
  const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,10,8),MAT.steel(0xe0e4e8),14);R.add(drops);
  // 激光
  R.add(grp(-5.4,.9,0,rbox(1.2,.8,.9,.05,MAT.dark(0x5a3236),0,0,0),box(.3,.3,.02,MAT.glow(0xff3b30),.3,.1,.46)));
  const laser=beam([V(-4.8,.9,0),V(-4.1,1.35,0),F],0xff3b30,.06);R.add(laser);
  const pre=beam([V(-4.8,.9,0),V(-4.1,1.35,0),F],0xffa0a0,.025);R.add(pre);
  const plasma=glowSprite('rgba(190,140,255,.9)',1.8);plasma.position.copy(F);R.add(plasma);
  // 收集镜
  const col=mesh(new THREE.SphereGeometry(1.4,48,24,0,Math.PI*2,0,.75),new THREE.MeshPhysicalMaterial({color:0xd7c7a0,metalness:1,roughness:.08,iridescence:1,iridescenceIOR:1.8,side:THREE.DoubleSide}),-4.5,1.8,0);col.rotation.z=H;R.add(col);
  const IF=V(-1.2,3.4,0),M1=V(.2,4.6,0),M2=V(1.2,3.8,0),RET=V(2.6,5.4,0),P1=V(3.4,3.6,0),P2=V(2.2,2.8,0),P3=V(3.8,2.0,0),W=V(3.0,.9,0);
  const mirror=(p,rz,r=.45,lbl)=>{const m=grp(p.x,p.y,p.z,cyl(r,r,.08,new THREE.MeshPhysicalMaterial({color:0xe9e2cf,metalness:1,roughness:.05,iridescence:.8}),0,0,0,40),cyl(r+.06,r+.06,.06,MAT.alu(),0,-.07,0,40));m.rotation.z=rz;R.add(m);return m;};
  mirror(M1,-.9);mirror(M2,2.4);mirror(P1,.6,.55);mirror(P2,-2.4,.45);mirror(P3,.6,.5);
  const ret=grp(RET.x,RET.y+.12,0,rbox(1.6,.12,1.4,.02,MAT.alu(),0,.08,0),box(.9,.04,.9,MAT.tex(TEX.mask(),{metalness:.9,roughness:.15}),0,-.0,0));R.add(ret);
  const stage=grp(W.x,.55,0,rbox(2.6,.2,2.2,.03,MAT.alu(0xa7aeb7),0,0,0),box(2,.1,1.8,MAT.dark(0x3a3f47),0,.14,0));R.add(stage);
  const wafer=mesh(waferGeo(.8,.03),MAT.si(),0,.22,0);stage.add(wafer);
  const fields=new THREE.InstancedMesh(new THREE.BoxGeometry(.2,.01,.24),MAT.emis(PU,.9,{transparent:true,opacity:.8}),25);fields.position.y=.24;stage.add(fields);
  const b1=beam([F,V(-4.1,2.2,0),IF],PU,.07),b1b=beam([F,V(-4.1,1.4,.0),V(-2.5,2.6,0),IF],PU,.05);
  const b2=beam([IF,M1,M2,V(RET.x,RET.y,0)],PU,.06),b3=beam([V(RET.x,RET.y,0),P1],PU,.06),b4=beam([P1,P2,P3,W],PU,.05);
  [b1,b1b,b2,b3,b4].forEach(b=>R.add(b));
  const ifg=glowSprite('rgba(190,140,255,.9)',.7);ifg.position.copy(IF);R.add(ifg);
  K.lab(['锡滴 ×5 万/秒','Tin droplets ×50,000/s'],V(-2.6,3.6,0),0);
  K.lab(['CO₂ 激光','CO₂ laser'],V(-5.4,1.6,0),1);
  K.lab(['等离子体 13.5nm','Plasma, 13.5 nm'],V(-3.4,2.5,.5),2);
  K.lab(['收集镜','Collector mirror'],V(-4.9,3.4,0),3);
  K.lab(['照明反射镜','Illuminator mirrors'],V(.8,4.9,.6),4);
  K.lab(['反射式掩膜','Reflective mask'],V(2.6,6.1,0),5);
  K.lab(['投影镜组（蔡司）','Projection mirrors (Zeiss)'],V(4.6,3.2,.4),6);
  K.lab(['晶圆台','Wafer stage'],V(4.6,1.1,1),7);
  return {root:R,cams:[[[-2,3.4,5.5],[-3.4,2.6,0]],[[-3,2.6,5],[-4,1.6,0]],[[-2.4,2.6,4],[-3.4,1.8,0]],[[-1.5,3.6,8],[-3,2.4,0]],[[0,4.6,8.5],[0,3.6,0]],[[2.6,6.6,6],[2.6,4.6,0]],[[5.5,3.6,8],[3,2.6,0]],[[4.6,4,5.4],[3,.8,0]]],
  update(P,t,i){K.showLabs(i);
    for(let j=0;j<14;j++){const y=4.0-((t*1.3+j/14)%1)*3.6;setInst(drops,j,-3.4,y,0,i<=2||P[0]<1?1:.7);}drops.instanceMatrix.needsUpdate=true;
    const fire=P[1]>0;const ph=(t*3)%1;
    pre.prog(fire&&ph<.3?1:0);laser.prog(fire&&ph>.3&&ph<.6?1:i>=2?.0:0);
    const pl=Math.max(seg(P[2],0,.5),i>2?1:0);plasma.visible=pl>0;plasma.scale.setScalar((1.2+.6*Math.sin(t*20))*pl*(fire&&ph>.3&&ph<.7?1.3:1));
    b1.prog(P[3]);b1b.prog(P[3]);ifg.visible=P[3]>.95;
    b2.prog(P[4]);b3.prog(P[5]);b4.prog(P[6]);
    const s=P[7];let n=Math.floor(s*25);
    for(let j=0;j<25;j++){const gx=j%5-2,gz=Math.floor(j/5)-2;setInst(fields,j,gx*.24,0,gz*.28,j<n?1:0);}fields.instanceMatrix.needsUpdate=true;
    const cur=Math.min(24,n);stage.position.x=W.x-((cur%5)-2)*.24*(s>0?1:0);stage.position.z=-(Math.floor(cur/5)-2)*.28*(s>0?1:0);
    ret.position.x=RET.x+(s>0&&s<1?Math.sin(t*6)*.15:0);
  }};
},

/* ---------------- 晶圆制造：截面里的循环 ---------------- */
fab(){
  const K=kit(),R=K.root;
  const X0=-3,X1=3,D=2.2;
  const xs=[[-3,-1.9],[-1.9,-.9],[-.9,.9],[.9,1.9],[1.9,3]];// 光刻胶/氧化层分段
  const sub=box(6,1.4,D,MAT.siDull(),0,-.7,0);R.add(sub);
  const OX=.28,RS=.22;
  const ox=xs.map(([a,b])=>{const m=box(b-a,1,D,P0(0xc9d3dd,1),(a+b)/2,0,0);R.add(m);return m;});
  const rs=xs.map(([a,b])=>{const m=box(b-a,1,D,MAT.emis(0xff8a1a,.15,{roughness:.4}),(a+b)/2,0,0);R.add(m);return m;});
  const mask=grp(0,2.6,0);[[-3,-1.9],[-.9,.9],[1.9,3]].forEach(([a,b])=>mask.add(box(b-a,.08,D+.4,MAT.steel(0x30343a),(a+b)/2,0,0)));mask.add(box(6,.06,D+.4,MAT.glass(0xd9f0ff,.4),0,.11,0));R.add(mask);
  const rays=[-1.4,1.4].map(x=>{const m=box(.96,2.04,D-.3,new THREE.MeshBasicMaterial({color:0xb48cff,transparent:true,opacity:.22,depthWrite:false,toneMapped:false}),x,1.53,0);m.userData.noShadow=true;R.add(m);return m;});
  const plasma=new THREE.InstancedMesh(new THREE.SphereGeometry(.04,8,6),MAT.glow(0xc69bff),60);R.add(plasma);
  const ions=new THREE.InstancedMesh(new THREE.SphereGeometry(.035,8,6),MAT.glow(0x66b3ff),50);R.add(ions);
  const dop=[-1.4,1.4].map(x=>{const m=box(1.3,.55,D+.006,MAT.emis(0x2f6fe0,.35),x,-.28,0);R.add(m);return m;});
  const gate=grp(0,0,0,box(1.2,.5,D,MAT.emis(0x8a95a5,.05,{metalness:.9,roughness:.25}),0,0,0),box(1.2,.05,D,MAT.gold(),0,.27,0));R.add(gate);
  const cont=[-1.4,1.4].map(x=>{const m=box(.5,1,D*.6,MAT.steel(0xa8adb5),x,0,0);R.add(m);return m;});
  const ild=box(6.012,1,D+.012,P0(0xbfd4e8,.6),0,0,0);ild.renderOrder=2;ild.material.depthWrite=true;R.add(ild);
  const bumps=new THREE.InstancedMesh(new THREE.SphereGeometry(.4,16,8,0,Math.PI*2,0,H),ild.material,7);bumps.renderOrder=2;R.add(bumps);
  const pad=grp(0,0,0,cyl(1.4,1.4,.2,MAT.dark(0x3a3f47),0,.1,0,40),cyl(1.4,1.4,.04,new THREE.MeshStandardMaterial({color:0xc8a882,roughness:.9}),0,0,0,40));R.add(pad);
  // 后道金属层
  const beol=new THREE.Group();R.add(beol);const BL=[];
  for(let l=0;l<8;l++){const g=new THREE.Group();const h=.22+l*.04,y=0;
    const di=box(6.012,h-.004,D+.012,P0(0x9fc0e0,.22),0,0,0);di.renderOrder=3;g.add(di);
    const n=l%2?3:Math.max(2,7-l);for(let k=0;k<n;k++){if(l%2)g.add(box(6,h*.7,.18+l*.03,MAT.copper(),0,0,-D/2+(k+.5)*D/n));else g.add(box(.2+l*.05,h*.7,D-.004,MAT.copper(),-3+(k+.5)*6/n,0,0));}
    beol.add(g);BL.push({g,h});}
  // 整片晶圆
  const big=mesh(waferGeo(6,.12),(()=>{const m=MAT.si();m.map=TEX.wafer();m.color.set(0xffffff);return m;})(),0,-1.42,0);R.add(big);
  const sec=new THREE.Group();[...R.children].forEach(o=>{if(o!==big)sec.add(o);});R.add(sec);
  K.lab(['二氧化硅','Silicon dioxide'],V(-3.6,.2,1),0);
  K.lab(['硅衬底','Silicon substrate'],V(-3.6,-.9,1),0,8);
  K.lab(['光刻胶','Photoresist'],V(-3.6,.6,1),1,3);
  K.lab(['掩膜','Mask'],V(-3.4,2.7,1.2),2);
  K.lab(['等离子体','Plasma'],V(0,1.6,1),4);
  K.lab(['离子束（磷/硼）','Ion beam (P/B)'],V(0,2,1),6);
  K.lab(['源极','Source'],V(-1.4,-.4,1.3),6,8);K.lab(['漏极','Drain'],V(1.4,-.4,1.3),6,8);
  K.lab(['栅极','Gate'],V(0,.9,1.3),7,8);K.lab(['钨触点','Tungsten contacts'],V(-2.4,1.1,1.2),7);
  K.lab(['抛光垫','Polishing pad'],V(2.6,1.9,1),8);
  K.lab(['铜导线（十几层）','Copper wiring (a dozen-plus layers)'],V(-3.8,2.6,1),9);
  K.lab(['一颗芯片里有上百亿个这样的晶体管','A chip holds billions of these transistors'],V(0,1.2,0),10);
  return {root:R,cams:[[[0,1.6,7.5],[0,0,0]],[[1.5,2,7.5],[0,.3,0]],[[3,3.6,7.5],[0,1,0]],[[1.5,2.2,6.5],[0,.3,0]],[[0,2.2,6.5],[0,.2,0]],[[-1.5,2.2,7],[0,.2,0]],[[0,3,7.5],[0,.6,0]],[[2,2.4,7],[0,.6,0]],[[3,3,7],[0,.8,0]],[[5,6,10],[0,2,0]],[[0,14,13],[0,-1.4,0]]],floor:-1.5,
  update(P,t,i){K.showLabs(i);
    const oxH=OX*P[0];
    ox.forEach((m,j)=>{let h=oxH;if((j===1||j===3))h*=1-P[4];m.visible=h>.001;m.scale.y=Math.max(.001,h);m.position.y=h/2;});
    rs.forEach((m,j)=>{let h=RS*P[1];if(j===1||j===3)h*=1-P[3];else h*=1-P[5];m.visible=h>.001;m.scale.y=Math.max(.001,h);m.position.y=oxH+h/2;
      m.material.color.setHex((j===1||j===3)&&P[2]>.3?0xffe08a:0xff8a1a);});
    const ex=P[2]>0&&P[2]<1;mask.visible=ex;rays.forEach(r=>{r.visible=ex&&P[2]>.2;r.material.opacity=.15+.1*Math.sin(t*12);});
    const et=P[4]>0&&P[4]<1;for(let j=0;j<60;j++){const x=(j%2?-1.4:1.4)+Math.sin(j*7.1)*.45,y=.3+((t*1.5+j*.07)%1)*1.6;setInst(plasma,j,x,y,Math.cos(j*3.3)*.9,et?1:0);}plasma.instanceMatrix.needsUpdate=true;
    const im=P[6]>0&&P[6]<1;for(let j=0;j<50;j++){const x=(j%2?-1.4:1.4)+Math.sin(j*5.3)*.4,y=2.2-((t*2+j*.05)%1)*2.4;setInst(ions,j,x,y,Math.cos(j*2.1)*.9,im?1:0);}ions.instanceMatrix.needsUpdate=true;
    dop.forEach(m=>{const k=seg(P[6],.2,1);m.visible=k>0;m.scale.set(1,Math.max(.01,k),1);m.position.y=.004-.275*k;});
    const g=seg(P[7],0,.5);gate.visible=g>0;gate.position.y=oxH+.254+(1-g)*2;
    cont.forEach(m=>{const k=seg(P[7],.5,1);m.visible=k>0;const top=.9;m.scale.y=Math.max(.01,k*top);m.position.y=k*top/2;});
    const c=P[8];ild.visible=c>0;const ih=.95*seg(c,0,.4);ild.scale.y=Math.max(.01,ih);ild.position.y=ih/2;
    // CMP：抛光垫经过哪里，哪里的凸起就被磨平——垫子始终贴着已磨平的表面，不会穿进凸起
    const padX=L(-4.6,4.6,seg(c,.45,.98)),lead=padX+1.45;
    bumps.visible=c>0&&c<.98;for(let j=0;j<7;j++){const bx=-2.6+j*.87,f=lead>bx-.42?0:1,hgt=.35*seg(c,.1,.4)*f;setInst(bumps,j,bx,ih,0,1,0,0,0,hgt>.002?1:.001,hgt+.001,1.4);}bumps.instanceMatrix.needsUpdate=true;
    pad.visible=c>.45&&c<.98;pad.position.set(padX,ih+.024,0);pad.rotation.y=t*3;
    let y=.956;BL.forEach(({g,h},l)=>{const k=seg(P[9],l/8*.85,l/8*.85+.15);g.visible=k>0;g.position.y=y+h/2+(1-k)*1.5;g.scale.y=Math.max(.01,k);y+=h;});
    const z=seg(P[10],0,1);big.visible=z>0;big.scale.setScalar(Math.max(.001,z));
    sec.scale.setScalar(L(1,.07,z));sec.position.set(L(0,1.3,z),L(0,-1.3,z),L(0,.9,z));
  }};
},

/* ---------------- 封装测试 ---------------- */
pkg(){
  const K=kit(),R=K.root;
  const chuck=cyl(1.8,1.85,.25,MAT.dark(0x3a3f47),-3,.125,0,64);R.add(chuck);
  const wm=MAT.si();wm.map=TEX.wafer();wm.color.set(0xffffff);
  const wf=mesh(waferGeo(1.6,.04),wm,-3,.27,0);R.add(wf);
  const card=grp(-3,0,0,cyl(1.3,1.3,.12,MAT.pcb(0x1d4a6a),0,0,0,48),cyl(.5,.5,.05,MAT.gold(),0,-.08,0,32));R.add(card);
  const pins=inst(new THREE.CylinderGeometry(.008,.004,.18,4),MAT.gold(),Array.from({length:60},(_,j)=>[Math.cos(j)*.4*((j%5+1)/5),-.18,Math.sin(j)*.4*((j%5+1)/5)]));card.add(pins);
  const bad=new THREE.InstancedMesh(new THREE.CylinderGeometry(.06,.06,.012,12),MAT.glow(0xff3344),9);R.add(bad);
  const r=seeded(6),badPos=Array.from({length:9},()=>[-3+L(-1.1,1.1,r()),.3,L(-1.1,1.1,r())]);
  const blade=grp(-3,0,0,cyl(.55,.55,.03,MAT.steel(0xd5dae0),0,0,0,48),box(.5,.5,.4,MAT.paint(0xe2e6ea),0,.35,-.0));blade.children[0].rotation.x=H;R.add(blade);
  const cuts=new THREE.Group();R.add(cuts);const CN=9;
  for(let j=0;j<CN;j++){cuts.add(box(3.2,.012,.025,MAT.dark(0x101214),-3,.297,-1.6+j*.4));cuts.add(box(.025,.012,3.2,MAT.dark(0x101214),-3-1.6+j*.4,.298,0));}
  // 基板与芯片
  R.add(rbox(2.2,.4,2.2,.03,MAT.dark(0x2a3039),1.3,.2,0));
  const sub=grp(1.3,.46,0,rbox(1.6,.1,1.6,.01,MAT.pcb(0x284a2e),0,0,0));R.add(sub);
  const die=grp(0,0,0,box(.7,.06,.7,MAT.siDull(),0,0,0));const dt=plane(.69,.69,MAT.tex(TEX.die('dieP',5)),0,.031,0);dt.rotation.x=-H;die.add(dt);
  const bmp=inst(new THREE.SphereGeometry(.025,8,6),MAT.solder(),Array.from({length:100},(_,j)=>[-.3+(j%10)*.066,.04,-.3+Math.floor(j/10)*.066]));die.add(bmp);R.add(die);
  const head=grp(0,0,0,cyl(.12,.12,.6,MAT.steel(),0,.3,0,16),box(.3,.06,.3,MAT.dark(),0,0,0));R.add(head);
  const uf=box(.82,.05,.82,MAT.emis(0xd9a441,.15,{transparent:true,opacity:.75}),0,0,0);R.add(uf);
  const lid=grp(0,0,0,rbox(1.4,.08,1.4,.03,MAT.tex(TEX.marking(),{metalness:.85,roughness:.3}),0,0,0));R.add(lid);
  const balls=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,10,8),MAT.solder(),144);R.add(balls);
  const sock=grp(4.6,0,0,rbox(2.1,.5,2.1,.04,MAT.dark(0x24282f),0,.25,0),box(1.5,.02,1.5,MAT.gold(),0,.51,0),box(.12,.05,.12,MAT.glow(0x3ee6c4),.92,.53,.92));
  [[0,.93,2.1,.24],[0,-.93,2.1,.24],[.93,0,.24,1.62],[-.93,0,.24,1.62]].forEach(([x,z,w,d])=>sock.add(box(w,.34,d,MAT.dark(0x2e333b),x,.67,z)));R.add(sock);
  const sockLid=grp(4.6,1.06,-1.05,rbox(2.1,.1,2.1,.04,MAT.paint(0x3a4048),0,0,1.05),box(.6,.04,.6,MAT.steel(),0,-.07,1.05));R.add(sockLid);
  K.lab(['探针卡','Probe card'],V(-1.4,1.4,0),0);K.lab(['不合格芯片','Failed dies'],V(-3,.6,1.7),0,2);
  K.lab(['金刚石刀片','Diamond blade'],V(-1.8,1.2,1),1);
  K.lab(['拾取头','Pick head'],V(.2,1.9,0),2);
  K.lab(['微凸点','Micro-bumps'],V(1.9,.9,.6),3);K.lab(['封装基板','Substrate'],V(2.4,.5,.9),3,5);
  K.lab(['底部填充胶','Underfill'],V(2.1,.85,.8),4);K.lab(['散热盖','Heat-spreader lid'],V(1.3,1.4,.6),4);
  K.lab(['锡球阵列','Solder-ball array'],V(1.3,.1,1.2),5);
  K.lab(['测试座','Test socket'],V(4.6,1.3,1.1),6);
  return {root:R,cams:[[[-3,3.6,4.2],[-3,.3,0]],[[-1.6,3.4,3.6],[-3,.3,0]],[[-.6,3.4,5.5],[-.8,.6,0]],[[1.8,2.2,2.8],[1.3,.5,0]],[[2.4,2.6,3.2],[1.3,.6,0]],[[1.8,.9,3.6],[1.3,.6,0]],[[4.8,3,4.4],[3.4,.6,0]]],
  update(P,t,i){K.showLabs(i);
    const p=P[0],pr=p>0&&p<1;card.visible=pr;card.position.y=L(1.6,.62,seg(p,0,.2))+(pr?Math.abs(Math.sin(t*4))*.12:0);card.position.x=-3+(pr?Math.sin(t*.9)*.6:0);card.position.z=pr?Math.cos(t*.7)*.6:0;
    badPos.forEach((b,j)=>setInst(bad,j,b[0],b[1],b[2],seg(p,j/9*.8,j/9*.8+.1)*(i<3?1:0)));bad.instanceMatrix.needsUpdate=true;
    const d=P[1],dc=d>0&&d<1;blade.visible=dc;blade.position.set(-3+Math.sin(t*2)*1.4,.85,L(-1.6,1.6,(d*2)%1));blade.children[0].rotation.y=t*30;
    cuts.children.forEach((c,j)=>{const k=seg(d,(j>>1)/CN*.9,(j>>1)/CN*.9+.1);c.visible=k>0;if(j%2)c.scale.z=Math.max(.01,k);else c.scale.x=Math.max(.01,k);});
    // 芯片路径：晶圆 → 抬起翻转 → 基板上方 → 贴合
    const pk=P[2],bd=P[3];const A=V(-2.8,.33,.2),B=V(-2.8,1.6,.2),C=V(1.3,1.4,0),Dp=V(1.3,.58,0);
    const pos=new THREE.Vector3();let rot=0;
    if(pk<1){const k1=seg(pk,0,.35),k2=seg(pk,.35,1);pos.lerpVectors(A,B,k1);if(k2>0)pos.lerpVectors(B,C,k2);rot=Math.PI*seg(pk,.2,.6);}else{pos.lerpVectors(C,Dp,seg(bd,0,.6));rot=Math.PI;}
    die.visible=i>=2||pk>0;die.position.copy(pos);die.rotation.x=rot;
    head.visible=pk>0&&bd<.7;head.position.set(pos.x,pos.y+.1,pos.z);
    bmp.material=bmp.material;bmp.material.emissive=bmp.material.emissive||new THREE.Color();bmp.material.emissive.setHex(0xff7a1a);bmp.material.emissiveIntensity=bd>.5&&bd<1?1.2:0;
    const u=P[4];uf.visible=u>0;uf.position.set(1.3,.54,0);uf.scale.set(1,Math.max(.01,seg(u,0,.5)),1);
    lid.visible=u>.5;lid.position.set(1.3,L(1.8,.7,seg(u,.5,1)),0);
    const lift=P[5]>0?.3*seg(P[5],0,.3):0;
    sub.position.set(1.3,.46+lift,0);if(i>=3)die.position.y=pos.y+lift;uf.position.y=.54+lift;lid.position.y=(u>.5?L(1.8,.7,seg(u,.5,1)):.7)+lift;
    for(let j=0;j<144;j++){const k=seg(P[5],.3+(j%12)/12*.5,.4+(j%12)/12*.5);setInst(balls,j,1.3-.66+(j%12)*.12,.36+lift,-.66+Math.floor(j/12)*.12,k);}balls.instanceMatrix.needsUpdate=true;
    // 成品测试：整体移入测试座
    // 成品测试：先抬起越过测试座框，再水平移入，最后下落，避免穿模
    const ft=P[6];const dx=L(0,3.3,seg(ft,.12,.38)),dy=.55*seg(ft,0,.12)-(.55+.085)*seg(ft,.38,.5);
    if(ft>0){[sub,die,uf,lid].forEach(o=>{o.position.x+=dx;o.position.y+=dy;});balls.position.set(dx,dy,0);}else balls.position.set(0,0,0);
    sockLid.rotation.x=-L(1.7,0,seg(ft,.52,.75));sock.children[2].material.color.setHex(ft>.8?0x3ee6c4:0x445566);
  }};
},

/* ---------------- 终端：芯片装进手机 ---------------- */
end(){
  const K=kit(),R=K.root;
  [-1.3,1.3].forEach(z=>R.add(box(14,.3,.2,MAT.alu(),0,.5,z)));
  for(let j=0;j<4;j++)R.add(box(.3,.5,1.6,MAT.dark(),-6+j*4,.25,0));
  const pcb=grp(0,0,0,rbox(3,.08,2.4,.02,MAT.pcb(),0,0,0));R.add(pcb);
  const padPos=[[-.6,-.3,.9,.9],[.55,-.5,.6,.5],[.55,.3,.5,.4],[-.6,.75,.6,.35],[1.15,.85,.4,.3]];
  const pads=padPos.map(([x,z,w,d])=>{const m=box(w,.015,d,MAT.gold(),x,.05,z);pcb.add(m);return m;});
  const paste=padPos.map(([x,z,w,d])=>{const m=box(w*.9,.03,d*.9,MAT.steel(0x9aa1a8),x,.065,z);m.material=m.material.clone();pcb.add(m);return m;});
  const stencil=grp(0,0,0,box(3.4,.03,2.8,MAT.steel(0xc5cbd2),0,0,0));R.add(stencil);
  const sq=box(.12,.4,2.6,MAT.rubber(),0,0,0);R.add(sq);
  const chipD=[[TEX.die('dieSoC',17),.8,.06],[null,.55,.08],[null,.45,.07],[null,.5,.06],[null,.35,.05]];
  const chips=padPos.map(([x,z,w,d],j)=>{const g=grp(0,0,0,box(w*.95,chipD[j][2],d*.95,j?MAT.mold():MAT.siDull(),0,0,0));if(j===0){const tp=plane(w*.94,d*.94,MAT.tex(chipD[0][0]),0,.031,0);tp.rotation.x=-H;g.add(tp);}pcb.add(g);return {g,x,z,h:chipD[j][2]};});
  const gantry=grp(0,0,0,box(4,.2,.3,MAT.paint(0xe2e6ea),0,3,0),grp(0,0,0,box(.4,.5,.4,MAT.paint(0x3a4048),0,2.6,0),cyl(.05,.05,.6,MAT.steel(),0,2.1,0,12)));R.add(gantry);
  const oven=grp(4,0,0,rbox(3.6,1.6,3,.05,MAT.alu(0x7d858f),0,1.2,0),box(2.4,.5,.02,MAT.glass(0x331a0a,.8),0,1.5,1.51));const ovIn=box(3.62,.8,2.6,MAT.emis(0xff6a1a,.0,{transparent:true,opacity:.5}),0,.95,0);oven.add(ovIn);R.add(oven);
  // 整机组装：使用与图谱相同的真实手机模型（平放、屏幕朝上）。模型单位为米，放大 42 倍
  const S2=42,CY=1.04,mkF=()=>{const f=new THREE.Group();f.rotation.x=H;f.scale.setScalar(S2);f.position.set(0,CY+.0022*S2,-.0065*S2);return f;};
  const fixture=rbox(4.2,.1,7.6,.04,MAT.dark(0x2a3039),0,CY-.336,0);R.add(fixture);
  const hous=mkF(),disp=mkF(),batF=mkF();R.add(hous,disp,batF);
  batF.add(rbox(.066,.1,.0042,.004,MAT.plastic(0x1e2127),0,-.018,.001));
  const oledMats=[];
  loadGLB(ASSET.iphone).then(gl=>{gl.scene.updateMatrixWorld(true);
    const DISP=['Glass','OLED','OLED_off'],SKIP=['Metal_tint','Metal_mesh','Metal_Screw'];
    gl.scene.traverse(o=>{if(!o.isMesh)return;const mn=o.material.name;if(SKIP.includes(mn))return;
      const m=o.clone();m.material=o.material.clone();o.matrixWorld.decompose(m.position,m.quaternion,m.scale);m.castShadow=m.receiveShadow=true;
      if(mn==='OLED'){m.material.userData.e0=m.material.emissive.clone();oledMats.push(m.material);}
      (DISP.includes(mn)?disp:hous).add(m);});
  }).catch(e=>console.warn('phone model',e));
  K.lab(['铜焊盘','Copper pads'],V(-1.8,.9,0),0);K.lab(['钢网 + 刮刀','Stencil + squeegee'],V(-1.8,1,1.6),1);
  K.lab(['SoC 处理器','SoC'],V(-.6,1,-.3),2);K.lab(['内存','DRAM'],V(1.3,1,-.5),2);K.lab(['电源管理','PMIC'],V(1.3,1,.4),2);
  K.lab(['回流炉 ~245°C','Reflow oven ~245°C'],V(4,2.4,1.5),3);
  K.lab(['主板（避开相机模组）','Logic board (around the cameras)'],V(2.4,1.6,2.4),4);K.lab(['电池','Battery'],V(2.2,1.4,-1),4);K.lab(['显示屏','Display'],V(-2.6,2.2,0),4);K.lab(['机身中框','Housing'],V(-2.6,.9,-2.8),4);
  return {root:R,cams:[[[-2,4,5],[0,.6,0]],[[-3,3.6,4.6],[0,.6,0]],[[2,4.6,4.6],[0,.6,0]],[[4,4,7],[3,.8,0]],[[5.5,6.5,8],[0,1.2,.6]],[[0,8.5,4.5],[0,1.1,0]]],
  update(P,t,i){K.showLabs(i);
    const x0=L(-6,0,seg(P[0],0,.6));let px=x0,py=.72,pz=0;
    if(P[3]>0)px=L(0,4,seg(P[3],0,.35))+L(0,-4,seg(P[3],.7,1));
    const a=P[4];
    // 主板：先抬起、再平移到机身上方、最后落入相机模组旁的位置（右半侧），全程不穿过其他零件
    const k1=seg(a,0,.15),k2=seg(a,.15,.35),k3=seg(a,.35,.5),TX=.72,TY=CY+.067,TZ=2.44;
    pcb.position.set(L(px,TX,k2),L(py,3.2,k1)+L(0,TY-3.2,k3),L(pz,TZ,k2));
    pcb.scale.set(L(1,.48,k2),L(1,.5,k2),L(1,.68,k2));
    const s=P[1];stencil.visible=s>0&&s<1;stencil.position.set(0,.82+(1-seg(s,0,.2))*1.2+seg(s,.85,1)*1.2,0);
    sq.visible=s>.2&&s<.85;sq.position.set(L(-1.5,1.5,seg(s,.2,.85)),1.05,0);
    paste.forEach((m,j)=>{m.visible=s>.2+j*.1;m.material.color.setHex(P[3]>.5?0xe8ecf0:0x9aa1a8);m.material.roughness=P[3]>.5?.15:.8;});
    const pp=P[2];
    chips.forEach((c,j)=>{const k=seg(pp,j*.18,j*.18+.18);c.g.visible=k>0;c.g.position.set(c.x,.08+c.h/2+(1-k)*2,c.z);});
    gantry.visible=pp>0&&pp<1;const cj=Math.min(4,Math.floor(pp/.18));gantry.position.set(px+(padPos[cj]?padPos[cj][0]:0),0,0);gantry.children[1].position.z=padPos[cj]?padPos[cj][1]:0;
    ovIn.material.emissiveIntensity=P[3]>.3&&P[3]<.7?1.2:0;oven.visible=i>=3&&i<4||P[3]>0&&P[3]<1;
    const show=i>=4;hous.visible=fixture.visible=show;
    batF.visible=a>.45;batF.position.y=CY+.0022*S2+3*(1-seg(a,.45,.7));
    disp.visible=a>.7;disp.position.y=CY+.0022*S2+3*(1-seg(a,.7,1));
    // 开机：OLED 从黑屏亮起，显示真实屏幕画面
    const on=seg(P[5],.2,.8);for(const m of oledMats){m.emissiveIntensity=on;m.color.setScalar(.05+.95*on);}
  }};
}
};
function P0(c,o){return new THREE.MeshPhysicalMaterial({color:c,metalness:0,roughness:.35,transparent:o<1,opacity:o,clearcoat:.6});}
