export default {
  id: 'js-ms-store',
  title: { en: 'A state store and a router', hi: 'State store aur router' },
  blocks: [
    { exercise: { task: { en: `**Step 1.** \`createStore(reducer, state)\` → \`{ get, send, on }\`: \`send(action)\` calculates the new state with \`reducer(state, action)\`; only if it is really a different one, all listeners of \`on(f)\` are called with \`(now, before)\`; \`on\` gives a function to log off. A listener may log off while they are being called. Sending inside of a reducer: \`throw Error('not in a reducer')\`.`, hi: `**Step 1.** \`createStore(reducer, state)\` → \`{ get, send, on }\`: \`send(action)\` naya state \`reducer(state, action)\` se; sach mein alag ho tabhi \`on(f)\` ke saare listeners \`(now, before)\` se bulao; \`on\` hatne ka function de. Listener bulaye jaate waqt bhi hat sakta hai. Reducer ke andar send: \`throw Error('not in a reducer')\`.` }, starter: '// Step 1: write here', solution: `function createStore(reducer, state) {
  const listeners = new Set();
  let busy = false;
  return {
    get: () => state,
    on(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    send(action) {
      if (busy) throw Error('not in a reducer');
      const before = state;
      busy = true;
      try {
        state = reducer(state, action);
      } finally {
        busy = false;
      }
      if (state !== before)
        for (const f of [...listeners]) f(state, before);
      return action;
    },
  };
}`, test: `return jsx({"do":[["x","(() => { const log = []; const s = createStore((n, a) => (a === 'up' ? n + 1 : a === 'bad' ? s.send('up') : n), 0); const off = s.on((now, before) => log.push([now, before])); s.on(() => off()); s.send('up'); s.send('what'); s.send('up'); let e; try { s.send('bad'); } catch (x) { e = x.message; } s.send('up'); return [log, s.get(), e]; })()"]]},["[[[1, 0]], 3, \\"not in a reducer\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Middleware**: `withMiddleware(store, ...list)`: each one is `(store) => (next) => (action) => result`; the first of the list sees the action first; `next` calls the next one, the last `next` is the original `send`. Write also `thunk`: if the action is a function, it is called with `(send, get)` instead.', hi: '**Step 2.** **Middleware**: `withMiddleware(store, ...list)`: har ek `(store) => (next) => (action) => result`; list ka pehla action pehle dekhe; `next` agla bulaye, aakhri `next` asli `send`. `thunk` bhi likho: action function ho toh use `(send, get)` se bulao.' }, starter: `function createStore(reducer, state) {
  const listeners = new Set();
  let busy = false;
  return {
    get: () => state,
    on(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    send(action) {
      if (busy) throw Error('not in a reducer');
      const before = state;
      busy = true;
      try {
        state = reducer(state, action);
      } finally {
        busy = false;
      }
      if (state !== before)
        for (const f of [...listeners]) f(state, before);
      return action;
    },
  };
}

// Step 2: write here`, solution: `function createStore(reducer, state) {
  const listeners = new Set();
  let busy = false;
  return {
    get: () => state,
    on(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    send(action) {
      if (busy) throw Error('not in a reducer');
      const before = state;
      busy = true;
      try {
        state = reducer(state, action);
      } finally {
        busy = false;
      }
      if (state !== before)
        for (const f of [...listeners]) f(state, before);
      return action;
    },
  };
}

function withMiddleware(store, ...list) {
  const api = { ...store, send: (action) => chain(action) };
  const chain = list
    .map((m) => m(api))
    .reduceRight((next, m) => m(next), store.send);
  return api;
}
const thunk = (store) => (next) => (action) =>
  typeof action === 'function'
    ? action(store.send, store.get)
    : next(action);`, test: `return jsx({"do":[["x","(() => { const log = []; const base = createStore((n, a) => n + a, 0); const logger = (name) => () => (next) => (a) => { log.push(\`\${name} \${typeof a === 'function' ? 'f' : a}\`); return next(a); }; const s = withMiddleware(base, logger('A'), thunk, logger('B')); s.send(5); s.send((send, get) => { send(get() * 2); }); return [log, s.get()]; })()"]]},["[[\\"A 5\\", \\"B 5\\", \\"A f\\", \\"A 10\\", \\"B 10\\"], 15]"]);` } },
    { exercise: { task: { en: `**Step 3.** **Router**: \`createRouter(routes)\` with \`{ '/': 'home', '/users/:id': 'user', '/files/*': 'files' }\`: \`match('/users/7?tab=2')\` → \`{ name: 'user', params: { id: '7' }, query: { tab: '2' } }\`; \`*\` takes the rest as \`params.rest\`; parameters are decoded (\`%20\`); a slash at the end does not matter; nothing fits: \`null\`. More exact routes win: fixed text before \`:x\` before \`*\`.`, hi: `**Step 3.** **Router**: \`createRouter(routes)\`, \`{ '/': 'home', '/users/:id': 'user', '/files/*': 'files' }\`: \`match('/users/7?tab=2')\` → \`{ name: 'user', params: { id: '7' }, query: { tab: '2' } }\`; \`*\` baaki \`params.rest\` mein; parameters decode (\`%20\`); ant ka slash farq nahi; kuch fit nahi: \`null\`. Zyada exact route jeete: fixed text, phir \`:x\`, phir \`*\`.` }, starter: `function createStore(reducer, state) {
  const listeners = new Set();
  let busy = false;
  return {
    get: () => state,
    on(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    send(action) {
      if (busy) throw Error('not in a reducer');
      const before = state;
      busy = true;
      try {
        state = reducer(state, action);
      } finally {
        busy = false;
      }
      if (state !== before)
        for (const f of [...listeners]) f(state, before);
      return action;
    },
  };
}

function withMiddleware(store, ...list) {
  const api = { ...store, send: (action) => chain(action) };
  const chain = list
    .map((m) => m(api))
    .reduceRight((next, m) => m(next), store.send);
  return api;
}
const thunk = (store) => (next) => (action) =>
  typeof action === 'function'
    ? action(store.send, store.get)
    : next(action);

// Step 3: write here`, solution: `function createStore(reducer, state) {
  const listeners = new Set();
  let busy = false;
  return {
    get: () => state,
    on(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    send(action) {
      if (busy) throw Error('not in a reducer');
      const before = state;
      busy = true;
      try {
        state = reducer(state, action);
      } finally {
        busy = false;
      }
      if (state !== before)
        for (const f of [...listeners]) f(state, before);
      return action;
    },
  };
}

function withMiddleware(store, ...list) {
  const api = { ...store, send: (action) => chain(action) };
  const chain = list
    .map((m) => m(api))
    .reduceRight((next, m) => m(next), store.send);
  return api;
}
const thunk = (store) => (next) => (action) =>
  typeof action === 'function'
    ? action(store.send, store.get)
    : next(action);

function createRouter(routes) {
  const rank = (path) =>
    path
      .split('/')
      .map((p) => (p === '*' ? 2 : p[0] === ':' ? 1 : 0))
      .join('');
  const list = Object.entries(routes)
    .sort(([a], [b]) => rank(a).localeCompare(rank(b)))
    .map(([path, name]) => {
      const keys = [];
      const source = path
        .replace(/\\/$/, '')
        .split('/')
        .map((p) => {
          if (p === '*') {
            keys.push('rest');
            return '(.*)';
          }
          if (p[0] === ':') {
            keys.push(p.slice(1));
            return '([^/]+)';
          }
          return p.replace(/[.+?^\${}()|[\\]\\\\]/g, '\\\\$&');
        })
        .join('/');
      return { name, keys, pattern: new RegExp(\`^\${source}/?$\`) };
    });
  return {
    match(url) {
      const [path, query = ''] = url.split('?');
      for (const { name, keys, pattern } of list) {
        const m = path.match(pattern);
        if (m)
          return {
            name,
            params: Object.fromEntries(
              keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]),
            ),
            query: Object.fromEntries(new URLSearchParams(query)),
          };
      }
      return null;
    },
  };
}`, test: `return jsx({"do":[["x","(() => { const r = createRouter({ '/files/*': 'files', '/users/:id': 'user', '/': 'home', '/users/new': 'new', '/a/:x/b/:y': 'two' }); return ['/', '/users/7?tab=2', '/users/new', '/files/a/b.txt', '/users/Mia%20S/', '/a/1/b/2', '/nothing'].map((u) => r.match(u)); })()"]]},["[{ name: \\"home\\", params: {}, query: {} }, { name: \\"user\\", params: { id: \\"7\\" }, query: { tab: \\"2\\" } }, { name: \\"new\\", params: {}, query: {} }, { name: \\"files\\", params: { rest: \\"a/b.txt\\" }, query: {} }, { name: \\"user\\", params: { id: \\"Mia S\\" }, query: {} }, { name: \\"two\\", params: { x: \\"1\\", y: \\"2\\" }, query: {} }, null]"]);` } },
  ],
};
