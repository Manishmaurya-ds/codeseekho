"""Test server: serves the site and answers /__py and /__sql so browser tests can run real Python and SQLite
in place of Pyodide and sql.js (this test machine has no internet). Usage: python3 tests/devserver.py 8123"""
import contextlib, http.server, io, json, os, sqlite3, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'js', 'runners'))
import cs_runtime  # noqa: E402
import tempfile  # noqa: E402

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a):
        pass
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        if self.path == '/__py':
            buf = io.StringIO()
            with contextlib.redirect_stdout(buf):
                r = cs_runtime.run(body['code'], body.get('stdin') or '', body.get('test'))
            out = {'stdout': buf.getvalue(), 'result': r}
        else:
            db = sqlite3.connect(':memory:', isolation_level=None)  # autocommit, like sql.js
            res, err, changed = [], None, 0
            try:
                for stmt in body.get('pre', []):
                    db.executescript(stmt)
                before = db.total_changes
                cur = db.cursor()
                for part in [p for p in split_sql(body['sql'])]:
                    cur.execute(part)
                    if cur.description:
                        res.append({'columns': [d[0] for d in cur.description], 'values': [list(r) for r in cur.fetchall()]})
                changed = db.total_changes - before
            except Exception as e:  # noqa: BLE001
                err = str(e)
            out = {'results': res, 'error': err, 'changed': changed}
        data = json.dumps(out).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

def split_sql(sql):
    parts, cur = [], ''
    for ch in sql:
        cur += ch
        if ch == ';' and sqlite3.complete_statement(cur):
            parts.append(cur); cur = ''
    if cur.strip() and not cur.strip().startswith('--'):
        parts.append(cur)
    return [p for p in parts if p.strip()]

if __name__ == '__main__':
    os.chdir(tempfile.mkdtemp(prefix='cs-dev-'))  # examples that write files must not litter the project
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8123
    http.server.ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
