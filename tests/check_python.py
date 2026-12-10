"""Runs every Python example and checks every exercise solution with the same runtime the browser uses."""
import contextlib, io, json, os, subprocess, sys
sys.path.insert(0, os.path.abspath('js/runners'))
import cs_runtime
import tempfile

def norm(s):
    return '\n'.join(l.rstrip() for l in s.replace('\r', '').split('\n')).rstrip('\n')

blocks = [b for b in json.loads(subprocess.check_output(['node', 'tests/dump_courses.mjs'])) if b['lang'] == 'python']
# Run inside a throw-away folder so examples that write files don't litter the project
os.chdir(tempfile.mkdtemp(prefix='cs-py-'))
if os.environ.get('ONLY'):
    keys = os.environ['ONLY'].split(',')
    blocks = [b for b in blocks if any(b['course'] == k or f"{b['course']}/{b['lesson']}" == k for k in keys)]
fails = 0
for b in blocks:
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        r = cs_runtime.run(b['code'], b['stdin'], b.get('test'))
    where = f"{b['course']}/{b['lesson']}#{b['i']} {b['kind']}"
    if b['kind'] == 'example':
        if not r['ok'] and 'int(age)' not in b['code']:  # the errors lesson shows an error on purpose
            fails += 1; print('EXAMPLE FAILED', where, r['error'])
        continue
    ok = r['ok']
    if b.get('expect') is not None:
        ok = ok and norm(buf.getvalue()) == norm(b['expect'])
    elif b.get('test'):
        ok = ok and r['test_ok']
    # the starter code alone must NOT pass
    buf2 = io.StringIO()
    with contextlib.redirect_stdout(buf2):
        r2 = cs_runtime.run(b['starter'], b['stdin'], b.get('test'))
    starter_passes = r2['ok'] and ((b.get('expect') is not None and norm(buf2.getvalue()) == norm(b['expect'])) or (b.get('expect') is None and b.get('test') and r2['test_ok']))
    if not ok or starter_passes:
        fails += 1
        print('EXERCISE PROBLEM', where, 'solution ok' if ok else f"solution fails: out={buf.getvalue()!r} err={r['error']} test={r['test_error']}", '| starter passes!' if starter_passes else '')
print(f'{len(blocks)} python blocks checked, {fails} problems')
sys.exit(1 if fails else 0)
