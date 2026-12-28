export default {
  id: 'js-ft-10',
  title: { en: 'Test 10: for professionals', hi: 'Test 10: professionals ke liye' },
  blocks: [
    { exercise: { task: { en: `Write the function \`sameInside\`. Are two values equal in depth: objects, arrays, dates, \`NaN\`; order of the keys does not matter?

- \`sameInside({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })\` → \`true\`
- \`sameInside([1], { 0: 1 })\` → \`false\``, hi: `Function \`sameInside\` likho. Kya do values andar tak barabar: objects, arrays, dates, \`NaN\`; keys ka order matter nahi?

- \`sameInside({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })\` → \`true\`
- \`sameInside([1], { 0: 1 })\` → \`false\`` }, starter: `function sameInside(a, b) {
  
}`, solution: `function sameInside(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    a === null ||
    b === null
  )
    return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
  if (a instanceof Date) return a.getTime() === b.getTime();
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && sameInside(a[k], b[k]))
  );
}`, test: 'return jsx({"f":"sameInside","args":["{ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }","[1], { 0: 1 }","NaN, NaN","new Date(1), new Date(2)"]},["true","false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`diffObjects\`. What changed between two objects? \`{ added: [keys], removed: [keys], changed: [keys] }\`, each sorted.

- \`diffObjects({ a: 1, b: 2, c: 3 }, { a: 1, b: 5, d: 4 })\` → \`{ added: ["d"], removed: ["c"], changed: ["b"] }\`
- \`diffObjects({}, {})\` → \`{ added: [], removed: [], changed: [] }\``, hi: `Function \`diffObjects\` likho. Do objects mein kya badla? \`{ added: [keys], removed: [keys], changed: [keys] }\`, sorted.

- \`diffObjects({ a: 1, b: 2, c: 3 }, { a: 1, b: 5, d: 4 })\` → \`{ added: ["d"], removed: ["c"], changed: ["b"] }\`
- \`diffObjects({}, {})\` → \`{ added: [], removed: [], changed: [] }\`` }, starter: `function diffObjects(x, y) {
  
}`, solution: `function diffObjects(x, y) {
  return {
    added: Object.keys(y)
      .filter((k) => !Object.hasOwn(x, k))
      .sort(),
    removed: Object.keys(x)
      .filter((k) => !Object.hasOwn(y, k))
      .sort(),
    changed: Object.keys(x)
      .filter((k) => Object.hasOwn(y, k) && x[k] !== y[k])
      .sort(),
  };
}`, test: 'return jsx({"f":"diffObjects","args":["{ a: 1, b: 2, c: 3 }, { a: 1, b: 5, d: 4 }","{}, {}"]},[["{ added: [\\"d\\"], removed: [\\"c\\"], changed: [\\"b\\"] }","{ added: [\\"d\\"], changed: [\\"b\\"], removed: [\\"c\\"] }"],["{ added: [], removed: [], changed: [] }","{ added: [], changed: [], removed: [] }"]]);' } },
    { exercise: { task: { en: `Write the function \`ttlCache\`. A cache whose entries are valid for \`ttl\` milliseconds (time is handed over). Steps \`['set', key, value, time]\`, \`['get', key, time]\`; results of all \`get\` (old or missing: null).

- \`ttlCache(100, [['set', 'a', 1, 0], ['get', 'a', 50], ['get', 'a', 100], ['get', 'b', 0]])\` → \`[1, null, null]\`
- \`ttlCache(10, [])\` → \`[]\``, hi: `Function \`ttlCache\` likho. Cache jiski entries \`ttl\` milliseconds valid (time diya jaata hai). Steps \`['set', key, value, time]\`, \`['get', key, time]\`; saare \`get\` (purana/nahi: null).

- \`ttlCache(100, [['set', 'a', 1, 0], ['get', 'a', 50], ['get', 'a', 100], ['get', 'b', 0]])\` → \`[1, null, null]\`
- \`ttlCache(10, [])\` → \`[]\`` }, starter: `function ttlCache(ttl, steps) {
  
}`, solution: `function ttlCache(ttl, steps) {
  const map = new Map();
  const out = [];
  for (const [kind, key, x, time] of steps) {
    if (kind === 'set') map.set(key, { value: x, end: time + ttl });
    else {
      const e = map.get(key);
      out.push(e && x < e.end ? e.value : null);
    }
  }
  return out;
}`, test: `return jsx({"f":"ttlCache","args":["100, [['set', 'a', 1, 0], ['get', 'a', 50], ['get', 'a', 100], ['get', 'b', 0]]","10, []"]},["[1, null, null]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`findRoute\`. Which route fits? \`match(['/users/:id/posts', '/about'], '/users/7/posts')\` → \`{ route, params: { id: '7' } }\`, otherwise null.

- \`findRoute(['/users/:id/posts', '/about'], '/users/7/posts')\` → \`{ route: "/users/:id/posts", params: { id: "7" } }\`
- \`findRoute(['/a'], '/b')\` → \`null\``, hi: `Function \`findRoute\` likho. Kaunsa route fit? \`match(['/users/:id/posts', '/about'], '/users/7/posts')\` → \`{ route, params: { id: '7' } }\`, warna null.

- \`findRoute(['/users/:id/posts', '/about'], '/users/7/posts')\` → \`{ route: "/users/:id/posts", params: { id: "7" } }\`
- \`findRoute(['/a'], '/b')\` → \`null\`` }, starter: `function findRoute(routes, path) {
  
}`, solution: `function findRoute(routes, path) {
  const parts = path.split('/');
  for (const route of routes) {
    const names = route.split('/');
    if (names.length !== parts.length) continue;
    if (!names.every((n, i) => n[0] === ':' || n === parts[i])) continue;
    return {
      route,
      params: Object.fromEntries(
        names.flatMap((n, i) =>
          n[0] === ':' ? [[n.slice(1), parts[i]]] : [],
        ),
      ),
    };
  }
  return null;
}`, test: `return jsx({"f":"findRoute","args":["['/users/:id/posts', '/about'], '/users/7/posts'","['/a'], '/b'","['/a'], '/a'"]},[["{ route: \\"/users/:id/posts\\", params: { id: \\"7\\" } }","{ params: { id: \\"7\\" }, route: \\"/users/:id/posts\\" }"],"null",["{ route: \\"/a\\", params: {} }","{ params: {}, route: \\"/a\\" }"]]);` } },
    { exercise: { task: { en: `Write the function \`withCustomer\`. An inner join: every order gets the \`name\` of its customer (\`order.customer\` = \`customer.id\`); orders without a customer disappear. In O(n + m) with a \`Map\`.

- \`withCustomer([{ id: 1, customer: 7 }, { id: 2, customer: 8 }], [{ id: 7, name: 'Mia' }])\` → \`[{ id: 1, customer: 7, name: "Mia" }]\`
- \`withCustomer([], [])\` → \`[]\``, hi: `Function \`withCustomer\` likho. Inner join: har order ko customer ka \`name\` (\`order.customer\` = \`customer.id\`); bina customer wale orders gayab. \`Map\` se O(n + m).

- \`withCustomer([{ id: 1, customer: 7 }, { id: 2, customer: 8 }], [{ id: 7, name: 'Mia' }])\` → \`[{ id: 1, customer: 7, name: "Mia" }]\`
- \`withCustomer([], [])\` → \`[]\`` }, starter: `function withCustomer(orders, customers) {
  
}`, solution: `function withCustomer(orders, customers) {
  const names = new Map(customers.map((c) => [c.id, c.name]));
  return orders
    .filter((o) => names.has(o.customer))
    .map((o) => ({ ...o, name: names.get(o.customer) }));
}`, test: `return jsx({"f":"withCustomer","args":["[{ id: 1, customer: 7 }, { id: 2, customer: 8 }], [{ id: 7, name: 'Mia' }]","[], []"]},[["[{ id: 1, customer: 7, name: \\"Mia\\" }]","[{ customer: 7, id: 1, name: \\"Mia\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`safeHtml\`. A tag function: everything inserted is made safe (\`& < > " '\`), the fixed parts stay. Use it for \`\` safe\`<b>\${name}</b>\` \`\`.

- \`safeHtml('<script>')\` → \`"<b>&lt;script&gt;</b>"\`
- \`safeHtml("O'Hara & Co")\` → \`"<b>O&#39;Hara &amp; Co</b>"\``, hi: `Function \`safeHtml\` likho. Tag function: jo bhi daala jaaye safe ho (\`& < > " '\`), fixed parts wahi. \`\` safe\`<b>\${name}</b>\` \`\` ke liye use karo.

- \`safeHtml('<script>')\` → \`"<b>&lt;script&gt;</b>"\`
- \`safeHtml("O'Hara & Co")\` → \`"<b>O&#39;Hara &amp; Co</b>"\`` }, starter: `function safeHtml(name) {
  
}`, solution: `function safeHtml(name) {
  const signs = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  const safe = (texts, ...values) =>
    texts.reduce(
      (all, t, i) =>
        all +
        String(values[i - 1]).replace(/[&<>"']/g, (c) => signs[c]) +
        t,
    );
  return safe\`<b>\${name}</b>\`;
}`, test: `return jsx({"f":"safeHtml","args":["'<script>'","\\"O'Hara & Co\\""]},["\\"<b>&lt;script&gt;</b>\\"","\\"<b>O&#39;Hara &amp; Co</b>\\""]);` } },
    { exercise: { task: { en: `Write the function \`middleware\`. Express in small: \`run([m1, m2], request)\`; each gets \`(request, next)\`; whoever does not call \`next\` ends the chain. Give the \`log\` that they write into \`request.log\`.

- \`middleware([(r, next) => { r.log.push('a'); next(); r.log.push('A'); }, (r, next) => { r.log.push('b'); next(); }])\` → \`["a", "b", "A"]\`
- \`middleware([(r) => r.log.push('stop'), (r) => r.log.push('never')])\` → \`["stop"]\``, hi: `Function \`middleware\` likho. Chhota Express: \`run([m1, m2], request)\`; har ek ko \`(request, next)\`; jo \`next\` na bulaye chain khatam. \`request.log\` do.

- \`middleware([(r, next) => { r.log.push('a'); next(); r.log.push('A'); }, (r, next) => { r.log.push('b'); next(); }])\` → \`["a", "b", "A"]\`
- \`middleware([(r) => r.log.push('stop'), (r) => r.log.push('never')])\` → \`["stop"]\`` }, starter: `function middleware(list) {
  
}`, solution: `function middleware(list) {
  const request = { log: [] };
  const start = (i) => list[i]?.(request, () => start(i + 1));
  start(0);
  return request.log;
}`, test: `return jsx({"f":"middleware","args":["[(r, next) => { r.log.push('a'); next(); r.log.push('A'); }, (r, next) => { r.log.push('b'); next(); }]","[(r) => r.log.push('stop'), (r) => r.log.push('never')]"]},["[\\"a\\", \\"b\\", \\"A\\"]","[\\"stop\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`scanFirst\`. \`scan(list, f, start)\`: like \`reduce\`, but give all intermediate results. As a generator, so that endless sources work; take the first \`n\`.

- \`scanFirst([1, 2, 3, 4], (a, b) => a + b, 0, 3)\` → \`[1, 3, 6]\`
- \`scanFirst([], (a) => a, 1, 5)\` → \`[]\``, hi: `Function \`scanFirst\` likho. \`scan(list, f, start)\`: \`reduce\` jaisa, par saare beech ke results. Generator, taaki endless sources chalein; pehle \`n\` lo.

- \`scanFirst([1, 2, 3, 4], (a, b) => a + b, 0, 3)\` → \`[1, 3, 6]\`
- \`scanFirst([], (a) => a, 1, 5)\` → \`[]\`` }, starter: `function scanFirst(list, f, start, n) {
  
}`, solution: `function scanFirst(list, f, start, n) {
  function* scan(source) {
    let state = start;
    for (const x of source) {
      state = f(state, x);
      yield state;
    }
  }
  return scan(list).take(n).toArray();
}`, test: 'return jsx({"f":"scanFirst","args":["[1, 2, 3, 4], (a, b) => a + b, 0, 3","[], (a) => a, 1, 5"]},["[1, 3, 6]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`loadOrder\`. In which order must files be loaded? \`{ app: ['ui', 'data'], ui: ['data'], data: [] }\`; what is needed comes first; in the order of the keys otherwise; a circle: null.

- \`loadOrder({ app: ['ui', 'data'], ui: ['data'], data: [] })\` → \`["data", "ui", "app"]\`
- \`loadOrder({ a: ['b'], b: ['a'] })\` → \`null\``, hi: `Function \`loadOrder\` likho. Files kis order mein load? \`{ app: ['ui', 'data'], ui: ['data'], data: [] }\`; jo chahiye woh pehle; warna keys ke order mein; chakkar: null.

- \`loadOrder({ app: ['ui', 'data'], ui: ['data'], data: [] })\` → \`["data", "ui", "app"]\`
- \`loadOrder({ a: ['b'], b: ['a'] })\` → \`null\`` }, starter: `function loadOrder(files) {
  
}`, solution: `function loadOrder(files) {
  const out = [];
  const state = {};
  const visit = (name) => {
    if (state[name] === 'done') return true;
    if (state[name] === 'open') return false;
    state[name] = 'open';
    if (!files[name].every(visit)) return false;
    state[name] = 'done';
    out.push(name);
    return true;
  };
  return Object.keys(files).every(visit) ? out : null;
}`, test: `return jsx({"f":"loadOrder","args":["{ app: ['ui', 'data'], ui: ['data'], data: [] }","{ a: ['b'], b: ['a'] }"]},["[\\"data\\", \\"ui\\", \\"app\\"]","null"]);` } },
    { exercise: { task: { en: `Write the function \`rateLimit\`. A sliding window: at most \`max\` calls in any \`span\` milliseconds. \`times\` in ascending order: true (allowed) or false for each; rejected calls do not count.

- \`rateLimit([0, 10, 20, 105, 111], 2, 100)\` → \`[true, true, false, true, true]\`
- \`rateLimit([], 1, 1)\` → \`[]\``, hi: `Function \`rateLimit\` likho. Sliding window: kisi bhi \`span\` milliseconds mein zyada se zyada \`max\` calls. \`times\` badhte: har ek true (allowed) ya false; reject calls nahi ginte.

- \`rateLimit([0, 10, 20, 105, 111], 2, 100)\` → \`[true, true, false, true, true]\`
- \`rateLimit([], 1, 1)\` → \`[]\`` }, starter: `function rateLimit(times, max, span) {
  
}`, solution: `function rateLimit(times, max, span) {
  const passed = [];
  return times.map((t) => {
    while (passed.length && passed[0] <= t - span) passed.shift();
    if (passed.length >= max) return false;
    passed.push(t);
    return true;
  });
}`, test: 'return jsx({"f":"rateLimit","args":["[0, 10, 20, 105, 111], 2, 100","[], 1, 1"]},["[true, true, false, true, true]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`csvMoney\`. Read CSV with a header, \`;\` as separator and quotes (\`"a;b"\`), and give the sum of the column \`name\`. Decimal comma!

- \`csvMoney('item;price\\n"tea; hot";20,5\\ncup;4', 'price')\` → \`24.5\`
- \`csvMoney('a\\n', 'a')\` → \`0\``, hi: `Function \`csvMoney\` likho. Header wala CSV, \`;\` separator, quotes (\`"a;b"\`); column \`name\` ka jod. Decimal comma!

- \`csvMoney('item;price\\n"tea; hot";20,5\\ncup;4', 'price')\` → \`24.5\`
- \`csvMoney('a\\n', 'a')\` → \`0\`` }, starter: `function csvMoney(text, name) {
  
}`, solution: `function csvMoney(text, name) {
  const split = (line) =>
    [...line.matchAll(/(?:^|;)(?:"([^"]*)"|([^;]*))/g)].map(
      (m) => m[1] ?? m[2],
    );
  const [head, ...rows] = text.split('\\n').filter(Boolean).map(split);
  const at = head.indexOf(name);
  return rows.reduce((sum, r) => sum + Number(r[at].replace(',', '.')), 0);
}`, test: `return jsx({"f":"csvMoney","args":["'item;price\\\\n\\"tea; hot\\";20,5\\\\ncup;4', 'price'","'a\\\\n', 'a'"]},["24.5","0"]);` } },
    { exercise: { task: { en: `Write the function \`bitFlags\`. Rights as bits: read 1, write 2, delete 4, admin 8. Which rights does the number \`n\` contain?

- \`bitFlags(5)\` → \`["read", "delete"]\`
- \`bitFlags(0)\` → \`[]\``, hi: `Function \`bitFlags\` likho. Rights bits mein: read 1, write 2, delete 4, admin 8. Number \`n\` mein kaunse rights?

- \`bitFlags(5)\` → \`["read", "delete"]\`
- \`bitFlags(0)\` → \`[]\`` }, starter: `function bitFlags(n) {
  
}`, solution: `function bitFlags(n) {
  return ['read', 'write', 'delete', 'admin'].filter(
    (_, i) => n & (1 << i),
  );
}`, test: 'return jsx({"f":"bitFlags","args":["5","0","15"]},["[\\"read\\", \\"delete\\"]","[]","[\\"read\\", \\"write\\", \\"delete\\", \\"admin\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`versionsSorted\`. Sort version numbers correctly (\`'1.10.0'\` after \`'1.9.3'\`), \`'2.0.0-beta'\` before \`'2.0.0'\`.

- \`versionsSorted(['2.0.0', '1.10.0', '2.0.0-beta', '1.9.3'])\` → \`["1.9.3", "1.10.0", "2.0.0-beta", "2.0.0"]\`
- \`versionsSorted([])\` → \`[]\``, hi: `Function \`versionsSorted\` likho. Version numbers sahi sort (\`'1.10.0'\` \`'1.9.3'\` ke baad), \`'2.0.0-beta'\` \`'2.0.0'\` se pehle.

- \`versionsSorted(['2.0.0', '1.10.0', '2.0.0-beta', '1.9.3'])\` → \`["1.9.3", "1.10.0", "2.0.0-beta", "2.0.0"]\`
- \`versionsSorted([])\` → \`[]\`` }, starter: `function versionsSorted(list) {
  
}`, solution: `function versionsSorted(list) {
  const parse = (v) => {
    const [numbers, extra] = v.split('-');
    return [...numbers.split('.').map(Number), extra ? 0 : 1];
  };
  return list.toSorted((a, b) => {
    const [x, y] = [parse(a), parse(b)];
    const i = x.findIndex((n, k) => n !== y[k]);
    return i < 0 ? 0 : x[i] - y[i];
  });
}`, test: `return jsx({"f":"versionsSorted","args":["['2.0.0', '1.10.0', '2.0.0-beta', '1.9.3']","[]"]},["[\\"1.9.3\\", \\"1.10.0\\", \\"2.0.0-beta\\", \\"2.0.0\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`observeLog\`. An observable value: \`subscribe(f)\` calls \`f\` at once and with every change, and gives a function that ends it. Log of \`steps\`: numbers are set, \`'sub'\` subscribes, \`'off'\` ends.

- \`observeLog([1, 'sub', 2, 2, 3, 'off', 4])\` → \`[1, 2, 3]\`
- \`observeLog(['sub'])\` → \`[0]\``, hi: `Function \`observeLog\` likho. Observable value: \`subscribe(f)\` turant aur har badlaav par \`f\`, aur band karne ka function de. \`steps\` ka log: numbers set, \`'sub'\` subscribe, \`'off'\` band.

- \`observeLog([1, 'sub', 2, 2, 3, 'off', 4])\` → \`[1, 2, 3]\`
- \`observeLog(['sub'])\` → \`[0]\`` }, starter: `function observeLog(steps) {
  
}`, solution: `function observeLog(steps) {
  const listeners = new Set();
  let value = 0;
  const subscribe = (f) => {
    listeners.add(f);
    f(value);
    return () => listeners.delete(f);
  };
  const log = [];
  let off = () => {};
  for (const s of steps) {
    if (s === 'sub') off = subscribe((x) => log.push(x));
    else if (s === 'off') off();
    else if (s !== value) {
      value = s;
      for (const f of listeners) f(value);
    }
  }
  return log;
}`, test: `return jsx({"f":"observeLog","args":["[1, 'sub', 2, 2, 3, 'off', 4]","['sub']"]},["[1, 2, 3]","[0]"]);` } },
    { exercise: { task: { en: `Write the function \`decodeToken\`. A login token has three parts with dots; the middle one is Base64url JSON (\`-\` for \`+\`, \`_\` for \`/\`, no \`=\`). Read it (without checking the signature: only the server can do that).

- \`decodeToken('x.eyJuYW1lIjoiTWlhIiwiYWdlIjoyMX0.y')\` → \`{ name: "Mia", age: 21 }\`
- \`decodeToken('x.e30.y')\` → \`{}\``, hi: `Function \`decodeToken\` likho. Login token ke teen hisse dots se; beech wala Base64url JSON (\`+\` ki jagah \`-\`, \`/\` ki \`_\`, \`=\` nahi). Padho (signature check nahi: woh sirf server kar sakta hai).

- \`decodeToken('x.eyJuYW1lIjoiTWlhIiwiYWdlIjoyMX0.y')\` → \`{ name: "Mia", age: 21 }\`
- \`decodeToken('x.e30.y')\` → \`{}\`` }, starter: `function decodeToken(token) {
  
}`, solution: `function decodeToken(token) {
  return JSON.parse(
    atob(token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/')),
  );
}`, test: `return jsx({"f":"decodeToken","args":["'x.eyJuYW1lIjoiTWlhIiwiYWdlIjoyMX0.y'","'x.e30.y'"]},[["{ name: \\"Mia\\", age: 21 }","{ age: 21, name: \\"Mia\\" }"],"{}"]);` } },
  ],
};
