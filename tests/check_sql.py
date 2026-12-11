"""Runs every SQL example on the practice database and checks every exercise solution against its expected query."""
import json, re, sqlite3, subprocess, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from devserver import split_sql

seed = re.search(r'export const SEED = `(.*?)`;', open('js/runners/sql-seed.js').read(), re.S).group(1)

def run(sql):
    db = sqlite3.connect(':memory:', isolation_level=None); db.executescript(seed)  # autocommit, like sql.js
    last = None
    for part in split_sql(sql):
        cur = db.execute(part)
        if cur.description:
            last = [list(r) for r in cur.fetchall()]
    return last

blocks = [b for b in json.loads(subprocess.check_output(['node', 'tests/dump_courses.mjs'])) if b['lang'] == 'sql']
fails = 0
for b in blocks:
    where = f"{b['course']}/{b['lesson']}#{b['i']} {b['kind']}"
    try:
        got = run(b['code'])
    except Exception as e:
        fails += 1; print('FAILED', where, e); continue
    if b['kind'] == 'sqlquiz':
        ok = got is not None and (len(got) == int(b['expect']) if b['mode'] == 'rows' else (len(got) > 0 and str(got[0][0]) == b['expect']))
        if not ok:
            fails += 1; print('QUIZ ANSWER WRONG', where, got, b['expect'])
        continue
    if b['kind'] == 'example':
        if got is None and 'SELECT' in b['code'].upper():
            fails += 1; print('NO RESULT', where)
        continue
    want = run(b['expect'])
    any_order = not re.search(r'order\s+by', b['expect'], re.I)
    norm = (lambda r: sorted(map(json.dumps, r)) if any_order else list(map(json.dumps, r)))
    if want is None or norm(got) != norm(want):
        fails += 1; print('EXERCISE MISMATCH', where, got, want)
    try:
        st = run(b['starter']) if b['starter'].strip() else None
    except Exception:
        st = None
    if st is not None and norm(st) == norm(want):
        fails += 1; print('STARTER PASSES', where)
print(f'{len(blocks)} sql blocks checked, {fails} problems')
sys.exit(1 if fails else 0)
