from lxml import html, etree
from pathlib import Path
import json, re, re as regex
from PIL import Image
root=Path(__file__).resolve().parent/'site'
h=html.fromstring((root/'index.html').read_text())
assert h.xpath('count(//h1)')==1
ids=h.xpath('//*[@id]/@id')
assert len(ids)==len(set(ids))
assert all(x[1:] in ids for x in h.xpath('//a[starts-with(@href,"#")]/@href'))
assert all(x in ids for x in h.xpath('//label/@for'))
assert all(x in ids for x in h.xpath('//*[@aria-controls]/@aria-controls'))
assert h.xpath('//link[@rel="canonical"]/@href')==['https://keystone.plotarmour.in/']
assert all((root/x).exists() for x in h.xpath('//link[starts-with(@href,"./")]/@href|//script[starts-with(@src,"./")]/@src'))
for x in regex.findall(r'url\("\./([^"]+)"\)',(root/'styles.css').read_text()): assert (root/x).exists(),x
for fp in root.rglob('*.woff'): assert fp.read_bytes()[:4]==b'wOFF'
js=(root/'app.js').read_text()
assert not any(s in js for s in ['localStorage','sessionStorage', 'XMLHttpRequest', 'sendBeacon','window.open'])
assert h.xpath('//form[@id="brief-form"]//button[@type="submit"]')
assert h.xpath('//noscript')
assert js.count('fetch(')==1 and '/rest/v1/contact_submissions' in js
assert h.xpath('//form[@id="brief-form"]//input[@id="consent"][@required]')
assert "connect-src 'self' https://" in (root/'vercel.json').read_text()
assert len(h.xpath('//section[@id="practice"]//article'))==6
assert all((root/x).exists() for x in h.xpath('//img[starts-with(@src,"./")]/@src'))
assert 'workforce. engineered.' not in (root/'index.html').read_text().lower()
assert h.xpath('//header//img[@class="brand-icon"]/@src')==['./assets/mark.svg']
assert h.xpath('//header//img[@class="brand-name"]/@src')==['./assets/wordmark-navy.png']
for c in ['#0A1B2E','#1565FF','#4DA3FF','#00C49A','#6B7280','#F2F4F7']: assert c in (root/'styles.css').read_text()
assert 'font-family:Satoshi' in (root/'styles.css').read_text()
assert 'font-family:Inter' in (root/'styles.css').read_text()
for svg in ['mark.svg','mark-reverse.svg','icon.svg']: etree.parse(str(root/'assets'/svg))
for logo in ['wordmark-navy.png','wordmark-white.png']: assert Image.open(root/'assets'/logo).mode=='RGBA'
assert len(h.xpath('//section[@id="industries"]//details'))==5
assert len(h.xpath('//a[@data-focus]'))==7
options=[x.strip() for x in h.xpath('//select[@id="focus"]/option/text()')]
assert all(x in options for x in h.xpath('//a/@data-focus'))
assert "form-action 'none'" in (root/'_headers').read_text()
v=json.loads((root/'vercel.json').read_text())
assert v['outputDirectory']=='.'
m=json.loads((root/'manifest.webmanifest').read_text())
for x in m['icons']:
 p=root/x['src'].lstrip('/')
 assert p.exists()
 assert Image.open(p).size==tuple(map(int,x['sizes'].split('x')))
assert Image.open(root/'assets/social-card.png').size==(1200,630)
assert m['scope']=='/' and m['start_url']=='/'
etree.parse(str(root/'sitemap.xml'))
assert (root/'robots.txt').read_text().count('https://keystone.plotarmour.in/sitemap.xml')==1
print('PASS static markup: 1 H1, unique IDs, anchors, field labels/aria-controls, assets/fonts, contact scope mapping, one enquiry endpoint, consent field, no storage APIs, manifest 192/512 icons, crawler metadata and CSP.')
