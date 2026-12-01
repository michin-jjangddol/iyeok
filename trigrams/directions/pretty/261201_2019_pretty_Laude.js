// 261201_2019 LAUDE: 원본 261201_1253_pretty_Shana.js(SHANA). 내용은 그대로, 조작만 아이역 공용 조작과 같게 — 휴대폰 두 번 누르기 처음 보기, Shift+방향키 옮기기(JJDD).
import * as THREE from '../../../assets/vendor/three-r170/three.module.js';
import { OrbitControls } from '../../../assets/vendor/three-r170/OrbitControls.js';
import { TRIGRAMS, EDGES, STAGES, beadPosition, signsOf } from './261201_1253_world-model_Shana.mjs';

const $ = id => document.getElementById(id);
const viewport = $('viewport'), canvas = $('world');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let animateNature = !reduced.matches, stage = STAGES.length-1, selected = null, showAxes = true, cutaway = false;
let frame = 0, resizeObserver, renderer, controls, scene, camera, raycaster, ground;
const found = new Set(), regions = new Map(), beads = new Map(), labelNodes = new Map(), movers = [];
const axes = [], axisLabels = [], lines = [];
const clock = new THREE.Clock();
const worldPoint = p => new THREE.Vector3(p[0],p[2],-p[1]);
const palette = {grass:'#c1d3ad',darkGrass:'#a6bf95',soil:'#c9b295',clay:'#d9c6a6',rock:'#a1a8a0',water:'#9cced0',cream:'#f4edda'};
let seed = 173;
const rand = () => {seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const materialCache = new Map();
function mat(color, options={}) {
  const key = color+JSON.stringify(options);
  if (!materialCache.has(key)) materialCache.set(key,new THREE.MeshStandardMaterial({color,roughness:.95,flatShading:true,...options}));
  return materialCache.get(key);
}
function mesh(parent, geometry, color, position, options={}) {
  const m = new THREE.Mesh(geometry,mat(color,options));m.position.set(...position);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
const box = (p,size,color,pos,opts) => mesh(p,new THREE.BoxGeometry(...size),color,pos,opts);
function ball(parent,r,color,pos,detail=0) {return mesh(parent,new THREE.IcosahedronGeometry(r,detail),color,pos);}
function tube(parent,points,r,color,opts={}) {
  return mesh(parent,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),Math.max(8,points.length*5),r,6,false),color,[0,0,0],opts);
}
function branch(parent,a,b,r,color) {
  const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b),mid=va.clone().add(vb).multiplyScalar(.5);
  const m=mesh(parent,new THREE.CylinderGeometry(r*.7,r,va.distanceTo(vb),6),color,mid.toArray());m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),vb.sub(va).normalize());return m;
}
function region(id) {const g=new THREE.Group();g.name=id;scene.add(g);regions.set(id,g);return g;}
function terrainHeight(x,z) {
  const mound=.45*Math.exp(-(x*x+z*z)/5)-.45;
  const basin=((x-3.6)/3.1)**2+((z+3.6)/2.65)**2;
  return basin<1 ? Math.min(mound,-.75-1.15*(1-basin)) : mound;
}
function land() {
  const g=new THREE.Group();g.name='land';scene.add(g);
  const layers=[[-2.5,.7,12.9,'#9a9e9a'],[-1.94,.43,13.25,'#b3aaa0'],[-1.51,.43,13.5,'#c6b198'],[-1.12,.37,13.7,'#d8c3a1'],[-.79,.3,13.9,'#e5d2ae']];
  layers.forEach(([y,h,w,c])=>box(g,[w,h,w],c,[0,y,0]));
  // A faceted continuous surface, with a hollow basin instead of water laid on solid ground.
  const positions=[],colors=[],c=new THREE.Color(),n=32,size=14;
  for(let ix=0;ix<n;ix++)for(let iz=0;iz<n;iz++) {
    const x=ix/n*size-7,z=iz/n*size-7,d=size/n;
    const pts=[[x,z],[x+d,z],[x,z+d],[x+d,z],[x+d,z+d],[x,z+d]];
    c.set(rand()>.5?'#c4d4b0':'#bbcea6');c.offsetHSL(0,0,(rand()-.5)*.045);
    pts.forEach(([px,pz])=>{positions.push(px,terrainHeight(px,pz),pz);colors.push(c.r,c.g,c.b);});
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  const surface=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,side:THREE.DoubleSide}));surface.receiveShadow=true;g.add(surface);
  return g;
}
const grassBatches=new Map();
function meadow(parent,x,z,count=12,spread=1,color='#b9cda1') {
  if(!grassBatches.has(parent))grassBatches.set(parent,new Map());
  const batch=grassBatches.get(parent);if(!batch.has(color))batch.set(color,[]);
  for(let i=0;i<count;i++) {
    const px=x+(rand()-.5)*spread,pz=z+(rand()-.5)*spread;
    batch.get(color).push({p:[px,terrainHeight(px,pz)+.1,pz],s:[.04+rand()*.035,.13+rand()*.13,.04+rand()*.035],r:(rand()-.5)*.4});
  }
}
function finishMeadows(){
  const dummy=new THREE.Object3D();
  for(const [parent,colors] of grassBatches)for(const [color,items] of colors){
    const m=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,3),mat(color),items.length);
    items.forEach((v,i)=>{dummy.position.set(...v.p);dummy.scale.set(...v.s);dummy.rotation.set(0,0,v.r);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);});
    m.instanceMatrix.needsUpdate=true;parent.add(m);
  }
}

function mountain(parent,x,z,r,h,color) {
  const g=new THREE.Group();g.position.set(x,-.35,z);parent.add(g);
  const m=mesh(g,new THREE.ConeGeometry(r,h,5,2),color,[0,h/2,0]);m.rotation.y=rand()*2;
  const foot=mesh(g,new THREE.ConeGeometry(r*1.25,h*.38,6), '#9fb18e',[0,h*.16,0]);foot.rotation.y=.4;
  return m;
}
function stream(parent,points,width=.24,color=palette.water) {
  const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),pts=path.getPoints(65),vertices=[];
  for(let i=0;i<pts.length-1;i++) {
    const a=pts[i],b=pts[i+1],dir=b.clone().sub(a);dir.y=0;dir.normalize();const side=new THREE.Vector3(-dir.z,0,dir.x).multiplyScalar(width);
    [a.clone().add(side),a.clone().sub(side),b.clone().add(side),a.clone().sub(side),b.clone().sub(side),b.clone().add(side)].forEach(v=>vertices.push(...v.toArray()));
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.computeVertexNormals();mesh(parent,geo,color,[0,0,0],{side:THREE.DoubleSide,roughness:.3});
  for(let i=0;i<7;i++) {
    const m=box(parent,[.1,.018,.35],'#deeeea',[0,0,0]);m.castShadow=false;
    movers.push(t=>{const u=(i/7+t*.045)%1,p=path.getPoint(u),d=path.getTangent(u);m.position.copy(p);m.position.y+=.025;m.rotation.y=Math.atan2(d.x,d.z);});
  }
  return path;
}
function willow(parent,x,z,scale=1) {
  const g=new THREE.Group();g.position.set(x,terrainHeight(x,z),z);g.scale.setScalar(scale);parent.add(g);
  branch(g,[0,0,0],[.1,1.65,0],.09,'#a1937c');
  [[-.7,1.9,0],[.6,2.05,.15],[.05,2.2,-.55],[.1,2.1,.55]].forEach((p,j)=>{
    branch(g,[.03,1.15,0],p,.045,'#a1937c');ball(g,.51,'#a9c8a2',p,0).scale.set(1,.6,.9);
    for(let k=0;k<4;k++) {
      const ox=(rand()-.5)*.6,oz=(rand()-.5)*.5;
      const strand=new THREE.Group();strand.position.set(p[0]+ox,p[1],p[2]+oz);g.add(strand);
      tube(strand,[[0,0,0],[.06,-.4,0],[.1,-.9,0]],.017,'#91b391');
      const leaves=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.09),mat('#a8c69b'),5),dummy=new THREE.Object3D();
      for(let n=0;n<5;n++){dummy.position.set(.03,-.15-n*.15,0);dummy.scale.set(.5,1.3,.4);dummy.updateMatrix();leaves.setMatrixAt(n,dummy.matrix);}leaves.instanceMatrix.needsUpdate=true;strand.add(leaves);
      movers.push(t=>{strand.rotation.z=Math.sin(t*1.25+k+j)*.09;strand.rotation.x=Math.cos(t*.8+k)*.04;});
    }
  });
}
function cloud(parent,x,y,z,s=1) {
  const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
  [[-.55,0,0,.45],[0,.15,0,.6],[.55,0,0,.43],[.05,-.1,.2,.5]].forEach(([a,b,c,r])=>ball(g,r,'#f7f5ec',[a,b,c],1).scale.y=.75);
  const base=x;movers.push(t=>{g.position.x=base+Math.sin(t*.13+x)*.2;});return g;
}
function person() {
  const g=new THREE.Group();scene.add(g);g.name='person';
  // Feet are at the exact origin; the person does not move with the controls.
  box(g,[.14,.32,.16],'#737f88',[-.095,.2,0]);box(g,[.14,.32,.16],'#737f88',[.095,.2,0]);
  box(g,[.16,.08,.25],'#776f68',[-.095,.04,-.035]);box(g,[.16,.08,.25],'#776f68',[.095,.04,-.035]);
  box(g,[.4,.42,.24],'#edc4a8',[0,.55,0]);
  box(g,[.11,.38,.13],'#e8bd9e',[-.26,.53,0]);box(g,[.11,.38,.13],'#e8bd9e',[.26,.53,0]);
  ball(g,.19,'#e9cdb3',[0,.96,0],1);
  mesh(g,new THREE.CylinderGeometry(.3,.29,.045,12),'#d7c49a',[0,1.06,0]);mesh(g,new THREE.CylinderGeometry(.18,.22,.13,10),'#dac8a2',[0,1.13,0]);
  // A small face looks along +human (world +x).
  ball(g,.035,'#d2ae96',[.18,.96,0]);
  mesh(g,new THREE.CylinderGeometry(.62,.67,.04,24),'#e1d6b9',[0,-.035,0]);
}
function makeNature() {
  const kun=region('kun');
  // Exposed strata in the low, gently terraced earth quadrant.
  [[-1.9,.6,'#959e99'],[-1.4,.4,'#b8ae9b'],[-1.02,.35,'#cbb595'],[-.7,.25,'#dfcba6']].forEach(([y,h,c],i)=>box(kun,[2.8+i*.2,h,2.45+i*.1],c,[-4.9,y,4.65]));
  box(kun,[3.5,.12,2.8],'#c8d6ad',[-4.9,-.48,4.65]);meadow(kun,-4.8,4.7,28,2.5);
  for(let i=0;i<12;i++)ball(kun,.09+rand()*.13,'#b4b4a3',[-6+rand()*2,-2.04,5.94]);
  const gen=region('gen');
  mountain(gen,-4.7,3.6,1.5,3.3,'#a6b79f');mountain(gen,-5.5,1.9,1.15,2.5,'#bac6ad');mountain(gen,-3.1,4.7,1.2,2.3,'#aebca5');mountain(gen,-2.9,3,1.15,2.1,'#c1c9af');
  stream(gen,[[-4,1.6,3.4],[-4.05,.75,2.7],[-4.4,-.12,1.9],[-4.3,-.4,1]],.09,'#bfdfdc');
  for(let i=0;i<14;i++){const x=-6+rand()*4,z=1.6+rand()*4;ball(gen,.15+rand()*.16,'#bac2ae',[x,-.25,z]);}
  const kan=region('kan');
  stream(kan,[[-4.3,-.38,1],[-4,-.37,-.2],[-3.1,-.36,-1.6],[-1.5,-.38,-2.6],[.2,-.43,-3.7],[1.4,-.48,-3.7]],.29);
  for(let i=0;i<16;i++){const x=-4.4+rand()*2,z=-2.1+rand()*3;ball(kan,.09+rand()*.1,'#c6c9b9',[x,terrainHeight(x,z)+.03,z]);}
  const dui=region('dui');
  const water=mesh(dui,new THREE.CircleGeometry(1,48),'#a3d3cf',[3.65,-.51,-3.65],{transparent:true,opacity:.87,roughness:.25,side:THREE.DoubleSide});water.rotation.x=-Math.PI/2;water.scale.set(3,2.5,1);water.castShadow=false;
  const shore=mesh(dui,new THREE.TorusGeometry(1,.035,5,64),'#e2d3ac',[3.65,-.5,-3.65]);shore.rotation.x=-Math.PI/2;shore.scale.set(3.04,2.54,1);
  for(let i=0;i<3;i++) {
    const ring=mesh(dui,new THREE.RingGeometry(.5,.516,48),'#deeeDF',[3.3,-.49+i*.003,-3.8],{transparent:true,opacity:.5,side:THREE.DoubleSide});ring.rotation.x=-Math.PI/2;ring.castShadow=false;
    movers.push(t=>{const s=1+(t*.16+i*.7)%1.8;ring.scale.set(s,s,1);ring.material.opacity=.24;});
  }
  for(let i=0;i<15;i++){const a=rand()*Math.PI*2,x=3.65+Math.cos(a)*3.15,z=-3.65+Math.sin(a)*2.65;if(Math.abs(x)<6.8&&Math.abs(z)<6.8)meadow(dui,x,z,4,.3,'#b9bc91');}
  const zhen=region('zhen');
  // A visible soil-window frames a subterranean wind-worm, separate from the surface fire.
  box(zhen,[2.8,.16,2.45],'#ceb592',[3.5,-1.4,3.8]);
  const worm=tube(zhen,[[2.2,-1.18,4.4],[2.7,-.98,4],[3.2,-1.25,4.3],[3.7,-.99,3.8],[4.5,-1.1,3.4]],.1,'#c3948b');
  movers.push(t=>{worm.position.y=Math.sin(t*1.5)*.07;worm.rotation.y=Math.sin(t*.7)*.025;});
  for(let i=0;i<7;i++) {
    const x=2.3+i*.35,z=2.6+rand()*.6,y=terrainHeight(x,z);const tile=box(zhen,[.32,.12,.36],i%2?'#b8cca1':'#d2dcb7',[x,y+.01,z]);
    movers.push(t=>{tile.position.y=y+.03+Math.sin(t*1.7+i*.65)*.045;});
  }
  const li=region('li');
  for(let i=0;i<30;i++){const x=2.1+rand()*3,z=1+rand()*1.2;meadow(li,x,z,2,.2,'#d5c393');}
  for(let i=0;i<13;i++) {
    const x=2.1+i*.23,z=1.4+Math.sin(i*.65)*.23,y=terrainHeight(x,z);const flame=new THREE.Group();flame.position.set(x,y+.03,z);li.add(flame);
    const outer=mesh(flame,new THREE.ConeGeometry(.14,.48,5),'#e9ae91',[0,.2,0]);outer.rotation.z=.15;
    mesh(flame,new THREE.ConeGeometry(.08,.31,5),'#f5d59f',[0,.13,.02]);
    movers.push(t=>{flame.scale.y=1+Math.sin(t*3+i)*.18;flame.rotation.z=Math.sin(t*2+i)*.1;});
  }
  const xun=region('xun');
  willow(xun,-4.4,-3.3,1.15);willow(xun,-2.6,-4.6,.85);
  for(let i=0;i<3;i++) {
    const w=tube(xun,[[-5.5,1.6+i*.28,-3],[-4.8,1.7+i*.28,-3.2],[-4.1,1.65+i*.28,-3.15],[-3.6,1.8+i*.28,-3.3]],.012,'#e1e9cc');
    movers.push(t=>{w.position.x=Math.sin(t*.7+i)*.2;});
  }
  const qian=region('qian');cloud(qian,3.1,4.3,-3.5,.8);cloud(qian,5.2,3.7,-4.8,.55);cloud(qian,1.1,4.7,-5.2,.45);
}
function createAxes() {
  const specs=[{i:0,name:'인',pos:'앞',neg:'뒤',color:'#88a9bd'},{i:1,name:'지',pos:'왼쪽',neg:'오른쪽',color:'#b5a284'},{i:2,name:'천',pos:'위',neg:'아래',color:'#c39e94'}];
  specs.forEach(s=>{
    const g=new THREE.Group();scene.add(g);axes.push(g);
    for(const sign of [1,-1]) {
      const v=[0,0,0];v[s.i]=sign*4.4;const end=worldPoint(v);
      const arrow=new THREE.ArrowHelper(end.clone().normalize(),new THREE.Vector3(),end.length(),s.color,.18,.09);g.add(arrow);
      arrow.line.material.transparent=true;arrow.line.material.opacity=.65;
      const label=document.createElement('span');label.className='axis-label';label.style.color=s.color;label.textContent=`${s.name} ${sign>0?'양(+)':'음(−)'} · ${sign>0?s.pos:s.neg}`;$('labels').append(label);axisLabels.push({node:label,p:end.multiplyScalar(1.08),axis:s.i});
    }
  });
}
function createBeads() {
  for(const t of TRIGRAMS) {
    const g=new THREE.Group();g.position.copy(worldPoint(beadPosition(t.code)));g.name=t.code;scene.add(g);
    const body=mesh(g,new THREE.SphereGeometry(.18,18,12),t.color,[0,0,0],{depthTest:false,roughness:.4});body.renderOrder=20;body.userData.code=t.code;body.castShadow=false;
    const halo=mesh(g,new THREE.TorusGeometry(.26,.015,5,36),t.color,[0,0,0],{depthTest:false,transparent:true,opacity:.6});halo.renderOrder=19;halo.castShadow=false;
    beads.set(t.code,{group:g,body,halo});
    const label=document.createElement('span');label.className='bead-label';label.textContent=`${t.glyph} ${t.name} ${t.code}`;$('labels').append(label);labelNodes.set(t.code,label);
  }
  for(const [a,b] of EDGES) {
    const geometry=new THREE.BufferGeometry().setFromPoints([worldPoint(beadPosition(a)),worldPoint(beadPosition(b))]);
    const line=new THREE.Line(geometry,new THREE.LineBasicMaterial({color:'#93a68f',transparent:true,opacity:.24,depthTest:false}));line.renderOrder=15;scene.add(line);lines.push({line,a,b});
  }
}
function project(p) {
  const q=p.clone().project(camera),r=viewport.getBoundingClientRect();return {x:(q.x*.5+.5)*r.width,y:(-.5*q.y+.5)*r.height,visible:q.z>=-1&&q.z<=1&&Math.abs(q.x)<1.05&&Math.abs(q.y)<1.05};
}
function updateLabels() {
  for(const t of TRIGRAMS) {
    const b=beads.get(t.code),n=labelNodes.get(t.code),p=project(b.group.position);
    n.hidden=!b.group.visible||!p.visible;n.style.left=`${p.x}px`;n.style.top=`${p.y+25}px`;n.classList.toggle('selected',selected===t.code);
    b.halo.quaternion.copy(camera.quaternion);b.halo.scale.setScalar(selected===t.code?1.3:1);
  }
  for(const l of axisLabels) {const p=project(l.p);l.node.hidden=!showAxes||l.axis>=STAGES[stage].axes||!p.visible;l.node.style.left=`${p.x}px`;l.node.style.top=`${p.y}px`;}
}
function updateStage() {
  const s=STAGES[stage];$('step-number').textContent=`${stage+1} / ${STAGES.length}`;$('step-title').textContent=s.title;$('step-text').textContent=s.text;
  $('prev').disabled=stage===0;$('next').disabled=stage===STAGES.length-1;
  document.querySelectorAll('.dots button').forEach((b,i)=>{b.classList.toggle('active',stage===i);b.setAttribute('aria-pressed',String(stage===i));});
  axes.forEach((g,i)=>g.visible=showAxes&&i<s.axes);
  TRIGRAMS.forEach((t,i)=>{regions.get(t.id).visible=i<s.count;beads.get(t.code).group.visible=i<s.count||(s.example&&t.code==='111');});
  lines.forEach(e=>e.line.visible=beads.get(e.a).group.visible&&beads.get(e.b).group.visible&&s.count===8);
  $('world').dataset.stage=String(stage);
  canvas.dataset.nature=JSON.stringify(TRIGRAMS.filter(t=>regions.get(t.id).visible).map(t=>t.code));
  if(selected&&!beads.get(selected).group.visible) {selected=null;document.querySelectorAll('.tri-button').forEach(b=>b.setAttribute('aria-pressed','false'));$('detail').innerHTML='<span class="detail-glyph">人</span><div><p class="eyebrow">ONE DIRECTION AT A TIME</p><h3>사람의 자리에서 시작해요</h3><p>다음 단계를 눌러 방향과 풍경이 생기는 과정을 따라가 보세요.</p></div>';}
}
function select(code) {
  if(!beads.has(code))return;
  // All trigrams remain reachable from the keyboard at every teaching stage.
  if(!beads.get(code).group.visible){stage=STAGES.length-1;updateStage();}
  selected=code;found.add(code);const t=TRIGRAMS.find(t=>t.code===code),s=signsOf(code),p=beadPosition(code);
  $('found').textContent=`발견한 구슬 ${found.size} / 8`;
  document.querySelectorAll('.tri-button').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.code===code));b.classList.toggle('found',found.has(b.dataset.code));});
  $('detail').replaceChildren();const glyph=document.createElement('span');glyph.className='detail-glyph';glyph.textContent=t.glyph;glyph.style.color=t.color;
  const content=document.createElement('div');
  const eyebrow=document.createElement('p');eyebrow.className='eyebrow';eyebrow.textContent=`${code}₂ · ${s.map(v=>v>0?'양':'음').reverse().join(' · ')} (위 효부터)`;
  const h=document.createElement('h3');h.textContent=`${t.name} · ${t.nature}`;
  const description=document.createElement('p');description.textContent=t.description;
  const coordinate=document.createElement('p');coordinate.className='coordinates';coordinate.textContent=`인·지·천 (${s.map(v=>v>0?'+1':'−1').join(', ')}) · ${s[2]<0?'천축 음(−), 땅 아래 방향':'천축 양(+), 땅 위 방향'}`;
  content.append(eyebrow,h,description,coordinate);$('detail').append(glyph,content);
  // Keep the complete world in view. Selecting does not move the person or redefine axes.
  canvas.dataset.selected=code;canvas.dataset.found=String(found.size);
  const anchors={kun:[-4.7,-.5,4.5],zhen:[3.4,-.8,3.8],kan:[-2.6,-.3,-1.6],dui:[3.6,-.4,-3.6],gen:[-4,1,3.4],li:[3.4,0,1.5],xun:[-4,1,-3.5],qian:[3.1,4,-3.5]};
  const target=new THREE.Vector3(...anchors[t.id]),offset=camera.position.clone().sub(controls.target);
  controls.target.copy(target);camera.position.copy(target).add(offset);camera.zoom=1.65;camera.updateProjectionMatrix();controls.update();
  if(t.id==='zhen'&&!cutaway)toggleCutaway(ground);
}
function resetView(){camera.position.set(15,13,18);controls.target.set(0,.5,0);camera.zoom=1;camera.updateProjectionMatrix();controls.update();}
function changeZoom(factor){camera.zoom=THREE.MathUtils.clamp(camera.zoom*factor,.55,5);camera.updateProjectionMatrix();controls.update();}
function resize(){const r=viewport.getBoundingClientRect();const aspect=r.width/r.height,half=Math.max(9.3,10/aspect);camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();renderer.setSize(r.width,r.height,false);}
function toggleCutaway(landGroup) {
  cutaway=!cutaway;$('cutaway').setAttribute('aria-pressed',String(cutaway));
  landGroup.traverse(o=>{if(o.isMesh){if(!o.userData.ownMaterial){o.material=o.material.clone();o.userData.ownMaterial=true;}o.material.transparent=cutaway;o.material.opacity=cutaway?.24:1;o.material.depthWrite=!cutaway;}});
}
function bindUI(landGroup) {
  TRIGRAMS.forEach(t=>{
    const b=document.createElement('button');b.type='button';b.className='tri-button';b.dataset.code=t.code;b.style.setProperty('--tri',t.color);b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',`${t.name} ${t.nature} ${t.code}`);
    for(const [cls,text] of [['tri-glyph',t.glyph],['tri-name',t.name],['tri-code',t.code]]){const n=document.createElement('span');n.className=cls;n.textContent=text;b.append(n);}b.addEventListener('click',()=>select(t.code));$('trigrams').append(b);
  });
  STAGES.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`${i+1}단계 ${s.title}`);b.addEventListener('click',()=>{stage=i;updateStage();});$('dots').append(b);});
  $('prev').onclick=()=>{stage=Math.max(0,stage-1);updateStage();};$('next').onclick=()=>{stage=Math.min(STAGES.length-1,stage+1);updateStage();};
  $('learn').onclick=()=>{stage=0;updateStage();resetView();viewport.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'center'});};
  $('reset').onclick=resetView;$('zoom-in').onclick=()=>changeZoom(1.2);$('zoom-out').onclick=()=>changeZoom(1/1.2);
  $('axes').onclick=()=>{showAxes=!showAxes;$('axes').setAttribute('aria-pressed',String(showAxes));updateStage();};
  $('cutaway').onclick=()=>toggleCutaway(landGroup);
  $('motion').setAttribute('aria-pressed',String(animateNature));$('motion').onclick=()=>{animateNature=!animateNature;$('motion').setAttribute('aria-pressed',String(animateNature));};
  reduced.addEventListener('change',()=>{animateNature=!reduced.matches;$('motion').setAttribute('aria-pressed',String(animateNature));});
  $('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.querySelector('.world-card').requestFullscreen)await document.querySelector('.world-card').requestFullscreen();else viewport.scrollIntoView({block:'center'});}catch{viewport.scrollIntoView({block:'center'});}};
  document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'작게 보기 ⛶':'크게 보기 ⛶';resize();});
  let down=null,lastTap=null,touches=0,wasMulti=false; // wasMulti: 두 손가락이 한 번이라도 닿은 조작(고르기·두 번 누르기 아님)
  canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};});
  canvas.addEventListener('pointercancel',()=>{touches=0;wasMulti=false;down=null;});
  // 261201_2019 LAUDE: 손가락 두 번 누르기 = 처음 보기(아이역 공용 조작과 같게). 휴대폰은 touch-action: none이라 dblclick이 오지 않는다
  canvas.addEventListener('pointerdown',()=>{touches++;if(touches>1)wasMulti=true;},true);
  canvas.addEventListener('pointerup',e=>{
    const multi=wasMulti;touches=Math.max(0,touches-1);if(!touches)wasMulti=false;
    if(multi||!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>6){down=null;lastTap=null;return;}down=null;
    const t=performance.now();
    if(e.pointerType!=='mouse'&&lastTap&&t-lastTap.t<350&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<30){lastTap=null;resetView();return;}
    lastTap={t,x:e.clientX,y:e.clientY};
    const r=canvas.getBoundingClientRect(),ndc=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(ndc,camera);
    const hit=raycaster.intersectObjects([...beads.values()].filter(b=>b.group.visible).map(b=>b.body));if(hit.length)select(hit[0].object.userData.code);
  });
  canvas.addEventListener('dblclick',resetView);
  viewport.addEventListener('keydown',e=>{
    if(e.target!==viewport&&e.target!==canvas)return;
    if(e.shiftKey&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){ // 261201_2019 LAUDE: Shift+방향키 = 옮기기(공용 조작과 같게)
      e.preventDefault();const sp=30;controls._pan(e.key==='ArrowLeft'?sp:e.key==='ArrowRight'?-sp:0,e.key==='ArrowUp'?sp:e.key==='ArrowDown'?-sp:0);controls.update();
    }else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();const offset=camera.position.clone().sub(controls.target),s=new THREE.Spherical().setFromVector3(offset);s.theta+=(e.key==='ArrowLeft'?.12:e.key==='ArrowRight'?-.12:0);s.phi=THREE.MathUtils.clamp(s.phi+(e.key==='ArrowUp'?-.12:e.key==='ArrowDown'?.12:0),.15,Math.PI/2+.2);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(s));controls.update();
    }else if(e.key==='0'||e.key==='Home')resetView();else if(e.key==='+'||e.key==='='){e.preventDefault();changeZoom(1.2);}else if(e.key==='-'){e.preventDefault();changeZoom(1/1.2);}
  });
}
function render() {
  frame=requestAnimationFrame(render);
  const t=animateNature?clock.getElapsedTime():0;
  if(animateNature)movers.forEach(f=>f(t));
  controls.update();updateLabels();
  canvas.dataset.camera=JSON.stringify({position:camera.position.toArray(),target:controls.target.toArray(),zoom:camera.zoom});
  renderer.render(scene,camera);
}
try {
  scene=new THREE.Scene();scene.background=new THREE.Color('#e5eddf');
  camera=new THREE.OrthographicCamera(-12,12,9.3,-9.3,.1,120);camera.position.set(15,13,18);
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  scene.add(new THREE.HemisphereLight('#fff9ed','#b2bea5',1.7));const sun=new THREE.DirectionalLight('#fff1d5',2.0);sun.position.set(-5,14,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-12;sun.shadow.camera.right=12;sun.shadow.camera.top=12;sun.shadow.camera.bottom=-12;sun.shadow.normalBias=.04;scene.add(sun);
  const floor=mesh(scene,new THREE.PlaneGeometry(200,200),'#e5eddf',[0,-3.2,0]);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
  const landGroup=land();ground=landGroup;makeNature();finishMeadows();person();createAxes();createBeads();
  controls=new OrbitControls(camera,canvas);controls.target.set(0,.5,0);controls.enableDamping=false;controls.minZoom=.55;controls.maxZoom=5;controls.minPolarAngle=.15;controls.maxPolarAngle=Math.PI/2+.2;controls.zoomToCursor=true;controls.screenSpacePanning=true;controls.touches.ONE=THREE.TOUCH.ROTATE;controls.touches.TWO=THREE.TOUCH.DOLLY_PAN;
  controls.update();controls.addEventListener('change',()=>{canvas.dataset.camera=JSON.stringify({position:camera.position.toArray(),target:controls.target.toArray(),zoom:camera.zoom});});raycaster=new THREE.Raycaster();bindUI(landGroup);updateStage();resize();
  resizeObserver=new ResizeObserver(resize);resizeObserver.observe(viewport);$('loading').hidden=true;
  canvas.dataset.positions=JSON.stringify(Object.fromEntries(TRIGRAMS.map(t=>[t.code,beadPosition(t.code)])));canvas.dataset.ready='true';
  render();
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else if(!frame)render();});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);$('loading').hidden=false;$('loading').textContent='그래픽 연결이 잠시 멈췄어요. 페이지를 새로고침해 주세요. 원본 인과 8방도 이용할 수 있습니다.';});
} catch(error) {
  cancelAnimationFrame(frame);resizeObserver?.disconnect();$('loading').hidden=false;$('loading').textContent='이 기기에서 3D 공간을 열지 못했어요. 위의 ‘원본 인과 8방’ 링크로 같은 내용을 살펴볼 수 있습니다.';console.error('Pastel world could not start:',error);
}
