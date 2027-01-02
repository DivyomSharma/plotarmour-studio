/** Scoped, real-time exploded business model. Original PlotArmour prototype geometry.
 * Uses the application's existing Three.js package, no remote scene, model or font service.
 * Each instance owns its renderer, scene, resources and event lifecycle.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export function createEnterpriseScene({canvas, pins, onSelect, onState}) {
const stages = [{deck:0},{deck:1},{deck:2},{deck:2},{deck:3},{deck:3}];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
let stage=0, fraction=0, paused=reduced.matches, ready=false, visible=false, disposed=false;
let dragging=false, downX=0,downY=0,downYaw=0,yaw=0,targetYaw=0,raf=0,dirty=true,tick=0,last=performance.now();
let renderer,scene,camera,root,layers,bands,pulses,environmentTarget,traceMeshes=[],routePoints=[],stageMarks=[],viewFocus=3.12,targetFocus=3.12,viewZoom=1,targetZoom=1,viewX=0,targetX=0,overview=true;
const abort = new AbortController();
const listeners={signal:abort.signal};
let resizeObserver, intersectionObserver;
function request(){if(ready&&visible&&!disposed&&!raf)raf=requestAnimationFrame(frame)}
const palette={white:0xece9e0,ivory:0xd6d3c9,graphite:0x232323,aluminium:0x9a9b98,accent:0xdac6a1,dark:0x202323};
const mat=(color,roughness=.67,metalness=.05,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,envMapIntensity:.43,...extra});
const concrete=mat(0xb3a58f,.58,.12),edge=mat(0xb7b4ac,.62,.22),baseMat=mat(0x8e7e67,.29,.70),rackMat=mat(0x39332b,.30,.62),wood=mat(0x8c765b,.70,0),cardboard=mat(0xc4b8a6,.78,0),cardDark=mat(0xb3a38c,.75,.02),steel=mat(0xa19887,.28,.78),dark=mat(0x202323,.47,.24),blue=mat(0x8f8068,.38,.22,{emissive:0xbaa784,emissiveIntensity:.16}),glass=mat(0xc4c5bb,.13,.1,{transparent:true,opacity:.19,depthWrite:false}),frost=mat(0xe5e4df,.26,.07,{transparent:true,opacity:.85,depthWrite:false}),paper=mat(0xe1d9c9,.72,0),denim=mat(0x5e625f,.7,.0),linen=mat(0xd4cbb8,.85,0),ash=mat(0x92918b,.85,0);
const cubeGeo=new THREE.BoxGeometry(1,1,1),cylGeo=new THREE.CylinderGeometry(1,1,1,18),sphereGeo=new THREE.SphereGeometry(1,12,8);
const champagne=mat(0xb8aa92,.23,.76), stone=mat(0xa29785,.60,.13), wall=mat(0x777063,.68,.05), charcoal=mat(0x292723,.75,.08);
const glow=new THREE.MeshBasicMaterial({color:0xffd69d,toneMapped:false});
const leafMat=mat(0x82785a,.84,0), planterMat=mat(0x9b8c78,.61,.12), trousers=mat(0x49433c,.82,0), skin=mat(0xb1a18e,.68,0);
const leafGeo=new THREE.IcosahedronGeometry(1,0), capsuleGeo=new THREE.CapsuleGeometry(.105,.22,4,9);
const garmentShapes=new Map(), screenMaterials=new Map(), sourceGeometries=new Set();
function slab(parent,x,y,z,w,h,d){
 const r=.17, sh=new THREE.Shape();
 sh.moveTo(-w/2+r,-d/2);sh.lineTo(w/2-r,-d/2);sh.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);
 sh.lineTo(w/2,d/2-r);sh.quadraticCurveTo(w/2,d/2,w/2-r,d/2);
 sh.lineTo(-w/2+r,d/2);sh.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);
 sh.lineTo(-w/2,-d/2+r);sh.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);
 const g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(.04,h-.045),bevelEnabled:true,bevelThickness:.022,bevelSize:.022,bevelSegments:2,curveSegments:5,steps:1});
 g.translate(0,0,-h/2+.022);
 const mesh=new THREE.Mesh(g,[stone,champagne]);mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function branch(parent,a,b,r,material){
 const aa=new THREE.Vector3(...a),bb=new THREE.Vector3(...b),delta=bb.clone().sub(aa),length=delta.length();
 const ob=new THREE.Mesh(cylGeo,material);ob.position.copy(aa).add(bb).multiplyScalar(.5);ob.scale.set(r,length,r);ob.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());parent.add(ob);return ob;
}
function plant(parent,x,z,size=1){
 const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(size);parent.add(p);
 cylinder(p,0,.19,0,.20,.36,planterMat);cylinder(p,0,.375,0,.18,.025,charcoal);
 branch(p,[0,.37,0],[.025,1.03,0],.025,wood);
 const leaves=new THREE.InstancedMesh(leafGeo,leafMat,72), dummy=new THREE.Object3D();
 for(let a=0;a<8;a++){
  const angle=a*Math.PI*.76, end=[Math.cos(angle)*(.38+(a%3)*.04),.87+(a%4)*.11,Math.sin(angle)*(.32+(a%3)*.04)];
  branch(p,[0,.70+(a%3)*.095,0],end,.009,wood);
  for(let j=0;j<9;j++){const i=a*9+j,t=j*.69+a*1.32;dummy.position.set(end[0]+Math.cos(t)*.135,end[1]+Math.sin(t*2)*.11,end[2]+Math.sin(t)*.13);dummy.rotation.set(t,t*.62,t*.4);dummy.scale.set(.032,.062,.019);dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix);}
 }
 leaves.instanceMatrix.needsUpdate=true;leaves.castShadow=false;p.add(leaves);
}
function uiTexture(kind){
 if(screenMaterials.has(kind))return screenMaterials.get(kind);
 const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');
 g.fillStyle='#262521';g.fillRect(0,0,512,256);g.fillStyle='#3d3932';g.fillRect(0,0,512,35);
 g.fillStyle='#e6cfaa';g.font='600 14px Arial';g.fillText(kind==='design'?'DESIGN / DEVELOPMENT':kind==='sales'?'COMMERCIAL PIPELINE':'OPERATING VIEW',18,23);
 g.strokeStyle='#665d50';g.lineWidth=1;
 if(kind==='design'){
  g.strokeRect(16,49,290,192);for(let i=1;i<9;i++){g.beginPath();g.moveTo(16+i*29,49);g.lineTo(16+i*29,241);g.stroke()}
  g.strokeStyle='#cdb690';g.lineWidth=2; g.strokeRect(62,84,115,96);g.strokeRect(120,116,115,96);
  for(let j=0;j<6;j++){g.fillStyle='#b1a083';g.fillRect(327,60+j*28,120-(j%3)*20,6)}
 }else{
  for(let j=0;j<7;j++){g.strokeStyle='#4d4841';g.beginPath();g.moveTo(16,60+j*25);g.lineTo(496,60+j*25);g.stroke();g.fillStyle='#a99a81';g.fillRect(20,65+j*25,80+(j%3)*18,4);g.fillStyle=j%2?'#816e50':'#c6ad82';g.fillRect(168+(j%4)*21,65+j*25,kind==='sales'?55+j*12:135-(j%3)*22,10);}
 }
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const material=new THREE.MeshBasicMaterial({map:tex,toneMapped:false});screenMaterials.set(kind,material);return material;
}
function display(parent,x,y,z,w,h,kind){
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),uiTexture(kind));m.position.set(x,y,z);parent.add(m);
}
function chair(parent,x,z){
 cube(parent,x,.35,z,.26,.07,.25,charcoal);cube(parent,x,.53,z+.10,.26,.33,.055,wall);cylinder(parent,x,.18,z,.025,.22,steel);
 for(let k=0;k<4;k++){let a=k*Math.PI/2;branch(parent,[x,.09,z],[x+Math.cos(a)*.13,.07,z+Math.sin(a)*.13],.014,steel);}
}
function shelf(parent,x,z){
 for(const xx of [x-.63,x+.63])for(const zz of [z-.27,z+.27])cube(parent,xx,.79,zz,.055,1.45,.055,rackMat);
 for(let row=0;row<3;row++){const y=.22+row*.48;cube(parent,x,y,z,1.36,.045,.62,wood);for(let j=0;j<3;j++){const xx=x-.42+j*.42;cube(parent,xx,y+.16,z,.34,.28,.44,j===1?cardboard:cardDark);cube(parent,xx,y+.20,z+.224,.17,.055,.006,paper,false);}}
}
function counter(parent,x,z,w){
 cube(parent,x,.29,z,w,.47,.63,wall);cube(parent,x,.55,z,w+.05,.065,.69,concrete);for(let i=0;i<3;i++){cube(parent,x-w*.32+i*w*.32,.29,z+.319,w*.28,.21,.01,stone,false);cube(parent,x-w*.32+i*w*.32,.34,z+.329,w*.12,.021,.022,champagne,false);}
}
// Batch opaque static furniture and architectural components per layer/material.
 // The model's deck groups and therefore pointer hit-testing remain intact.
function batchLayer(layer){
 layer.updateMatrixWorld(true);
 const inverse=new THREE.Matrix4().copy(layer.matrixWorld).invert(), groups=new Map();
 layer.traverse(mesh=>{
  if(!mesh.isMesh||mesh.isInstancedMesh||Array.isArray(mesh.material)||mesh.material.transparent||mesh.material===glow||!mesh.geometry)return;
  const k=mesh.material.uuid+':'+mesh.castShadow+':'+mesh.receiveShadow;
  if(!groups.has(k))groups.set(k,[]);groups.get(k).push(mesh);
 });
 for(const meshes of groups.values()){
  if(meshes.length<3)continue;
  const parts=meshes.map(mesh=>{const part=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();part.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse,mesh.matrixWorld));return part;});
  const geometry=mergeGeometries(parts,false);parts.forEach(p=>p.dispose());if(!geometry)continue;
  const merged=new THREE.Mesh(geometry,meshes[0].material);merged.castShadow=meshes[0].castShadow;merged.receiveShadow=meshes[0].receiveShadow;
  for(const mesh of meshes){sourceGeometries.add(mesh.geometry);mesh.removeFromParent()}layer.add(merged);
 }
}
function cube(parent,x,y,z,w,h,d,material,shadow=true){const m=new THREE.Mesh(cubeGeo,material);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=shadow;m.receiveShadow=shadow;parent.add(m);return m}
function cylinder(parent,x,y,z,r,h,material,horizontal=false){const m=new THREE.Mesh(cylGeo,material);m.position.set(x,y,z);m.scale.set(r,h,r);if(horizontal)m.rotation.z=Math.PI/2;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function sphere(parent,x,y,z,r,material){const m=new THREE.Mesh(sphereGeo,material);m.position.set(x,y,z);m.scale.setScalar(r);m.castShadow=true;parent.add(m);return m}
function lineTube(parent,points,material,r=.025){const curve=new THREE.CurvePath();for(let i=0;i<points.length-1;i++)curve.add(new THREE.LineCurve3(new THREE.Vector3(...points[i]),new THREE.Vector3(...points[i+1])));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(10,points.length*8),r,6,false),material);parent.add(m);return curve}
function pallet(parent,x,z,h=.42){cube(parent,x,.17,z,.85,.11,.64,wood);for(let a=0;a<3;a++)cube(parent,x-.26+a*.26,.105,z,.055,.08,.62,wood);for(let a=0;a<2;a++)for(let b=0;b<2;b++){const y=.24+h*.5;cube(parent,x+(a-.5)*.34,y,z+(b-.5)*.29,.31,h,.26,(a+b)%2?cardDark:cardboard);if((a+b)%2===0)cube(parent,x+(a-.5)*.34,y,z+(b-.5)*.29,.029,h+.002,.262,paper,false)}}
function person(parent,x,z,shade=concrete){
 const body=new THREE.Mesh(capsuleGeo,shade);body.position.set(x,.55,z);body.scale.set(1.25,1.1,.82);body.castShadow=true;parent.add(body);
 sphere(parent,x,.83,z,.092,skin);cylinder(parent,x,.728,z,.045,.1,skin);
 for(const side of [-1,1]){branch(parent,[x+side*.125,.66,z],[x+side*.155,.41,z+.035],.035,shade);branch(parent,[x+side*.064,.43,z],[x+side*.067,.10,z],.042,trousers);cube(parent,x+side*.067,.065,z+.035,.095,.06,.17,charcoal);}
}
function desk(parent,x,z){cube(parent,x,.51,z,1.35,.065,.65,concrete);for(const xx of [-.56,.56])for(const zz of [-.23,.23])cube(parent,x+xx,.29,z+zz,.055,.42,.055,rackMat);cube(parent,x,.78,z-.18,.48,.31,.04,dark);display(parent,x,.785,z-.157,.431,.267,"design");cube(parent,x,.62,z-.18,.08,.18,.07,steel);cube(parent,x,.56,z+.02,.46,.018,.13,cardDark);chair(parent,x,z+.62);person(parent,x+.19,z+.79,paper)}
function screen(parent,x,z,w,h,kind=0){let p=kind===1?dark:wall;cube(parent,x,.18+h/2,z,w,h,.065,p);const front=z+.037;display(parent,x,.18+h/2,front,w*.90,h*.88,kind===2?"sales":"ops");cube(parent,x,.16,z,w*.75,.05,.35,steel,false)}
function meeting(parent,x,z){cube(parent,x,.60,z,2.35,.055,1.12,concrete);for(const xx of [-.88,.88])for(const zz of [-.40,.40])cube(parent,x+xx,.33,z+zz,.055,.53,.055,rackMat);for(const xx of [-.8,0,.8]){chair(parent,x+xx,z-.73);chair(parent,x+xx,z+.67);person(parent,x+xx,z-.87,linen);person(parent,x+xx,z+.83,paper)}for(const xx of [-1.11,1.11]){cube(parent,x+xx,.82,z,.025,1.43,2.5,glass,false);for(const zz of [-1.25,0,1.25])cube(parent,x+xx,.82,z+zz,.045,1.43,.045,rackMat,false)}cube(parent,x,.82,z-1.25,2.26,1.43,.025,glass,false);for(const xx of [-1.11,0,1.11])cube(parent,x+xx,.82,z-1.25,.045,1.43,.045,rackMat,false)}
function garmentRack(parent,x,z,w=2.2){for(const xx of [-w/2,w/2]){cube(parent,x+xx,.72,z,.045,1.25,.045,rackMat);cube(parent,x+xx,.13,z,.38,.06,.55,rackMat)}cube(parent,x,1.35,z,w+.10,.045,.045,rackMat);for(let i=0;i<8;i++){let xx=x-w*.42+i*w*.12,ma=[linen,ash,denim,concrete][i%4];let sh=new THREE.Shape();sh.moveTo(-.06,.25);sh.quadraticCurveTo(-.01,.19,.06,.25);sh.lineTo(.19,.18);sh.lineTo(.15,.045);sh.lineTo(.10,.10);sh.lineTo(.105,-.25);sh.quadraticCurveTo(0,-.265,-.105,-.25);sh.lineTo(-.10,.10);sh.lineTo(-.15,.045);sh.lineTo(-.19,.18);sh.closePath();let geo=garmentShapes.get("tee");if(!geo){geo=new THREE.ExtrudeGeometry(sh,{depth:.045,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:4});garmentShapes.set("tee",geo);}let shirt=new THREE.Mesh(geo,ma);shirt.position.set(xx,1.03,z-.015);shirt.castShadow=true;parent.add(shirt);cube(parent,xx,1.30,z,.025,.075,.024,steel,false)}}

function build(){
 renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio, canvas.clientWidth < 600 ? 1.15 : 1.4));renderer.setClearColor(0,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;
 scene=new THREE.Scene();const room=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);environmentTarget=pmrem.fromScene(room,.08);scene.environment=environmentTarget.texture;room.dispose();pmrem.dispose();camera=new THREE.OrthographicCamera(-6,6,6,-6,.1,100);
 camera.position.set(7.9,7.1,18.3);camera.lookAt(0,3.4,0);
 scene.add(new THREE.HemisphereLight(0xffe5bf,0x383028,.46));let key=new THREE.DirectionalLight(0xffe6c7,2.75);key.position.set(-8,13,11);key.castShadow=true;key.shadow.mapSize.set(window.innerWidth<650?512:1024,window.innerWidth<650?512:1024);key.shadow.camera.left=-10;key.shadow.camera.right=10;key.shadow.camera.top=10;key.shadow.camera.bottom=-10;key.shadow.bias=-.001;key.shadow.normalBias=.027;scene.add(key);let fill=new THREE.DirectionalLight(0xfff7ed,1.12);fill.position.set(8,6,-8);scene.add(fill);const rim=new THREE.DirectionalLight(0xffc78d,.65);rim.position.set(-5,3,-6);scene.add(rim);
 root=new THREE.Group();scene.add(root);layers=[];bands=[];const heights=[.30,2.15,4.00,5.92];
 for(let i=0;i<4;i++){
 const g=new THREE.Group();g.position.y=heights[i];layers.push(g);root.add(g);const width=8.65-i*.12,depth=4.18-i*.10;
 slab(g,0,-(i===0?.17:.11),0,width,i===0?.34:.22,depth);cube(g,0,.012,0,width-.28,.024,depth-.28,concrete);cube(g,0,-.04,depth/2-.07,width-.33,.024,.018,glow,false);const bm=mat(0xd8c6a3,.36,.22,{emissive:0xceb47c,emissiveIntensity:.08});bands.push(cube(g,-width/2+.84,.058,depth/2-.03,1.62,.025,.045,bm,false));
 }
 // Foundation: decision table with abstract people, procurement sample containers, and workforce/operations planning.
 const g0=layers[0];cube(g0,-1.77,.68,-1.70,3.35,1.36,.13,wall);cube(g0,-3.65,.69,-.26,.14,1.38,2.85,stone);plant(g0,-3.72,1.24,.77);shelf(g0,2.75,-1.30);meeting(g0,-1.72,-.1);pallet(g0,.68,-.76,.34);pallet(g0,1.75,-.76,.5);pallet(g0,2.82,-.76,.40);person(g0,1.0,.82,steel);person(g0,2.5,.85,linen);cube(g0,2.6,.56,1.07,1.28,.065,.66,concrete);for(let x of [2.12,3.08])for(let z of [.85,1.3])cube(g0,x,.30,z,.045,.43,.045,rackMat);cube(g0,2.6,.60,1.07,.72,.028,.34,paper,false);
 const brand='/logo-mark.png';new THREE.TextureLoader().load(brand,tex=>{if (disposed) {tex.dispose();return;}tex.colorSpace=THREE.SRGBColorSpace;let sign=new THREE.Mesh(new THREE.PlaneGeometry(.21,.263),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));sign.position.set(-3.67,-.17,2.115);g0.add(sign);dirty=true;request()});
 // Studio: workstations and design sample table; physical models and design boards (no purported dashboards).
 const g1=layers[1];cube(g1,-.95,.67,-1.60,5.6,1.32,.12,wall);for(let x of [-3.45,-1.7,.02,1.73])cube(g1,x,.68,-1.52,.035,1.3,.06,champagne,false);plant(g1,3.75,-1.40,.76);desk(g1,-2.72,-.62);desk(g1,-.98,-.62);desk(g1,.65,-.62);cube(g1,2.45,.54,.35,2.2,.065,1.35,concrete);for(let x of [1.54,3.36])for(let z of [-.10,.80])cube(g1,x,.31,z,.055,.45,.055,rackMat);for(let j=0;j<3;j++){const x=1.85+j*.47;cube(g1,x,.62,.39,.36,.09,.46,[ash,linen,denim][j]);cube(g1,x,.69,.39,.27,.055,.32,paper)}cube(g1,3.25,.83,.03,.60,.48,.05,dark);person(g1,2.1,1.22,linen);person(g1,3.2,1.22,steel);screen(g1,-3.34,-1.48,.95,1.28,0);
 // Verity and Relay: workflow panels, a shared operations terminal, and conversation routing.
 const g2=layers[2];cube(g2,0,.76,-1.68,7.5,1.52,.16,wall);cube(g2,0,1.47,-1.51,7.4,.032,.027,glow,false);counter(g2,2.87,.92,1.64);plant(g2,-3.83,1.26,.62);screen(g2,-3.0,-.35,1.30,1.32,0);screen(g2,-1.47,-.75,1.66,1.55,1);screen(g2,.20,-.11,1.28,1.12,2);desk(g2,-1.29,1.00);let rr=new THREE.Group();rr.position.set(2.82,0,-.30);g2.add(rr);cube(rr,0,.81,0,1.32,1.35,.085,dark);cube(rr,0,.82,.053,1.13,1.15,.01,concrete,false);for(let j=0;j<3;j++){let x=-.33+j*.33;cube(rr,x,.86-j*.17,.069,.31,.12,.018,j%2?ash:blue,false);cube(rr,x,.86-j*.17,.084,.2,.021,.006,concrete,false)}cube(rr,0,.15,0,1.15,.05,.50,steel);
 // Merch & Store: a restrained garment showroom, folded products, packaging and commerce terminal.
 const g3=layers[3];plant(g3,-3.8,-1.39,.84);garmentRack(g3,-2.69,-.6,2.33);garmentRack(g3,-.22,-.65,2.0);cube(g3,-.72,.49,.82,2.3,.07,.72,concrete);for(let x of [-1.65,.21])for(let z of [.56,1.08])cube(g3,x,.30,z,.055,.40,.055,rackMat);for(let j=0;j<4;j++){let x=-1.52+j*.53;cube(g3,x,.57,.83,.43,.09,.48,[linen,denim,ash,concrete][j]);cube(g3,x,.65,.83,.40,.07,.44,[ash,concrete,linen,denim][j]);}pallet(g3,1.55,-.75,.35);pallet(g3,2.62,-.75,.47);cube(g3,2.31,.57,.79,2.0,.10,.80,concrete);for(let x of [1.49,3.12])for(let z of [.51,1.07])cube(g3,x,.33,z,.05,.46,.05,rackMat);cube(g3,2.6,.86,.6,.67,.49,.04,dark);display(g3,2.6,.86,.623,.60,.42,"sales");cube(g3,2.6,.66,.6,.085,.14,.08,steel);cube(g3,1.69,.70,.79,.36,.18,.40,cardboard);person(g3,3.22,1.50,linen);
 layers.forEach(batchLayer);
 // Connected graphite routing across the decks; one warm tracer travels through this path.
 const tubeMaterial=mat(0xcfb180,.33,.24,{emissive:0xffca83,emissiveIntensity:.65});
 for(let i=0;i<11;i++){const tube=new THREE.Mesh(cylGeo,tubeMaterial.clone());tube.castShadow=false;root.add(tube);traceMeshes.push(tube)}
 const pulseMat=new THREE.MeshBasicMaterial({color:0xe9d6ad});pulses=[sphere(root,0,0,0,.075,pulseMat)];pulses[0].castShadow=false;
 stageMarks=[];for(let i=0;i<6;i++){let deck=stages[i].deck,xx=[-2.5,-2.5,-2.5,2.5,-2.5,2.5][i],z=1.75;const m=new THREE.Mesh(new THREE.CircleGeometry(.08,20),new THREE.MeshBasicMaterial({color:0xc8ae7b,transparent:true,opacity:0}));m.rotation.x=-Math.PI/2;m.position.set(xx,.063,z);layers[deck].add(m);stageMarks.push(m)}

}

function resize(){if(disposed||!renderer)return;const r=canvas.getBoundingClientRect();if(r.width<1||r.height<1)return;const a=r.width/r.height;renderer.setPixelRatio(Math.min(window.devicePixelRatio,r.width<600?1.15:1.4));renderer.setSize(r.width,r.height,false);let scale=r.width<600?5.90:5.55;camera.left=-scale*a;camera.right=scale*a;camera.top=scale;camera.bottom=-scale;if(a<.85){camera.left=-5.6;camera.right=5.6;camera.top=5.6/a;camera.bottom=-5.6/a}camera.updateProjectionMatrix();dirty=true;request()}
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
function hit(e){const r=canvas.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);const picked=ray.intersectObjects(layers,true)[0];if(!picked)return;let ob=picked.object;while(ob.parent&&!layers.includes(ob))ob=ob.parent;const deck=layers.indexOf(ob);if(deck>=0){const pos=ob.worldToLocal(picked.point.clone());onSelect(deck===0?0:deck===1?1:deck===2?(pos.x>1.2?3:2):(pos.x>1.2?5:4))}}
canvas.addEventListener("pointerdown",e=>{if(e.button!==undefined&&e.button!==0)return;dragging=true;downX=e.clientX;downY=e.clientY;downYaw=targetYaw;try{canvas.setPointerCapture(e.pointerId)}catch{}},listeners);
canvas.addEventListener("pointermove",e=>{if(dragging&&Math.abs(e.clientX-downX)>5){targetYaw=Math.max(-.65,Math.min(.65,downYaw+(e.clientX-downX)*.0045));dirty=true;request()}},listeners);
canvas.addEventListener("pointerup",e=>{if(dragging&&Math.hypot(e.clientX-downX,e.clientY-downY)<6)hit(e);dragging=false;dirty=true;request()},listeners);
canvas.addEventListener("pointercancel",()=>{dragging=false},listeners);
canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();ready=false;cancelAnimationFrame(raf);raf=0;onState("fallback")},listeners);
function setStage(next,progress=0,isOverview=false){const changed=stage!==next||overview!==isOverview;stage=Math.max(0,Math.min(5,next));fraction=Math.max(0,Math.min(1,progress));overview=isOverview;const deck=stages[stage].deck;const centers=[.9,2.65,4.6,4.6,6.42,6.42];targetFocus=overview?3.12:centers[stage];targetX=overview?0:[-.7,.15,-.6,1.55,-1.35,1.45][stage];targetZoom=overview?(canvas.clientWidth<600?1.47:1.23):(canvas.clientWidth<600?1.69:1.67)+fraction*.16;if(changed&&!dragging)targetYaw=overview?0:[-.10,.10,.06,-.10,.12,-.07][stage];dirty=true;request()}
function setPaused(value){paused=value;dirty=true;request()}
function reset(){targetYaw=0;dirty=true;request()}
function frame(now){
 raf=0;if(!ready||!visible||disposed)return;if(!dirty&&!paused&&now-last<32){request();return}const dt=Math.min((now-last)/1000,.14)||.016;last=now;const ease=paused?1:1-Math.pow(.0005,dt);tick+=paused?0:dt;let moving=false,deck=stages[stage].deck;
 const ybase=[.30,2.15,4.00,5.92];for(let i=0;i<4;i++){const target=ybase[i]+(overview?0:(i>deck?.44+fraction*.14:0)+(i===deck?.10:0));const layer=layers[i],diff=target-layer.position.y;layer.position.y+=diff*ease;moving||=Math.abs(diff)>.002;bands[i].material.emissiveIntensity+=((i===deck?.8:.06)-bands[i].material.emissiveIntensity)*ease}
 const ytarget=targetYaw+(paused?0:Math.sin(tick*.30)*.028);const dy=ytarget-yaw;yaw+=dy*ease;moving||=Math.abs(dy)>.001;root.rotation.y=yaw;viewFocus+=(targetFocus-viewFocus)*ease;viewZoom+=(targetZoom-viewZoom)*ease;viewX+=(targetX-viewX)*ease;camera.zoom=viewZoom;camera.position.set(7.9+viewX,7.1+viewFocus-3.12,18.3);camera.updateProjectionMatrix();camera.lookAt(viewX,viewFocus+.12,0);
 const ys=layers.map(l=>l.position.y+.09);routePoints=[[-3.50,ys[0],2.15],[-.55,ys[0],2.15],[-.55,ys[1],2.15],[3.45,ys[1],2.15],[3.45,ys[2],2.15],[-.75,ys[2],2.15],[-.75,ys[2],1.95],[2.65,ys[2],1.95],[2.65,ys[3],2.15],[2.65,ys[3],1.95],[-2.65,ys[3],1.95]];
 const route=routePoints.map(v=>new THREE.Vector3(...v)),lengths=[0];for(let i=0;i<route.length-1;i++){const a=route[i],b=route[i+1],d=b.clone().sub(a),m=traceMeshes[i],len=d.length();m.visible=true;m.position.copy(a).add(b).multiplyScalar(.5);m.scale.set(.033,len,.033);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());lengths.push(lengths.at(-1)+len)}for(let i=route.length-1;i<traceMeshes.length;i++)traceMeshes[i].visible=false;
 const limits=[0,2,4,6,8,9];traceMeshes.forEach((m,i)=>{m.material.emissiveIntensity=overview?1.15:i===limits[stage]?2.3:.44});const start=lengths[limits[stage]]||0,finish=lengths[Math.min(route.length-1,limits[stage]+1)]||start;const progress=start+(finish-start)*(paused?fraction*.85+.075:Math.max(0,Math.min(1,fraction*.72+.14+Math.sin(tick*1.25)*.14)));let seg=0;while(seg<lengths.length-2&&lengths[seg+1]<progress)seg++;const q=(progress-lengths[seg])/Math.max(.001,lengths[seg+1]-lengths[seg]);pulses[0].position.copy(route[seg]).lerp(route[seg+1],q);stageMarks.forEach((m,i)=>{m.material.opacity=i===stage?.85:0});
 if(dirty||moving||!paused){if(dirty||moving)renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);scene.updateMatrixWorld(true);const w=canvas.clientWidth,h=canvas.clientHeight;for(let i=0;i<4;i++){const p=pins[i];if(!p)continue;const pos=new THREE.Vector3(i===0||i===3?-3.92:3.85,layers[i].position.y+.08,1.95);root.localToWorld(pos);pos.project(camera);let x=(pos.x*.5+.5)*w,y=(-pos.y*.5+.5)*h;const pw=p.offsetWidth||80;const isLeft=i===0||i===3;if(isLeft)x=Math.max(pw+2,Math.min(w-6,x));else x=Math.max(3,Math.min(w-pw-3,x));p.style.left=x+'px';p.style.top=Math.max(24,Math.min(h-34,y))+'px'}dirty=false}
 if((!paused||moving||dragging)&&visible)request();
}
function dispose(){if(disposed)return;disposed=true;ready=false;abort.abort();cancelAnimationFrame(raf);raf=0;resizeObserver?.disconnect();intersectionObserver?.disconnect();const geometries=new Set(),materials=new Set(),textures=new Set();scene?.traverse(obj=>{if(obj.geometry)geometries.add(obj.geometry);for(const mat of [].concat(obj.material||[])){materials.add(mat);for(const key of Object.keys(mat)){if(mat[key]?.isTexture)textures.add(mat[key])}}});for(const g of [cubeGeo,cylGeo,sphereGeo,leafGeo,capsuleGeo,...sourceGeometries])geometries.add(g);for(const m of [concrete,edge,baseMat,rackMat,wood,cardboard,cardDark,steel,dark,blue,glass,frost,paper,denim,linen,ash])materials.add(m);geometries.forEach(x=>x.dispose());textures.forEach(x=>x.dispose());materials.forEach(x=>x.dispose());scene?.traverse(o=>o.shadow?.map?.dispose?.());environmentTarget?.dispose();renderer?.dispose()}
try{build();ready=true;resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);intersectionObserver=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&document.visibilityState==='visible';if(visible){dirty=true;request()}},{rootMargin:'100px'});intersectionObserver.observe(canvas);document.addEventListener('visibilitychange',()=>{const b=canvas.getBoundingClientRect();visible=document.visibilityState==='visible'&&b.bottom>0&&b.top<window.innerHeight;if(visible){dirty=true;request()}},listeners);resize();onState('webgl');setStage(0,0,true);return {setStage,setPaused,reset,dispose}}catch(error){dispose();onState('fallback');return null}
}
