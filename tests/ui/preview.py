from pathlib import Path
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as driver:
    browser=driver.chromium.launch(executable_path='/usr/bin/chromium')
    page=browser.new_page(viewport={'width':1280,'height':820})
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.set_content(Path('apps/desktop/code-spectre.html').read_text())
    page.wait_for_selector('.entry',timeout=3000)
    page.screenshot(path='/tmp/desktop.png')
    page.click('#newCase')
    page.fill('#name','Review')
    page.click('#ok')
    page.wait_for_function("document.querySelector('#crumb').textContent === 'Review'")
    assert page.locator('.entry').count()==0
    page.set_input_files('#picker',{'name':'safe.txt','mimeType':'text/plain','buffer':b'<b>Hi</b>'+b'A'*5000})
    page.fill('.search input','absent')
    assert not page.locator('.entry').count()
    page.fill('.search input','safe')
    page.click('.entry')
    page.wait_for_selector('pre:not(:empty)')
    assert '3c 62 3e' in page.inner_text('pre')
    page.click('aside [data-page="Text viewer"]')
    page.wait_for_selector('pre:not(:empty)')
    assert len(page.text_content('pre'))==4096 and not page.locator('pre b').count()
    page.click('[data-page="Reports"]')
    with page.expect_download() as saved:
        page.click('#detail button')
    data=json.loads(saved.value.path().read_text())
    assert data['files'][0]['bytes']==5009
    page.set_viewport_size({'width':390,'height':830})
    page.click('[data-page="Cases"]')
    page.click('[data-case="0"]')
    assert page.evaluate('document.body.scrollWidth<=390')
    page.click('[data-page="Features"]')
    assert page.locator("details").count()==9
    page.locator("summary").last.click()
    assert "JSON inventory" in page.locator("details").last.inner_text()
    assert page.evaluate("document.body.scrollWidth<=390")
    assert not errors,errors
    print('Preview checks passed')
    browser.close()
