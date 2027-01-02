import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";


const STATIONS=[{name:"Keystone",x:-5.65,y:-2.78},{name:"Studio",x:-3.76,y:-.92},{name:"Verity",x:-1.88,y:.94},{name:"Relay",x:1.88,y:.94},{name:"Merch",x:3.76,y:-.92},{name:"Store",x:5.65,y:-2.78}];
export default function EnterpriseModelViewer(){
 const canvas=useRef<HTMLCanvasElement>(null),reset=useRef<()=>void>(()=>{}),zoom=useRef<(sign:number)=>void>(()=>{});
 const focus=useRef<(i:number)=>void>(()=>{});
 const [selected,setSelected]=useState(-1);
 const [state,setState]=useState<"loading"|"ready"|"fallback">("loading");
 useEffect(()=>{
  const el=canvas.current;if(!el)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({canvas:el,antialias:true,alpha:false,powerPreference:"low-power"})}catch{setState("fallback");return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.96;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();scene.background=new THREE.Color("#101112");
  const room=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);const env=pmrem.fromScene(room,.04);scene.environment=env.texture;room.dispose();pmrem.dispose();
  const camera=new THREE.PerspectiveCamera(35,1,.1,100);const controls=new OrbitControls(camera,el);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=6.0;controls.maxDistance=35;controls.maxPolarAngle=Math.PI*.49;controls.minPolarAngle=.15;
  const light=new THREE.DirectionalLight(0xffe5b8,3.6);light.position.set(-5,8,5);scene.add(light);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.camera.left=-11;light.shadow.camera.right=11;light.shadow.camera.top=11;light.shadow.camera.bottom=-11;light.shadow.normalBias=.025;
  const rim=new THREE.DirectionalLight(0xffcf91,2.5);rim.position.set(5,6,-5);scene.add(rim);
  const fill=new THREE.HemisphereLight(0xf0e5d6,0x363b44,1.5);scene.add(fill);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x111213,metalness:.18,roughness:.5}));ground.rotation.x=-Math.PI/2;ground.position.y=-.14;scene.add(ground);ground.receiveShadow=true;
  const render=()=>renderer.render(scene,camera);
  let animation=0;
  const move=(next:THREE.Vector3,target:THREE.Vector3)=>{
   if(animation)cancelAnimationFrame(animation);const start=camera.position.clone(),from=controls.target.clone();const t0=performance.now(),reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   const tick=(time:number)=>{const p=reduced?1:Math.min(1,(time-t0)/750),ease=1-Math.pow(1-p,3);camera.position.lerpVectors(start,next,ease);controls.target.lerpVectors(from,target,ease);controls.update();render();if(p<1)animation=requestAnimationFrame(tick);else animation=0};
   animation=requestAnimationFrame(tick);
  };
  const overview=()=>{camera.position.set(3,14.5,16.5);controls.target.set(0,.65,.45);controls.update();render()};
  reset.current=()=>{setSelected(-1);move(new THREE.Vector3(3,14.5,16.5),new THREE.Vector3(0,.65,.45))};
  focus.current=i=>{const st=STATIONS[i];setSelected(i);move(new THREE.Vector3(st.x+3,5.8,-st.y+5.7),new THREE.Vector3(st.x,1.04,-st.y))};
  const stopMove=()=>{if(animation){cancelAnimationFrame(animation);animation=0}};
  controls.addEventListener("start",stopMove);
  zoom.current=(sign)=>{const offset=camera.position.clone().sub(controls.target);const distance=THREE.MathUtils.clamp(offset.length()*sign,6,35);offset.setLength(distance);camera.position.copy(controls.target).add(offset);controls.update();render()};
  const resize=()=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();render()};
  let alive=true;const observer=new ResizeObserver(resize);observer.observe(el);controls.addEventListener("change",render);
  const lost=(event:Event)=>{event.preventDefault();if(alive)setState("fallback")};el.addEventListener("webglcontextlost",lost);
  const dispose=(root:THREE.Object3D)=>root.traverse(obj=>{if(obj instanceof THREE.Mesh){obj.geometry.dispose();const materials=Array.isArray(obj.material)?obj.material:[obj.material];for(const m of materials)m.dispose()}});
  // The glTF contains the same machined sculpture used in the offline render.
  new GLTFLoader().load("/images/enterprise/enterprise.glb",gltf=>{
    if(!alive){dispose(gltf.scene);return}gltf.scene.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true}});scene.add(gltf.scene);overview();resize();setState("ready");render();
  },undefined,()=>{if(alive)setState("fallback")});
  // Keep the initial view as an overview rather than immediately cropping to an arbitrary bay.
  overview();resize();
  return()=>{alive=false;reset.current=()=>{};zoom.current=()=>{};focus.current=()=>{};stopMove();observer.disconnect();el.removeEventListener("webglcontextlost",lost);controls.removeEventListener("change",render);controls.removeEventListener("start",stopMove);controls.dispose();dispose(scene);env.dispose();renderer.dispose()};
 },[]);
 return <div className="enterprise-live-model">
   <canvas ref={canvas} hidden={state==="fallback"} aria-label="Interactive three-dimensional model" tabIndex={-1}/>
   {state==="loading"&&<p role="status">Loading the model…</p>}
   {state==="fallback"?<><img src="/images/enterprise/scene-0.webp" alt="Rendered three-dimensional enterprise sculpture"/><p>Interactive graphics are unavailable on this device.</p></>:<><div className="enterprise-view-stage" aria-label="Focus a component">{STATIONS.map((st,i)=><button type="button" key={st.name} aria-pressed={selected===i} onClick={()=>focus.current(i)}>{st.name}</button>)}</div><div className="enterprise-view-controls"><p>Drag to rotate · Scroll or pinch to zoom</p><button type="button" onClick={()=>zoom.current(.8)} aria-label="Zoom in">+</button><button type="button" onClick={()=>zoom.current(1.25)} aria-label="Zoom out">−</button><button type="button" onClick={()=>reset.current()}>Reset view</button></div></>}
 </div>
}
