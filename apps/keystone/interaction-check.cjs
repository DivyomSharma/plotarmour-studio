const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class El {
  constructor(){this.handlers={};this.attrs={};this.cls=new Set();this.classList={add:x=>this.cls.add(x),remove:x=>this.cls.delete(x)};this.dataset={};this.value='';this.hidden=true;this.textContent='';}
  addEventListener(n,f){(this.handlers[n]??=[]).push(f);}
  setAttribute(k,v){this.attrs[k]=v;}
  getAttribute(k){return this.attrs[k];}
  fire(n,args={}){return Promise.all((this.handlers[n]||[]).map(f=>f({preventDefault(){},...args})))}
  focus(){this.focused=true;}
  select(){this.selected=true;}
  reportValidity(){return this.valid!==false}
  setCustomValidity(x){this.customValidity=x}
}
const elements=Object.fromEntries(['.menu-toggle','#primary-nav','#brief-form','#focus','#form-status','#mail-fallback'].map(k=>[k,new El()]));
const doc=new El();doc.documentElement=new El();doc.querySelector=k=>elements[k];
const service=new El();service.dataset.focus='Procurement & facilities';doc.querySelectorAll=()=>[service];
const media=new El();media.matches=false;
const button=new El();const form=elements['#brief-form'];form.elements={name:new El(),email:new El(),company:new El(),need:new El()};
form.querySelector=()=>button;form.reset=()=>{form.cleared=true};
const nav=elements['#primary-nav'],menu=elements['.menu-toggle'],focus=elements['#focus'],status=elements['#form-status'],fallback=elements['#mail-fallback'];
const sent=[];let ok=true;const fetch=async(url,options)=>{sent.push({url,options});return {ok}};
const ctx={document:doc,window:{matchMedia:()=>media},fetch,encodeURIComponent};
vm.runInNewContext(fs.readFileSync('site/app.js','utf8'),ctx);
(async()=>{
 assert(doc.documentElement.cls.has('js'));
 await menu.fire('click');assert(nav.cls.has('is-open'));assert.equal(menu.getAttribute('aria-expanded'),'true');
 await doc.fire('keydown',{key:'Escape'});assert(!nav.cls.has('is-open'));assert(menu.focused);
 await menu.fire('click');media.matches=true;await media.fire('change');assert(!nav.cls.has('is-open'));
 await service.fire('click');assert.equal(focus.value,'Procurement & facilities');
 form.elements.name.value='Synthetic QA';form.elements.email.value='qa@example.com';
 form.elements.company.value='Synthetic QA company';form.elements.need.value='Short';
 form.valid=false;await form.fire('submit');assert.equal(sent.length,0);assert(form.elements.need.customValidity);
 await form.elements.need.fire('input');assert.equal(form.elements.need.customValidity,'');
 form.valid=true;form.elements.need.value='We need a test only. No real information.';
 ok=false;await form.fire('submit');
 assert(!fallback.hidden);assert(!form.cleared);assert(status.textContent.includes('could not confirm'));
 assert.equal(new URL(fallback.href).pathname,'theplotarmour@gmail.com');
 ok=true;await form.fire('submit');
 assert(form.cleared);assert(fallback.hidden);assert(status.textContent.startsWith('Enquiry received. Your reference is KS-'));
 const row=JSON.parse(sent[1].options.body);
 assert(sent[1].url.endsWith('/rest/v1/contact_submissions'));
 assert.equal(row.related_venture,'Keystone');assert.equal(row.organization,'Synthetic QA company');
 assert(row.problem.startsWith('Area: Procurement & facilities'));assert(!button.disabled);
 console.log('PASS JS logic with mocked DOM and fetch: menu, practice selection, validation, insert payload, failure fallback. No network.');
})().catch(x=>{console.error(x);process.exitCode=1});
