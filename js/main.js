import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {CSS2DRenderer,CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
import {ZONES,STAGES,TOUR,FLOWS,UI,INSIGHTS,CREDITS} from './data.js';
import {MAT,TEX,PERF,box,rbox,cyl,grp,LANG,tr,bind,relabel} from './kit.js';
import {BUILD} from './models.js';
import {GLBPROG} from './models.js';
import {PROCS} from './process.js';

const S=Object.fromEntries(STAGES.map(s=>[s.id,s]));
const $=id=>document.getElementById(id);
const u=(k,vars={})=>{let s=tr(UI[k]);for(const [a,b] of Object.entries(vars))s=s.replace('{'+a+'}',b);return s;};
const t2=v=>Array.isArray(v)?v[1-LANG.i]:'';
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= 渲染器与场景 ================= */
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}
catch(e){$('load').textContent=tr(UI.noWebGL);throw e;}
const DPR=Math.min(devicePixelRatio||1,1.5);
renderer.setPixelRatio(DPR);renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
let shadowDirty=60; // 前若干帧持续更新阴影，之后只在物体移动时更新
const markShadow=(n=2)=>{shadowDirty=Math.max(shadowDirty,n);};
$('app').appendChild(renderer.domElement);

const lrMap=new CSS2DRenderer({element:$('lblMap')});lrMap.setSize(innerWidth,innerHeight);
const lrProc=new CSS2DRenderer({element:$('lblProc')});lrProc.setSize(innerWidth,innerHeight);

const BG=0x110e20; // 深靛紫：地平线与雾的颜色
// 天空：上方偏紫、向地平线过渡到靛蓝
const SKY=(()=>{const c=document.createElement('canvas');c.width=2;c.height=512;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#1d1638');g.addColorStop(.5,'#161230');g.addColorStop(.72,'#110e20');g.addColorStop(1,'#110e20');x.fillStyle=g;x.fillRect(0,0,2,512);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const scene=new THREE.Scene();
scene.background=SKY;scene.fog=new THREE.Fog(BG,80,170);
const pm=new THREE.PMREMGenerator(renderer);
const ENV=pm.fromScene(new RoomEnvironment(),.04).texture;
scene.environment=ENV;scene.environmentIntensity=.6;
// 摄影棚 HDRI（Poly Haven，CC0）：给金属、玻璃和喷漆提供真实的反射环境
// 页面托管不支持 .hdr，所以把原始 HDR 字节无损打包进 PNG，在这里解包后交给 RGBELoader 解析
(()=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
  const px=x.getImageData(0,0,c.width,c.height).data,raw=new Uint8Array(c.width*c.height*3);for(let i=0,j=0;i<px.length;i+=4){raw[j++]=px[i];raw[j++]=px[i+1];raw[j++]=px[i+2];}
  const n=raw[0]|raw[1]<<8|raw[2]<<16|raw[3]<<24,buf=raw.slice(4,4+n).buffer,d=new RGBELoader().parse(buf);
  const t=new THREE.DataTexture(d.data,d.width,d.height,THREE.RGBAFormat,d.type);t.colorSpace=THREE.LinearSRGBColorSpace;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=true;t.needsUpdate=true;
  t.mapping=THREE.EquirectangularReflectionMapping;const e=pm.fromEquirectangular(t).texture;t.dispose();
  scene.environment=e;scene.environmentIntensity=.75;scene.environmentRotation.set(0,.6,0);pscene.environment=e;pscene.environmentIntensity=.7;}catch(err){console.warn('HDRI',err);}};im.src='env/studio_hdr.png';})();

// 近裁剪面不能太小，否则远处共面的平面会争抢深度而闪烁
const camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.6,260);
const controls=new OrbitControls(camera,renderer.domElement);
Object.assign(controls,{enableDamping:true,dampingFactor:.08,enableZoom:false,enablePan:false,rotateSpeed:.45});
controls.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:null,RIGHT:null};
controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:null};

scene.add(new THREE.HemisphereLight(0xbcd6ff,0x10151d,.5));
const sun=new THREE.DirectionalLight(0xfff6ea,1.8);sun.position.set(18,34,22);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-38,right:38,top:30,bottom:-30,near:1,far:110});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;
scene.add(sun);
const rim=new THREE.DirectionalLight(0x6fb0ff,.65);rim.position.set(-25,14,-28);scene.add(rim);
const fill=new THREE.DirectionalLight(0xffffff,.35);fill.position.set(-10,12,30);scene.add(fill);



/* ================= 地面与分区 ================= */
const ground=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({color:0x14112a,metalness:.3,roughness:.85}));
ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;scene.add(ground);
const grid=new THREE.GridHelper(160,80,0x342c5c,0x201b3e);grid.position.y=-.04;scene.add(grid);
const MAPLBL=[];// {el,kind,...}

/* ================= 平台与模型 ================= */
const ITEMS=[],PROXY=[],PLATS=[];
const tileTex=TEX.tile();
function shadowAll(o){o.traverse(m=>{if(m.isMesh||m.isInstancedMesh){const t=[].concat(m.material).some(x=>x.transparent);m.castShadow=!t;m.receiveShadow=true;}});}
const proxyMat=new THREE.MeshBasicMaterial({visible:false});
STAGES.forEach(s=>{
  const z=ZONES[s.zone];s.col=z.c;s.css=z.css;
  // 终端应用竖排：三个单元各占一块平台，与中游三行（设计、制造、封测）对齐
  const COL=s.id==='end'?[-11.1,0,11.1]:null;s.col=COL;
  const W=COL?Math.max(...s.items.map(it=>it.w||3.4))+.9:s.items.reduce((a,it)=>a+(it.w||3.4),0)+.9,TD=s.id==='equip'?5:4.6,D=COL?COL[COL.length-1]-COL[0]+TD:TD;s.W=W;s.D=D;
  const pg=new THREE.Group();pg.position.set(s.x,0,s.z);scene.add(pg);s.pg=pg;
  const pf=PERF();
  const tile=(w,d,cz)=>{
    const plat=rbox(w,.5,d,.12,MAT.dark(0x1a212c),0,.25,cz);plat.userData.st=s;plat.receiveShadow=true;plat.castShadow=true;PLATS.push(plat);pg.add(plat);
    // 洁净室高架地板：穿孔金属板贴图（ambientCG，CC0），按 0.6 单位一块平铺
    const tg=new THREE.PlaneGeometry(w-.4,d-.4),uv=tg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(w-.4)/.6,uv.getY(i)*(d-.4)/.6);
    const top=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({...pf,color:0xc9d0d8,metalness:.6,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2}));
    top.rotation.x=-Math.PI/2;top.position.set(0,.51,cz);top.receiveShadow=true;pg.add(top);
    pg.add(box(w-.24,.035,.02,new THREE.MeshStandardMaterial({color:z.c,roughness:.5,metalness:.2,emissive:z.c,emissiveIntensity:.25}),0,.4,cz+d/2+.005));};
  if(COL)COL.forEach(cz=>tile(W,TD,cz));else tile(W,D,0);
  const el=document.createElement('div');el.className='pl';el.style.setProperty('--zc',z.css);
  bind(el,()=>`${tr(s.n)}<small>${t2(s.n)}</small>`);
  el.addEventListener('click',()=>goStage(s));
  el.addEventListener('pointerenter',e=>{if(lvl===0){hovStage=s;showTip(e,{stage:s});syncUI();}});
  el.addEventListener('pointerleave',()=>{if(lvl===0){hovStage=null;hideTip();syncUI();}});
  if(!COL){const lo=new CSS2DObject(el);lo.position.set(0,.4,D/2+.8);pg.add(lo);s.pill=el;MAPLBL.push({el,kind:'stage',s});}
  let x=-W/2+.45;
  s.items.forEach((d,i)=>{
    const w=COL?W-.9:(d.w||3.4);if(!COL)x+=w/2;
    const g=new THREE.Group();
    const res=BUILD[d.b](z.c);
    res.st.forEach(o=>g.add(o));res.parts.forEach(p=>g.add(p.o));
    if(res.parts.length!==d.parts.length)console.warn('零件数量不一致',tr(d.n));
    shadowAll(g);
    const it={d,s,g,t:0,sc:1,parts:[],meshes:[],key:s.id+':'+i,idx:i};
    g.updateMatrixWorld(true);
    // 稳定的悬停区域：拆开前的包围盒，适当放大，避免“拆开→移出鼠标→合拢”的反复闪烁
    const bb0=new THREE.Box3().setFromObject(g);const sz=bb0.getSize(V3()),c0=bb0.getCenter(V3());
    const maxE=res.parts.reduce((m,p)=>Math.max(m,Math.abs(p.e[1])),0);
    const px=new THREE.Mesh(new THREE.BoxGeometry(Math.min(sz.x+.3,w),sz.y+maxE*.7+.2,Math.min(sz.z+.3,TD-.2)),proxyMat);
    px.position.copy(g.worldToLocal(c0.clone())).add(V3(0,maxE*.35,0));px.userData.it=it;it.size=V3(sz.x,sz.y+maxE*.9,sz.z+res.parts.reduce((m,p)=>Math.max(m,Math.abs(p.e[2])),0)*.5);g.add(px);PROXY.push(px);
    res.parts.forEach((p,pi)=>{
      const bb=new THREE.Box3().setFromObject(p.o);
      const tp=V3(pi%2?bb.min.x:bb.max.x,bb.max.y+.12,(bb.min.z+bb.max.z)/2);
      const loc=p.o.worldToLocal(tp.clone());
      const le=document.createElement('div');le.className='ptl';le.style.setProperty('--zc',z.css);
      bind(le,()=>`${tr(d.parts[pi].n)}<small>${t2(d.parts[pi].n)}</small>`);
      le.addEventListener('click',ev=>{ev.stopPropagation();showPart(it,pi);});
      le.addEventListener('pointerenter',()=>{if(focus===it)setHotPart(it,pi);});
      const lo2=new CSS2DObject(le);lo2.position.copy(loc);p.o.add(lo2);
      it.parts.push({o:p.o,r:p.o.position.clone(),e:p.e,el:le,mats:[]});
    });
    const ie=document.createElement('div');ie.className='il';ie.style.setProperty('--zc',z.css);bind(ie,()=>tr(d.n));
    ie.addEventListener('click',()=>goItem(it));
    const io=new CSS2DObject(ie);io.position.set(0,bb0.max.y+.35,0);g.add(io);it.lab=ie;MAPLBL.push({el:ie,kind:'item',it});
    g.traverse(o=>{
      if(!(o.isMesh||o.isInstancedMesh)||o===px)return;
      let pi=-1;it.parts.forEach((p,k)=>{let q=o;while(q){if(q===p.o){pi=k;break;}q=q.parent;}});
      o.userData.it=it;o.userData.pi=pi;it.meshes.push(o);
      if(pi>=0){[].concat(o.material).forEach(m=>{if(m.emissive){if(!m.userData.e0){m.userData.e0=m.emissive.clone();m.userData.i0=m.emissiveIntensity;}it.parts[pi].mats.push(m);}});}
    });
    if(COL)g.position.set(0,.5,COL[i]);else g.position.set(x,.5,0);pg.add(g);if(!COL)x+=w/2;
    if(COL){const te=document.createElement('div');te.className='pl';te.style.setProperty('--zc',z.css);
      bind(te,()=>`${tr(d.n)}<small>${t2(d.n)}</small>`);
      te.addEventListener('click',()=>goItem(it));
      te.addEventListener('pointerenter',e=>{if(lvl===0){hovStage=s;showTip(e,{stage:s});syncUI();}});
      te.addEventListener('pointerleave',()=>{if(lvl===0){hovStage=null;hideTip();syncUI();}});
      const to=new CSS2DObject(te);to.position.set(0,.4,COL[i]+TD/2+.8);pg.add(to);if(!s.pill)s.pill=te;MAPLBL.push({el:te,kind:'etag',s});}
    if(res.fx)it.fx=res.fx;if(res.zoom)it.zoom=res.zoom;
    // 外部真实模型异步载入后：补登记网格、阴影与高亮材质
    if(res.ready)res.ready.then(()=>{shadowAll(g);markShadow(3);it.pick=null;g.traverse(o=>{
      if(!(o.isMesh)||o===px||it.meshes.includes(o))return;
      let pi=-1;it.parts.forEach((p,k)=>{let q=o;while(q){if(q===p.o){pi=k;break;}q=q.parent;}});
      o.userData.it=it;o.userData.pi=pi;it.meshes.push(o);
      if(pi>=0)[].concat(o.material).forEach(m=>{if(m.emissive&&!m.userData.e0){m.userData.e0=m.emissive.clone();m.userData.i0=m.emissiveIntensity;it.parts[pi].mats.push(m);}});
    });}).catch(e=>console.warn('model load failed',e));
    ITEMS.push(it);
  });
});

/* ================= 物料流向 ================= */
function cargo(kind,col){
  if(kind==='foup')return grp(0,0,0,rbox(.36,.3,.34,.06,MAT.frost(0xd5dce6,.85),0,0,0),box(.2,.04,.2,MAT.plastic(0x30353d),0,.17,0));
  if(kind==='bottle')return grp(0,0,0,cyl(.1,.1,.32,MAT.amber(),0,0,0,16),cyl(.06,.06,.08,MAT.plastic(0x111315),0,.2,0,12));
  if(kind==='crate')return rbox(.42,.3,.34,.03,MAT.paint(0xc9a36a),0,0,0);
  if(kind==='sub')return grp(0,0,0,box(.4,.04,.4,MAT.pcb(0x3c5a34),0,0,0),box(.3,.012,.3,MAT.gold(),0,.026,0));
  if(kind==='chip')return grp(0,0,0,box(.3,.05,.3,MAT.pcb(0x284a2e),0,0,0),box(.2,.04,.2,MAT.steel(0xb7bec6),0,.04,0));
  return grp(0,0,0,rbox(.34,.06,.34,.02,MAT.dark(0x3a4250),0,0,0),box(.24,.01,.24,MAT.glow(col),0,.035,0));
}
const FL=[];

/* ================= 上中下游底座：一整块连续平台，按区域分段 ================= */
// 圆角多边形：r[k] 为第 k 个角的圆角半径（0 = 直角，用于区域之间的拼接边）
function roundPoly(pts,r){const sh=new THREE.Shape(),n=pts.length;
  for(let k=0;k<n;k++){const p=pts[k],a=pts[(k+n-1)%n],b=pts[(k+1)%n],rk=r[k]||0;
    if(!rk){if(k===0)sh.moveTo(p.x,p.y);else sh.lineTo(p.x,p.y);continue;}
    const da=new THREE.Vector2(a.x-p.x,a.y-p.y).normalize(),db=new THREE.Vector2(b.x-p.x,b.y-p.y).normalize();
    const p1=new THREE.Vector2(p.x+da.x*rk,p.y+da.y*rk),p2=new THREE.Vector2(p.x+db.x*rk,p.y+db.y*rk);
    if(k===0)sh.moveTo(p1.x,p1.y);else sh.lineTo(p1.x,p1.y);sh.quadraticCurveTo(p.x,p.y,p2.x,p2.y);}
  sh.closePath();return sh;}
const box2=(s,m)=>({x0:s.x-s.W/2-m,x1:s.x+s.W/2+m,z0:s.z-s.D/2-m,z1:s.z+s.D/2+m});
const uni=(a,b)=>({x0:Math.min(a.x0,b.x0),x1:Math.max(a.x1,b.x1),z0:Math.min(a.z0,b.z0),z1:Math.max(a.z1,b.z1)});
const SG=id=>STAGES.find(s=>s.id===id),M=1.3,RC=1.6;
const ZSHAPE={};
{ const cols={up:['eda','wafer','mat','equip'],mid:['design','fab','pkg'],down:['end']};
  const B={};for(const k in cols)B[k]=cols[k].map(id=>box2(SG(id),M)).reduce(uni);
  const top=Math.min(...Object.values(B).map(b=>b.z0)),bot=Math.max(...Object.values(B).map(b=>b.z1));
  for(const k in B){const b=B[k];ZSHAPE[k]={pts:[[b.x0,top],[b.x1,top],[b.x1,bot],[b.x0,bot]],r:[RC,RC,RC,RC],lab:[(b.x0+b.x1)/2,top]};}
}
const TH=.26,SLAB_Y=-.012-TH-.04;
const ZLBL=[];function placeZoneLabels(){const pt=camera.aspect<.8;for(const z of ZLBL){const [x,zz]=pt?z.port:z.land;z.lo.position.set(x,.1,zz);}}
const topMat=new THREE.MeshStandardMaterial({color:0x100e1f,metalness:.25,roughness:.8});
for(const k of ['up','mid','down']){
  const Z=ZSHAPE[k],z=ZONES[k];
  const sh=roundPoly(Z.pts.map(([x,zz])=>new THREE.Vector2(x,-zz)),Z.r);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:TH,bevelEnabled:false,curveSegments:12});
  const side=new THREE.MeshStandardMaterial({color:new THREE.Color(0x16132b).lerp(new THREE.Color(z.c),.22),emissive:z.c,emissiveIntensity:.28,metalness:.5,roughness:.45});
  const slab=new THREE.Mesh(geo,[topMat,side]);slab.rotation.x=-Math.PI/2;slab.position.y=SLAB_Y;slab.receiveShadow=true;scene.add(slab);
  // 区域色的柔和地面晕染：贴着顶面，只在边缘附近略亮
  const tint=new THREE.Mesh(new THREE.ShapeGeometry(sh,12),new THREE.MeshBasicMaterial({color:z.c,transparent:true,opacity:.06,depthWrite:false}));
  tint.rotation.x=-Math.PI/2;tint.position.y=-.006;scene.add(tint);
  // 区域描边：沿顶面一圈细亮线（向内收 0.18，相邻区域之间形成一道细缝）
  const ins=.2,[[ax0,az0],,[ax1,az1]]=Z.pts;const inset=roundPoly([[ax0+ins,az0+ins],[ax1-ins,az0+ins],[ax1-ins,az1-ins],[ax0+ins,az1-ins]].map(([x,zz])=>new THREE.Vector2(x,-zz)),[RC-ins,RC-ins,RC-ins,RC-ins]).getPoints(12);
  const ol=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(inset.map(v=>V3(v.x,-.003,-v.y))),new THREE.LineBasicMaterial({color:z.c,transparent:true,opacity:.5}));scene.add(ol);
  const el=document.createElement('div');el.className='zl';el.style.setProperty('--zc',z.css);bind(el,()=>`${tr(z.n)}<small>${tr(z.sub)}</small>`);
  const lo=new CSS2DObject(el);scene.add(lo);MAPLBL.push({el,kind:'zone'});
  // 横屏：标题在平台后沿；竖屏（手机，链条自上而下）：上游标题移到平台顶端
  ZLBL.push({lo,land:[Z.lab[0],Z.lab[1]-2.7],port:[Z.pts[0][0]-2.2,(Z.pts[0][1]+Z.pts[2][1])/2]});
}

// 箭头起止点：取环节平台朝向目标一侧的边缘
function edgePt(St,tx,tz,m=.25){const dx=tx-St.x,dz=tz-St.z,hw=St.W/2+m,hd=St.D/2+m;
  const k=Math.abs(dx)/hw>Math.abs(dz)/hd?hw/Math.abs(dx):hd/Math.abs(dz);return V3(St.x+dx*k,.6,St.z+dz*k);}
// 信息流的虚线纹理：沿管道方向重复，偏移量随时间推进形成“流动”
const DASH=(()=>{const c=document.createElement('canvas');c.width=64;c.height=4;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,30,4);
  const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;return tx;})();
FLOWS.forEach(([a,b,txt,kind,via,type='g'])=>{
  const A=S[a],B=S[b];let cv;
  if(via){
    const f=via[0],l=via[via.length-1];
    const hy=type==='fb'?3.4:1.7;
    const pts=[edgePt(A,f[0],f[1]),...via.map(([x,z])=>V3(x,hy,z)),edgePt(B,l[0],l[1])];
    cv=new THREE.CatmullRomCurve3(pts);
  }else{
    let p0,p1;
    if(A.x===B.x){p0=V3(A.x,.6,A.z+A.D/2+.2);p1=V3(B.x,.6,B.z-B.D/2-.2);}
    else{const off=({fab:{wafer:-1.2,mat:0,equip:1.2},pkg:{mat:-1,equip:1}}[b]||{})[a]||0;p0=V3(A.x+A.W/2+.2,.6,A.z);p1=B.col?V3(B.x-B.W/2-1.1,.6,A.z):V3(B.x-B.W/2-.2,.6,B.z+off);}
    const mid=p0.clone().lerp(p1,.5);mid.y=2.6;
    cv=new THREE.CatmullRomCurve3([p0,V3().lerpVectors(p0,mid,.5).setY(2.1),mid,V3().lerpVectors(mid,p1,.5).setY(2.1),p1]);
  }
  const info=type!=='g',len=cv.getLength();
  const mat=new THREE.MeshBasicMaterial({color:info?0xdfe8f5:A.col,transparent:true,opacity:.3,depthWrite:false});
  if(info){mat.map=DASH.clone();mat.map.needsUpdate=true;mat.map.repeat.set(Math.round(len/.55),1);mat.alphaMap=mat.map;}
  const tube=new THREE.Mesh(new THREE.TubeGeometry(cv,160,info?.03:.04,8),mat);scene.add(tube);
  const amat=new THREE.MeshBasicMaterial({color:info?0xdfe8f5:A.col,transparent:true,opacity:1});
  const ar=new THREE.Mesh(new THREE.ConeGeometry(.15,.38,16),amat);ar.position.copy(cv.getPointAt(1));ar.quaternion.setFromUnitVectors(V3(0,1,0),cv.getTangentAt(1));scene.add(ar);
  const items=[];if(!info)for(let i=0;i<3;i++){const m=cargo(kind,A.col);scene.add(m);items.push(m);}
  const el=document.createElement('div');el.className='fl';bind(el,()=>tr(txt));const lo=new CSS2DObject(el);lo.position.copy(cv.getPointAt(via?.8:.5)).add(V3(0,.55,0));scene.add(lo);
  if(info)el.classList.add('info');
  MAPLBL.push({el,kind:'flow',a,b,type});
  // 下游竖排：成品芯片沿左侧“总线”分发到每个终端产品（手机、服务器、汽车）
  const extra=[];
  if(B.col&&type==='g'){ar.visible=false;
    const xb=B.x-B.W/2-1.1,zs=B.col.map(c=>B.z+c);
    const trunk=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V3(xb,.6,Math.min(...zs)),V3(xb,.6,Math.max(...zs))),8,.04,8),mat);scene.add(trunk);extra.push(trunk);
    for(const zc of zs){const L=new THREE.LineCurve3(V3(xb,.6,zc),V3(B.x-B.W/2-.25,.6,zc));
      const br=new THREE.Mesh(new THREE.TubeGeometry(L,4,.04,8),mat);scene.add(br);extra.push(br);
      const c=new THREE.Mesh(new THREE.ConeGeometry(.15,.38,16),amat);c.position.copy(L.getPointAt(1));c.quaternion.setFromUnitVectors(V3(0,1,0),L.getTangentAt(1));scene.add(c);extra.push(c);}
    const j=new THREE.Mesh(new THREE.SphereGeometry(.11,16,12),amat);j.position.set(xb,.6,A.z);scene.add(j);extra.push(j);}
  FL.push({cv,items,a,b,mat,amat,type,tube,ar,extra});
});
// 悬停某环节时：其输入、输出流向高亮，其余淡出
function flowFocus(){const h=lvl===0?(hovStage?hovStage.id:null):(curStage?curStage.id:null);
  for(const f of FL){const on=!h||f.a===h||f.b===h;
    if(f.type==='fb'){const v=!!h&&on;f.tube.visible=f.ar.visible=v;f.items.forEach(m=>m.visible=v);f.mat.opacity=.7;continue;}
    const t=h?(on?.85:.06):(f.type==='i'?.45:.3);
    f.mat.opacity=t;f.amat.opacity=h&&!on?.12:1;f.items.forEach(m=>m.visible=on);}}

/* ================= 三级视图：全景 → 环节 → 单元 ================= */
let lvl=0,curStage=null,focus=null,hov=null,hovStage=null,hovPart=-1;
const HOME={p:V3(-6.5,34,38),t:V3(-7.5,0,-2.5)};
function aspectK(){return camera.aspect<.8?2.9:camera.aspect<1.3?1.4:1;}
// 竖屏（手机）：从侧面俯看，让产业链自上而下排列——上游在上、下游在下，充满屏幕
const HOME_P={p:V3(38,58,1.4),t:V3(-8.5,0,1.4)};
function presetHome(){
  if(camera.aspect<.8){const k=camera.aspect<.55?1.5:1.18;return {p:HOME_P.t.clone().add(HOME_P.p.clone().sub(HOME_P.t).multiplyScalar(k)),t:HOME_P.t.clone()};}
  const k=aspectK();return {p:HOME.t.clone().add(HOME.p.clone().sub(HOME.t).multiplyScalar(k)),t:HOME.t.clone()};}
function presetStage(s){const k=camera.aspect<.8?1.8:1;const t=V3(s.x,1,s.z),F=Math.max(s.W,s.D*1.12);return {p:t.clone().add(V3(0,4.5+F*.55,6.5+F*.75).multiplyScalar(k)),t};}
function presetItem(it){const v=V3();it.g.getWorldPosition(v);const bs=it.size||V3(3,2,3);const k=(camera.aspect<.8?1.8:1)*Math.max(.85,Math.max(bs.x,bs.z,bs.y*1.3)/3.1)*(it.zoom||1);const ty=Math.max(1.1,bs.y*.42),kk=k*(bs.y>2.6?1.18:1);return {p:v.clone().add(V3(1*kk,ty+2.8*kk,6.3*kk)),t:v.clone().add(V3(0,ty,0))};}
// 限定旋转范围：只能在预设角度附近小幅环视
let tw=null;
function fly(pr,dur=1100){
  if(REDUCED)dur=1;
  tw={p0:camera.position.clone(),t0:controls.target.clone(),p:pr.p,t:pr.t,st:performance.now(),dur};
  controls.minAzimuthAngle=-Infinity;controls.maxAzimuthAngle=Infinity;controls.minPolarAngle=0;controls.maxPolarAngle=Math.PI;
}
function lockAround(){
  const off=camera.position.clone().sub(controls.target),sp=new THREE.Spherical().setFromVector3(off);
  // 全景：固定视角小幅环视；环节和单元：可 360° 绕行查看背面
  if(lvl===0||PL.on){const az=PL.on?.7:.32,po=PL.on?.25:.12;controls.minAzimuthAngle=sp.theta-az;controls.maxAzimuthAngle=sp.theta+az;controls.minPolarAngle=Math.max(.25,sp.phi-po);controls.maxPolarAngle=Math.min(1.35,sp.phi+po);}
  else{controls.minAzimuthAngle=-Infinity;controls.maxAzimuthAngle=Infinity;controls.minPolarAngle=.18;controls.maxPolarAngle=lvl===2?1.48:1.4;}
}
function goHome(){lvl=0;curStage=null;setFocus(null);closePanel();fly(presetHome());syncUI();}
function goStage(s){
  lvl=1;curStage=s;setFocus(null);showStagePanel(s);fly(presetStage(s));syncUI();
}
function goItem(it){
  const same=focus===it;lvl=2;curStage=it.s;setFocus(it);showItemPanel(it);if(!same)fly(presetItem(it));syncUI();
}
function goUp(){if(PL.on)return closeProc();if(lvl===2)goStage(curStage);else if(lvl===1)goHome();}
function setFocus(it){focus=it;hov=null;hidePartHot();}

// 标签显隐：只显示与当前层级相关的名字
function syncUI(){
  const L=$('lblMap');L.dataset.l=lvl;
  MAPLBL.forEach(m=>{
    let on=true;
    if(m.kind==='zone')on=lvl===0;
    else if(m.kind==='stage')on=lvl===0||(lvl===1&&m.s===curStage);
    else if(m.kind==='flow'){on=lvl===0&&!!hovStage&&(m.a===hovStage.id||m.b===hovStage.id);
      if(m.type==='fb')m.el.classList.add('fb');
      if(on){const out=m.a===hovStage.id;m.el.dataset.dir=out?'out':'in';m.el.dataset.pre=u(out?'flowOut':'flowIn');}}
    else if(m.kind==='item')on=lvl===1&&m.it.s===curStage;
    else if(m.kind==='etag')on=lvl===0;
    m.el.classList.toggle('off',!on);
  });
  flowFocus();
  renderCrumb();
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('on',!!curStage&&b.dataset.s===curStage.id));
  document.body.classList.toggle('lvl0',lvl===0);
  $('gest').dataset.l=lvl;
}
function renderCrumb(){
  const c=$('crumbBar');const parts=[`<button data-c="home">${u('overview')}</button>`];
  if(curStage)parts.push(`<button data-c="stage" style="--zc:${curStage.css}">${tr(curStage.n)}</button>`);
  if(focus)parts.push(`<span style="--zc:${focus.s.css}">${tr(focus.d.n)}</span>`);
  c.innerHTML=parts.join('<i>›</i>');c.hidden=lvl===0;
}
$('crumbBar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c==='home')goHome();else goStage(curStage);});

/* ================= 文字与语言 ================= */
function applyLang(){
  document.documentElement.lang=LANG.i?'en':'zh-CN';document.title=u('title');
  document.querySelectorAll('[data-k]').forEach(e=>e.textContent=u(e.dataset.k));
  $('langBtn').textContent=u('lang');
  $('introRow').innerHTML=INSIGHTS.map((x,i)=>`<div class="it" style="--zc:${[ZONES.up.css,ZONES.mid.css,ZONES.down.css][i]}"><b>${tr(x.h)}</b><p>${tr(x.d)}</p></div>`).join('');
  buildNav();relabel();renderCrumb();
  requestAnimationFrame(placeNav);
  if(view)view.r();
  if(PL.on)PL.render();
}
function placeNav(){if(innerWidth>720)nav.style.top=(document.querySelector('header').getBoundingClientRect().bottom+12)+'px';else nav.style.top='';}
$('langBtn').onclick=()=>{LANG.i=1-LANG.i;try{localStorage.setItem('semi-lang',LANG.i)}catch(e){}applyLang();};
try{const v=localStorage.getItem('semi-lang');if(v!==null)LANG.i=+v;}catch(e){}

const nav=$('nav');
function buildNav(){
  nav.innerHTML=['up','mid','down'].map(zk=>`<div class="zt" style="--zc:${ZONES[zk].css}">${tr(ZONES[zk].n)}</div>`+
    STAGES.filter(s=>s.zone===zk).map(s=>`<button data-s="${s.id}" style="--zc:${ZONES[zk].css}" class="${curStage===s?'on':''}"><i></i>${tr(s.n)}</button>`).join('')).join('');
}
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)goStage(S[b.dataset.s]);});

/* ================= 讲解面板 ================= */
const panel=$('panel'),pbody=$('pbody'),crumb=$('crumb');
let view=null;
const chips=a=>`<div class="chips">${a.map(x=>`<span>${tr(x)}</span>`).join('')}</div>`;
function openPanel(s){panel.style.setProperty('--c',s.css);panel.classList.add('open');}
function watchBtn(s){return s.proc?`<button class="watch" data-go="proc:${s.id}"><b>${u('watch')}</b><small>${tr(s.proc.t)} · ${u('nSteps',{n:s.proc.steps.length})}</small></button>`:'';}
function ioBlock(s){
  const row=(x,dir)=>{const [t,id,fb]=x;const St=id&&S[id];
    const where=St?`<button data-go="stage:${id}" style="--sc:${St.css}">${u(dir==='in'?'ioFrom':'ioTo')} ${tr(St.n)}</button>`:`<i>${u('ioExt')}</i>`;
    return `<li${fb?' class="fb"':''}>${fb?`<em>${u('ioFb')}</em>`:''}${tr(t)}${where}</li>`;};
  return `<h4>${u('ioT')}</h4><div class="io"><div class="ioc in"><b>${u('ioIn')}</b><ul>${s.io.in.map(x=>row(x,'in')).join('')}</ul></div><div class="ioarrow">→</div><div class="ioc out"><b>${u('ioOut')}</b><ul>${s.io.out.map(x=>row(x,'out')).join('')}</ul></div></div>`;}
function showStagePanel(s,keep){
  view={r:()=>showStagePanel(s,true)};const top=pbody.scrollTop;
  crumb.textContent=`${tr(ZONES[s.zone].n)} · ${u('station',{i:TOUR.indexOf(s.id)+1})}`;
  pbody.innerHTML=`<h2>${tr(s.n)}</h2><div class="en">${t2(s.n)}</div><p class="lead">${tr(s.s)}</p>
  ${s.kpi?`<p class="kpi">${tr(s.kpi)}</p>`:''}
  ${watchBtn(s)}
  ${s.io?ioBlock(s):''}
  ${s.tierS?`<h4>${u('tierST')}</h4><div class="tiers"><p class="tier main"><b>${u('tierMain')}</b>${tr(s.tierS.m)}</p><p class="tier edge"><b>${u('tierEdge')}</b>${tr(s.tierS.e)}</p></div>`:''}
  <dl class="kv"><dt>${u('pos')}</dt><dd>${tr(s.pos)}</dd><dt>${u('out')}</dt><dd>${tr(s.out)}</dd><dt>${u('how')}</dt><dd>${tr(s.how)}</dd></dl>
  <h4>${u('mkt')}</h4><p class="big">${tr(s.mkt)}<span class="src">${u('src')}：${tr(s.src)}</span></p>
  <h4>${u('g')}</h4>${chips(s.g)}<h4>${u('c')}</h4>${chips(s.c)}
  <h4>${u('bar')}</h4><p>${tr(s.bar)}</p><h4>${u('ai')}</h4><p>${tr(s.ai)}</p>
  <h4>${u('items')}</h4><div class="list">${s.items.map((it,i)=>`<button data-go="item:${s.id}:${i}">${tr(it.n)} <small>${t2(it.n)} ›</small></button>`).join('')}</div>
  <p class="note">${u('note')}</p>`;
  openPanel(s);pbody.scrollTop=keep?top:0;
}
function showItemPanel(it,keep){
  view={r:()=>showItemPanel(it,true)};const d=it.d,s=it.s;const top=pbody.scrollTop;
  crumb.textContent=`${tr(s.n)} · ${u('product')}`;
  pbody.innerHTML=`<h2>${tr(d.n)}</h2><div class="en">${t2(d.n)}</div><p class="lead">${tr(d.d)}</p>
  ${d.tier?`<p class="tier ${d.tier.k}"><b>${u(d.tier.k==='edge'?'tierEdge':'tierMain')}</b>${tr(d.tier.t)}</p>`:''}
  ${d.acc?`<p class="acc ${d.acc.k}"><b>${u(d.acc.k==='spec'?'acc':'sch')}</b>${tr(d.acc.t)}</p>`:''}
  <dl class="kv"><dt>${u('role')}</dt><dd>${tr(d.role)}</dd><dt>${u('spec')}</dt><dd>${tr(d.spec)}</dd><dt>${u('mk')}</dt><dd>${tr(d.mk)}</dd></dl>
  <h4>${u('parts')}</h4><div class="list">${d.parts.map((p,i)=>`<button data-go="part:${it.key}:${i}">${tr(p.n)} <small>${t2(p.n)} ›</small></button>`).join('')}</div>
  ${s.proc?`<h4>${u('procTitle')}</h4>${watchBtn(s)}`:''}`;
  openPanel(s);pbody.scrollTop=keep?top:0;
}
function showPart(it,pi){
  if(focus!==it)goItem(it);
  view={r:()=>showPart(it,pi)};const d=it.d,p=d.parts[pi];
  crumb.innerHTML=`<button data-go="item:${it.key}">${tr(d.n)}</button> › ${u('partOf')}`;
  pbody.innerHTML=`<h2>${tr(p.n)}</h2><div class="en">${t2(p.n)}</div><p class="lead">${tr(p.d)}</p>
  ${tr(p.mk)!=='—'?`<dl class="kv"><dt>${u('supplier')}</dt><dd>${tr(p.mk)}</dd></dl>`:''}
  <h4>${u('others')}</h4><div class="list">${d.parts.map((q,i)=>i===pi?'':`<button data-go="part:${it.key}:${i}">${tr(q.n)} <small>${t2(q.n)} ›</small></button>`).join('')}</div>`;
  openPanel(it.s);pbody.scrollTop=0;setHotPart(it,pi);
}
const itemByKey=k=>ITEMS.find(i=>i.key===k);
panel.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const [t,a,b2,c]=b.dataset.go.split(':');
  if(t==='item'){const it=itemByKey(a+':'+b2);goItem(it);}else if(t==='part')showPart(itemByKey(a+':'+b2),+c);else if(t==='proc')openProc(a);else if(t==='stage')goStage(S[a]);});
function showCredits(){
  view={r:()=>showCredits()};crumb.textContent=u('credits');
  pbody.innerHTML=`<h2>${u('credits')}</h2>`+CREDITS.map(g=>`<h4>${tr(g.h)}</h4><ul class="cred">${g.items.map(([t,l])=>{const tx=tr(Array.isArray(t)?t:[t,t]);return `<li>${l?`<a href="${l}" target="_blank" rel="noopener">${tx}</a>`:tx}</li>`;}).join('')}</ul>`).join('')+
  `<h4>${u('mkt')}</h4><ul class="cred">${STAGES.map(s=>`<li>${tr(s.n)}：${tr(s.src)}</li>`).join('')}</ul>`;
  panel.style.setProperty('--c','#93a2b8');panel.classList.add('open');pbody.scrollTop=0;
}
$('credBtn').onclick=showCredits;
function closePanel(){panel.classList.remove('open');view=null;}
$('close').onclick=closePanel;
addEventListener('keydown',e=>{
  if(e.key==='Escape')goUp();
  if(PL.on){if(e.key==='ArrowRight'||e.key==='ArrowDown')PL.go(PL.i+1);if(e.key==='ArrowLeft'||e.key==='ArrowUp')PL.go(PL.i-1);if(e.key===' '){e.preventDefault();PL.toggle();}}
});

/* ================= 悬停提示卡 ================= */
const tip=$('tip');
function showTip(e,o){
  let h='';
  if(o.stage){const s=o.stage;h=`<span>${tr(s.kpi||s.s)}</span><em>${u('tipStage')}</em>`;tip.style.setProperty('--zc',s.css);}
  else if(o.it){const d=o.it.d;h=`${d.tier?`<i class="tg ${d.tier.k}">${u(d.tier.k==='edge'?'tierEdge':'tierMain')}</i>`:''}<span>${tr(d.k||d.role)}</span><em>${u('tipItem',{n:d.parts.length})}</em>`;tip.style.setProperty('--zc',o.it.s.css);}
  else if(o.part!=null){hideTip();return;}
  if(tip.dataset.h!==h){tip.innerHTML=h;tip.dataset.h=h;}
  tip.hidden=false;moveTip(e);
}
function moveTip(e){const x=Math.min(e.clientX+16,innerWidth-tip.offsetWidth-10),y=Math.min(e.clientY+18,innerHeight-tip.offsetHeight-10);tip.style.transform=`translate(${x}px,${y}px)`;}
function hideTip(){tip.hidden=true;tip.dataset.h='';}

/* ================= 指针：悬停、点击、滚轮 ================= */
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();
let hotKey='',needPick=false,down=null,lastEv=null;
function setPtr(e){const r=renderer.domElement.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);}
function pick(){
  ray.setFromCamera(ptr,camera);
  if(lvl===2){if(!focus.pick)focus.pick=focus.meshes.filter(m=>{const g=m.geometry,n=g.index?g.index.count:g.attributes.position.count;return m.userData.pi>=0||n<60000;});
    const hs=ray.intersectObjects(focus.pick,false);const h=hs.find(x=>x.object.userData.pi>=0);if(h)return {it:focus,pi:h.object.userData.pi};if(hs.length)return {it:focus,pi:-1};}
  const cand=lvl===1?PROXY.filter(p=>p.userData.it.s===curStage):PROXY;
  const hp=ray.intersectObjects(cand,false);if(hp.length)return {it:hp[0].object.userData.it};
  const hs=ray.intersectObjects(PLATS,false);if(hs.length)return {st:hs[0].object.userData.st};
  return {};
}
function hidePartHot(){setHotPart(null,-1);}
function setHotPart(it,pi){
  const key=it&&pi>=0?it.key+':'+pi:'';if(key===hotKey)return;
  ITEMS.forEach(x=>x.parts.forEach(p=>{p.el.classList.remove('hot');p.mats.forEach(m=>{m.emissive.copy(m.userData.e0);m.emissiveIntensity=m.userData.i0;});}));
  hotKey=key;if(!key)return;
  const p=it.parts[pi];p.el.classList.add('hot');p.mats.forEach(m=>{m.emissive.setHex(it.s.col);m.emissiveIntensity=.3;});
}
const cv=renderer.domElement;
let dragging=false;
controls.addEventListener('start',()=>{dragging=true;tw=null;hideTip();});
controls.addEventListener('end',()=>{dragging=false;});
cv.addEventListener('pointermove',e=>{if(PL.on||e.pointerType!=='mouse'||dragging)return;lastEv=e;setPtr(e);needPick=true;});
cv.addEventListener('pointerleave',()=>{if(lvl<2)hov=null;hovStage=null;hideTip();document.body.style.cursor='';syncUI();});
cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};});
cv.addEventListener('pointerup',e=>{
  if(PL.on)return;
  if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>6){down=null;return;}down=null;
  setPtr(e);const h=pick();hideTip();
  if(lvl===2){if(h.it===focus&&h.pi>=0)showPart(focus,h.pi);else if(!h.it)goStage(curStage);return;}
  if(h.it)goItem(h.it);
  else if(h.st)goStage(h.st);
  else if(lvl===1)goHome();
});
// 滚轮 = 逐级进入 / 退出，而不是自由缩放
let wheelAt=0;
cv.addEventListener('wheel',e=>{
  e.preventDefault();if(PL.on)return;const now=performance.now();if(now-wheelAt<750||Math.abs(e.deltaY)<4)return;wheelAt=now;
  setPtr(e);const h=pick();hideTip();
  if(e.deltaY<0){if(lvl<2&&h.it)goItem(h.it);else if(lvl===0&&h.st)goStage(h.st);}
  else goUp();
},{passive:false});
// 触控板双指捏合在浏览器里是 ctrl+滚轮：无论指针在场景、标签还是面板上，都拦截浏览器的整页缩放
let pinchAt=0;
addEventListener('wheel',e=>{if(!e.ctrlKey||e.target===cv)return;e.preventDefault();
  const now=performance.now();if(PL.on||now-pinchAt<750||e.deltaY<4)return;pinchAt=now;wheelAt=now;goUp();},{passive:false});
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
function doHover(){
  const h=pick(),e=lastEv;
  if(lvl===2){
    if(h.it===focus&&h.pi>=0){setHotPart(focus,h.pi);document.body.style.cursor='pointer';showTip(e,{part:h.pi});}
    else{hidePartHot();document.body.style.cursor=h.it?'':'zoom-out';hideTip();}
    return;
  }
  const prevS=hovStage;
  hov=h.it||null;hovStage=lvl===0?(h.it?h.it.s:h.st||null):null;
  if(h.it){document.body.style.cursor='zoom-in';showTip(e,{it:h.it});}
  else if(h.st&&lvl===0){document.body.style.cursor='zoom-in';showTip(e,{stage:h.st});}
  else{document.body.style.cursor=lvl===1?'zoom-out':'grab';hideTip();}
  if(prevS!==hovStage)syncUI();
}

/* ================= 制造流程播放器 ================= */
const pscene=new THREE.Scene();pscene.background=SKY;pscene.fog=new THREE.Fog(0x110e20,22,48);pscene.environment=ENV;pscene.environmentIntensity=.8;
pscene.add(new THREE.HemisphereLight(0xcfe2ff,0x1a2230,.6));
const psun=new THREE.DirectionalLight(0xfff6ea,2);psun.position.set(6,12,8);psun.castShadow=true;psun.shadow.mapSize.set(2048,2048);Object.assign(psun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});psun.shadow.bias=-.0005;psun.shadow.normalBias=.03;pscene.add(psun);
const pfill=new THREE.DirectionalLight(0x9fc4ff,.5);pfill.position.set(-8,6,-6);pscene.add(pfill);
const pfloor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:0x17132e,roughness:.85,metalness:.2}));pfloor.rotation.x=-Math.PI/2;pfloor.receiveShadow=true;pscene.add(pfloor);
const pgrid=new THREE.GridHelper(80,80,0x302957,0x201b3e);pscene.add(pgrid);
const STEP_T=7;
// 流程镜头：统一拉远一些，给左侧步骤栏留出空间
function procCam(c){const t=V3(...c[1]),p=V3(...c[0]);const k=innerWidth>820?1.3:1.45;return {p:t.clone().add(p.sub(t).multiplyScalar(k)),t};}
const PL={on:false,i:0,k:0,play:true,cur:null,s:null,saved:null,built:{},
  go(i){const n=this.s.proc.steps.length;this.i=Math.max(0,Math.min(n-1,i));this.k=0;this.camTo();this.render();},
  toggle(){this.play=!this.play;if(this.play&&this.i===this.s.proc.steps.length-1&&this.k>=1){this.i=0;this.k=0;this.camTo();}this.render();},
  camTo(){const c=this.cur.cams[Math.min(this.i,this.cur.cams.length-1)];if(c)fly(procCam(c),1500);},
  render(){const s=this.s,n=s.proc.steps.length;
    $('pTitle').textContent=tr(s.proc.t);$('pSub').textContent=`${tr(ZONES[s.zone].n)} · ${tr(s.n)} · ${u('nSteps',{n})}`;
    $('pPlay').innerHTML=this.play?`<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>${u('pause')}`:`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>${u('play')}`;
    $('steps').innerHTML=s.proc.steps.map((x,j)=>`<li class="${j<this.i?'done':j===this.i?'on':''}"><button data-j="${j}"><i>${String(j+1).padStart(2,'0')}</i><b>${tr(x.h)}</b></button>${j===this.i?`<p>${tr(x.d)}</p>`:''}</li>`).join('');
    const on=$('steps').querySelector('li.on');if(on)on.scrollIntoView({block:'nearest',behavior:REDUCED?'auto':'smooth'});
  }
};
$('steps').addEventListener('click',e=>{const b=e.target.closest('button');if(b)PL.go(+b.dataset.j);});
$('pPlay').onclick=()=>PL.toggle();
$('pBack').onclick=()=>closeProc();
function openProc(id){
  const s=S[id];if(!PROCS[id])return;
  if(!PL.built[id]){const b=PROCS[id]({col:s.col,css:s.css});b.root.traverse(o=>{if(o.isInstancedMesh)o.frustumCulled=false;if(o.isMesh||o.isInstancedMesh){if(!o.userData.noShadow)o.castShadow=![].concat(o.material).some(m=>m.transparent);o.receiveShadow=true;}});PL.built[id]=b;}
  Object.values(PL.built).forEach(b=>{if(b.root.parent)pscene.remove(b.root);b.root.traverse(o=>{if(o.isCSS2DObject)o.element.style.display='none';});});
  PL.cur=PL.built[id];pscene.add(PL.cur.root);pfloor.position.y=(PL.cur.floor||0)-.01;pgrid.position.y=(PL.cur.floor||0);
  PL.saved={p:camera.position.clone(),t:controls.target.clone()};
  PL.on=true;PL.s=s;PL.play=!REDUCED;
  document.body.classList.add('inproc');$('proc').style.setProperty('--c',s.css);
  $('lblMap').hidden=true;$('lblProc').hidden=false;hideTip();
  tw=null;camera.near=.1;camera.far=120;camera.updateProjectionMatrix();
  const c=procCam(PL.cur.cams[0]);camera.position.copy(c.p);controls.target.copy(c.t);
  PL.go(0);
}
function closeProc(){
  PL.on=false;document.body.classList.remove('inproc');$('lblMap').hidden=false;$('lblProc').hidden=true;
  markShadow(3);camera.near=.6;camera.far=260;camera.updateProjectionMatrix();camera.clearViewOffset();
  camera.position.copy(PL.saved.p);controls.target.copy(PL.saved.t);tw=null;lockAround();
  if(focus)showItemPanel(focus);else if(curStage)showStagePanel(curStage);
}

/* ================= 动画循环 ================= */
const clock=new THREE.Clock();const vo={x:0,y:0};
const fogT={n:80,f:170};
function loop(){
  const dt=Math.min(clock.getDelta(),.05),tm=clock.elapsedTime;
  if(tw){const k=Math.min(1,(performance.now()-tw.st)/tw.dur),e=ease(k);camera.position.lerpVectors(tw.p0,tw.p,e);controls.target.lerpVectors(tw.t0,tw.t,e);if(k>=1){tw=null;lockAround();}}
  controls.update();
  if(PL.on){
    const n=PL.s.proc.steps.length;
    if(PL.play){PL.k+=dt/STEP_T;if(PL.k>=1){if(PL.i<n-1){PL.i++;PL.k=0;PL.camTo();PL.render();}else{PL.k=1;PL.play=false;PL.render();}}}
    const P=PL.s.proc.steps.map((_,j)=>j<PL.i?1:j>PL.i?0:Math.min(1,PL.k*1.25));
    PL.cur.update(P,tm,PL.i);
    $('pBar').style.width=((PL.i+Math.min(1,PL.k))/n*100)+'%';
    const side=innerWidth>820?Math.min(400,innerWidth*.3):0;
    camera.setViewOffset(innerWidth,innerHeight,-side/2,innerWidth>820?0:innerHeight*.14,innerWidth,innerHeight);
    renderer.shadowMap.needsUpdate=true;renderer.render(pscene,camera);lrProc.render(pscene,camera);
    return;
  }
  if(needPick&&!tw){needPick=false;doHover();}
  // 视野偏移：面板打开时把画面向左推，留出空间
  const op=panel.classList.contains('open'),mob=innerWidth<=720;
  const tx=op&&!mob?Math.min(230,innerWidth*.16):0,ty=op&&mob?innerHeight*.28:0;
  vo.x+=(tx-vo.x)*Math.min(1,dt*5);vo.y+=(ty-vo.y)*Math.min(1,dt*5);
  if(Math.abs(vo.x)+Math.abs(vo.y)>.5)camera.setViewOffset(innerWidth,innerHeight,vo.x,vo.y,innerWidth,innerHeight);else if(camera.view&&camera.view.enabled)camera.clearViewOffset();
  // 聚焦时用雾把其他环节推到背景里，只保留轮廓
  const d=camera.position.distanceTo(controls.target);
  const tn=lvl===0?d*1.3:lvl===1?d+4:d+1,tf=lvl===0?d*2.8:lvl===1?d+30:d+16;
  fogT.n+=(tn-fogT.n)*Math.min(1,dt*3);fogT.f+=(tf-fogT.f)*Math.min(1,dt*3);scene.fog.near=fogT.n;scene.fog.far=fogT.f;
  for(const it of ITEMS){
    const on=it===hov||it===focus;
    const t0=it.t;it.t+=((on?1:0)-it.t)*Math.min(1,dt*4.5);if(Math.abs(it.t-t0)>.0005)markShadow();
    const k=ease(Math.max(0,Math.min(1,it.t)));
    for(const p of it.parts)p.o.position.set(p.r.x+p.e[0]*k,p.r.y+p.e[1]*k,p.r.z+p.e[2]*k);
    if(it.fx&&Math.abs(k-(it.fk??-1))>.002){it.fk=k;it.fx(k);}
    // 只有被聚焦的单元显示零件标签；悬停只做拆解预览
    const show=it===focus&&it.t>.6;if(show!==it.shown){it.shown=show;it.parts.forEach(p=>p.el.classList.toggle('show',show));}
  }
  flowFocus();
  for(const f of FL)if(f.mat.map)f.mat.map.offset.x=-tm*.9;
  for(const f of FL)f.items.forEach((m,i)=>{const u0=(tm*.05+i/f.items.length)%1;m.position.copy(f.cv.getPointAt(u0));m.position.y+=.12;m.rotation.y=tm*.4+i;});
  if(shadowDirty>0){renderer.shadowMap.needsUpdate=true;shadowDirty--;}
  renderer.render(scene,camera);cullLabels();lrMap.render(scene,camera);
}
// 隐藏中的标签不再每帧计算位置（等淡出结束后再移出）
let LBLS=null;
function cullLabels(){
  if(!LBLS){LBLS=[];scene.traverse(o=>{if(o.isCSS2DObject)LBLS.push(o);});}
  const now=performance.now();
  for(const o of LBLS){const c=o.element.classList;
    const hid=c.contains('off')||(c.contains('ptl')&&!c.contains('show'));
    if(hid){if(!o._h)o._h=now;o.visible=now-o._h<350;}else{o._h=0;o.visible=true;}}
}
// 真实三维模型（手机、汽车）的下载进度
const loadPill=$('mload');let loadDone=false;
setInterval(()=>{if(loadDone)return;const v=Object.values(GLBPROG);if(!v.length)return;
  const tot=v.reduce((a,x)=>a+(x.total||0),0),got=v.reduce((a,x)=>a+x.loaded,0),done=v.every(x=>x.done);
  if(done){loadDone=true;loadPill.classList.add('done');return;}
  loadPill.classList.add('on');loadPill.querySelector('b').textContent=tot?Math.min(99,Math.round(got/tot*100))+'%':'';},250);
renderer.setAnimationLoop(loop);

/* ================= 启动 ================= */
// 开场卡片每次打开都显示，点击“进入图谱”后淡出
$('introGo').onclick=()=>{$('intro').classList.add('hide');};
placeZoneLabels();const h0=presetHome();camera.position.copy(h0.p);controls.target.copy(h0.t);controls.update();lockAround();
applyLang();syncUI();
requestAnimationFrame(()=>{const l=$('load');l.style.opacity=0;setTimeout(()=>l.remove(),700);});
addEventListener('resize',()=>{placeZoneLabels();placeNav();camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);lrMap.setSize(innerWidth,innerHeight);lrProc.setSize(innerWidth,innerHeight);});
window.__semi={THREE,renderer,scene,ITEMS,STAGES,goItem,goStage,goHome,showPart,openProc,closeProc,PL,camera,controls,setLang:i=>{LANG.i=i;applyLang();},get lvl(){return lvl;}};
