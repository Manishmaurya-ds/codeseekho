"""Runs every HTML, CSS and JavaScript block in a real browser with the site's own runner and checks exercises."""
import json, os, subprocess, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8123'
blocks = [b for b in json.loads(subprocess.check_output(['node', 'tests/dump_courses.mjs'])) if b['lang'] in ('html', 'css', 'js')]
# ONLY=css or ONLY=css/backgrounds,js/promises checks a subset
if os.environ.get('ONLY'):
    keys = os.environ['ONLY'].split(',')
    blocks = [b for b in blocks if any(b['course'] == k or f"{b['course']}/{b['lesson']}" == k for k in keys)]
JS = """async (b) => {
  const { runWeb } = await import('/js/runners/web.js');
  const norm = (s) => String(s ?? '').split('\\n').map((l) => l.replace(/\\s+$/, '')).join('\\n').replace(/\\n+$/, '');
  const go = async (code) => {
    const host = document.createElement('div'); document.body.append(host);
    const showFrame = b.lang !== 'js' || !!b.html;
    const r = await runWeb({ lang: b.lang, code, html: b.html, test: b.kind === 'exercise' ? b.test : null, showFrame, host, settle: b.kind === 'exercise' ? 350 : 0 });
    host.remove();
    const errs = r.logs.filter((l) => l.level === 'error' && !l.text.startsWith('Assertion failed')).map((l) => l.text);
    let pass = null;
    if (b.kind === 'exercise') pass = b.expect != null ? norm(r.logs.filter((l) => l.level !== 'error').map((l) => l.text).join('\\n')) === norm(b.expect) : !!r.testOk;
    return { errs, pass, logs: r.logs.map((l) => l.text), testErr: r.testErr };
  };
  const sol = await go(b.code);
  const starter = b.kind === 'exercise' ? await go(b.starter) : null;
  return { sol, starter };
}"""
fails = 0
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = br.new_page()
    page.goto(BASE + '/tests/fakes/blank.html')
    for b in blocks:
        where = f"{b['course']}/{b['lesson']}#{b['i']} {b['kind']}"
        r = page.evaluate(JS, b)
        if r['sol']['errs']:
            fails += 1; print('ERRORS', where, r['sol']['errs'])
        if b['kind'] == 'exercise':
            if not r['sol']['pass']:
                fails += 1; print('SOLUTION FAILS', where, r['sol']['logs'], r['sol']['testErr'])
            if r['starter']['pass']:
                fails += 1; print('STARTER PASSES', where)
    br.close()
print(f'{len(blocks)} web blocks checked, {fails} problems')
sys.exit(1 if fails else 0)
