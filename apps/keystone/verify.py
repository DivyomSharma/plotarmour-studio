from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from urllib.parse import urlparse, parse_qs
import functools, json, re, os
from playwright.sync_api import sync_playwright
BASE=Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Content-Security-Policy","default-src 'self'; style-src 'self'; script-src 'self'; font-src 'self' https://cdn.fontshare.com; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'")
        super().end_headers()
    def log_message(self,*a): pass
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=str(BASE/"site")))
Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_address[1]}/"
out=BASE/'evidence';out.mkdir(exist_ok=True)
issues=[];results=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('KEYSTONE_TEST_CHROMIUM') or None,headless=True,args=['--no-sandbox'])
    for width,height in [(1440,960),(1024,768),(768,1024),(390,844),(360,800),(320,700)]:
        context=browser.new_context(viewport={"width":width,"height":height},device_scale_factor=1,permissions=['clipboard-read','clipboard-write'])
        page=context.new_page();errors=[];failed=[];external=[]
        font_url='https://cdn.fontshare.com/wf/LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2'
        if os.environ.get('KEYSTONE_TEST_SATOSHI_FILE'):
            context.route(font_url, lambda route: route.fulfill(path=os.environ['KEYSTONE_TEST_SATOSHI_FILE'],content_type='font/woff2',headers={'Access-Control-Allow-Origin':'*'}))
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.on("console",lambda m:errors.append(m.text) if m.type=='error' else None)
        page.on("requestfailed",lambda req:failed.append(req.url))
        page.on('request',lambda req:external.append(req.url) if not req.url.startswith(url) else None)
        status=page.goto(url,wait_until='networkidle').status
        assert status==200
        page.evaluate("document.fonts.ready")
        assert page.evaluate("document.fonts.check('700 16px Satoshi')"), 'Satoshi brand font failed to load'
        assert 'Satoshi' in page.locator('h1').evaluate("e=>getComputedStyle(e).fontFamily")
        page.screenshot(path=str(out/f'{width}-hero.png'))
        if width in (1440,390):page.screenshot(path=str(out/f'{width}-full.png'),full_page=True)
        over=page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
        assert not over,(width,page.evaluate("Array.from(document.querySelectorAll('*')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>e.className).slice(0,20)"))
        assert page.locator('h1').count()==1
        missing=page.evaluate("Array.from(document.querySelectorAll('a[href^=\"#\"]')).map(a=>a.hash).filter(h=>h!==''&&!document.getElementById(h.slice(1)))")
        assert missing==[],missing
        menu=page.locator('.menu-toggle')
        if width<=820:
            assert menu.is_visible()
            menu.click();assert menu.get_attribute('aria-expanded')=='true';assert page.locator('#primary-nav').is_visible()
            page.keyboard.press('Escape');assert menu.get_attribute('aria-expanded')=='false';assert not page.locator('#primary-nav').is_visible()
            menu.click();page.locator('#primary-nav a[href="#practice"]').click()
            assert menu.get_attribute('aria-expanded')=='false'
        else: assert not menu.is_visible()
        page.locator('#industries details').nth(1).locator('summary').click()
        assert page.locator('#industries details').nth(1).get_attribute('open') is not None
        page.locator('#practice a[data-focus]').nth(3).click()
        assert page.locator('#focus').input_value()=='Procurement & facilities'
        # Confirm no draft on invalid submit.
        page.locator('#brief-form button[type=submit]').click()
        assert not page.locator('#draft-result').is_visible()
        page.locator('#company').fill('Synthetic QA company')
        page.locator('#need').fill('We need a recurring supply review. Synthetic test only.')
        page.locator('#brief-form button[type=submit]').click()
        assert page.locator('#draft-result').is_visible()
        assert 'not sent' in page.locator('#draft-status').inner_text()
        mail=page.locator('#draft-link').get_attribute('href');u=urlparse(mail);q=parse_qs(u.query)
        assert u.scheme=='mailto' and u.path=='theplotarmour@gmail.com'
        assert q['subject']==['Keystone enquiry — Procurement & facilities']
        assert 'Synthetic QA company' in q['body'][0]
        assert 'Synthetic test only' in q['body'][0]
        assert all(u==font_url for u in external),external
        assert page.evaluate("localStorage.length===0 && sessionStorage.length===0")
        if width in [1440,390]:
            page.locator('#copy-draft').click()
            assert 'Nothing has been sent' in page.locator('#draft-status').inner_text()
        page.locator('#need').fill('Another synthetic update for reset')
        assert not page.locator('#draft-result').is_visible()
        # Check public static PWA files and crawler files.
        for filename in ['manifest.webmanifest','robots.txt','sitemap.xml','assets/icon-192.png','assets/icon-512.png','assets/social-card.png','assets/inter-bold.woff']:
            assert context.request.get(url+filename).status==200
        assert not errors and not failed,(width, errors,failed)
        results.append({'viewport':f'{width}x{height}','layout':'pass','menu':'pass','accordion':'pass','brief_validation':'pass','mailto_encoding':'pass','storage':'none','external_network':'Fontshare font only','satoshi':'loaded','console_errors':errors})
        context.close()
    # No-JS users see direct routes only; no dead form or menu.
    c=browser.new_context(viewport={'width':390,'height':844},java_script_enabled=False)
    page=c.new_page();page.goto(url)
    assert page.locator('#primary-nav').is_visible()
    assert not page.locator('#brief-form').is_visible()
    assert page.locator('.contact-routes a[href^="mailto:"]').is_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
    results.append({'no_javascript_mobile':'pass'})
    c.close();browser.close()
server.shutdown()
(out/'results.json').write_text(json.dumps(results,indent=2))
print(json.dumps(results,indent=2))
