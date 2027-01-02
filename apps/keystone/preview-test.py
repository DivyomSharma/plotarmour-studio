from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
import functools,time,json,os
base=Path(__file__).parent
class Handler(SimpleHTTPRequestHandler):
 def end_headers(self):
  self.send_header('Content-Security-Policy',"default-src 'self'; style-src 'self'; script-src 'self'; font-src 'self' https://cdn.fontshare.com; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'")
  super().end_headers()
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(base/'site')))
Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_address[1]}/'
out=base/'evidence';out.mkdir(exist_ok=True)
font_url='https://cdn.fontshare.com/wf/LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2'
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('KEYSTONE_TEST_CHROMIUM') or None,headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox'])
 for w,h,mode in [(1440,960,'no-preference'),(390,844,'no-preference'),(768,1024,'no-preference'),(320,700,'reduce'),(1440,960,'reduce')]:
  c=browser.new_context(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion=mode)
  if os.environ.get('KEYSTONE_TEST_SATOSHI_FILE'): c.route(font_url,lambda r:r.fulfill(path=os.environ['KEYSTONE_TEST_SATOSHI_FILE'],content_type='font/woff2',headers={'Access-Control-Allow-Origin':'*'}))
  page=c.new_page();errs=[];warn=[];external=[]
  page.on('pageerror',lambda e:errs.append(str(e)));page.on('console',lambda m:warn.append(m.text) if m.type=='warning' else (errs.append(m.text) if m.type=='error' else None))
  page.on('request',lambda req:external.append(req.url) if not req.url.startswith(url) and req.url!=font_url else None)
  page.goto(url,wait_until='networkidle');page.evaluate('document.fonts.ready')
  page.wait_for_function("document.querySelector('#operating-model').dataset.render === 'webgl' || document.querySelector('#motion-toggle').hidden===false",timeout=12000)
  page.wait_for_timeout(500)
  # Ensure actual WebGL, as opposed to just the approved fallback.
  render=page.locator('#operating-model').get_attribute('data-render')
  print(w,h,mode,'render=',render,'errors=',errs[:2],'warnings=',warn[:2],flush=True)
  page.screenshot(path=str(out/f'{w}-{mode}-hero.png'))
  assert render=='webgl',(w,h,mode,render,warn,errs)
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth')
  assert page.evaluate("document.fonts.check('700 16px Satoshi')")
  assert not errs,errs
  page.locator('[data-model-stage="0"]').click();assert page.locator('[data-model-stage="0"]').get_attribute('aria-pressed')=='true'
  assert 'Supply' in page.locator('#model-stage-name').inner_text()
  page.locator('[data-model-stage="0"]').press('ArrowRight');assert page.locator('[data-model-stage="1"]').get_attribute('aria-pressed')=='true'
  page.locator('[data-model-stage="3"]').click();assert page.locator('#model-count').inner_text()=='04 / 04'
  page.wait_for_timeout(400)
  if w==1440 and mode=='no-preference':page.screenshot(path=str(out/'desktop-improve.png'))
  pause=page.locator('#motion-toggle')
  if mode=='reduce':assert pause.get_attribute('aria-pressed')=='true'
  else:
   pause.click();assert pause.get_attribute('aria-pressed')=='true'
   pause.click();assert pause.get_attribute('aria-pressed')=='false';pause.click();assert pause.get_attribute('aria-pressed')=='true'
  if w<=820:
   menu=page.locator('.menu-toggle');menu.click();assert menu.get_attribute('aria-expanded')=='true';page.keyboard.press('Escape');assert menu.get_attribute('aria-expanded')=='false'
  page.locator('#practice a[data-focus]').nth(3).click();assert page.locator('#focus').input_value()=='Procurement & facilities'
  sent=[];c.route('**/rest/v1/contact_submissions',lambda r:(sent.append(r.request.post_data_json),r.fulfill(status=201,headers={'Access-Control-Allow-Origin':'*'})))
  page.locator('#brief-form button[type=submit]').click();assert not sent
  for field,text in [('#name','Synthetic QA'),('#email','qa@example.com'),('#company','Synthetic QA'),('#need','Synthetic test only, answered by a local stub.')]: page.locator(field).fill(text)
  page.locator('#consent').check()
  page.locator('#brief-form button[type=submit]').click();page.wait_for_function("document.querySelector('#form-status').textContent.startsWith('Enquiry received')")
  external[:]=[u for u in external if not u.endswith('/rest/v1/contact_submissions')]
  assert page.evaluate('localStorage.length===0 && sessionStorage.length===0')
  assert not external,external
  assert not errs,errs
  results.append({'viewport':f'{w}x{h}','motion':mode,'webgl':render,'stage_controls':'pass','keyboard':'pass','pause':'pass','layout':'pass','enquiry_stubbed':'pass','storage':'none','external_except_font':'none','errors':errs})
  if w==1440 and mode=='no-preference' or w==390:
   # Revisit pristine page, scroll through chapters to trigger reveals, then capture full page.
   page.reload(wait_until='networkidle');page.locator('#motion-toggle').click()
   for sec in page.locator('.story-section,.motion-chapter,.partners,.faq,.enquiry').all():sec.scroll_into_view_if_needed();page.wait_for_timeout(125)
   
   page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(400)
   page.screenshot(path=str(out/f'{w}-full.png'),full_page=True)
  c.close()
 c=browser.new_context(viewport={'width':390,'height':844},java_script_enabled=False);page=c.new_page();page.goto(url);assert page.locator('#model-fallback').is_visible();assert page.locator('.contact-routes a[href^="mailto:"]').is_visible();results.append({'no_javascript':'pass','static_fallback':'visible'});c.close()
 browser.close()
server.shutdown();(out/'results.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
