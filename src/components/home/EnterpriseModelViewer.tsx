import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";


const STATIONS=[
{name:"Keystone",target:[-2.1,1.30,-.15],offset:[2,4.7,12]},
{name:"Studio",target:[0,4.15,-.1],offset:[5,4.4,15]},
{name:"Verity",target:[-1.65,6.77,-.05],offset:[3,3.8,12]},
{name:"Relay",target:[4.1,6.75,-.3],offset:[4,3.0,7]},
{name:"Merch",target:[-1.45,9.42,-.35],offset:[2,3.5,11]},
{name:"Store",target:[3.35,9.41,-.16],offset:[5,3.5,9]}
] as const;
export default function EnterpriseModelViewer(){
 const canvas=useRef<HTMLCanvasElement>(null),reset=useRef<()=>void>(()=>{}),zoom=useRef<(sign:number)=>void>(()=>{});
 const focus=useRef<(i:number)=>void>(()=>{});
 const [selected,setSelected]=useState(-1);
 const [state,setState]=useState<"loading"|"ready"|"fallback">("loading");
 useEffect(()=>{
  const el=canvas.current;if(!el)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({canvas:el,antialias:true,alpha:false,powerPreference:"low-power"})}catch{setState("fallback");return}
  const gl=renderer.getContext(),debug=gl.getExtension("WEBGL_debug_renderer_info");
  const device=debug?String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)):"";
  const software=/SwiftShader|llvmpipe|Software Rasterizer/i.test(device);
  // A software-only GPU cannot guarantee acceptable performance for this detailed
  // model. Use the same high-quality camera renders instead of reducing geometry.
  if(software){renderer.dispose();setState("fallback");return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.96;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();scene.background=new THREE.Color("#101112");
  const room=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);const env=pmrem.fromScene(room,.04);scene.environment=env.texture;room.dispose();pmrem.dispose();
  const camera=new THREE.PerspectiveCamera(36,1,.1,100);const controls=new OrbitControls(camera,el);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=6.0;controls.maxDistance=35;controls.maxPolarAngle=Math.PI*.49;controls.minPolarAngle=.15;
  const light=new THREE.DirectionalLight(0xffe5b8,2.1);light.position.set(-5,8,5);scene.add(light);light.castShadow=true;light.shadow.mapSize.set(768,768);light.shadow.camera.left=-11;light.shadow.camera.right=11;light.shadow.camera.top=14;light.shadow.camera.bottom=-14;light.shadow.normalBias=.025;
  const rim=new THREE.DirectionalLight(0xffcf91,1.35);rim.position.set(5,6,-5);scene.add(rim);
  const fill=new THREE.HemisphereLight(0xf0e5d6,0x363b44,.8);scene.add(fill);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x050506,metalness:.04,roughness:.75}));ground.rotation.x=-Math.PI/2;ground.position.y=-.14;scene.add(ground);ground.receiveShadow=true;
  const render=()=>renderer.render(scene,camera);
  let animation=0;
  const move=(next:THREE.Vector3,target:THREE.Vector3)=>{
   if(animation)cancelAnimationFrame(animation);const start=camera.position.clone(),from=controls.target.clone();const t0=performance.now(),reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   const tick=(time:number)=>{const p=reduced?1:Math.min(1,(time-t0)/750),ease=1-Math.pow(1-p,3);camera.position.lerpVectors(start,next,ease);controls.target.lerpVectors(from,target,ease);controls.update();if(p<1)animation=requestAnimationFrame(tick);else animation=0};
   animation=requestAnimationFrame(tick);
  };
  const overview=()=>{camera.position.set(5.0,9.7,21.0);controls.target.set(0,4.62,0);controls.update();render()};
  reset.current=()=>{setSelected(-1);move(new THREE.Vector3(5.0,9.7,21.0),new THREE.Vector3(0,4.62,0))};
  focus.current=i=>{const st=STATIONS[i];setSelected(i);const target=new THREE.Vector3(...st.target);move(target.clone().add(new THREE.Vector3(...st.offset)),target)};
  const stopMove=()=>{if(animation){cancelAnimationFrame(animation);animation=0}};
  controls.addEventListener("start",stopMove);
  zoom.current=(sign)=>{const offset=camera.position.clone().sub(controls.target);const distance=THREE.MathUtils.clamp(offset.length()*sign,6,35);offset.setLength(distance);camera.position.copy(controls.target).add(offset);controls.update();render()};
  const resize=()=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.fov=camera.aspect<1?THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(36/2))/Math.max(.65,camera.aspect))):36;camera.updateProjectionMatrix();render()};
  let alive=true;const observer=new ResizeObserver(resize);observer.observe(el);controls.addEventListener("change",render);
  const lost=(event:Event)=>{event.preventDefault();if(alive)setState("fallback")};el.addEventListener("webglcontextlost",lost);
  const dispose=(root:THREE.Object3D)=>root.traverse(obj=>{if(obj instanceof THREE.Mesh){obj.geometry.dispose();const materials=Array.isArray(obj.material)?obj.material:[obj.material];for(const m of materials)m.dispose()}});
  // The glTF contains the same architectural environment used in the offline render.
  new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load("/images/enterprise/enterprise.glb",gltf=>{
    if(!alive){dispose(gltf.scene);return}gltf.scene.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true}});gltf.scene.traverse(o=>{
      if(!(o instanceof THREE.Mesh)) return;
      // Architectural glazing has a raytraced appearance in the offline images.
      // Use a restrained transparent surface in the optional real-time view.
      const mats=Array.isArray(o.material)?o.material:[o.material];
      const updated=mats.map(m=>{
       if(m instanceof THREE.MeshPhysicalMaterial && m.transmission>0){
        const plain=new THREE.MeshStandardMaterial({color:m.color.clone(),metalness:.15,roughness:.22,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide});
        m.dispose();return plain;
       }return m;
      });o.material=Array.isArray(o.material)?updated:updated[0];
    });scene.add(gltf.scene);renderer.shadowMap.needsUpdate=true;overview();resize();setState("ready");render();renderer.shadowMap.autoUpdate=false;
  },undefined,()=>{if(alive)setState("fallback")});
  // Keep the initial view as an overview rather than immediately cropping to an arbitrary bay.
  overview();resize();
  return()=>{alive=false;reset.current=()=>{};zoom.current=()=>{};focus.current=()=>{};stopMove();observer.disconnect();el.removeEventListener("webglcontextlost",lost);controls.removeEventListener("change",render);controls.removeEventListener("start",stopMove);controls.dispose();dispose(scene);env.dispose();renderer.dispose()};
 },[]);
 return <div className="enterprise-live-model">
   <canvas ref={canvas} hidden={state==="fallback"} aria-label="Interactive three-dimensional model" tabIndex={-1}/>
   {state==="loading"&&<p role="status">Loading the model…</p>}
   {state==="fallback"?<><img src={`/images/enterprise/scene-${selected+1}.webp`} alt={selected<0?"Rendered three-dimensional enterprise architectural model":`Architectural camera view for ${STATIONS[selected].name}`}/><p>Interactive graphics are unavailable on this device. Explore the detailed camera views instead.</p><div className="enterprise-view-stage" aria-label="Choose a camera view">{STATIONS.map((st,i)=><button type="button" key={st.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{st.name}</button>)}</div><div className="enterprise-view-controls"><button type="button" onClick={()=>setSelected(-1)}>Reset view</button></div></>:<><div className="enterprise-view-stage" aria-label="Focus a component">{STATIONS.map((st,i)=><button type="button" key={st.name} aria-pressed={selected===i} onClick={()=>focus.current(i)}>{st.name}</button>)}</div><div className="enterprise-view-controls"><p>Drag to rotate · Scroll or pinch to zoom</p><button type="button" onClick={()=>zoom.current(.8)} aria-label="Zoom in">+</button><button type="button" onClick={()=>zoom.current(1.25)} aria-label="Zoom out">−</button><button type="button" onClick={()=>reset.current()}>Reset view</button></div></>}
 </div>
}
