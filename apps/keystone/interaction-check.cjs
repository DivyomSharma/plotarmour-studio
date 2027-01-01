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
const elements=Object.fromEntries(['.menu-toggle','#primary-nav','#brief-form','#focus','#draft-result','#draft-link','#draft-preview','#draft-status','#copy-draft'].map(k=>[k,new El()]));
const doc=new El();doc.documentElement=new El();doc.querySelector=k=>elements[k];
const service=new El();service.dataset.focus='Procurement & facilities';doc.querySelectorAll=()=>[service];
const media=new El();media.matches=false;
const form=elements['#brief-form'];form.elements={company:new El(),need:new El()};
const nav=elements['#primary-nav'],menu=elements['.menu-toggle'],focus=elements['#focus'],result=elements['#draft-result'],mail=elements['#draft-link'],preview=elements['#draft-preview'],status=elements['#draft-status'],copy=elements['#copy-draft'];
const clip=[];const navigator={clipboard:{writeText:async x=>clip.push(x)}};
const ctx={document:doc,window:{matchMedia:()=>media},navigator,encodeURIComponent};
vm.runInNewContext(fs.readFileSync('site/app.js','utf8'),ctx);
(async()=>{
 assert(doc.documentElement.cls.has('js'));
 await menu.fire('click');assert(nav.cls.has('is-open'));assert.equal(menu.getAttribute('aria-expanded'),'true');
 await doc.fire('keydown',{key:'Escape'});assert(!nav.cls.has('is-open'));assert(menu.focused);
 await menu.fire('click');media.matches=true;await media.fire('change');assert(!nav.cls.has('is-open'));
 await service.fire('click');assert.equal(focus.value,'Procurement & facilities');
 form.elements.company.value='Synthetic QA company';form.elements.need.value='Short';
 await form.fire('submit');assert(result.hidden);assert(form.elements.need.customValidity);
 await form.elements.need.fire('input');assert.equal(form.elements.need.customValidity,'');
 form.elements.need.value='We need a test only. No real information.';
 form.valid=false;await form.fire('submit');assert(result.hidden);
 form.valid=true;await form.fire('submit');
 assert(!result.hidden);assert.equal(status.textContent,'Draft prepared, not sent.');assert(mail.focused);
 const u=new URL(mail.href);
 assert.equal(u.pathname,'theplotarmour@gmail.com');
 assert.equal(u.searchParams.get('subject'),'Keystone enquiry — Procurement & facilities');
 assert(u.searchParams.get('body').includes('Synthetic QA company'));
 assert(u.searchParams.get('body').includes('We need a test only.'));
 await copy.fire('click');assert.equal(clip[0],preview.value);assert(status.textContent.includes('Nothing has been sent'));
 navigator.clipboard=null;await copy.fire('click');assert(preview.selected);
 await form.fire('input');assert(result.hidden);assert.equal(preview.value,'');assert.equal(mail.href,'mailto:theplotarmour@gmail.com');
 console.log('PASS JS logic with mocked DOM: menu open/escape/resize, practice selection, validation, email encoding, draft only, copy success/fallback and reset. No actual browser/send.');
})().catch(x=>{console.error(x);process.exitCode=1});
