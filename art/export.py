import sys,glob,os
from playwright.sync_api import sync_playwright
ids=[l.split('|')[0] for l in open('/tmp/catalog/titles.txt')]
ren={'ghosts':'ghosts'}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--disable-background-networking','--disable-component-update','--disable-sync'])
    pg=b.new_page(viewport={'width':1280,'height':720}); os.makedirs('final',exist_ok=True)
    for n in ids:
        pg.goto(f'file:///tmp/tiles/html/{n}.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250)
        pg.screenshot(path=f'final/{n}.jpg',type='jpeg',quality=88)
        ok=pg.evaluate("()=>{const g=[...document.querySelectorAll('svg > g')].pop();const t=g.querySelectorAll('text').length;g.style.display='none';return t}")
        pg.screenshot(path=f'final/{n}-bg.jpg',type='jpeg',quality=82)
        if ok<3 and ok!=3: print(n,'title nodes',ok)
    b.close()
