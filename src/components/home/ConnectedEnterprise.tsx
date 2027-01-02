import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { getEcosystemEntry, type EcosystemId } from "@/content/ecosystem";
import "./connected-enterprise.css";

/** All venture names, readiness and CTA destinations come from the public registry. */
const STEPS = [
  { id: "keystone", verb: "Diagnose", headline: "Start with the business.", handoff: "A scoped transformation plan", detail: "Understand what the business needs before choosing technology. Map its constraints, people, procurement, costs and decisions, then agree priorities and the right delivery scope.", capabilities: ["Business strategy & transition", "Workforce & organisation", "Sourcing & procurement", "Managed operations & coordination"] },
  { id: "studio", verb: "Design & build", headline: "Make the plan work.", handoff: "A tested solution, not another presentation", detail: "Turn a validated requirement into an interface, process, brand or software implementation. Build the smallest useful version, test it with the people doing the work, and refine it against the actual acceptance criteria.", capabilities: ["Product discovery & UX", "Web, mobile & custom software", "AI, automation & integrations", "Identity, design & creative production"] },
  { id: "verity", verb: "Run", headline: "Make the work visible.", handoff: "A connected, validated operating workflow", detail: "Connect orders, materials, production, quality and approvals around the way the team actually works. Keep existing systems where appropriate. Verity Labs allows scoped demonstrations and implementations while native Verity develops.", capabilities: ["Operational workflows & ERP", "Production, stock & quality", "Role-based tasks & approvals", "Reporting & system integrations"] },
  { id: "relay", verb: "Grow", headline: "Carry the relationship further.", handoff: "Accountable commercial follow-up", detail: "Explore how enquiry handling, qualification and follow-up can fit into the operating process. Relay is being developed internally first; Studio can scope workflow automation where relevant, without promising autonomous sales.", capabilities: ["Commercial intelligence", "Customer communication", "Enquiry & follow-up workflows", "Human-owned commercial handoffs"] },
  { id: "merch", verb: "Deliver", headline: "Make the physical product real.", handoff: "Approved samples and a production plan", detail: "If the business needs garments, workwear, promotional merchandise or gifting, scope the product, branding, quantities and quality before production. Coordinate sourcing, customisation, packing and delivery against agreed terms.", capabilities: ["Bulk apparel & workwear", "Promotional products & gifts", "Sampling & customisation", "Packaging & dispatch"] },
  { id: "store", verb: "Launch commerce", headline: "Open the next sales channel.", handoff: "A scoped brand-owned commerce launch", detail: "Launch an appropriate storefront or merchandise collection with products, rights, pricing, fulfilment and customer support agreed first. Separate the buying experience from the operations behind it.", capabilities: ["Brand & artist storefronts", "Catalogue & merchandising", "Order & fulfilment planning", "Launch design & commerce operations"] },
] as const satisfies readonly {id:EcosystemId;verb:string;headline:string;handoff:string;detail:string;capabilities:readonly string[]}[];
const ENTRIES=STEPS.map(step=>getEcosystemEntry(step.id));
const LAYERS=[{label:"Keystone",small:"Strategy & operations"},{label:"Studio",small:"Design & engineering"},{label:"Verity + Relay",small:"Operating & commercial systems"},{label:"Merch + Store",small:"Physical & digital commerce"}];
const DECK=[0,1,2,2,3,3];
const pad=(n:number)=>String(n).padStart(2,"0");

type Renderer = { setStage:(stage:number,progress?:number,overview?:boolean)=>void;setPaused:(paused:boolean)=>void;reset:()=>void;dispose:()=>void };
function CTA({href,label,primary=false}:{href:string,label:string,primary?:boolean}){
  const cls=primary?"studio-button studio-button-primary journey-primary":"journey-text-link";
  return href.startsWith("https://")?<a className={cls} href={href}>{label}<ArrowUpRight aria-hidden="true" size={15}/></a>:<Link className={cls} to={href}>{label}<ArrowRight aria-hidden="true" size={15}/></Link>;
}

/** Scroll-driven editorial sequence, without taking over native scrolling. */
export function ConnectedEnterprise(){
 const section=useRef<HTMLElement>(null), panel=useRef<HTMLDivElement>(null), rail=useRef<HTMLDivElement>(null), canvas=useRef<HTMLCanvasElement>(null);
 const pins=useRef<(HTMLDivElement|null)[]>([]), chapters=useRef<(HTMLElement|null)[]>([]), buttons=useRef<(HTMLAnchorElement|null)[]>([]), renderer=useRef<Renderer|null>(null);
 const activeRef=useRef(0), progressRef=useRef(0), overviewRef=useRef(true), pauseRef=useRef(false), frameRef=useRef(0);
 const [active,setActive]=useState(0), [isOverview,setIsOverview]=useState(true), [paused,setPaused]=useState(false), [motionAllowed,setMotionAllowed]=useState(false),[visualState,setVisualState]=useState<"fallback"|"loading"|"webgl">("fallback");
 const initialMotion=useRef(false);
 const update=useCallback((i:number,p:number,overview=false)=>{
   const idx=Math.max(0,Math.min(5,i));const changed=activeRef.current!==idx;const switched=overviewRef.current!==overview;overviewRef.current=overview;const delta=Math.abs(progressRef.current-p);activeRef.current=idx;progressRef.current=p;if(changed)setActive(idx);if(switched)setIsOverview(overview);
   if(changed||switched||delta>.004) renderer.current?.setStage(idx,p,overview);
   rail.current?.style.setProperty("--journey-progress",`${((idx+p)/STEPS.length)*100}%`);
 },[]);
 const choose=useCallback((i:number)=>{
   const idx=Math.max(0,Math.min(5,i));const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   update(idx,0);chapters.current[idx]?.scrollIntoView({behavior:reduced||pauseRef.current?"auto":"smooth",block:"start"});
 },[update]);
 useEffect(()=>{
   const media=window.matchMedia("(prefers-reduced-motion: reduce)");const apply=()=>{pauseRef.current=media.matches;setPaused(media.matches);setMotionAllowed(!media.matches);renderer.current?.setPaused(media.matches)};apply();initialMotion.current=true;media.addEventListener("change",apply);return()=>media.removeEventListener("change",apply);
 },[]);
 useEffect(()=>{
   if(!motionAllowed||!panel.current||!canvas.current)return;
   const target=panel.current, el=canvas.current;let alive=true, started=false, idle=0, timeout=0;
   const start=()=>{if(started||!alive||document.visibilityState!=="visible")return;started=true;setVisualState("loading");const load=()=>{void import("./connectedEnterpriseScene.js").then(({createEnterpriseScene})=>{if(!alive)return;const r=createEnterpriseScene({canvas:el,pins:pins.current,onSelect:choose,onState:(s)=>{if(alive)setVisualState(s)}});if(!alive){r?.dispose();return}renderer.current=r;r?.setStage(activeRef.current,progressRef.current,overviewRef.current);r?.setPaused(pauseRef.current)}).catch(()=>{if(alive)setVisualState("fallback")})};if(typeof window.requestIdleCallback==="function")idle=window.requestIdleCallback(load,{timeout:1200});else timeout=window.setTimeout(load,220)};
   const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)start()},{rootMargin:"120px"});observer.observe(target);
   const onVisible=()=>{const r=target.getBoundingClientRect();if(document.visibilityState==="visible"&&r.top<window.innerHeight+120&&r.bottom>0)start()};document.addEventListener("visibilitychange",onVisible);
   // Full compensation for React StrictMode, route change, context loss and low-motion settings.
   return()=>{alive=false;observer.disconnect();document.removeEventListener("visibilitychange",onVisible);if(idle&&"cancelIdleCallback" in window)window.cancelIdleCallback(idle);window.clearTimeout(timeout);renderer.current?.dispose();renderer.current=null;setVisualState("fallback")};
 },[motionAllowed,choose]);
 useEffect(()=>{
   const read=()=>{
     frameRef.current=0;const n=section.current;if(!n)return;const controls=panel.current?.getBoundingClientRect();document.documentElement.classList.toggle("journey-contact-clearance", Boolean(window.innerWidth<960 && controls && controls.bottom>window.innerHeight-100 && controls.top<window.innerHeight));const bounds=n.getBoundingClientRect();if(bounds.bottom<0||bounds.top>window.innerHeight)return;
     // The active chapter follows the reading cursor, not the scene or an arbitrary timer.
     const pivot=window.innerWidth<960?window.innerHeight*.76:window.innerHeight*.47;
     let idx=0,p=0,overview=true;for(let i=0;i<STEPS.length;i++){const r=chapters.current[i]?.getBoundingClientRect();if(!r)continue;if(r.top<=pivot){overview=false;idx=i;p=Math.max(0,Math.min(.98,(pivot-r.top)/Math.max(1,r.height)))}}
     update(idx,p,overview);
   };const schedule=()=>{if(!frameRef.current)frameRef.current=requestAnimationFrame(read)};schedule();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});return()=>{window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);cancelAnimationFrame(frameRef.current);document.documentElement.classList.remove("journey-contact-clearance")};
 },[update]);
 const toggle=()=>{if(!initialMotion.current)return;if(!motionAllowed){setMotionAllowed(true);setPaused(false);pauseRef.current=false;return}const next=!pauseRef.current;pauseRef.current=next;setPaused(next);renderer.current?.setPaused(next)};
 const keyControl=(event:KeyboardEvent<HTMLAnchorElement>,i:number)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(event.key))return;event.preventDefault();const next=event.key==="Home"?0:event.key==="End"?5:(i+(["ArrowRight","ArrowDown"].includes(event.key)?1:-1)+6)%6;buttons.current[next]?.focus({preventScroll:true});choose(next)};
 const entry=ENTRIES[active];
 return <section className="journey" ref={section} id="ventures" aria-labelledby="journey-title">
   <div className="journey-grid">
    <div className="journey-intro">
     <p className="journey-kicker"><span aria-hidden="true"/> BUSINESS ACCELERATION ECOSYSTEM</p>
     <h1 id="journey-title">PlotArmour<br/>for your<br/><em>business.</em></h1>
     <p className="journey-lead">Strategy, technology, people, procurement and commerce. One connected approach, shaped around the work your business actually needs.</p>
     <div className="journey-hero-links"><CTA href="/contact" label="Discuss your business" primary/><CTA href="/work" label="See client work"/></div>
     <div className="journey-intro-index" aria-label="Core business capabilities">{ENTRIES.map((v,i)=><a key={v.id} href={`#${v.id}`} onClick={e=>{e.preventDefault();choose(i)}}><small>{pad(i+1)}</small>{v.name}</a>)}</div>
     <a className="journey-scroll" href="#keystone" onClick={e=>{e.preventDefault();choose(0)}}><ArrowDown aria-hidden="true" size={16}/> Scroll through the business journey</a>
    </div>
    <div ref={panel} className="journey-model" data-stage={active} data-overview={String(isOverview)} data-visual={visualState}>
     <div className="journey-model-top"><div><p className="journey-meta">CONNECTED ENTERPRISE / ILLUSTRATIVE</p><p className="journey-model-name">{isOverview ? "One connected enterprise" : entry.name}<span> / {isOverview ? "Overview" : STEPS[active].verb}</span></p></div><p className="journey-model-number"><b>{pad(active+1)}</b><span> / 06</span></p></div>
     <figure className="journey-viewport" aria-label="Illustrative four-level operating model; select a stage below to explore the journey">
      <img className={`journey-fallback ${visualState==='webgl'?'is-hidden':''}`} src="/images/connected-enterprise-fallback.webp" width={753} height={616} alt="Four connected enterprise layers: strategy and procurement, design and engineering, operating and commercial systems, and merchandise and storefronts." fetchPriority="high"/>
      <canvas ref={canvas} className={`journey-canvas ${visualState==='webgl'?'is-visible':''}`} aria-hidden="true"/>
      <div className="journey-pins" aria-hidden="true">{LAYERS.map((l,i)=><div key={l.label} ref={el=>{pins.current[i]=el}} className={`journey-pin ${i===0||i===3?'pin-left':'pin-right'} ${DECK[active]===i?'pin-active':''}`}><span><b>{l.label}</b><small>{l.small}</small></span><i/></div>)}</div>
     </figure>
     <div className="journey-model-controls">
      <span className="journey-visual-note">{visualState==='webgl'?'Select a layer · Drag to rotate':visualState==='loading'?'Loading interactive model…':'Static model · All steps available'}</span>
      <div className="journey-control-buttons"><button type="button" onClick={()=>choose((active+5)%6)} aria-label="Previous business stage"><ArrowLeft aria-hidden="true" size={17}/></button><button type="button" onClick={()=>choose((active+1)%6)} aria-label="Next business stage"><ArrowRight aria-hidden="true" size={17}/></button>{visualState==='webgl'&&<button onClick={()=>renderer.current?.reset()} type="button" aria-label="Reset model rotation"><RotateCcw aria-hidden="true" size={15}/></button>}<button type="button" onClick={toggle} aria-label={paused||!motionAllowed?"Enable 3D motion":"Pause 3D motion"} aria-pressed={paused||!motionAllowed}>{paused||!motionAllowed?<Play size={14} aria-hidden="true"/>:<Pause size={14} aria-hidden="true"/>}<span>{paused||!motionAllowed?'Play':'Pause'}</span></button></div>
     </div>
     <div className="journey-progress" ref={rail} aria-hidden="true"><span/></div>
     <nav className="journey-stage-nav" aria-label="Explore business stages">{STEPS.map((s,i)=><a key={s.id} ref={el=>{buttons.current[i]=el}} aria-current={active===i?"step":undefined} href={`#${s.id}`} onKeyDown={e=>keyControl(e,i)} onClick={e=>{e.preventDefault();choose(i)}}><small>{pad(i+1)}</small><span>{s.verb}</span></a>)}</nav>
    </div>
    <div className="journey-chapters">
     <p className="journey-context"><span>ONE POSSIBLE JOURNEY / NOT A CLIENT CASE</span> Imagine an established manufacturer expanding capacity and preparing the next generation to lead. Start wherever you need help; each of our capabilities stands on its own.</p>
     {STEPS.map((step,i)=>{const v=ENTRIES[i];return <article id={step.id} ref={el=>{chapters.current[i]=el}} key={step.id} className={`journey-chapter ${active===i?'journey-chapter-active':''}`} aria-labelledby={`journey-${step.id}`}>
       <div className="journey-chapter-inner"><div className="journey-chapter-tag"><small>{pad(i+1)} / {step.verb}</small><span>{v.readiness}</span></div>
       <p className="journey-venture">{v.name}<i/></p><h2 id={`journey-${step.id}`}>{step.headline}</h2>
       <p className="journey-chapter-copy">{step.detail}</p>
       <ul className="journey-capability-list" aria-label={`${v.name} capabilities`}>{step.capabilities.map(capability=><li key={capability}><span aria-hidden="true"/> {capability}</li>)}</ul>
       <div className="journey-handoff"><p>THE NEXT HANDOFF</p><b>{step.handoff}</b><ArrowRight aria-hidden="true" size={17}/></div>
       <div className="journey-chapter-links"><CTA {...v.action} primary/>{v.secondary&&<CTA {...v.secondary}/>}</div></div>
     </article>})}
    </div>
   </div>
   <div className="journey-end container-wide"><div><p className="mono-label">ONE CONNECTED APPROACH</p><h2>Not a fixed package.<br/>A partner for the work that matters.</h2></div><div><p>Six complementary capabilities. Different entry points. Scope, cost and delivery are agreed for each engagement.</p><CTA href="/contact" label="Find your starting point" primary/><CTA href="/capabilities" label="All capabilities"/></div></div>
 </section>;
}
