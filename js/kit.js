// 共享的 3D 工具：材质、几何体、程序化贴图
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const hex=c=>'#'+c.toString(16).padStart(6,'0');
export function seeded(s){return()=>(s=(s*16807)%2147483647)/2147483647;}

// ---------- 材质 ----------
// 真实 PBR 贴图（ambientCG，CC0）：法线 + 粗糙度 + 金属度，让表面有真实的拉丝、喷涂与塑料质感
const TL=new THREE.TextureLoader();const _t={};
function T(n,srgb){if(_t[n])return _t[n];const t=TL.load('tex/'+n+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return _t[n]=t;}
const SETS={
  steel:()=>({normalMap:T('steel_nrm'),roughnessMap:T('steel_rgh'),metalnessMap:T('steel_met'),normalScale:new THREE.Vector2(.5,.5)}),
  alu:()=>({normalMap:T('alu_nrm'),roughnessMap:T('alu_rgh'),metalnessMap:T('alu_met'),normalScale:new THREE.Vector2(.5,.5)}),
  paint:()=>({normalMap:T('plastic_w_nrm'),roughnessMap:T('plastic_w_rgh'),normalScale:new THREE.Vector2(.25,.25)}),
  powder:()=>({normalMap:T('powder_nrm'),roughnessMap:T('powder_rgh'),normalScale:new THREE.Vector2(.6,.6)}),
  plastic:()=>({normalMap:T('plastic_b_nrm'),roughnessMap:T('plastic_b_rgh'),normalScale:new THREE.Vector2(.3,.3)}),
  rubber:()=>({normalMap:T('rubber_nrm'),roughnessMap:T('rubber_rgh'),normalScale:new THREE.Vector2(.8,.8)})
};
export const PERF=()=>({map:T('perf_col',1),normalMap:T('perf_nrm'),roughnessMap:T('perf_rgh'),metalnessMap:T('perf_met')});
const P=(o,set)=>new THREE.MeshPhysicalMaterial(set&&!o.map&&!o.transparent?{...SETS[set](),...o}:o);
export const MAT={
  paint:(c=0xdfe3e7)=>P({color:c,metalness:.05,roughness:.75,clearcoat:.3,clearcoatRoughness:.4},'paint'),
  alu:(c=0xb9c0c8)=>P({color:c,metalness:1,roughness:1},'alu'),
  steel:(c=0x9aa3ad)=>P({color:c,metalness:1,roughness:.8},'steel'),
  dark:(c=0x2a3039)=>P({color:c,metalness:.55,roughness:.9},'powder'),
  plastic:(c=0x22262d)=>P({color:c,metalness:0,roughness:.9},'plastic'),
  rubber:()=>P({color:0x15171b,metalness:0,roughness:1},'rubber'),
  mold:()=>P({color:0x17191d,metalness:.05,roughness:.72}),
  si:()=>P({color:0x7d8794,metalness:1,roughness:.12,iridescence:.9,iridescenceIOR:1.6,iridescenceThicknessRange:[250,700]}),
  siDull:()=>P({color:0x8a939e,metalness:.95,roughness:.3}),
  copper:()=>P({color:0xc4784a,metalness:1,roughness:.28}),
  gold:()=>P({color:0xd8b25a,metalness:1,roughness:.25}),
  brass:()=>P({color:0xb8913f,metalness:1,roughness:.35}),
  solder:()=>P({color:0xd5d8dc,metalness:1,roughness:.2}),
  pcb:(c=0x1d5a3c)=>P({color:c,metalness:.1,roughness:.5,clearcoat:.6,clearcoatRoughness:.4}),
  glass:(c=0xdff1ff,o=.22)=>P({color:c,metalness:0,roughness:.04,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide,clearcoat:1}),
  frost:(c=0xeef4fa,o=.5)=>P({color:c,metalness:0,roughness:.35,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide}),
  amber:()=>P({color:0x8a4a10,metalness:0,roughness:.06,transparent:true,opacity:.72,clearcoat:1,side:THREE.DoubleSide}),
  glow:(c)=>{const m=new THREE.MeshBasicMaterial({color:c,toneMapped:false});m.color.multiplyScalar(2.2);return m;},
  tex:(map,o={})=>P({map,metalness:.3,roughness:.4,...o}),
  emis:(c,i=.6,o={})=>P({color:c,emissive:c,emissiveIntensity:i,metalness:.2,roughness:.4,...o})
};

// ---------- 几何体 ----------
export function mesh(geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);return m;}
export const box=(w,h,d,mat,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z);
export const rbox=(w,h,d,r,mat,x,y,z)=>mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2-.001,h/2-.001,d/2-.001)),mat,x,y,z);
export const cyl=(a,b,h,mat,x,y,z,seg=40)=>mesh(new THREE.CylinderGeometry(a,b,h,seg),mat,x,y,z);
export const sph=(r,mat,x,y,z,s=24)=>mesh(new THREE.SphereGeometry(r,s,Math.max(8,s/2)),mat,x,y,z);
export function lathe(pts,mat,x=0,y=0,z=0,seg=48){return mesh(new THREE.LatheGeometry(pts.map(([r,h])=>new THREE.Vector2(r,h)),seg),mat,x,y,z);}
export function grp(x=0,y=0,z=0,...ch){const g=new THREE.Group();g.position.set(x,y,z);ch.forEach(c=>c&&g.add(c));return g;}
export function torus(r,t,mat,x,y,z){const m=mesh(new THREE.TorusGeometry(r,t,10,48),mat,x,y,z);m.rotation.x=Math.PI/2;return m;}
export function plane(w,h,mat,x,y,z){const m=mesh(new THREE.PlaneGeometry(w,h),mat,x,y,z);return m;}
export function inst(geo,mat,list){const m=new THREE.InstancedMesh(geo,mat,list.length);const o=new THREE.Object3D();list.forEach((p,i)=>{o.position.set(p[0],p[1],p[2]);o.rotation.set(p[3]||0,p[4]||0,p[5]||0);o.scale.set(p[6]||1,p[7]||p[6]||1,p[8]||p[6]||1);o.updateMatrix();m.setMatrixAt(i,o.matrix);});return m;}
// 晶圆：带缺口的圆片
export function waferGeo(r=1,h=.03,seg=72){const s=new THREE.Shape();const n=.035*r;s.absarc(0,0,r,-Math.PI/2+n/r,Math.PI*1.5-n/r,false);s.lineTo(0,-r+n);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:seg});g.rotateX(-Math.PI/2);g.translate(0,-h/2,0);return g;}

// ---------- 程序化贴图 ----------
const texCache={};
export function ctex(key,w,h,draw,rep){if(texCache[key])return texCache[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);}texCache[key]=t;return t;}

function dieBlock(x,X,Y,W,H,hue,r,dense=1){
  x.fillStyle=`hsl(${hue},28%,${20+r()*10}%)`;x.fillRect(X,Y,W,H);
  const n=Math.floor(W*H/(60/dense));
  for(let i=0;i<n;i++){x.fillStyle=`hsla(${hue+r()*30-15},${30+r()*30}%,${35+r()*30}%,${.35+r()*.4})`;const a=r()>.5;x.fillRect(X+r()*W,Y+r()*H,a?1+r()*3:1,a?1:1+r()*3);}
  x.strokeStyle=`hsla(${hue},40%,70%,.25)`;x.lineWidth=1;x.strokeRect(X+.5,Y+.5,W-1,H-1);
}
export const TEX={
  // 芯片裸片的“显微照片”
  die:(key='die',seed=3)=>ctex(key,512,512,(x,w,h)=>{const r=seeded(seed);x.fillStyle='#262b33';x.fillRect(0,0,w,h);
    const B=[[20,20,230,200,215],[260,20,232,200,190],[20,230,150,262,35],[180,230,150,130,280],[180,370,150,122,150],[340,230,152,262,200]];
    B.forEach(([X,Y,W,H,hue])=>dieBlock(x,X,Y,W,H,hue,r,1.4));
    x.strokeStyle='#b8a074';x.lineWidth=6;x.strokeRect(6,6,w-12,h-12);
    x.fillStyle='#c9b48a';for(let i=0;i<40;i++){x.fillRect(10+i*12.3,2,6,8);x.fillRect(10+i*12.3,h-10,6,8);x.fillRect(2,10+i*12.3,8,6);x.fillRect(w-10,10+i*12.3,8,6);}}),
  sram:()=>ctex('sram',256,256,(x,w,h)=>{x.fillStyle='#2b2f2a';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=4)for(let j=0;j<h;j+=6){x.fillStyle=(i+j)%8?'#6b6a4a':'#8a865a';x.fillRect(i,j,3,4);}x.fillStyle='#4a4f60';x.fillRect(w/2-6,0,12,h);x.fillRect(0,h/2-6,w,12);}),
  cores:()=>ctex('cores',256,256,(x,w,h)=>{const r=seeded(9);x.fillStyle='#1d2433';x.fillRect(0,0,w,h);[[4,4],[130,4],[4,130],[130,130]].forEach(([X,Y])=>dieBlock(x,X,Y,122,122,212,r,2));}),
  gpu:()=>ctex('gpuT',256,256,(x,w,h)=>{const r=seeded(4);x.fillStyle='#16282a';x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++)dieBlock(x,4+i*63,4+j*63,59,59,170,r,2);}),
  io:()=>ctex('io',256,32,(x,w,h)=>{const r=seeded(2);x.fillStyle='#2e2230';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=8){x.fillStyle=`hsla(${300+r()*30},40%,${40+r()*25}%,.8)`;x.fillRect(i,4,5,h-8);}}),
  // 整片晶圆上的芯片阵列
  wafer:()=>ctex('wafer',1024,1024,(x,w,h)=>{x.fillStyle='#3a414c';x.fillRect(0,0,w,h);const n=14,s=w/n,r=seeded(5);x.save();x.beginPath();x.arc(w/2,h/2,w/2-10,0,7);x.clip();
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){const cx=i*s+s/2-w/2,cy=j*s+s/2-h/2;if(Math.hypot(Math.abs(cx)+s/2,Math.abs(cy)+s/2)>w/2-12)continue;
      x.drawImage(TEX.die().image,i*s+3,j*s+3,s-6,s-6);}
    x.restore();x.strokeStyle='rgba(255,255,255,.15)';x.lineWidth=3;x.beginPath();x.arc(w/2,h/2,w/2-10,0,7);x.stroke();}),
  code:(c)=>ctex('code'+c,512,320,(x,w,h)=>{x.fillStyle='#0b1118';x.fillRect(0,0,w,h);x.fillStyle='#1a2330';x.fillRect(0,0,w,26);x.fillStyle='#8aa';x.font='14px monospace';x.fillText('alu_core.sv',12,18);
    const L=['module alu #(W=64) (','  input  logic clk, rst_n,','  input  logic [W-1:0] a, b,','  input  logic [3:0] op,','  output logic [W-1:0] y);','always_ff @(posedge clk)','  case (op)','    ADD: y <= a + b;','    MUL: y <= a * b;','    XOR: y <= a ^ b;','  endcase','endmodule'];
    x.font='16px monospace';L.forEach((l,i)=>{x.fillStyle='#4a5868';x.fillText(String(i+1).padStart(2),10,52+i*22);x.fillStyle=/module|always|case|endcase|endmodule/.test(l)?'#c792ea':/input|output|logic/.test(l)?'#82aaff':'#d6deeb';x.fillText(l,44,52+i*22);});}),
  pr:()=>ctex('pr',512,320,(x,w,h)=>{const r=seeded(7);x.fillStyle='#0b1118';x.fillRect(0,0,w,h);x.fillStyle='#1a2330';x.fillRect(0,0,w,26);x.fillStyle='#8aa';x.font='14px monospace';x.fillText('Layout · M1–M4',12,18);
    for(let j=36;j<h-6;j+=10)for(let i=8;i<w-8;){const ww=6+r()*26;x.fillStyle=['#2f6fb3','#2a8f74','#9a6a2a','#7a4aa0'][Math.floor(r()*4)];x.fillRect(i,j,ww,8);i+=ww+1;}
    x.globalAlpha=.75;for(let k=0;k<60;k++){x.fillStyle=k%2?'#e0b040':'#e05a8a';if(k%2)x.fillRect(8+r()*490,36,2,h-44);else x.fillRect(8,36+r()*270,w-16,2);}x.globalAlpha=1;}),
  wave:()=>ctex('wave',512,320,(x,w,h)=>{x.fillStyle='#0b1118';x.fillRect(0,0,w,h);x.fillStyle='#1a2330';x.fillRect(0,0,w,26);x.fillStyle='#8aa';x.font='14px monospace';x.fillText('Timing · slack report',12,18);
    ['clk','req','ack','data','valid'].forEach((n,k)=>{const y=50+k*52;x.fillStyle='#8aa';x.fillText(n,10,y+14);x.strokeStyle=['#7fdbca','#82aaff','#f78c6c','#c3e88d','#ffcb6b'][k];x.lineWidth=2;x.beginPath();let hi=1;x.moveTo(60,y+20);for(let px=60;px<500;px+=k?37+k*11:20){x.lineTo(px,hi?y:y+20);hi^=1;x.lineTo(px,hi?y:y+20);}x.stroke();});
    x.fillStyle='rgba(255,80,80,.85)';x.fillRect(330,40,3,h-50);}),
  mask:()=>ctex('mask',512,512,(x,w,h)=>{const r=seeded(11);x.fillStyle='#14171d';x.fillRect(0,0,w,h);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const X=16+i*122,Y=16+j*122;x.fillStyle='#2a2f38';x.fillRect(X,Y,112,112);x.fillStyle='#cfdcec';for(let k=0;k<26;k++){const v=r()>.5;x.fillRect(X+4+r()*100,Y+4+r()*100,v?2:8+r()*40,v?8+r()*40:2);}}}),
  screen:()=>ctex('screen',384,800,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#1b3b6f');g.addColorStop(.55,'#3a2a6a');g.addColorStop(1,'#0c5a63');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#fff';x.font='600 92px -apple-system,sans-serif';x.textAlign='center';x.fillText('9:41',w/2,190);x.font='26px sans-serif';x.globalAlpha=.8;x.fillText('Monday 21 December',w/2,90);x.globalAlpha=1;
    const C=['#ff9f43','#4da3ff','#3ee6c4','#ff6ad5','#ffd166','#9b8cff','#e8eef5','#5ad1ff'];for(let i=0;i<4;i++)for(let j=0;j<2;j++){x.fillStyle=C[(i+j*4)%8];x.beginPath();x.roundRect(36+i*82,560+j*100,62,62,16);x.fill();}
    x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.roundRect(20,700,w-40,84,30);x.fill();}),
  label:(key,lines,bg='#f4f1ea',fg='#222',w=256,h=160)=>ctex(key,w,h,(x)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textAlign='center';lines.forEach(([t,s,y,col])=>{x.font=s;x.fillStyle=col||fg;x.fillText(t,w/2,y);});}),
  tile:()=>ctex('tile',256,256,(x,w,h)=>{x.fillStyle='#d9dee4';x.fillRect(0,0,w,h);x.fillStyle='#b9c0c8';for(let i=10;i<w;i+=16)for(let j=10;j<h;j+=16){x.beginPath();x.arc(i,j,3,0,7);x.fill();}x.strokeStyle='#9aa2ac';x.lineWidth=3;x.strokeRect(1.5,1.5,w-3,h-3);},1),
  vent:()=>ctex('vent',256,128,(x,w,h)=>{x.fillStyle='#1b1f25';x.fillRect(0,0,w,h);x.fillStyle='#07090c';for(let i=6;i<w;i+=10)for(let j=6;j<h;j+=10){x.beginPath();x.arc(i,j,3.2,0,7);x.fill();}}),
  marking:()=>ctex('mark',256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#c9ced4');g.addColorStop(1,'#9ba2aa');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(40,44,52,.75)';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('FCBGA',w/2,118);x.font='16px monospace';x.fillText('结构示意 · SCHEMATIC',w/2,148);x.beginPath();x.arc(28,228,8,0,7);x.fill();})
};

// CSS2D 标签的双语注册表
export const LANG={i:0,reg:[]};
export const tr=v=>Array.isArray(v)?v[LANG.i]:v;
export function bind(el,fn){LANG.reg.push({el,fn});el.innerHTML=fn();return el;}
export function relabel(){LANG.reg.forEach(r=>r.el.innerHTML=r.fn());}
