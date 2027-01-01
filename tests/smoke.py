"""Run with python tests/smoke.py after installing Playwright and Chromium."""
import json
import os
import shutil
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def controls(page, url):
    page.goto(url + '#learn')
    page.click('.chapterPicker')
    page.click('#roads a:last-child')
    assert page.url.endswith('#ethics')
    page.reload()
    assert page.locator('.chapter').inner_text().lower() == 'chapter 3'
    page.click('.lessonSearch')
    page.fill('#lessonFinder input', 'Turing')
    page.press('#lessonFinder input', 'Enter')
    page.wait_for_selector('dialog[open] .lockMark')
    page.click('dialog .primary')
    page.keyboard.press('ArrowRight')
    assert page.locator('.slidePosition').inner_text() == 'Slide 2 of 4'
    page.keyboard.press('ArrowLeft')
    page.evaluate("while($('.advance'))$('.advance').click()")
    page.keyboard.press(str(page.evaluate("attempt.options.findIndex(x=>x.correct)+1")))
    page.click('nav [data-icon=clockfire]')
    assert '10/30' in page.locator('#quests').inner_text()
    page.click('.quest')
    page.click('#destination button')
    page.click('.resumePanel .primary')
    choices = page.locator('.answerGrid').inner_text()
    page.click('#destination button[onclick^="slide"]')
    page.click('.returnQuiz')
    assert page.locator('.answerGrid').inner_text() == choices
    page.reload()
    page.click('.resumePanel .primary')
    assert page.locator('.answerGrid').inner_text() == choices
    page.evaluate("""()=>{
      for(let i=1;i<5;i++){
        const wrong=attempt.options.findIndex(x=>!x.correct)
        document.querySelectorAll('.answerGrid button')[wrong].click()
        if(i<4) $('.resultActions button').click()
      }
    }""")
    assert page.locator('.retry').count() and page.evaluate('pending()') == 0
    page.click('.resultActions .primary')
    assert page.evaluate('attempt.n') == 1
    page.click('nav [data-icon=book]')
    page.click('.tools .avatar')
    page.click('.profileSettings')
    page.click('[onclick="toggleSound(true)"]')
    page.click('[onclick="toggleMotion()"]')
    page.click('dialog .close')
    page.click('#moreButton')
    page.click('#moreMenu [data-icon=shop]')
    page.click('[data-item=ocean] button')
    page.click('[data-item=ocean] button')
    assert page.evaluate("state.coins===70 && state.equipped.theme==='ocean'")
    page.click('.tabs button:last-child')
    page.click('[data-item=fox] button')
    page.click('[data-item=fox] button')
    page.reload()
    assert page.evaluate("state.coins===30 && state.equipped.avatar==='fox' && !state.sound && state.still")
    for name in ['practice', 'leaderboard', 'streak', 'events', 'paperwork', 'daily-quests', 'course-progress']:
        page.goto(url+'#'+name)
        page.wait_for_function("name=>activity?.slug===name && document.body.dataset.page==='study' || document.body.dataset.page===name", arg=name)
        assert page.locator('#destination').inner_text().strip(), name
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), name
    page.goto(url+'#learn')
    page.wait_for_selector('.lessonTrack')
    # Leave a lesson and two practice rounds unfinished, then check all three.
    page.evaluate("""()=>{
      state.done=course.slice(); render()
      for (const c of [0,1]){
        beginPractice(c)
        $('.answerGrid button').click()
        practice()
      }
    }""")
    assert page.locator('.practiceGo').all_inner_texts().count('Resume') == 2
    page.reload()
    page.click('.practiceRow[data-chapter="0"]')
    assert page.evaluate('attempt.c===0 && attempt.answered===1')
    page.goto(url+'#level-1')
    page.wait_for_selector('.resumePanel')
    assert page.evaluate('attempt.id===0 && attempt.n===1')


def games(page, url):
    page.goto(url + '#learn')
    page.evaluate("state.done=course.slice(); state.sound=false; render()")
    for chapter in range(3):
        page.evaluate('c=>go(c)', chapter)
        game = page.locator('.gameNode').nth(chapter)
        game.scroll_into_view_if_needed()
        stop = page.evaluate('track.scrollLeft/pitch')
        game.click()
        page.wait_for_selector('#flyGame iframe')
        frame = page.locator('iframe').element_handle().content_frame()
        if chapter == 0:
            frame.locator('#maps button').first.click()
            frame.click('#askBtn')
            frame.evaluate("document.querySelectorAll('#answers button')[current.options.indexOf(current.answer)].click()")
            assert frame.evaluate('S.energy===100')
            frame.click('#nextQ')
            frame.click('#closeQuiz')
            page.keyboard.press('Escape')
            frame.click('#resumeBtn')
            # Replay complete runs, then test every checkpoint and respawn in isolation.
            assert frame.evaluate((ROOT/'tests/climb.js').read_text(),
                                  json.loads((ROOT/'tests/climb-inputs.json').read_text()))
            frame.click('#nextBtn')
            for i in range(3):
                assert frame.evaluate("""()=>{
                  for(const [index,[x,y]] of level.checkpoint.entries()){
                    S.x=x*T; S.y=y*T-PH; update()
                    if(S.cp!==index)return false
                    S.y=level.h*T+1; update()
                    if(S.cp!==index || S.y!==y*T-PH)return false
                  }
                  S.x=level.goal[0]*T; S.y=level.goal[1]*T-PH; update()
                  return screen==='win' && S.won
                }""")
                if i < 2:
                    frame.click('#nextBtn')
            frame.click('#homeBtn')
            assert frame.locator('#maps [aria-disabled=true]').count() == 0
        elif chapter == 1:
            frame.wait_for_selector('canvas')
            frame.click('canvas')
            assert frame.evaluate("volume===0 && !audio && mode==='playing'")
            page.keyboard.press('p')
            assert frame.evaluate("mode==='paused'")
            frame.evaluate("""()=>{
              pause()
              for(let i=0;i<400&&mode==='playing';i++){
                if(y>400&&v>0)act()
                advanceTime(10)
              }
            }""")
            frame.wait_for_selector('dialog[open]')
            frame.evaluate("[...choices.children].find(x=>x.value===correct).click()")
            assert frame.evaluate('score===1 && best===1')
            frame.click('#resume')
            frame.evaluate('advanceTime(3000)')
            assert frame.evaluate("mode==='over'")
            frame.click('canvas')
            assert frame.evaluate("mode==='playing' && score===0 && best===1")
        else:
            frame.wait_for_selector('#gameHud')
            assert frame.evaluate("""chapter===3 && chapterBank.length===40 &&
                chapterBank.every(([q,a,k])=>q && new Set(a).size===4 && a['ABCD'.indexOf(k)])""")
            x,y=frame.evaluate("""()=>{
              const i='ABCD'.indexOf(chapterBank[0][2])+1
              const sign=vm.runtime.targets.find(t=>t.getName()==='Sign '+i)
              const r=vm.renderer.canvas.getBoundingClientRect()
              return [r.left+(sign.x+240)*r.width/480,r.top+(180-sign.y)*r.height/360]
            }""")
            box = page.locator('iframe').bounding_box()
            page.mouse.click(box['x'] + x, box['y'] + y)
            frame.wait_for_function("Number(document.querySelector('output').textContent)>0")
        page.click('#flyGame a')
        page.wait_for_selector('.lessonTrack')
        assert abs(page.evaluate('track.scrollLeft/pitch')-stop)<.1


def run(browser, url):
    errors = []
    for name, width, height in [('controls',375,740), ('games',1280,800), ('course',390,844)]:
        page = browser.new_page(viewport={'width':width,'height':height}, has_touch=width<700, reduced_motion='reduce')
        page.set_default_timeout(12000)
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        page.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
        if name == 'controls':
            controls(page, url)
        elif name == 'games':
            games(page, url)
        else:
            page.goto(url + '#learn')
            page.evaluate('state.sound=false')
            print(page.evaluate((ROOT/'tests/course.js').read_text()))
            page.goto(url + '#course-progress')
            page.reload()
            assert page.evaluate("state.total===6240 && state.done.length===27")
        assert not errors, errors
        page.close()
        print(name, 'passed', flush=True)


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=ROOT)) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),
                                     args=['--enable-unsafe-swiftshader'])
        try:
            run(browser, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()
