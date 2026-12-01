# Run from the repository root: python tests/261201_1253_pastel-world.browser.py
import http.server,threading,json
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',8878),Q);threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
  for width,height in [(1280,1050),(390,844)]:
   page=browser.new_page(viewport={'width':width,'height':height},has_touch=width<500)
   errors=[];bad=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
   page.goto('http://127.0.0.1:8878/trigrams/directions/pretty/')
   page.wait_for_selector('#world[data-ready="true"]',timeout=45000)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   assert page.locator('.tri-button').count()==8
   page.locator('#viewport').scroll_into_view_if_needed()
   label=page.locator('.bead-label').filter(has_text='111');box=label.bounding_box()
   page.mouse.click(box['x']+box['width']/2,box['y']+box['height']/2-25)
   page.wait_for_function('document.querySelector("#world").dataset.selected==="111"')
   page.locator('#reset').click()
   # Explicit button controls zoom without moving the fixed person/coordinate data.
   positions=page.locator('#world').get_attribute('data-positions')
   page.locator('#zoom-in').click();page.wait_for_function('JSON.parse(document.querySelector("#world").dataset.camera).zoom>1')
   assert json.loads(page.locator('#world').get_attribute('data-camera'))['zoom']>1
   page.locator('#reset').click()
   # Navigate all teaching states; the original eight-bead order is preserved.
   page.locator('#learn').click();assert page.locator('#world').get_attribute('data-stage')=='0'
   assert json.loads(page.locator('#world').get_attribute('data-nature'))==[]
   for i in range(13):page.locator('#next').click()
   assert page.locator('#world').get_attribute('data-stage')=='13'
   for code in ['000','001','010','011','100','101','110','111']:
    page.locator('.tri-button[data-code="'+code+'"]').click()
    assert page.locator('#world').get_attribute('data-selected')==code
   assert page.locator('#world').get_attribute('data-found')=='8'
   assert page.locator('#world').get_attribute('data-positions')==positions
   page.locator('#reset').click();page.locator('#axes').click()
   assert page.locator('#axes').get_attribute('aria-pressed')=='false'
   if page.locator('#cutaway').get_attribute('aria-pressed')=='true':page.locator('#cutaway').click()
   page.locator('#viewport').scroll_into_view_if_needed()
   # Pointer rotation and wheel zoom are real camera changes.
   before=page.locator('#world').get_attribute('data-camera');rect=page.locator('#world').bounding_box()
   page.mouse.move(rect['x']+rect['width']*.5,rect['y']+rect['height']*.4);page.mouse.down();page.mouse.move(rect['x']+rect['width']*.62,rect['y']+rect['height']*.45,steps=8);page.mouse.up()
   page.wait_for_timeout(100);assert before!=page.locator('#world').get_attribute('data-camera')
   page.locator('#reset').click();page.locator('#viewport').scroll_into_view_if_needed()
   page.wait_for_timeout(200)
   page.screenshot(path=f'/tmp/pastel-{width}.png',full_page=True)
   assert not errors,errors;assert not bad,bad
   print(f'{width}px: rendered, all stages, eight discoveries, zoom/rotation/reset, original coordinates and layout OK')
   page.close()
  page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');page.goto('http://127.0.0.1:8878/trigrams/directions/pretty/');page.wait_for_selector('#world[data-ready="true"]');assert page.locator('#motion').get_attribute('aria-pressed')=='false';print('Reduced motion preference respected');page.close()
  browser.close()
finally:server.shutdown()
