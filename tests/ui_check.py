"""Browser test: clicks through the site on a phone-sized screen and a laptop, runs code, saves screenshots.
Usage: python3 tests/ui_check.py [base_url] [shots_dir]"""
import subprocess
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8123'
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else '/tmp/cs-shots'); OUT.mkdir(parents=True, exist_ok=True)
ROOT = Path(__file__).parent.parent
CONFIG = (Path(__file__).parent.parent / 'js/config.js').read_text().replace(
    "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/", BASE + "/tests/fakes/").replace(
    "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0/", BASE + "/tests/fakes/")
errors = []

def first_solution(key):
    """The answer of the first exercise of a lesson, read from the course files."""
    js = ("import('./js/courses/full.js').then((m) => { const l = m.COURSES.flatMap((c) => c.lessons).find((x) => x.key === process.argv[1]);"
          " process.stdout.write(l.blocks.find((b) => b.exercise).exercise.solution); })")
    return subprocess.check_output(['node', '-e', js, key], cwd=ROOT, text=True)

def setup(ctx):
    ctx.route('**/js/config.js', lambda r: r.fulfill(body=CONFIG, content_type='text/javascript'))

def watch(page, tag):
    page.on('pageerror', lambda e: errors.append(f'{tag} pageerror: {e}'))
    page.on('console', lambda m: m.type == 'error' and 'favicon' not in m.text and errors.append(f'{tag} console: {m.text}'))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    # ---- phone
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    setup(ctx)
    page = ctx.new_page(); watch(page, 'phone')
    page.goto(BASE + '/#/'); page.wait_for_selector('.hero .ed'); page.wait_for_timeout(700)
    page.screenshot(path=str(OUT / 'm1-home.png'))
    page.screenshot(path=str(OUT / 'm1-home-full.png'), full_page=True)
    page.click('.hero .btn.run'); page.wait_for_selector('.hero .term-body', timeout=15000); page.wait_for_timeout(400)
    print('hero output:', page.inner_text('.hero .term-body')[:80].replace('\n', ' | '))
    page.screenshot(path=str(OUT / 'm2-home-ran.png'))
    page.goto(BASE + '/#/c/python'); page.wait_for_selector('.lesson-list'); page.wait_for_timeout(600)
    page.screenshot(path=str(OUT / 'm3-course.png'))
    page.goto(BASE + '/#/c/python/variables'); page.wait_for_selector('.lesson .ed'); page.wait_for_timeout(600)
    page.screenshot(path=str(OUT / 'm4-lesson.png'))
    # exercise: type solution, check
    ex = page.locator('.exercise').first
    ex.locator('.ed-ta').fill(first_solution('python/variables'))
    ex.locator('.btn.check').click(); ex.locator('.verdict').wait_for(timeout=15000)
    print('verdict:', ex.locator('.verdict').inner_text())
    page.wait_for_timeout(300)
    ex.screenshot(path=str(OUT / 'm5-exercise.png'))
    page.click('.done-btn'); page.wait_for_timeout(900)
    print('after done ->', page.url.split('#')[1])
    page.goto(BASE + '/#/c/python/turtle-graphics'); page.wait_for_selector('.lesson .ed')
    page.locator('.lesson .btn.run').nth(1).click(); page.wait_for_selector('.turtle-stage', timeout=15000); page.wait_for_timeout(2800)
    page.locator('.lesson .ed').nth(1).screenshot(path=str(OUT / 'm6-turtle.png'))
    page.goto(BASE + '/#/practice/sql'); page.wait_for_selector('.ed')
    page.click('.ed .btn.run'); page.wait_for_selector('.sql-result', timeout=15000)
    page.screenshot(path=str(OUT / 'm7-sql.png'))
    page.goto(BASE + '/#/practice/html'); page.wait_for_selector('.ed'); page.click('.ed .btn.run'); page.wait_for_selector('.preview-frame'); page.wait_for_timeout(500)
    page.screenshot(path=str(OUT / 'm8-html.png'))
    page.goto(BASE + '/#/practice/js'); page.wait_for_selector('.ed'); page.click('.ed .btn.run'); page.wait_for_selector('.term-body span', timeout=8000)
    print('js console:', page.inner_text('.term-body').replace('\n', ' | '))
    page.goto(BASE + '/#/progress'); page.wait_for_selector('.rings-card'); page.wait_for_timeout(1500)
    page.screenshot(path=str(OUT / 'm9-progress.png'), full_page=True)
    page.click('#chatFab'); page.wait_for_selector('.chat.open'); page.wait_for_timeout(300)
    page.screenshot(path=str(OUT / 'm10-chat.png'))
    page.keyboard.press('Escape')
    page.click('#langBtn'); page.click('#themeBtn'); page.goto(BASE + '/#/'); page.wait_for_selector('.hero .ed'); page.wait_for_timeout(300)
    page.screenshot(path=str(OUT / 'm11-home-dark-hi.png'))
    page.goto(BASE + '/#/c/python/if-else'); page.wait_for_selector('.lesson .ed'); page.wait_for_timeout(200)
    page.screenshot(path=str(OUT / 'm12-lesson-dark.png'))
    page.click('#langBtn'); page.click('#themeBtn')
    page.goto(BASE + '/#/c/sql/joins'); page.wait_for_selector('.lesson .ed'); page.locator('.lesson .btn.run').first.click(); page.wait_for_selector('.sql-result', timeout=15000); page.wait_for_timeout(300)
    page.screenshot(path=str(OUT / 'm13-sql-lesson.png'))
    page.goto(BASE + '/#/c/css/flexbox'); page.wait_for_selector('.lesson .ed'); page.locator('.lesson .btn.run').first.click(); page.wait_for_selector('.preview-frame'); page.wait_for_timeout(600)
    page.locator('.lesson .ed').first.screenshot(path=str(OUT / 'm14-css.png'))
    page.goto(BASE + '/#/learn'); page.wait_for_selector('.track'); page.fill('.search input', 'loop'); page.wait_for_timeout(200)
    page.screenshot(path=str(OUT / 'm15-search.png'))
    # ---- laptop
    ctx2 = b.new_context(viewport={'width': 1366, 'height': 860})
    setup(ctx2)
    pg = ctx2.new_page(); watch(pg, 'laptop')
    pg.goto(BASE + '/#/'); pg.wait_for_selector('.hero .ed'); pg.wait_for_timeout(300)
    pg.screenshot(path=str(OUT / 'd1-home.png'))
    pg.goto(BASE + '/#/c/python/lists'); pg.wait_for_selector('.lesson .ed'); pg.locator('.lesson .btn.run').first.click(); pg.wait_for_selector('.term-body', timeout=15000); pg.wait_for_timeout(300)
    pg.screenshot(path=str(OUT / 'd2-lesson.png'))
    b.close()
print('errors:', errors or 'none')
