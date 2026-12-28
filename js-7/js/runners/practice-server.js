// The practice server of the JavaScript course. In lessons `fetch('/api/…')`, `new WebSocket('wss://practice/…')` and
// `new EventSource('/api/…')` are answered inside of the page: no network is needed, and everybody gets the same data.
//
//   GET    /api/students?city=Pune&page=2&limit=5&sort=-marks&q=as     list (header X-Total-Count)
//   GET    /api/students/3        POST /api/students      PUT, PATCH, DELETE /api/students/3
//   the same for /api/products, /api/orders, /api/posts, /api/todos
//   POST   /api/login {name, password: 'open'} -> { token }     GET /api/me with the header Authorization: Bearer …
//   GET    /api/status/404        GET /api/slow?ms=300     GET /api/broken (no JSON)     GET /api/flaky (fails twice, then works)
//   POST   /api/echo              POST /api/upload          GET /api/text        GET /api/time
function install() {
  const { fetch: realFetch, Response, Request, URL, Promise, setTimeout, Headers, FormData, Map, EventTarget, MessageEvent, Event, CloseEvent } = window;
  const names = ['Asha', 'Dev', 'Mia', 'Ravi', 'Tara', 'Imran', 'Zoya', 'Om', 'Lina', 'Kabir', 'Nina', 'Arjun'];
  const cities = ['Pune', 'Goa', 'Agra', 'Pune', 'Surat', 'Delhi', 'Goa', 'Agra', 'Pune', 'Delhi', 'Surat', 'Pune'];
  const db = {
    students: names.map((name, i) => ({ id: i + 1, name, city: cities[i], marks: [88, 74, 95, 61, 79, 82, 91, 45, 67, 73, 85, 58][i] })),
    products: [['Notebook', 60, 'paper', 120], ['Pen', 10, 'paper', 500], ['Backpack', 1200, 'bags', 14], ['Lamp', 850, 'home', 0], ['Mug', 240, 'kitchen', 33], ['Water bottle', 399, 'kitchen', 8], ['Desk', 5400, 'home', 3], ['Pencil case', 180, 'paper', 41]].map(([name, price, category, stock], i) => ({ id: i + 1, name, price, category, stock })),
    orders: [[1, 1, 2, 'paid'], [2, 3, 1, 'open'], [1, 5, 4, 'paid'], [4, 2, 10, 'sent'], [6, 7, 1, 'open']].map(([studentId, productId, count, status], i) => ({ id: i + 1, studentId, productId, count, status })),
    posts: [['Rain in Goa', 'It rained all day.', 2], ['My first app', 'It adds two numbers.', 1], ['Train notes', 'Window seat, of course.', 1], ['Tea or coffee', 'Tea.', 5]].map(([title, text, authorId], i) => ({ id: i + 1, title, text, authorId })),
    todos: [['Buy milk', false], ['Call Mia', true], ['Learn fetch', false]].map(([text, done], i) => ({ id: i + 1, text, done })),
  };
  const users = new Map(); let flaky = 0;
  const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
  const json = (data, status = 200, headers = {}) => new Response(status === 204 ? null : JSON.stringify(data), { status, statusText: { 200: 'OK', 201: 'Created', 204: 'No Content', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 409: 'Conflict', 422: 'Unprocessable Content', 429: 'Too Many Requests', 500: 'Internal Server Error', 503: 'Service Unavailable' }[status] || '', headers: { 'Content-Type': 'application/json', ...headers } });
  async function answer(req, url) {
    const parts = url.pathname.split('/').filter(Boolean).slice(1); const [what, id] = parts; const m = req.method; const q = url.searchParams;
    const body = async () => { const t = await req.text(); if (!t) return {}; try { return JSON.parse(t); } catch { return null; } };
    if (what === 'status') return json({ message: `This is status ${id}` }, Number(id) || 500, Number(id) === 429 ? { 'Retry-After': '1' } : {});
    if (what === 'slow') { await wait(Number(q.get('ms')) || 300); return json({ message: 'finally' }); }
    if (what === 'broken') return new Response('<h1>Not JSON</h1>', { headers: { 'Content-Type': 'text/html' } });
    if (what === 'text') return new Response('Namaste from the practice server', { headers: { 'Content-Type': 'text/plain' } });
    if (what === 'time') return json({ now: new Date().toISOString() });
    if (what === 'flaky') { flaky += 1; return flaky % 3 ? json({ error: 'busy' }, 503) : json({ message: 'worked', tries: flaky }); }
    if (what === 'echo') return json({ method: m, headers: Object.fromEntries(req.headers), body: await req.text(), query: Object.fromEntries(q) });
    if (what === 'upload') { const f = await req.formData().catch(() => null); if (!f) return json({ error: 'send a FormData' }, 400); const out = {}; for (const [k, v] of f) out[k] = typeof v === 'string' ? v : { name: v.name, size: v.size, type: v.type }; return json(out, 201); }
    if (what === 'login' && m === 'POST') { const b = await body(); if (!b || !b.name) return json({ error: 'name is missing' }, 400); if (b.password !== 'open') return json({ error: 'wrong password' }, 401); const token = `token-${b.name.toLowerCase()}`; users.set(token, b.name); return json({ token }); }
    if (what === 'me') { const t = (req.headers.get('Authorization') || '').replace(/^Bearer /, ''); return users.has(t) || /^token-\w+$/.test(t) ? json({ name: users.get(t) || t[6].toUpperCase() + t.slice(7) }) : json({ error: 'please log in' }, 401); }
    const list = db[what]; if (!list) return json({ error: 'not found' }, 404);
    if (!id) {
      if (m === 'GET' || m === 'HEAD') {
        let r = [...list]; for (const [k, v] of q) if (!['page', 'limit', 'sort', 'q'].includes(k)) r = r.filter((x) => String(x[k]) === v);
        if (q.get('q')) r = r.filter((x) => JSON.stringify(Object.values(x)).toLowerCase().includes(q.get('q').toLowerCase()));
        const s = q.get('sort'); if (s) { const k = s.replace(/^-/, ''), d = s[0] === '-' ? -1 : 1; r.sort((a, b) => (a[k] < b[k] ? -d : a[k] > b[k] ? d : 0)); }
        const n = r.length, limit = Number(q.get('limit')), page = Number(q.get('page')) || 1; if (limit) r = r.slice((page - 1) * limit, page * limit);
        return json(r, 200, { 'X-Total-Count': String(n) });
      }
      if (m === 'POST') { const b = await body(); if (!b || !Object.keys(b).length) return json({ error: 'the body must be JSON' }, 400); const x = { id: Math.max(0, ...list.map((y) => y.id)) + 1, ...b }; list.push(x); return json(x, 201, { Location: `/api/${what}/${x.id}` }); }
      return json({ error: 'method not allowed' }, 405);
    }
    const i = list.findIndex((x) => String(x.id) === id); if (i < 0) return json({ error: 'not found' }, 404);
    if (m === 'GET') return json(list[i]);
    if (m === 'DELETE') { list.splice(i, 1); return json(null, 204); }
    if (m === 'PUT' || m === 'PATCH') { const b = await body(); if (!b) return json({ error: 'the body must be JSON' }, 400); list[i] = m === 'PUT' ? { ...b, id: list[i].id } : { ...list[i], ...b, id: list[i].id }; return json(list[i]); }
    return json({ error: 'method not allowed' }, 405);
  }
  window.__requests = [];
  window.fetch = async function fetch(input, init = {}) {
    const raw = typeof input === 'string' ? input : input.url || String(input); let url; try { url = new URL(raw, 'https://practice.local/'); } catch { return realFetch(input, init); }
    if (window.__ports && url.hostname === 'localhost' && window.__ports.has(Number(url.port || 80))) return window.__ports.get(Number(url.port || 80))(url, init);
    if (!url.pathname.startsWith('/api/')) return realFetch(input, init);
    const signal = init.signal || input.signal; const { signal: _, ...rest } = init; const req = new Request(url, typeof input === 'object' && input instanceof Request ? input : rest);
    window.__requests.push(`${req.method} ${url.pathname}${url.search}`);
    const stop = () => (signal.reason instanceof window.Error ? signal.reason : new window.DOMException('The operation was aborted.', 'AbortError')); if (signal?.aborted) throw stop();
    const work = wait(20).then(() => answer(req, url)); if (!signal) return work;
    return Promise.race([work, new Promise((_ok, no) => { signal.addEventListener('abort', () => no(stop())); })]);
  };
  window.EventSource = class EventSource extends EventTarget {
    constructor(u) { super(); this.url = String(u); this.readyState = 0; let n = 0; const go = (type, e) => { this.dispatchEvent(e); this[`on${type}`]?.(e); };
      setTimeout(() => { this.readyState = 1; go('open', new Event('open')); this.t = window.setInterval(() => { n += 1; go('message', new MessageEvent('message', { data: JSON.stringify({ n, price: 100 + ((n * 7) % 11) }), lastEventId: String(n) })); }, 60); }, 10); }
    close() { this.readyState = 2; window.clearInterval(this.t); }
  };
  const Real = window.WebSocket;
  window.WebSocket = class WebSocket extends EventTarget {
    static CONNECTING = 0; static OPEN = 1; static CLOSING = 2; static CLOSED = 3;
    constructor(u) { if (!/practice/.test(u)) return new Real(u); super(); this.url = u; this.readyState = 0; setTimeout(() => { this.readyState = 1; this.go('open', new Event('open')); }, 15); }
    go(type, e) { this.dispatchEvent(e); this[`on${type}`]?.(e); }
    send(data) { if (this.readyState !== 1) throw new window.DOMException('Still connecting', 'InvalidStateError'); let r = `echo: ${data}`; try { const o = JSON.parse(data); r = JSON.stringify(o.type === 'join' ? { type: 'welcome', name: o.name, online: 3 } : o.type === 'say' ? { type: 'message', from: o.name || 'you', text: o.text } : { type: 'echo', data: o }); } catch { /* plain text */ } setTimeout(() => { if (this.readyState === 1) this.go('message', new MessageEvent('message', { data: r })); }, 15); }
    close(code = 1000, reason = '') { this.readyState = 2; setTimeout(() => { this.readyState = 3; this.go('close', new CloseEvent('close', { code, reason, wasClean: true })); }, 5); }
  };
  void [Headers, FormData];
}
export const practiceServer = `<script data-cs>(${install})();</script>`;
