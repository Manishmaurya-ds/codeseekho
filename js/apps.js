// Windows below the output of a Python program: a small browser for web apps (Flask, FastAPI, Django ...)
// and a desktop window for tkinter programs. The program itself keeps running in the Python worker.
import { callPython, currentRun } from './runners/python.js';
import { icon } from './icons.js';
import { getLang } from './i18n.js';
import { $, h, esc } from './ui.js';

const say = (en, hi) => (getLang() === 'hi' ? hi : en);
const isLocal = (u) => /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/.test(u) || !/^[a-z][\w+.-]*:|^\/\//i.test(u);
const pathOf = (u, base = '/') => { const x = new URL(u, new URL(base, 'http://127.0.0.1')); return x.pathname + x.search; };

// Runs inside the page of the web app: links, forms and fetch() lead to the program instead of the internet.
const INSIDE = `(() => {
  const post = (m) => parent.postMessage({ __cs: 'web', ...m }, '*');
  const local = (u) => /^https?:\\/\\/(127\\.0\\.0\\.1|localhost)(:\\d+)?(\\/|$)/.test(u) || !/^[a-z][\\w+.-]*:|^\\/\\//i.test(u);
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented) return;
    const to = a.getAttribute('href');
    if (to.startsWith('#')) return;
    if (!local(to)) { a.target = '_blank'; a.rel = 'noopener'; return; }
    e.preventDefault();
    post({ go: 'GET', url: to });
  });
  const b64 = (buf) => { let s = ''; const v = new Uint8Array(buf); for (let i = 0; i < v.length; i += 8192) s += String.fromCharCode(...v.subarray(i, i + 8192)); return btoa(s); };
  document.addEventListener('submit', async (e) => {
    const f = e.target; if (e.defaultPrevented) return;
    e.preventDefault();
    const btn = e.submitter; const data = new FormData(f);
    if (btn && btn.name) data.append(btn.name, btn.value);
    const method = ((btn && btn.getAttribute('formmethod')) || f.getAttribute('method') || 'GET').toUpperCase();
    const url = (btn && btn.getAttribute('formaction')) || f.getAttribute('action') || '';
    if (method === 'GET') { post({ go: 'GET', url: (url || 'THIS').split('?')[0] + '?' + new URLSearchParams(data) }); return; }
    if (f.enctype === 'multipart/form-data') { const r = new Response(data); const type = r.headers.get('content-type'); post({ go: method, url, type, b64: b64(await r.arrayBuffer()) }); return; }
    post({ go: method, url, type: 'application/x-www-form-urlencoded', body: new URLSearchParams([...data].map(([k, v]) => [k, typeof v === 'string' ? v : v.name])).toString() });
  });
  let n = 0; const wait = new Map();
  addEventListener('message', (e) => { const m = e.data; if (m && m.__cs === 'web-answer') { const w = wait.get(m.n); wait.delete(m.n); if (w) w(m.r); } });
  const ask = (m) => new Promise((ok) => { n += 1; wait.set(n, ok); post({ ask: n, ...m }); });
  const real = window.fetch;
  window.fetch = async (input, init = {}) => {
    const req = typeof input === 'object' && input.url ? input : null; const url = req ? req.url : String(input);
    if (!local(url)) return real(input, init);
    const h = new Headers(init.headers || (req && req.headers) || {}); let body = init.body;
    if (body instanceof FormData) body = new URLSearchParams([...body]);
    if (body instanceof URLSearchParams) { if (!h.has('content-type')) h.set('content-type', 'application/x-www-form-urlencoded'); body = body.toString(); }
    const r = await ask({ method: (init.method || (req && req.method) || 'GET').toUpperCase(), url, headers: Object.fromEntries(h), body: body == null ? '' : String(body) });
    const bytes = r.b64 ? Uint8Array.from(atob(r.b64), (c) => c.charCodeAt(0)) : r.text;
    const out = new Response([204, 205, 304].includes(r.status) ? null : bytes, { status: r.status, statusText: r.reason, headers: r.headers.filter(([k]) => !/^(content-length|set-cookie)$/i.test(k)) });
    Object.defineProperty(out, 'url', { value: 'http://127.0.0.1:5000' + r.url });
    return out;
  };
  window.XMLHttpRequest = class extends EventTarget {
    constructor() { super(); this.readyState = 0; this.status = 0; this.responseText = ''; this.response = ''; this.responseType = ''; this.h = {}; }
    open(m, u) { this.m = m; this.u = u; this.readyState = 1; }
    setRequestHeader(k, v) { this.h[k] = v; }
    getResponseHeader(k) { return this.r ? this.r.headers.get(k) : null; }
    getAllResponseHeaders() { return this.r ? [...this.r.headers].map(([k, v]) => k + ': ' + v).join('\\r\\n') : ''; }
    abort() {}
    async send(body) {
      try { this.r = await fetch(this.u, { method: this.m, headers: this.h, body }); this.status = this.r.status; this.statusText = this.r.statusText; this.responseText = await this.r.text();
        this.response = this.responseType === 'json' ? JSON.parse(this.responseText || 'null') : this.responseText; this.readyState = 4; } catch (err) { this.readyState = 4; this.fire('error'); return; }
      this.fire('readystatechange'); this.fire('load'); this.fire('loadend');
    }
    fire(t) { const e = new Event(t); if (this['on' + t]) this['on' + t](e); this.dispatchEvent(e); }
  };
  const grow = () => post({ tall: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0) });
  addEventListener('load', grow); new ResizeObserver(grow).observe(document.documentElement);
})();`;

/** The browser window of a web app. */
function webWindow(app, out) {
  const mine = currentRun();
  const el = h(`<div class="frame-wrap webapp">
    <div class="web-bar">
      <button type="button" class="web-btn back" aria-label="${say('Back', 'Peeche')}" disabled>${icon('arrow-left')}</button>
      <button type="button" class="web-btn reload" aria-label="${say('Load again', 'Dobara load karo')}">${icon('refresh')}</button>
      <form class="web-address">${icon('world')}<span>127.0.0.1:${app.port}</span><input type="text" value="/" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${say('Address', 'Address')}"></form>
      <button type="button" class="web-btn full" aria-label="${say('Full page', 'Poora page')}">${icon('maximize')}</button>
    </div>
    <div class="web-page"></div>
    <div class="web-log" aria-live="polite"></div>
  </div>`);
  const page = $('.web-page', el);
  const log = $('.web-log', el);
  const input = $('input', el);
  const past = [];
  let here = '/';
  let frame = null;

  async function ask(m) {
    if (mine !== currentRun()) return { gone: true };
    return (await callPython('cs_web', 'request', m, out)) || { gone: true };
  }
  const old = () => { log.textContent = say('Another program has started. Press Run to start this app again.', 'Doosra program shuru ho gaya. Is app ko phir chalane ke liye Run dabao.'); el.classList.add('is-off'); };

  /** Styles, scripts and pictures that the app itself serves are put into the page. */
  async function whole(html, base) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const jobs = [];
    const each = (sel, attr, use) => doc.querySelectorAll(sel).forEach((x) => {
      const u = x.getAttribute(attr);
      if (u && isLocal(u)) jobs.push(ask({ method: 'GET', url: pathOf(u, base) }).then((r) => { if (r.status === 200) use(x, r); }));
    });
    each('link[rel~=stylesheet][href]', 'href', (x, r) => { const s = doc.createElement('style'); s.textContent = r.text; if (x.media) s.media = x.media; x.replaceWith(s); });
    each('script[src]', 'src', (x, r) => { x.removeAttribute('src'); x.textContent = (r.text || '').replace(/<\/script/gi, '<\\/script'); });
    each('img[src], source[src], audio[src], video[src]', 'src', (x, r) => x.setAttribute('src', r.b64 ? `data:${r.type.split(';')[0]};base64,${r.b64}` : `data:${r.type.split(';')[0]},${encodeURIComponent(r.text)}`));
    await Promise.all(jobs);
    const s = doc.createElement('script');
    s.textContent = INSIDE;
    doc.head.prepend(s);
    return `<!doctype html>\n${doc.documentElement.outerHTML}`;
  }

  async function go(m, keep = true) {
    el.classList.add('is-loading');
    const r = await ask(m);
    el.classList.remove('is-loading');
    if (r.gone) { old(); return; }
    if (keep && m.method === 'GET' && here !== r.url) { past.push(here); $('.back', el).disabled = false; }
    here = r.url;
    input.value = r.url;
    log.innerHTML = r.trail.map(([a, b, c]) => `<span class="${c < 400 ? 'good' : 'bad'}">${esc(a)} ${esc(b)} <b>${c}</b></span>`).join('') + (r.ms ? `<span>${r.ms} ms</span>` : '');
    page.replaceChildren();
    const kind = r.type.split(';')[0].trim();
    if (kind === 'text/html') {
      frame = h('<iframe class="preview-frame" sandbox="allow-scripts allow-forms allow-modals allow-popups" title="Web app"></iframe>');
      page.append(frame);
      frame.srcdoc = await whole(r.text || '', r.url);
    } else if (/json/.test(kind)) {
      let text = r.text;
      try { text = JSON.stringify(JSON.parse(r.text), null, 2); } catch { /* show as it is */ }
      page.append(h(`<pre class="web-text">${esc(text)}</pre>`));
    } else if (/^image\//.test(kind)) page.append(h(`<img class="web-img" alt="" src="${r.b64 ? `data:${kind};base64,${r.b64}` : `data:${kind},${encodeURIComponent(r.text)}`}">`));
    else if (r.b64) {
      const name = (r.headers.find(([k]) => k.toLowerCase() === 'content-disposition')?.[1].match(/filename="?([^";]+)/) || [])[1] || 'download';
      page.append(h(`<p class="web-text"><a download="${esc(name)}" href="data:${kind};base64,${r.b64}">${icon('download')} ${esc(name)}</a></p>`));
    } else page.append(h(`<pre class="web-text">${esc(r.text || '')}</pre>`));
  }

  const onMessage = async (e) => {
    if (!el.isConnected) { removeEventListener('message', onMessage); return; }
    const m = e.data;
    if (!m || m.__cs !== 'web' || !frame || e.source !== frame.contentWindow) return;
    if (m.tall) { if (!el.classList.contains('is-full')) frame.style.height = `${Math.min(620, Math.max(120, m.tall + 4))}px`; return; }
    const url = pathOf(String(m.url || here).replace(/^THIS/, here.split('?')[0]) || here, here);
    if (m.go) { go({ method: m.go, url, body: m.body || '', b64: m.b64 || '', type: m.type || '' }); return; }
    if (m.ask) {
      const r = await ask({ method: m.method, url, headers: m.headers, body: m.body, type: m.headers?.['content-type'] || '' });
      if (r.gone) { old(); return; }
      log.innerHTML = `<span class="${r.status < 400 ? 'good' : 'bad'}">fetch ${esc(m.method)} ${esc(url)} <b>${r.status}</b></span>`;
      e.source.postMessage({ __cs: 'web-answer', n: m.ask, r }, '*');
    }
  };
  addEventListener('message', onMessage);
  $('.web-address', el).addEventListener('submit', (e) => { e.preventDefault(); go({ method: 'GET', url: pathOf(input.value || '/') }); });
  $('.reload', el).addEventListener('click', () => go({ method: 'GET', url: here }, false));
  $('.back', el).addEventListener('click', () => { const to = past.pop(); $('.back', el).disabled = !past.length; if (to) go({ method: 'GET', url: to }, false); });
  $('.full', el).addEventListener('click', () => {
    const on = el.classList.toggle('is-full');
    document.documentElement.classList.toggle('has-full', on);
    $('.full', el).innerHTML = icon(on ? 'x' : 'maximize');
  });
  go({ method: 'GET', url: '/' }, false);
  return el;
}

// The page that shows the windows of a tkinter program. It only draws and listens: all functions run in the Python worker.
const DESK = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>
* { box-sizing: border-box } html { height: 100% } body { margin: 0; min-height: 100%; font: 14px/1.45 "Segoe UI", system-ui, sans-serif; color: #1a1a1a; background: linear-gradient(150deg, #3b5f8a, #7d9cc0 55%, #b9c9dc); padding: 18px 12px 26px; overflow: auto }
#desk { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; align-items: flex-start; transform-origin: top center }
.win { flex: none; background: #f0f0f0; border: 1px solid #5a6a7d; border-radius: 8px; box-shadow: 0 14px 40px #0a1b2e59; overflow: hidden; max-width: none; display: flex; flex-direction: column }
.win > header { display: flex; align-items: center; background: #fff; height: 32px; padding-left: 12px; font-size: 13px; border-bottom: 1px solid #ddd; user-select: none; flex: none }
.win > header span { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-right: 20px } .win > header i, .win > header button { width: 40px; height: 31px; border: 0; background: none; font: 12px system-ui; font-style: normal; display: grid; place-items: center; color: #444 }
.win > header button:hover { background: #e81123; color: #fff } .bx { position: relative; display: flex; flex-direction: column } .win > .bx { flex: 1; min-width: 200px; min-height: 60px }
fieldset.bx { border: 1px solid #c4c4c4; margin: 0; padding: 4px 8px 8px; border-radius: 3px } legend { padding: 0 4px; font-size: 13px }
.col { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0 } .row { display: flex; flex-direction: row; flex: 1 1 auto; min-width: 0 } .rest { flex: 1 1 auto; display: flex; min-width: 0 } .rest > * { flex: 1 }
.gr { display: grid } .at { display: flex; min-width: 0 } .at > * { flex: 1 1 auto; max-width: none } .at > .bx, .at > fieldset { align-self: stretch }
.lb { display: inline-flex; align-items: center; justify-content: center; text-align: center; white-space: pre; padding: 1px 3px } .bt { font: inherit; padding: 3px 12px; border: 1px solid #adadad; border-radius: 4px; background: #fdfdfd; color: inherit; cursor: default; min-height: 28px; white-space: pre }
.bt:hover { background: #e5f1fb; border-color: #0078d7 } .bt:active { transform: translateY(1px) } .bt.own { border-color: #0003 } .bt.own:hover { filter: brightness(1.07) } .bt:disabled { color: #a0a0a0; background: #eee; border-color: #ccc }
.en, .tx { font: inherit; border: 1px solid #8a8a8a; border-radius: 3px; padding: 3px 6px; background: #fff; color: #000; max-width: 100% } .en:focus, .tx:focus, .ls:focus { outline: 2px solid #0078d7; outline-offset: -1px } .en:disabled { background: #eee; color: #888 }
input.en { min-height: 28px } .tx { resize: none; white-space: pre-wrap; overflow: auto; display: block } .ck { display: inline-flex; gap: 6px; align-items: center; padding: 2px } .ck input { width: 16px; height: 16px; margin: 0; accent-color: #0078d7 }
.ls { list-style: none; margin: 0; padding: 0; border: 1px solid #8a8a8a; background: #fff; overflow: auto; cursor: default; user-select: none } .ls li { padding: 0 6px; line-height: 1.6; white-space: pre } .on { background: #0078d7 !important; color: #fff !important }
.tv { border: 1px solid #aaa; background: #fff; overflow: auto } .tv table { border-collapse: collapse; width: 100% } .tv th { background: #f7f7f7; border: 1px solid #e0e0e0; font-weight: 400; padding: 2px 8px; position: sticky; top: 0 } .tv td { padding: 2px 8px; white-space: pre } .tv tr { cursor: default } .tv th[data-h] { cursor: pointer }
.nb .tabs { display: flex; padding: 4px 4px 0 } .nb .tabs button { font: inherit; border: 1px solid #ccc; border-bottom: 0; background: #e6e6e6; padding: 4px 14px; border-radius: 4px 4px 0 0 } .nb .tabs .on { background: #fff !important; color: #000 !important; margin-bottom: -1px; padding-bottom: 5px } .nb .tab { border: 1px solid #ccc; background: #fff; padding: 4px }
.sc { display: inline-flex; flex-direction: column; align-items: center; gap: 2px } .sc output { font-size: 13px } .sc.up { flex-direction: row } .sc.up input { writing-mode: vertical-lr; } progress { height: 16px; accent-color: #06b025 } hr { width: 100%; border: 0; border-top: 1px solid #c9c9c9; margin: 4px 0 } hr.up { width: 0; height: 100%; border-left: 1px solid #c9c9c9 }
.bar { display: flex; background: #fff; border-bottom: 1px solid #e3e3e3; position: relative; z-index: 5 } .bar summary, .menu button, .bar button { list-style: none; padding: 3px 11px; cursor: default; font: inherit } .bar button { border: 0; background: none } .mn { position: relative } .mn > div, .menu { position: absolute; left: 0; top: 100%; background: #fff; border: 1px solid #bbb; box-shadow: 0 6px 18px #0003; min-width: 190px; padding: 4px 0; z-index: 9 }
.mn > div button, .menu button { display: flex; justify-content: space-between; gap: 24px; width: 100%; text-align: left; border: 0; background: none; padding: 5px 16px } .mn > div button:hover, .menu button:hover, .bar summary:hover { background: #e5f1fb } kbd { font: inherit; color: #777 } .mn .mn > div { left: 100%; top: 0 }
.veil { position: fixed; inset: 0; background: #0003; display: grid; place-items: center; z-index: 50; padding: 16px } .ask { background: #fff; border-radius: 8px; min-width: 270px; max-width: 420px; box-shadow: 0 18px 50px #0006; overflow: hidden } .ask h3 { font-size: 13px; font-weight: 400; margin: 0; padding: 8px 14px; border-bottom: 1px solid #eee } .ask p { margin: 0; padding: 18px 16px; display: flex; gap: 14px; align-items: center; white-space: pre-wrap }
.ask b { font-size: 26px; line-height: 1 } .ask .en { width: calc(100% - 32px); margin: 0 16px 16px } .ask footer { background: #f0f0f0; padding: 10px 14px; display: flex; gap: 8px; justify-content: flex-end } .ask footer button { min-width: 76px } .cv { display: block; background: #f0f0f0; flex: none !important; touch-action: none; user-select: none } .end { color: #fff; text-align: center; font-size: 15px; padding: 30px }
#pad { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; padding-top: 16px } #pad:empty { display: none } #pad button { min-width: 52px; height: 48px; padding: 0 14px; font: 600 18px "Segoe UI", system-ui; border: 0; border-radius: 12px; background: #ffffffe6; color: #1f3a5f; box-shadow: 0 2px 8px #0a1b2e40; touch-action: manipulation; user-select: none } #pad button:active { background: #cfe3f8 }
</style><div id="desk"></div><div id="pad"></div><script>
(() => {
  const desk = document.getElementById('desk'); const T = (en, hi) => (LANG === 'hi' ? hi : en);
  let busy = false; let line = []; let now = null; const known = {}; const clocks = new Map(); const t0 = performance.now(); let lastKey = ''; let over = false; const scrolls = {};
  const by = (id) => desk.querySelector('[data-w="' + id + '"]');
  const caret = (el) => { try { return [el.selectionStart, el.selectionEnd]; } catch { return null; } };
  function spot(el) { const s = getSelection(); if (!s.rangeCount || !el.contains(s.anchorNode)) return [0, 0]; const r = s.getRangeAt(0).cloneRange(); const q = r.cloneRange(); q.selectNodeContents(el); q.setEnd(r.startContainer, r.startOffset); const a = q.toString().length; return [a, a + r.toString().length]; }
  const read = (el) => (el.matches('ul.ls') ? [...el.querySelectorAll('.on')].map((x) => Number(x.dataset.i)) : el.matches('.tv') ? [...el.querySelectorAll('tr.on')].map((x) => x.dataset.i) : el.matches('textarea') ? { text: el.value, sel: caret(el) } : el.matches('div.tx') ? { text: el.innerText.replace(/\\n$/, ''), sel: spot(el) } : el.value);
  function values() { const v = {}; desk.querySelectorAll('input.en[data-w], textarea[data-w], div.tx[contenteditable], ul.ls[data-w], .tv[data-w]').forEach((el) => { const x = read(el); const k = JSON.stringify(x); if (known[el.dataset.w] !== k) { known[el.dataset.w] = k; v[el.dataset.w] = x; } }); return v; }
  function send(m) { if (over) return; if (m.type === 'mouse' && /Motion/.test(m.seq)) line = line.filter((x) => !(x.type === 'mouse' && x.seq === m.seq)); line.push(m); pump(); }
  function pump() { if (busy || !line.length) return; busy = true; now = line.shift(); const f = document.activeElement?.closest?.('[data-w]'); parent.postMessage({ __cs: 'gui', m: { ...now, values: values(), focus: f ? f.dataset.w : undefined, clock: Math.round(performance.now() - t0) } }, '*'); }
  function draw(html, focus) {
    const el = document.activeElement?.closest?.('[data-w]'); const id = el?.dataset.w; const pos = el && (el.matches('div.tx') ? spot(el) : caret(el)); const old = el && read(el);
    desk.querySelectorAll('.ls, .tx, .tv').forEach((x) => { scrolls[x.dataset.w] = [x.scrollTop, x.scrollHeight - x.clientHeight - x.scrollTop < 4]; });
    desk.innerHTML = html;
    desk.querySelectorAll('.ls, .tx, .tv').forEach((x) => { const s = scrolls[x.dataset.w]; if (s) x.scrollTop = s[1] && s[0] > 0 ? x.scrollHeight : s[0]; known[x.dataset.w] = JSON.stringify(read(x)); });
    desk.querySelectorAll('input.en').forEach((x) => { known[x.dataset.w] = JSON.stringify(x.value); });
    const want = desk.querySelector('[data-focus]'); const back = want || (id && by(id));
    if (back && back.focus) { if (!back.matches('input, textarea, select, button, [contenteditable]')) back.tabIndex = 0; back.focus({ preventScroll: true }); if (id === back.dataset.w && pos && typeof old === 'string' && old === back.value) { try { back.setSelectionRange(pos[0], pos[1]); } catch { /* not a text field */ } } else if (back.setSelectionRange) { try { const n = back.value.length; back.setSelectionRange(n, n); } catch { /* a number field */ } } }
    pad(); fit();
  }
  function fit() { desk.style.zoom = 1; const w = Math.max(0, ...[...desk.querySelectorAll('.win')].map((x) => x.offsetWidth)); const room = document.documentElement.clientWidth - 24; desk.style.zoom = w > room ? Math.max(0.45, room / w) : 1; parent.postMessage({ __cs: 'gui', tall: document.documentElement.scrollHeight }, '*'); }
  addEventListener('resize', fit);
  // Windows that listen to arrow keys, space or letters: the page gets the keyboard at once, a phone gets buttons.
  const PAD = [['Left', '◀'], ['Up', '▲'], ['Down', '▼'], ['Right', '▶'], ['space', T('Space', 'Space')]];
  function pad() {
    const keys = [...desk.querySelectorAll('.win')].flatMap((x) => (x.dataset.keys || '').split(' ')); const own = PAD.filter(([k]) => keys.includes('<' + k + '>')).concat([...new Set(keys.filter((k) => /^([a-z0-9]|<[a-z]>)$/i.test(k)))].slice(0, 12).map((k) => [k.replace(/[<>]/g, ''), k.replace(/[<>]/g, '')]));
    const el = document.getElementById('pad'); const sign = own.map((x) => x[0]).join(); if (el.dataset.sign === sign) return; el.dataset.sign = sign;
    if (own.length) parent.postMessage({ __cs: 'gui', focus: true }, '*'); if (!matchMedia('(pointer: coarse)').matches) return;
    el.innerHTML = own.map(([k, t]) => '<button type="button" data-k="' + k + '">' + t + '</button>').join('');
  }
  let held = 0;
  document.getElementById('pad').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); const win = desk.querySelector('.win:last-child'); const go = () => { if (win && !line.length) send({ type: 'key', id: (desk.querySelector('.win:last-child') || win).dataset.top, key: b.dataset.k, char: b.dataset.k.length === 1 ? b.dataset.k : '', phase: 'both' }); }; go(); clearInterval(held); held = setInterval(go, 140); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) addEventListener(n, () => clearInterval(held));
  function box(d, done) {
    const mark = { info: 'ℹ️', warning: '⚠️', error: '⛔', question: '❓' }[d.kind] || ''; const v = document.createElement('div'); v.className = 'veil';
    if (d.kind === 'menu') { v.style.background = 'none'; v.innerHTML = '<div class="menu" style="position:static">' + d.menu + '</div>'; v.onclick = (e) => { const b = e.target.closest('[data-m]'); v.remove(); if (b) send({ type: 'menu', id: b.dataset.m }); }; document.body.append(v); return; }
    const a = document.createElement('div'); a.className = 'ask'; a.innerHTML = '<h3></h3><p><b></b><span></span></p>'; a.querySelector('h3').textContent = d.title || ' '; a.querySelector('span').textContent = d.message; a.querySelector('b').textContent = mark;
    const foot = document.createElement('footer'); let input = null;
    if (d.kind === 'input' || d.kind === 'colour') { input = document.createElement('input'); input.className = 'en'; input.type = d.kind === 'colour' ? 'color' : 'text'; input.value = d.value; a.append(input); }
    const names = { yes: T('Yes', 'Haan'), no: T('No', 'Nahi'), ok: 'OK', cancel: T('Cancel', 'Cancel'), retry: T('Retry', 'Phir se') };
    const close = (x) => { v.remove(); done?.(x); };
    for (const k of input ? ['ok', 'cancel'] : d.buttons || ['ok']) { const b = document.createElement('button'); b.className = 'bt'; b.textContent = names[k]; b.onclick = () => close(input ? (k === 'ok' ? input.value : null) : k); foot.append(b); }
    a.append(foot); v.append(a); document.body.append(v); v.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter' && input) foot.firstChild.click(); if (e.key === 'Escape') close(input ? null : 'cancel'); }; (input || foot.firstChild).focus(); input?.select();
  }
  addEventListener('message', (e) => {
    const r = e.data?.__cs === 'gui-answer' ? e.data.r : null; if (!r) return; busy = false; const m = now;
    if (r.gone || r.error) { over = true; document.getElementById('pad').innerHTML = ''; desk.innerHTML = '<p class="end">' + T('Another program has started. Press Run to open this window again.', 'Doosra program shuru ho gaya. Window phir kholne ke liye Run dabao.') + '</p>'; return; }
    if (r.html !== undefined) draw(r.html);
    const left = new Set((r.timers || []).map(([k]) => k)); for (const [k, t] of clocks) if (!left.has(k)) { clearTimeout(t); clocks.delete(k); }
    for (const [k, ms] of r.timers || []) if (!clocks.has(k)) clocks.set(k, setTimeout(() => { clocks.delete(k); send({ type: 'after', ids: [k] }); }, ms));
    for (const d of r.dialogs || []) if (d.kind !== 'asked') box(d);
    if (r.ask) { box(r.ask, (x) => { line.unshift({ ...m, values: undefined, answers: [...(m.answers || []), x] }); pump(); }); }
    if (r.closed) { over = true; for (const t of clocks.values()) clearTimeout(t); setTimeout(() => { document.getElementById('pad').innerHTML = ''; desk.innerHTML = '<p class="end">' + T('The window is closed. Press Run to open it again.', 'Window band ho gayi. Phir kholne ke liye Run dabao.') + '</p>'; }, 60); }
    pump();
  });
  const pt = (e, el) => { const b = el.getBoundingClientRect(); const w = el.matches('svg') ? Number(el.getAttribute('width')) : el.offsetWidth || b.width; const k = w / b.width; return { x: (e.clientX - b.left) * k, y: (e.clientY - b.top) * k, item: e.target.dataset?.c ? Number(e.target.dataset.c) : null }; };
  const has = (el, s) => (' ' + (el.dataset.ev || '') + ' ').includes(' ' + s + ' ');
  let down = 0;
  const mouse = (e, names) => { const el = e.target.closest?.('[data-ev]'); if (!el) return false; const s = names.find((n) => has(el, n)); if (!s) return false; send({ type: 'mouse', id: el.dataset.w, seq: s, ...pt(e, el), delta: e.deltaY ? (e.deltaY > 0 ? -120 : 120) : 0 }); return true; };
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest?.('details.mn')) desk.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open')); const n = e.button === 2 ? 3 : e.button + 1; down = n; if (e.target.closest?.('button.bt')) return; if (mouse(e, ['<Button-' + n + '>', '<Button>'])) { const c = e.target.closest('svg'); if (c) { try { c.setPointerCapture(e.pointerId); } catch { /* old browser */ } document.activeElement?.blur?.(); } } });
  document.addEventListener('pointermove', (e) => { if (down && mouse(e, ['<B' + down + '-Motion>'])) return; mouse(e, ['<Motion>']); });
  document.addEventListener('pointerup', (e) => { const n = down || 1; down = 0; if (!e.target.closest?.('button.bt')) mouse(e, ['<ButtonRelease-' + n + '>', '<ButtonRelease>']); });
  document.addEventListener('contextmenu', (e) => { if (e.target.closest?.('[data-ev*="Button-3"]')) e.preventDefault(); });
  document.addEventListener('wheel', (e) => { const el = e.target.closest?.('[data-ev]'); if (el && has(el, '<MouseWheel>')) { e.preventDefault(); mouse(e, ['<MouseWheel>']); } }, { passive: false });
  document.addEventListener('pointerover', (e) => { const el = e.target.closest?.('[data-ev*="<Enter>"]'); if (el && !el.contains(e.relatedTarget)) send({ type: 'mouse', id: el.dataset.w, seq: '<Enter>', x: 1, y: 1 }); });
  document.addEventListener('pointerout', (e) => { const el = e.target.closest?.('[data-ev*="<Leave>"]'); if (el && !el.contains(e.relatedTarget)) send({ type: 'mouse', id: el.dataset.w, seq: '<Leave>', x: 1, y: 1 }); });
  document.addEventListener('dblclick', (e) => mouse(e, ['<Double-Button-1>', '<Double-1>', '<Double>']));
  document.addEventListener('click', (e) => {
    const q = (s) => e.target.closest?.(s); let b = q('[data-m]'); if (b) { desk.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open')); send({ type: 'menu', id: b.dataset.m }); return; }
    if ((b = q('[data-close]'))) { send({ type: 'close', id: b.dataset.close }); return; } if ((b = q('[data-tab]'))) { send({ type: 'tab', id: b.closest('.nb').dataset.w, value: Number(b.dataset.tab) }); return; }
    if ((b = q('th[data-h]'))) { send({ type: 'heading', id: b.closest('.tv').dataset.w, value: b.dataset.h }); return; } if ((b = q('button.bt[data-w]'))) { b.focus(); send({ type: 'command', id: b.dataset.w }); return; }
    const row = q('.ls li, .tv tbody tr'); if (row) { const w = row.closest('[data-w]'); const many = w.dataset.many === '1' || e.ctrlKey || e.metaKey; if (many) row.classList.toggle('on'); else { w.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); row.classList.add('on'); } w.tabIndex = 0; w.focus({ preventScroll: true }); known[w.dataset.w] = JSON.stringify(read(w)); send({ type: 'select', id: w.dataset.w, value: read(w), double: e.detail === 2 }); }
  });
  document.addEventListener('change', (e) => { const el = e.target; if (el.matches('.ck input')) { send({ type: 'command', id: el.dataset.w }); return; } if (el.matches('select[data-w], input[type=number]')) send({ type: 'value', id: el.dataset.w, value: el.value }); });
  document.addEventListener('input', (e) => { const el = e.target.closest?.('[data-w]'); if (!el || el.matches('select, .ck input, input[type=number]')) return; if (el.matches('input[type=range]')) { const o = el.parentElement.querySelector('output'); if (o) o.textContent = el.value; line = line.filter((x) => !(x.type === 'value' && x.id === el.dataset.w)); send({ type: 'value', id: el.dataset.w, value: el.value }); return; }
    if (el.dataset.live) { const long = el.matches('textarea, div.tx'); if (!long) known[el.dataset.w] = JSON.stringify(el.value); send({ type: 'value', id: el.dataset.w, value: long ? undefined : el.value, key: !lastKey || /^(Unidentified|Process|Dead)$/.test(lastKey) ? (/^delete/.test(e.inputType) ? 'BackSpace' : e.data || '') : lastKey }); } });
  const SYM = { Enter: 'Return', ' ': 'space', ArrowLeft: 'Left', ArrowRight: 'Right', ArrowUp: 'Up', ArrowDown: 'Down', Backspace: 'BackSpace', PageUp: 'Prior', PageDown: 'Next', Shift: 'Shift_L', Control: 'Control_L', Alt: 'Alt_L', '+': 'plus', '-': 'minus', '*': 'asterisk', '/': 'slash', '.': 'period', ',': 'comma', '=': 'equal', '(': 'parenleft', ')': 'parenright', '%': 'percent', '?': 'question', '!': 'exclam', ':': 'colon', ';': 'semicolon' };
  function key(e, phase) {
    if (e.target.closest?.('.veil')) return; const el = e.target.closest?.('[data-w]'); const win = (el || desk.querySelector('.win')).closest?.('.win') || desk.querySelector('.win:last-child'); if (!win) return; let sym = SYM[e.key] || e.key; const char = e.key.length === 1 ? e.key : { Enter: '\\r', Tab: '\\t', Escape: '\\x1b', Backspace: '\\b' }[e.key] || ''; if ((e.ctrlKey || e.metaKey) && e.key.length === 1) sym = 'Control-' + e.key.toLowerCase();
    lastKey = phase === 'down' ? sym : lastKey; const keys = ' ' + win.dataset.keys + ' '; const typing = el && el.matches('input.en, textarea, div.tx') && (e.key.length === 1 || /^(Backspace|Delete)$/.test(e.key)) && !e.ctrlKey && !e.metaKey;
    const mine = (s) => keys.includes(' ' + s + ' '); const used = phase === 'down' ? mine('<' + sym + '>') || mine('<Key>') || (e.key.length === 1 && mine(e.key)) : mine('<KeyRelease>') || mine('<KeyRelease-' + sym + '>');
    if (typing && el.dataset.live) return; if (!used) { if (phase === 'down' && sym === 'space' && el?.matches('button.bt')) return; return; }
    if (!typing && !el?.matches('textarea, div.tx') && /^(Left|Right|Up|Down|space|Prior|Next|Tab|Control-.)$/.test(sym) && !(el?.matches('input.en') && /^(Left|Right)$/.test(sym))) e.preventDefault(); if (/^Control-/.test(sym)) e.preventDefault();
    if (e.repeat && line.some((x) => x.type === 'key' && x.key === sym)) return; send({ type: 'key', id: el ? el.dataset.w : win.dataset.top, key: sym, char, phase });
  }
  document.addEventListener('keydown', (e) => key(e, 'down')); document.addEventListener('keyup', (e) => key(e, 'up'));
  desk.tabIndex = -1; send({ type: 'show' });
})();
<\/script>`;

/** The desktop with the windows of a tkinter program. */
function guiWindow(app, out) {
  const mine = currentRun();
  const el = h(`<div class="frame-wrap guiapp"><iframe class="preview-frame" sandbox="allow-scripts" title="${esc(app.title || 'tkinter')}"></iframe></div>`);
  const frame = $('iframe', el);
  frame.srcdoc = DESK.replaceAll('LANG', JSON.stringify(getLang()));
  const onMessage = async (e) => {
    if (!el.isConnected) { removeEventListener('message', onMessage); return; }
    const d = e.data;
    if (!d || d.__cs !== 'gui' || e.source !== frame.contentWindow) return;
    if (d.focus) { if (!el.contains(document.activeElement)) frame.focus({ preventScroll: true }); return; }
    if (d.tall) { frame.style.height = `${Math.min(720, Math.max(220, d.tall))}px`; return; }
    const r = mine === currentRun() ? (await callPython('cs_gui', 'event', d.m, out)) || { gone: true } : { gone: true };
    e.source?.postMessage({ __cs: 'gui-answer', r }, '*');
  };
  addEventListener('message', onMessage);
  return el;
}

/** Shows what a program has started: { kind: 'web' } or { kind: 'gui' }. */
export function openApp(app, out) {
  return app.kind === 'gui' ? guiWindow(app, out) : webWindow(app, out);
}
