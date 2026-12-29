"""Runs every HTML, CSS and JavaScript block in a real browser with the site's own runner and checks exercises."""
import json, os, subprocess, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8123'
blocks = [b for b in json.loads(subprocess.check_output(['node', 'tests/dump_courses.mjs'])) if b['lang'] in ('html', 'css', 'js', 'ts', 'jsx')]
# ONLY=css or ONLY=css/backgrounds,js/promises checks a subset
if os.environ.get('ONLY'):
    keys = os.environ['ONLY'].split(',')
    blocks = [b for b in blocks if any(b['course'] == k or f"{b['course']}/{b['lesson']}" == k for k in keys)]
JS = """async (b) => {
  const { runWeb } = await import('/js/runners/web.js');
  const norm = (s) => String(s ?? '').split('\\n').map((l) => l.replace(/\\s+$/, '')).join('\\n').replace(/\\n+$/, '');
  const go = async (code) => {
    const host = document.createElement('div'); document.body.append(host);
    const showFrame = !/^(js|ts)$/.test(b.lang) || !!b.html;
    const r = await runWeb({ lang: b.lang, code, html: b.html, test: b.kind === 'exercise' ? b.test : null, types: b.kind === 'exercise' ? b.types : undefined, showFrame, host, settle: b.kind === 'exercise' && b.expect != null && /^(js|ts|jsx)$/.test(b.lang) ? 350 : 0 });
    host.remove();
    const errs = r.logs.filter((l) => l.level === 'error' && !l.text.startsWith('Assertion failed')).map((l) => l.text);
    let pass = null;
    if (b.kind === 'exercise') pass = b.expect != null ? norm(r.logs.filter((l) => l.level !== 'error').map((l) => l.text).join('\\n')) === norm(b.expect) : !!r.testOk;
    return { errs, pass, logs: r.logs.map((l) => l.text), testErr: r.testErr || r.testSay, say: r.testSay };
  };
  const sol = await go(b.code);
  const starter = b.kind === 'exercise' ? await go(b.starter) : null;
  return { sol, starter };
}"""
fails = 0
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--disable-features=IsolateSandboxedIframes'])
    page = br.new_page()
    # Libraries that lessons load from the internet: CDN=/folder/with/node_modules serves them from the disk
    if os.environ.get('CDN'):
        import re
        def local(route):
            m = re.match(r'https://cdn\.jsdelivr\.net/npm/((?:@[^/]+/)?[^@/]+)@[^/]+/(.+)', route.request.url)
            f = m and os.path.join(os.environ['CDN'], 'node_modules', m[1], m[2])
            route.fulfill(path=f, headers={'Access-Control-Allow-Origin': '*', 'Content-Type': 'text/css' if f.endswith('.css') else 'text/javascript'}) if f and os.path.exists(f) else route.abort()
        page.context.route('https://cdn.jsdelivr.net/**', local)
    page.goto(BASE + '/tests/fakes/blank.html')
    N = int(os.environ.get('TABS', '8'))  # pages checked at the same time
    html = [b for b in blocks if b['lang'] in ('html', 'css')]; rest = [b for b in blocks if b['lang'] not in ('html', 'css')]
    groups = [html[i:i + N] for i in range(0, len(html), N)] + [[b] for b in rest]
    ALL = '(list) => Promise.all(list.map(' + JS + '))'
    for g in groups:
        for b, r in zip(g, page.evaluate(ALL, g)):
            where = f"{b['course']}/{b['lesson']}#{b['i']} {b['kind']}"
            if r['sol']['errs']:
                fails += 1; print('ERRORS', where, r['sol']['errs'])
            if b['kind'] == 'exercise':
                if not r['sol']['pass']:
                    fails += 1; print('SOLUTION FAILS', where, r['sol']['logs'], r['sol']['testErr'])
                if r['starter']['pass']:
                    fails += 1; print('STARTER PASSES', where)
                if os.environ.get('SAY'):
                    print(where, '|', r['starter']['say'])
    br.close()
print(f'{len(blocks)} web blocks checked, {fails} problems')
sys.exit(1 if fails else 0)
