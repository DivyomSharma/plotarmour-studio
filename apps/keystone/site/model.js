/* Local Three.js scene. Geometry is intentionally illustrative: no real personnel,
   facilities, dashboards or performance metrics are represented. */
import * as THREE from './assets/three.module.min.js';
const mount=document.querySelector('#operating-model');
const canvas=document.querySelector('#model-canvas');
const fallback=document.querySelector('#model-fallback');
const pause=document.querySelector('#motion-toggle');
const buttons=[...document.querySelectorAll('[data-model-stage]')];
const activeName=document.querySelector('#model-stage-name');
const activeCopy=document.querySelector('#model-stage-copy');
const label=document.querySelector('#model-count');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const stages=[
  ['Supply','Materials, vendors and the stock the work depends on.'],
  ['Operations','The processes and facilities that turn supply into delivery.'],
  ['People','Roles, capacity and accountability for the work.'],
  ['Systems','The technology that records and supports all of it.']
];
const overview=['All layers','Choose one to see where it sits in the business.'];
// -1 shows every layer at full strength; selecting one fades the others.
let stage=-1,paused=reduce.matches,ready=false,visible=true,dragging=false,downX=0,downYaw=0,yaw=0,targetYaw=0,raf=0,dirty=true;
function choose(i, focus=false){
 stage=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const [name,copy]=stages[i]||overview;
 activeName.textContent=name;activeCopy.textContent=copy;
 label.textContent=i<0?'4 layers':'0'+(i+1)+' / 04';mount.dataset.stage=String(i);
 if(focus)buttons[i].focus();dirty=true;request();
}
buttons.forEach((b,i)=>{b.addEventListener('click',()=>choose(stage===i?-1:i));
 b.addEventListener('keydown',e=>{if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?3:(i+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+4)%4;choose(n,true)}})});
function setPaused(value){paused=value;pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Play motion':'Pause motion';document.documentElement.classList.toggle('motion-paused',paused);dirty=true;request()}
pause.addEventListener('click',()=>setPaused(!paused));
reduce.addEventListener('change',e=>setPaused(e.matches));
pause.hidden=false;setPaused(paused);choose(-1);
const navLinks=document.querySelectorAll('.chapter-link');
const story=document.querySelector('#model-story');
document.documentElement.classList.add('motion-ready');
const chapterObserver=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)e.target.classList.add('in-view')}},{threshold:.13});
document.querySelectorAll('.reveal').forEach(x=>chapterObserver.observe(x));
navLinks.forEach(a=>a.addEventListener('click',()=>{if(a.dataset.modelGo!==undefined)choose(Number(a.dataset.modelGo))}));
const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;dirty=visible;request()},{rootMargin:'120px'});
intersection.observe(mount);
let renderer,scene,camera,root,layers,bands,pulses,route,tick=0,last=0,light,tints;
const fades=[0,0,0,0],haze=new THREE.Color(0xeeece9);
function request(){if(ready&&visible&&!raf)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0;if(!ready||!visible)return;
 if(!dirty&&!paused&&now-last<28){request();return}
 const dt=Math.min((now-last)/1000,.06)||.016;last=now;
 const ease=paused||reduce.matches?1:1-Math.pow(.001,dt);
 tick+=paused?0:dt;
 let moving=false;
 const ybase=[.30,2.15,4.00,5.92];
 for(let i=0;i<4;i++){
  const target=ybase[i]+(stage>=0&&i>stage?.33:0)+(i===stage?.07:0);
  const layer=layers[i],diff=target-layer.position.y;
  layer.position.y+=diff*ease;moving ||=Math.abs(diff)>.001;
  const intensity=i===stage?.72:.18;
  bands[i].material.emissiveIntensity += (intensity-bands[i].material.emissiveIntensity)*ease;
  const dim=stage<0||i===stage?0:.8;
  fades[i]+=(dim-fades[i])*ease;moving ||=Math.abs(dim-fades[i])>.002;
  if(tints)for(const {material,color,emissive} of tints[i]){material.color.copy(color).lerp(haze,fades[i]);if(emissive)material.emissive.copy(emissive).multiplyScalar(1-fades[i])}
 }
 const idle=paused?0:Math.sin(tick*.38)*.038;
 const realYaw=targetYaw+idle;const yd=realYaw-yaw;yaw+=yd*ease;moving ||=Math.abs(yd)>.001;
 root.rotation.y=yaw;
 for(let i=0;i<pulses.length;i++){
  const u=paused?(i+1)/(pulses.length+1):(tick*.19+i*.25)%1;
  pulses[i].position.copy(route.getPointAt(u));
  pulses[i].scale.setScalar(.075*(paused?1:.8+.3*Math.sin(tick*3+i)));
 }
 if(dirty||moving||!paused){if(moving||dirty)renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);dirty=false}
 if(!paused||moving)request();
}
const palette={navy:0x0a1b2e,cobalt:0x1565ff,pale:0xf2f4f7,white:0xf2f0e9,concrete:0xc6c4bd,metal:0x66717e,blue:0x4da3ff,box:0xd9cec1};
const mat=(color,roughness=.68,metalness=.05,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
const concrete=mat(palette.white,.72,.05),edge=mat(0xb9b9b4,.7,.1),baseMat=mat(0x434a52,.47,.64),rackMat=mat(0x344454,.48,.48),wood=mat(0xa99377,.85,0),cardboard=mat(0xd5c8b8,.83,0),cardDark=mat(0xc1b7aa,.75,.02),steel=mat(0x86919e,.3,.78),dark=mat(palette.navy,.47,.2),blue=mat(palette.cobalt,.34,.22,{emissive:palette.cobalt,emissiveIntensity:.25}),glass=mat(0xb7cbea,.15,.08,{transparent:true,opacity:.29,depthWrite:false}),frost=mat(0xe9edf3,.26,.07,{transparent:true,opacity:.83,depthWrite:false}),paper=mat(0xf7f7f6,.72,0);
const cubeGeo=new THREE.BoxGeometry(1,1,1);const cylGeo=new THREE.CylinderGeometry(1,1,1,18);const sphereGeo=new THREE.SphereGeometry(1,14,10);
function cube(parent,x,y,z,w,h,d,material,shadow=true){const m=new THREE.Mesh(cubeGeo,material);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=shadow;m.receiveShadow=shadow;parent.add(m);return m}
function cylinder(parent,x,y,z,r,h,material,horizontal=false){const m=new THREE.Mesh(cylGeo,material);m.position.set(x,y,z);m.scale.set(r,h,r);if(horizontal)m.rotation.z=Math.PI/2;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function sphere(parent,x,y,z,r,material){const m=new THREE.Mesh(sphereGeo,material);m.position.set(x,y,z);m.scale.setScalar(r);m.castShadow=true;parent.add(m);return m}
function lineTube(parent,points,material,r=.025){const curve=new THREE.CurvePath();for(let i=0;i<points.length-1;i++)curve.add(new THREE.LineCurve3(new THREE.Vector3(...points[i]),new THREE.Vector3(...points[i+1])));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(10,points.length*8),r,6,false),material);parent.add(m);return curve}
function pallet(parent,x,z,cols=2,rows=2,h=.42){cube(parent,x,.17,z,.85,.11,.64,wood);for(let a=0;a<3;a++)cube(parent,x-.26+a*.26,.105,z,.055,.08,.62,wood);for(let a=0;a<cols;a++)for(let b=0;b<rows;b++){const y=.24+h*.5;cube(parent,x+(a-(cols-1)/2)*.34,y,z+(b-(rows-1)/2)*.29,.31,h,.26,(a+b)%2?cardDark:cardboard);if((a+b)%2===0)cube(parent,x+(a-(cols-1)/2)*.34,y,z+(b-(rows-1)/2)*.29,.029,h+.002,.262,paper,false)}}
function rack(parent,x,z,w=2.1){for(const rx of [-w/2,w/2])for(const zz of [-.38,.38])cube(parent,x+rx,.76,z+zz,.055,1.3,.055,rackMat);for(const height of [.27,.7,1.13]){cube(parent,x,height,z,w,.048,.82,rackMat);for(let a=0;a<Math.round(w/.34);a++){const xx=x-w/2+.18+a*.32; if(a===Math.round(w/.34)-1) continue;cube(parent,xx,height+.15,z,.29,.26,.61,(a+Math.floor(height*10))%3?cardboard:cardDark);cube(parent,xx,height+.15,z+.31,.085,.045,.006,paper,false)}}for(const xx of [-w/2,w/2]){lineTube(parent,[[x+xx,.18,z-.4],[x+xx,1.34,z+.4]],rackMat,.023);lineTube(parent,[[x+xx,.18,z+.4],[x+xx,1.34,z-.4]],rackMat,.023)}}
function person(parent,x,z,shade=concrete){cylinder(parent,x,.48,z,.105,.48,shade);sphere(parent,x,.825,z,.11,shade);for(const xx of [-.06,.06])cylinder(parent,x+xx,.22,z,.045,.34,shade)}
function desk(parent,x,z){cube(parent,x,.51,z,1.35,.065,.65,concrete);for(const xx of [-.56,.56])for(const zz of [-.23,.23])cube(parent,x+xx,.29,z+zz,.055,.42,.055,rackMat);cube(parent,x,.78,z-.18,.48,.31,.04,dark);cube(parent,x,.62,z-.18,.08,.18,.07,steel);cube(parent,x,.56,z+.02,.46,.018,.13,cardDark);person(parent,x,z+.65,paper)}
function screen(parent,x,z,w,h,kind=0){const p=kind===1?dark:kind===2?glass:frost;cube(parent,x,.18+h/2,z,w,h,.065,p);const front=z+.037;for(let a=0;a<3;a++){cube(parent,x-w*.31,.17+h*(.27+a*.22),front,w*.12,.026,.008,a===1?blue:steel,false);cube(parent,x+w*.095,.17+h*(.27+a*.22),front,w*.43,.025,.008,kind===1?cardDark:edge,false)}if(kind===2)cube(parent,x,.17+h*.64,front,w*.25,h*.21,.009,blue,false);cube(parent,x,.16,z,w*.75,.05,.35,steel,false)}
function init(){
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:false});}
 catch(e){mount.dataset.render='fallback';pause.hidden=false;return}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-6,6,6,-6,.1,100);
 camera.position.set(10.7,8.1,15.8);camera.lookAt(0,3.15,0);
 scene.add(new THREE.HemisphereLight(0xffffff,0x8490a0,1.75));light=new THREE.DirectionalLight(0xfff7ea,2.4);light.position.set(-7,16,10);light.castShadow=true;
 light.shadow.mapSize.set(innerWidth<650?512:1024,innerWidth<650?512:1024);light.shadow.camera.left=-9;light.shadow.camera.right=9;light.shadow.camera.top=9;light.shadow.camera.bottom=-9;light.shadow.bias=-.001;scene.add(light);
 const fill=new THREE.DirectionalLight(0xc7d9ff,1);fill.position.set(8,5,-6);scene.add(fill);
 root=new THREE.Group();scene.add(root);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(50,50),new THREE.ShadowMaterial({opacity:.22}));ground.rotation.x=-Math.PI/2;ground.position.y=-.28;ground.receiveShadow=true;scene.add(ground);
 layers=[];bands=[];const heights=[.30,2.15,4,5.92];
 for(let i=0;i<4;i++){
  const g=new THREE.Group();g.position.y=heights[i];layers.push(g);root.add(g);
  const width=8.65-i*.12,depth=4.18-i*.10;
  cube(g,0,-(i===0?.36:.115),0,width,i===0?.72:.23,depth,i===0?baseMat:concrete);
  cube(g,0,.018,0,width-.035,.035,depth-.035,concrete);
  cube(g,0,-.105,depth/2-.025,width-.09,.045,.028,edge);
  const bm=mat(palette.cobalt,.4,.17,{emissive:palette.cobalt,emissiveIntensity:.2});
  bands.push(cube(g,-width/2+.73,.05,depth/2-.03,1.35,.02,.045,bm,false));
 }
 const g0=layers[0];new THREE.TextureLoader().load('./assets/mark-reverse.svg',tex=>{tex.colorSpace=THREE.SRGBColorSpace;const mark=new THREE.Mesh(new THREE.PlaneGeometry(.34,.32),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));mark.position.set(-3.5,-.30,2.105);g0.add(mark);dirty=true;request()});[[-2.9,-.9],[-1.6,-.9],[-.3,-.9],[1.05,-.9],[-2.45,.55],[-1.1,.55],[.3,.55],[1.65,.55]].forEach(([x,z],i)=>pallet(g0,x,z,2,2,.31+(i%3)*.13));
 for(let i=0;i<4;i++){cylinder(g0,2.55+i*.37,.39,-.7,.27,.20,steel,true);cylinder(g0,2.55+i*.37,.39,-.7,.142,.205,dark,true)}
 lineTube(g0,[[-3.7,.065,1.5],[-3.7,.065,-1.5],[2.1,.065,-1.5],[2.1,.065,.98],[3.7,.065,.98]],blue,.021);
 const g1=layers[1];rack(g1,-2.8,-.6,2.25);rack(g1,-.1,-.6,2.25);rack(g1,2.58,-.6,2.25);
 rack(g1,-2.3,1.15,2.4);rack(g1,2.2,1.15,2);
 // small, anonymous forklift miniature
 cube(g1,.25,.33,.98,.58,.37,.62,steel);cube(g1,.25,.61,.98,.44,.14,.52,concrete);for(const xx of [.02,.48])for(const zz of [.71,1.24])cylinder(g1,xx,.17,zz,.12,.085,dark,true);cube(g1,.7,.66,.98,.08,1,.47,rackMat);for(const z of [.81,1.15])cube(g1,.95,.16,z,.44,.06,.055,steel);
 lineTube(g1,[[-3.75,.07,.11],[-.8,.07,.11],[-.8,.07,1.7],[3.7,.07,1.7]],blue,.025);
 const g2=layers[2];desk(g2,-2.8,-.45);desk(g2,-1.05,-.45);person(g2,-3.2,1.12,concrete);person(g2,.4,1.05,steel);
 cube(g2,2.05,.59,.45,2.35,.055,1.25,whiteMat());for(const x of [1.14,2.93])for(const z of [.03,.87])cube(g2,x,.31,z,.055,.53,.055,rackMat);
 [1.26,2.05,2.84].forEach(x=>person(g2,x,-.46,concrete));[1.45,2.65].forEach(x=>person(g2,x,1.36,paper));
 // transparent meeting-room glass wall and slender mullions
 for(const x of [.73,3.45]){cube(g2,x,.82,.30,.025,1.47,2.5,glass,false);for(const z of [-.95,.3,1.55])cube(g2,x,.82,z,.045,1.48,.045,rackMat,false)}
 cube(g2,2.1,.82,-.96,2.72,1.47,.025,glass,false);for(const x of [.73,2.1,3.45])cube(g2,x,.82,-.96,.045,1.48,.045,rackMat,false);
 cube(g2,2.12,1.03,-.90,1.08,.57,.04,dark);cube(g2,2.12,1.03,-.875,.93,.42,.008,blue,false);
 cylinder(g2,-3.5,.29,-1.23,.23,.48,edge);cylinder(g2,-3.5,.79,-1.23,.035,.65,wood);for(let i=0;i<6;i++)sphere(g2,-3.5+Math.cos(i)*.23,.98+Math.sin(i*2)*.09,-1.23+Math.sin(i)*.23,.16,mat(0x758169,.9,0));
 lineTube(g2,[[-3.8,.07,1.7],[.22,.07,1.7],[.22,.07,-1.45],[3.65,.07,-1.45]],blue,.025);
 const g3=layers[3];screen(g3,-2.86,.20,1.16,1.27,2);screen(g3,-1.4,-.48,1.68,1.62,1);screen(g3,.31,.22,1.40,1.10,2);screen(g3,1.86,-.45,1.66,1.55,0);screen(g3,3.23,.43,1.26,1.14,1);
 lineTube(g3,[[-3.75,.07,1.6],[.1,.07,1.6],[.1,.07,-1.5],[3.65,.07,-1.5]],blue,.026);
 // Decks share materials, so each gets its own copies before one can be faded alone.
 tints=layers.map(layer=>{const own=new Map();layer.traverse(o=>{if(!o.isMesh)return;if(!own.has(o.material))own.set(o.material,o.material.clone());o.material=own.get(o.material)});return [...own.values()].map(material=>({material,color:material.color.clone(),emissive:material.emissive?.clone()}))});
 // Connected data/operation path: right angles across the four exploded decks.
 route=lineTube(root,[[-3.5,.37,1.57],[-.9,.37,1.57],[-.9,2.22,1.57],[3.35,2.22,1.57],[3.35,4.07,1.57],[.15,4.07,1.57],[.15,6,1.57],[3.52,6,1.57]],blue,.035);
 pulses=[];const pm=new THREE.MeshBasicMaterial({color:0x84c8ff});for(let i=0;i<4;i++){const bead=sphere(root,0,0,0,.075,pm);bead.castShadow=false;pulses.push(bead)}
 function resize(){const w=mount.clientWidth,h=mount.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);const a=w/h,scale=w<600?6.0:5.65;camera.left=-scale*a;camera.right=scale*a;camera.top=scale;camera.bottom=-scale;if(a<.85){camera.left=-5.55;camera.right=5.55;camera.top=5.55/a;camera.bottom=-5.55/a}camera.updateProjectionMatrix();dirty=true;request()}
 const ro=new ResizeObserver(resize);ro.observe(mount);resize();ready=true;mount.dataset.render='webgl';fallback.hidden=true;
 canvas.addEventListener('pointerdown',e=>{if(e.button!==undefined&&e.button!==0)return;dragging=true;downX=e.clientX;downYaw=targetYaw;canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging')});
 canvas.addEventListener('pointermove',e=>{if(dragging){targetYaw=Math.max(-.7,Math.min(.65,downYaw+(e.clientX-downX)*.004));dirty=true;request()}});
 function end(){dragging=false;canvas.classList.remove('dragging')}
 canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;cancelAnimationFrame(raf);raf=0;mount.dataset.render='fallback';fallback.hidden=false});
 choose(stage);request();
}
function whiteMat(){return concrete}
try{init()}catch(e){mount.dataset.render='fallback';fallback.hidden=false;console.warn('Illustrative model fallback:',e.message)}
