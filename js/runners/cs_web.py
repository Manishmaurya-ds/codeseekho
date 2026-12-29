"""Web apps in the browser: Flask, FastAPI, Django, plain WSGI or ASGI and http.server without a real network.

app.run() (or uvicorn.run, serve_forever, runserver) does not wait for visitors here. It hands the app to the page,
which shows it in a small browser window: every click and every form becomes a request to the app.
"""
import base64
import html
import importlib.util
import io
import json
import re
import sys
import time
import types
from http import HTTPStatus
from http.cookies import SimpleCookie
from urllib.parse import unquote, urlencode, urlsplit

_now = {"app": None, "kind": None, "port": 5000, "cookies": {}, "main": None}


class _Server:
    """What make_server() returns."""

    def __init__(self, app, port):
        self.app, self.server_port = app, port

    def serve_forever(self, *a):
        _serve(self.app, self.server_port, "wsgiref")

    handle_request = serve_forever

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        pass

    def shutdown(self):
        pass

    server_close = shutdown


def _serve(app, port, name):
    _now.update(app=app, kind=name, port=int(port), cookies={}, main=sys.modules["__main__"])


def found(ns):
    """Did the program start a server? Then the page shows it."""
    return None if _now["app"] is None else {"kind": "web", "name": _now["kind"], "port": _now["port"]}


def fresh():
    """Before every program: no app is running, and the ways to start a server lead here."""
    _now.update(app=None, kind=None, port=5000, cookies={}, main=None)
    uv = types.ModuleType("uvicorn")

    def run(app, *args, host="127.0.0.1", port=8000, **kw):
        if isinstance(app, str):  # "main:app"
            app = getattr(sys.modules["__main__"], app.split(":")[-1])
        _serve(app, port, "Uvicorn")

    uv.run = run
    uv.Config = lambda app, **kw: types.SimpleNamespace(app=app, **kw)
    uv.Server = lambda config: types.SimpleNamespace(run=lambda: run(config.app))
    sys.modules["uvicorn"] = uv
    import http.server as hs
    import wsgiref.simple_server as simple

    simple.make_server = lambda host, port, app, *a, **k: _Server(app, port)
    for cls in (hs.HTTPServer, hs.ThreadingHTTPServer):
        cls.__init__ = lambda self, address, handler, bind_and_activate=True: self.__dict__.update(server_address=address, RequestHandlerClass=handler, server_name=address[0], server_port=address[1])
        cls.serve_forever = lambda self, poll_interval=0.5: _serve(self, self.server_port, "http.server")
        cls.handle_request = cls.serve_forever
        cls.server_close = cls.shutdown = cls.server_bind = cls.server_activate = lambda self: None


class Answer:
    """What the test client gives back (like a response of httpx)."""

    def __init__(self, status, headers, content, url):
        self.status_code, self.content, self.url = status, content, url
        self.headers = {k.lower(): v for k, v in headers}
        self.text = content.decode("utf-8", "replace")
        self.ok = self.is_success = 200 <= status < 300
        self.is_error = status >= 400
        self.reason_phrase = HTTPStatus(status).phrase

    def json(self):
        return json.loads(self.text)

    def raise_for_status(self):
        if self.is_error:
            raise RuntimeError(f"{self.status_code} {self.reason_phrase} for url {self.url}")
        return self

    def __repr__(self):
        return f"<Response [{self.status_code} {self.reason_phrase}]>"


class TestClient:
    """fastapi.testclient.TestClient without threads."""

    __test__ = False

    def __init__(self, app, base_url="http://testserver", raise_server_exceptions=True, follow_redirects=True, headers=None, cookies=None, **kw):
        self.app, self.headers, self.cookies, self.follow = app, dict(headers or {}), dict(cookies or {}), follow_redirects

    def request(self, method, url, params=None, json=None, data=None, content=None, headers=None, cookies=None, follow_redirects=None, files=None, auth=None):
        import json as js

        head = {"host": "testserver", "user-agent": "testclient", "accept": "*/*", **self.headers, **(headers or {})}
        body = b""
        if auth:
            head["authorization"] = "Basic " + base64.b64encode(":".join(auth).encode()).decode()
        if json is not None:
            body, head["content-type"] = js.dumps(json).encode(), "application/json"
        elif isinstance(data, dict):
            body, head["content-type"] = urlencode(data, doseq=True).encode(), "application/x-www-form-urlencoded"
        elif data or content:
            body = data or content
            body = body.encode() if isinstance(body, str) else body
        if params:
            url += ("&" if "?" in url else "?") + urlencode(params, doseq=True)
        self.cookies.update(cookies or {})
        u = urlsplit(url)
        url = (u.path or "/") + ("?" + u.query if u.query else "")
        for _ in range(20):
            status, _, out, body2 = fetch(self.app, method, url, head, body, self.cookies)
            ans = Answer(status, out, body2, "http://testserver" + url)
            if status in (301, 302, 303, 307, 308) and "location" in ans.headers and (self.follow if follow_redirects is None else follow_redirects):
                to = urlsplit(ans.headers["location"])
                url = (to.path or "/") + ("?" + to.query if to.query else "")
                if status not in (307, 308):
                    method, body = "GET", b""
                    head.pop("content-type", None)
                continue
            return ans
        raise RuntimeError("too many redirects")

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        pass


for _m in ("get", "post", "put", "patch", "delete", "options", "head"):
    setattr(TestClient, _m, lambda self, url, _m=_m, **kw: self.request(_m.upper(), url, **kw))


def patch(text):  # noqa: C901
    """The libraries themselves are only imported when the program uses them."""
    if ("fastapi" in text or "starlette" in text) and importlib.util.find_spec("starlette"):
        import anyio.to_thread
        import starlette.concurrency
        import starlette.routing  # noqa: F401

        async def at_once(func, *args, **kwargs):  # there are no threads in the browser
            for k in ("abandon_on_cancel", "cancellable", "limiter"):
                kwargs.pop(k, None)
            return func(*args, **kwargs)

        anyio.to_thread.run_sync = at_once
        if importlib.util.find_spec("fastapi"):
            import fastapi.concurrency
            import fastapi.dependencies.utils
            import fastapi.routing  # noqa: F401
        for name, mod in list(sys.modules.items()):
            if name.startswith(("starlette", "fastapi")) and hasattr(mod, "run_in_threadpool"):
                mod.run_in_threadpool = at_once
        for name in ("starlette.testclient", "fastapi.testclient"):
            mod = types.ModuleType(name)
            mod.TestClient = TestClient
            sys.modules[name] = mod
    if "flask" in text and importlib.util.find_spec("flask"):
        import flask

        flask.Flask.run = lambda self, host=None, port=None, debug=None, load_dotenv=True, **kw: _serve(self, port or 5000, "Flask")
    if "django" in text and importlib.util.find_spec("django"):
        _django_fresh()


def _django_fresh():
    """Two programs one after the other: each one brings its own settings and models."""
    import os

    os.environ["DJANGO_ALLOW_ASYNC_UNSAFE"] = "true"
    import django.apps
    import django.core.management as mg
    import django.urls.base as ub
    from django.conf import empty, settings
    from django.db import connections
    from django.urls import resolvers

    settings._wrapped = empty
    apps = django.apps.apps
    apps.app_configs.clear()
    apps.all_models.clear()
    apps._pending_operations.clear()
    apps.stored_app_configs = []
    apps.apps_ready = apps.models_ready = apps.ready = apps.loading = False
    apps.ready_event.clear()
    apps.clear_cache()
    for name in [n for n in sys.modules if n.startswith("django.contrib.")]:
        del sys.modules[name]
    for f in (resolvers._get_cached_resolver, resolvers.get_ns_resolver, resolvers._route_to_regex):
        getattr(f, "cache_clear", lambda: None)()
    ub.set_urlconf(None)
    connections.__dict__.pop("settings", None)
    connections.__init__()
    if not hasattr(mg, "_cs_real"):
        mg._cs_real = mg.execute_from_command_line

    def execute(argv=None):
        argv = argv or sys.argv
        if len(argv) > 1 and argv[1] == "runserver":
            _serve(_django_site(), 8000, "Django")
            return
        mg._cs_real(argv)

    mg.execute_from_command_line = execute


def _django_site():
    from django.conf import settings
    from django.core.wsgi import get_wsgi_application

    site = get_wsgi_application()
    if "django.contrib.staticfiles" in settings.INSTALLED_APPS:
        from django.contrib.staticfiles.handlers import StaticFilesHandler

        site = StaticFilesHandler(site)
    return site


# ---------------------------------------------------------------- one request
def _is_asgi(app):
    import inspect

    return type(app).__module__.split(".")[0] in ("fastapi", "starlette") or inspect.iscoroutinefunction(app) or inspect.iscoroutinefunction(getattr(app, "__call__", None))


def fetch(app, method, url, headers=(), body=b"", cookies=None):
    """-> (status, reason, [(header, value)], body as bytes)"""
    import http.server as hs

    u = urlsplit(url)
    head = {k.lower(): str(v) for k, v in dict(headers).items()}
    if cookies:
        head["cookie"] = "; ".join(f"{k}={v}" for k, v in cookies.items())
    head.setdefault("host", "127.0.0.1:5000")
    if body:
        head["content-length"] = str(len(body))
    if isinstance(app, hs.HTTPServer):
        status, out, content = _raw(app, method, url, head, body)
    else:
        status, out, content = (_run_asgi if _is_asgi(app) else _run_wsgi)(app, method, u, head, body)
    if cookies is not None:
        for k, v in out:
            if k.lower() == "set-cookie":
                for name, m in SimpleCookie(v).items():
                    if m["max-age"] == "0" or m.value == "" or "1970" in m["expires"]:
                        cookies.pop(name, None)
                    else:
                        cookies[name] = m.value
    try:
        reason = HTTPStatus(status).phrase
    except ValueError:
        reason = ""
    return status, reason, out, content


def _run_wsgi(app, method, u, head, body):
    env = {"REQUEST_METHOD": method, "SCRIPT_NAME": "", "PATH_INFO": unquote(u.path or "/", "latin-1"), "QUERY_STRING": u.query, "SERVER_NAME": "127.0.0.1", "SERVER_PORT": "5000",
           "SERVER_PROTOCOL": "HTTP/1.1", "REMOTE_ADDR": "127.0.0.1", "wsgi.version": (1, 0), "wsgi.url_scheme": "http", "wsgi.input": io.BytesIO(body), "wsgi.errors": sys.stderr,
           "wsgi.multithread": False, "wsgi.multiprocess": False, "wsgi.run_once": False}
    for k, v in head.items():
        k = k.upper().replace("-", "_")
        env[k if k in ("CONTENT_TYPE", "CONTENT_LENGTH") else "HTTP_" + k] = v
    got, parts = {}, []

    def start_response(status, headers, exc_info=None):
        got["status"], got["headers"] = status, list(headers)
        return parts.append

    result = app(env, start_response)
    try:
        parts.extend(result)
    finally:
        getattr(result, "close", lambda: None)()
    return int(str(got["status"]).split()[0]), got["headers"], b"".join(parts)


def _run_asgi(app, method, u, head, body):
    import asyncio

    out = {"status": 500, "headers": [], "body": b""}
    scope = {"type": "http", "asgi": {"version": "3.0", "spec_version": "2.3"}, "http_version": "1.1", "method": method, "scheme": "http", "path": unquote(u.path or "/"), "raw_path": (u.path or "/").encode(),
             "query_string": u.query.encode(), "root_path": "", "headers": [(k.encode(), v.encode()) for k, v in head.items()], "client": ("127.0.0.1", 50000), "server": ("127.0.0.1", 8000), "state": {}}
    sent = False

    async def receive():
        nonlocal sent
        if sent:
            return {"type": "http.disconnect"}
        sent = True
        return {"type": "http.request", "body": body, "more_body": False}

    async def send(m):
        if m["type"] == "http.response.start":
            out["status"], out["headers"] = m["status"], [(k.decode(), v.decode()) for k, v in m.get("headers", [])]
        elif m["type"] == "http.response.body":
            out["body"] += bytes(m.get("body", b""))

    async def go():
        await app(scope, receive, send)

    asyncio.run(go())
    return out["status"], out["headers"], out["body"]


class _Socket:
    def __init__(self, data):
        self.inp, self.out = io.BytesIO(data), io.BytesIO()

    def makefile(self, mode, *a, **k):
        return self.inp if "r" in mode else self.out

    def sendall(self, data):
        self.out.write(data)

    def settimeout(self, t):
        pass

    def setsockopt(self, *a):
        pass


def _raw(server, method, url, head, body):
    """http.server: the handler reads and writes the bytes of the request itself."""
    data = f"{method} {url} HTTP/1.1\r\n".encode() + b"".join(f"{k.title()}: {v}\r\n".encode() for k, v in head.items()) + b"Connection: close\r\n\r\n" + body
    s = _Socket(data)
    server.RequestHandlerClass(s, ("127.0.0.1", 50000), server)
    top, _, content = s.out.getvalue().partition(b"\r\n\r\n")
    lines = top.decode("latin-1").split("\r\n")
    return int(lines[0].split()[1]) if len(lines[0].split()) > 1 else 200, [tuple(x.strip() for x in line.split(":", 1)) for line in lines[1:] if ":" in line], content


def request(args):
    """Called by the page: {"method", "url", "body" or "b64", "type"} -> the answer as JSON text."""
    old = sys.modules.get("__main__")
    try:
        sys.modules["__main__"] = _now.get("main") or old
        return json.dumps(_request(json.loads(args)))
    finally:
        sys.modules["__main__"] = old


def _request(a):
    app = _now["app"]
    if app is None:
        return {"gone": True}
    head = {"accept": "text/html,application/xhtml+xml,*/*;q=0.8", "user-agent": "CodeSeekho browser"}
    if a.get("type"):
        head["content-type"] = a["type"]
    head.update({k.lower(): v for k, v in (a.get("headers") or {}).items()})
    t = time.perf_counter()
    trail = []
    method, url = a.get("method", "GET").upper(), a["url"]
    body = base64.b64decode(a["b64"]) if a.get("b64") else (a.get("body") or "").encode()
    if method == "POST":
        head.setdefault("referer", "http://127.0.0.1:5000/")
        head.setdefault("origin", "http://127.0.0.1:5000")
    try:
        for _ in range(10):
            status, reason, headers, content = fetch(app, method, url, head, body, _now["cookies"])
            h = {k.lower(): v for k, v in headers}
            trail.append([method, url, status])
            print(f'127.0.0.1 - "{method} {url} HTTP/1.1" {status} {reason}', file=sys.stderr)
            if status in (301, 302, 303, 307, 308) and "location" in h:
                to = urlsplit(h["location"])
                path = to.path or "/"
                if not path.startswith("/"):
                    path = urlsplit(url).path.rsplit("/", 1)[0] + "/" + path
                url = path + ("?" + to.query if to.query else "")
                if status not in (307, 308):
                    method, body = "GET", b""
                    head.pop("content-type", None)
                continue
            break
    except Exception as exc:  # noqa: BLE001 - the program has a mistake: show it like a server would
        import traceback

        print("".join(traceback.format_exception(exc)), file=sys.stderr)
        return {"status": 500, "reason": "Internal Server Error", "headers": [], "type": "text/plain", "text": f"{type(exc).__name__}: {exc}", "url": url, "trail": trail + [[method, url, 500]], "ms": 0}
    kind = h.get("content-type", "text/html")
    ans = {"status": status, "reason": reason, "headers": headers, "type": kind, "url": url, "trail": trail, "ms": round((time.perf_counter() - t) * 1000, 1)}
    if kind.startswith("text/") or "json" in kind or "javascript" in kind or "xml" in kind:
        ans["text"] = content.decode("utf-8", "replace")
    else:
        ans["b64"] = base64.b64encode(content).decode()
    return ans


# ---------------------------------------------------------------- checks
def _app_of(ns):
    for name in ("app", "application", "api"):
        if callable(ns.get(name)):
            return ns[name]
    if "django" in sys.modules:
        from django.conf import settings

        if settings.configured:
            return _django_site()
    return None


def _nice(kind, content):
    text = content.decode("utf-8", "replace")
    if "json" in kind:
        try:
            return json.loads(text)
        except ValueError:
            return text
    if "html" in kind:
        text = re.sub(r"\s+", " ", re.sub(r">\s+<", "><", text)).strip()
        text = re.sub(r"\s*(</?(?:p|div|h\d|ul|ol|li|table|tr|td|th|form|label|body|html|head|title|main|section|article|nav|footer|header)\b[^>]*>)\s*", r"\1", text)
        text = re.sub(r'(name="csrf\w*" value=")[^"]*', r"\1", text)
    return text.strip()


def answers(app, steps):
    """Sends the requests one after the other, like one visitor (cookies are kept)."""
    jar, out = {}, []
    for step in steps:
        method, url, data, more = [*step, None, None][:4]
        head, body = dict(more or {}), b""
        if isinstance(data, dict) and list(data) == ["json"]:
            body, head["content-type"] = json.dumps(data["json"]).encode(), "application/json"
        elif isinstance(data, dict):
            body, head["content-type"] = urlencode(data, doseq=True).encode(), "application/x-www-form-urlencoded"
        elif isinstance(data, str):
            body = data.encode()
        status, _, headers, content = fetch(app, method, url, head, body, jar)
        h = {k.lower(): v for k, v in headers}
        out.append({"status": status, "to": h.get("location"), "type": h.get("content-type", "").split(";")[0], "body": _nice(h.get("content-type", ""), content)})
    return out


def check(ns, model, steps, say, diff):
    """steps: a list of requests, or for Django {"ask": requests, "want": recorded answers} (it runs only once per program)."""
    app = _app_of(ns)
    if app is None:
        raise AssertionError(say("There is no web app with the name app.", "app naam ka web app nahi hai."))
    if isinstance(steps, dict):
        steps, want = steps["ask"], steps["want"]
    else:
        want = answers(_app_of(model), steps)
    for step, a, b in zip(steps, answers(app, steps), want):
        spot = f"{step[0]} {step[1]}" + (f" {step[2]}" if len(step) > 2 and step[2] else "")
        if a["status"] != b["status"]:
            raise AssertionError(say(f"{spot}: the status is {a['status']}, expected {b['status']}.", f"{spot}: status {a['status']} hai, hona chahiye {b['status']}."))
        if b.get("to") and a["to"] != b["to"]:
            raise AssertionError(say(f"{spot}: it leads to {a['to']}, expected {b['to']}.", f"{spot}: ye {a['to']} par bhejta hai, hona chahiye {b['to']}."))
        if b.get("type") and a["type"] != b["type"]:
            raise AssertionError(say(f"{spot}: the content type is {a['type']}, expected {b['type']}.", f"{spot}: content type {a['type']} hai, hona chahiye {b['type']}."))
        if b["status"] == 422:  # the words of a validation error may differ
            continue
        rule = step[4] if len(step) > 4 else None
        if rule:  # a page of your own design: only these texts must (not) be there
            page = a["body"] if isinstance(a["body"], str) else json.dumps(a["body"], ensure_ascii=False)
            text = " ".join(html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<(script|style)\b.*?</\1>", " ", page))).split())
            for t in rule.get("has", ()):
                if t not in page and t not in text:
                    raise AssertionError(say(f"{spot}: “{t}” should be on the page, but it is not there.", f"{spot}: page par “{t}” hona chahiye, par nahi hai."))
            for t in rule.get("not", ()):
                if t in page or t in text:
                    raise AssertionError(say(f"{spot}: “{t}” should not be on the page.", f"{spot}: page par “{t}” nahi hona chahiye."))
            continue
        if b["status"] < 300 or "json" in (b.get("type") or ""):
            d = diff(a["body"], b["body"])
            if d:
                raise AssertionError(f"{spot}: {d}")
