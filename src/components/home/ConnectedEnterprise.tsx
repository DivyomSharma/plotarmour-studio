import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Box, X } from "lucide-react";
import { getEcosystemEntry, type EcosystemId } from "@/content/ecosystem";
import "./connected-enterprise.css";

/** All venture names, readiness and CTA destinations come from the public registry. */
const STEPS = [
  { id: "keystone", verb: "Diagnose", headline: "Start with the business.", detail: "Understand what the business needs before choosing technology. Map its constraints, people, procurement, costs and decisions, then agree priorities and the right delivery scope.", capabilities: ["Business strategy & transition", "Workforce & organisation", "Sourcing & procurement", "Managed operations & coordination"] },
  { id: "studio", verb: "Design & build", headline: "Make the plan work.", detail: "Turn a validated requirement into an interface, process, brand or software implementation. Build the smallest useful version, test it with the people doing the work, and refine it against the actual acceptance criteria.", capabilities: ["Product discovery & UX", "Web, mobile & custom software", "AI, automation & integrations", "Identity, design & creative production"] },
  { id: "verity", verb: "Run", headline: "Make the work visible.", detail: "Connect orders, materials, production, quality and approvals around the way the team actually works. Keep existing systems where appropriate. Verity Labs allows scoped demonstrations and implementations while native Verity develops.", capabilities: ["Operational workflows & ERP", "Production, stock & quality", "Role-based tasks & approvals", "Reporting & system integrations"] },
  { id: "relay", verb: "Grow", headline: "Carry the relationship further.", detail: "Explore how enquiry handling, qualification and follow-up can fit into the operating process. Relay is being developed internally first; Studio can scope workflow automation where relevant, without promising autonomous sales.", capabilities: ["Commercial intelligence", "Customer communication", "Enquiry & follow-up workflows", "Human-owned commercial handoffs"] },
  { id: "merch", verb: "Deliver", headline: "Make the physical product real.", detail: "If the business needs garments, workwear, promotional merchandise or gifting, scope the product, branding, quantities and quality before production. Coordinate sourcing, customisation, packing and delivery against agreed terms.", capabilities: ["Bulk apparel & workwear", "Promotional products & gifts", "Sampling & customisation", "Packaging & dispatch"] },
  { id: "store", verb: "Launch commerce", headline: "Open the next sales channel.", detail: "Launch an appropriate storefront or merchandise collection with products, rights, pricing, fulfilment and customer support agreed first. Separate the buying experience from the operations behind it.", capabilities: ["Brand & artist storefronts", "Catalogue & merchandising", "Order & fulfilment planning", "Launch design & commerce operations"] },
] as const satisfies readonly {id:EcosystemId;verb:string;headline:string;detail:string;capabilities:readonly string[]}[];
const ENTRIES=STEPS.map(step=>getEcosystemEntry(step.id));
const pad=(n:number)=>String(n).padStart(2,"0");
const sceneUrl=(index:number)=>`/images/enterprise/scene-${index}.webp`;
const SceneViewer=lazy(()=>import("./EnterpriseModelViewer"));

function CTA({href,label,primary=false}:{href:string,label:string,primary?:boolean}){
 const cls=primary?"studio-button studio-button-primary journey-primary":"journey-text-link";
 return href.startsWith("https://")?<a className={cls} href={href}>{label}<ArrowUpRight aria-hidden="true" size={15}/></a>:<Link className={cls} to={href}>{label}<ArrowRight aria-hidden="true" size={15}/></Link>;
}
/** The images are real camera views of an original 3D environment, rendered ahead of time.
 * Native scrolling drives camera framing without loading a WebGL renderer or running a continuous animation loop. */
export function ConnectedEnterprise(){
 const panel=useRef<HTMLElement>(null),section=useRef<HTMLElement>(null);
 const chapters=useRef<(HTMLElement|null)[]>([]), activeRef=useRef(-1),frame=useRef(0),modal=useRef<HTMLDialogElement>(null);
 const [active,setActive]=useState(-1),[open,setOpen]=useState(false);
 const [ready,setReady]=useState<Set<number>>(()=>new Set([0]));
 const [displayed,setDisplayed]=useState(0);const pending=useRef(new Set<number>());
 useEffect(()=>{
   const read=()=>{
     frame.current=0;const area=section.current;if(!area)return;const y=window.innerHeight*.48;
     let stage=-1,progress=0;
     for(let i=0;i<STEPS.length;i++){const r=chapters.current[i]?.getBoundingClientRect();if(r&&r.top<=y){stage=i;progress=Math.min(1,Math.max(0,(y-r.top)/r.height))}}
     if(activeRef.current!==stage){activeRef.current=stage;setActive(stage)}
     if(panel.current)panel.current.style.setProperty("--scene-progress",String(progress));
   };
   const schedule=()=>{if(!frame.current)frame.current=requestAnimationFrame(read)};
   schedule();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});
   return()=>{window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);cancelAnimationFrame(frame.current)};
 },[]);
 useEffect(()=>{
   // Only the current and next views are preloaded: no six-image gallery at first paint.
   const current=active+1,next=Math.min(6,current+1);
   [current,next].filter(i=>i>0&&i<7).forEach(i=>{
     if(ready.has(i)||pending.current.has(i))return;pending.current.add(i);
     const img=new Image();img.src=sceneUrl(i);img.decode().then(()=>setReady(old=>new Set([...old,i]))).catch(()=>{}).finally(()=>pending.current.delete(i));
   });
 },[active,ready]);
 useEffect(()=>{
   if(open)modal.current?.showModal();else if(modal.current?.open)modal.current.close();
 },[open]);
 const select=(i:number)=>chapters.current[i]?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 useEffect(()=>{if(ready.has(active+1))setDisplayed(active+1)},[active,ready]);
 return <section className="journey" ref={section} id="ventures" aria-labelledby="journey-title">
   <header className="journey-intro">
     <div className="journey-hero-art" aria-hidden="true"><img src={sceneUrl(0)} width={1200} height={1000} alt="" fetchPriority="high"/></div>
     <div className="journey-hero-copy">
       <p className="journey-kicker">BUSINESS ACCELERATION ECOSYSTEM</p>
       <h1 id="journey-title">PlotArmour<br/>for your business.</h1>
       <p className="journey-lead">Strategy, technology, people, procurement and commerce. Connected.</p>
       <div className="journey-hero-links"><CTA href="/contact" label="Discuss your business" primary/></div>
     </div>
     <a className="journey-scroll" href="#keystone" onClick={e=>{e.preventDefault();select(0)}}><span>Explore the ecosystem</span><ArrowDown aria-hidden="true" size={16}/></a>
   </header>
   <div className="journey-sequence">
     <div className="journey-section-intro"><div><p className="journey-kicker">THE BUSINESS JOURNEY</p><h2>One business.<br/>Six capabilities.</h2></div><p>Start where you need us. From business strategy to the systems, people, products and sales channels that make it work.</p></div>
     <div className="journey-grid">
       <div className="journey-chapters">
       {STEPS.map((step,i)=>{const v=ENTRIES[i];return <article id={step.id} ref={el=>{chapters.current[i]=el}} key={step.id} className="journey-chapter" aria-labelledby={`journey-${step.id}`}>
         <img className="journey-mobile-art" src={sceneUrl(i+1)} width={1200} height={1000} alt="" loading="lazy" decoding="async"/>
         <div className="journey-chapter-inner">
           <p className="journey-chapter-tag">{pad(i+1)} / {step.verb}</p>
           <p className="journey-venture">{v.name}</p>
           <h3 id={`journey-${step.id}`}>{step.headline}</h3>
           <p className="journey-chapter-copy">{step.detail}</p>
           <details className="journey-capabilities"><summary>What we can help with</summary><ul className="journey-capability-list" aria-label={`${v.name} capabilities`}>{step.capabilities.map(capability=><li key={capability}>{capability}</li>)}</ul><p className="journey-readiness">{v.readiness}</p></details>
           <div className="journey-chapter-links"><CTA {...v.action}/>{v.secondary&&<CTA {...v.secondary}/>}</div>
         </div>
       </article>})}
       </div>
       <aside className="journey-visual" ref={panel} aria-label="Illustrative enterprise model" data-stage={active}>
         <div className="journey-frame">
           {[0,1,2,3,4,5,6].filter(i=>ready.has(i)).map(i=><img key={i} className={`journey-scene ${i===displayed?"scene-active":""}`} src={sceneUrl(i)} width={1200} height={1000} alt="" decoding="async"/>)}
         </div>
         <div className="journey-caption"><span>{active<0?"One connected enterprise":ENTRIES[active].name}</span><span>{active<0?"Illustrative model":`${pad(active+1)} / 06`}</span></div>
         <nav className="journey-stage-nav" aria-label="Explore business stages">{STEPS.map((s,i)=><a key={s.id} href={`#${s.id}`} aria-label={`${ENTRIES[i].name}: ${s.verb}`} aria-current={active===i?"step":undefined} onClick={e=>{e.preventDefault();select(i)}}><span>{pad(i+1)}</span></a>)}</nav>
         <button type="button" className="journey-3d-link" onClick={()=>setOpen(true)}><Box size={14} aria-hidden="true"/> Explore in 3D</button>
       </aside>
     </div>
     <button type="button" className="journey-3d-link journey-3d-mobile" onClick={()=>setOpen(true)}><Box size={14} aria-hidden="true"/> Explore in 3D</button>
     <div className="journey-end"><div><p className="journey-kicker">BUILT AROUND YOUR BUSINESS</p><h2>Different entry points.<br/>One connected approach.</h2></div><div><p>Choose the capabilities you need. We’ll agree the scope, cost and delivery before getting started.</p><CTA href="/ventures" label="Explore our ventures"/></div></div>
   </div>
   <dialog ref={modal} className="journey-dialog" onClose={()=>setOpen(false)} onCancel={()=>setOpen(false)} aria-label="Interactive enterprise model">
    {open&&<><div className="journey-dialog-head"><p>One connected enterprise</p><button type="button" onClick={()=>setOpen(false)} aria-label="Close interactive 3D model"><X size={22}/></button></div><Suspense fallback={<p className="journey-model-loading">Loading the 3D model…</p>}><SceneViewer/></Suspense></>}
   </dialog>
 </section>;
}
