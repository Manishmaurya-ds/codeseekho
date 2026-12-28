export default {
  id: 'js-it-more',
  title: { en: 'Practice 2: generators, lazily thought', hi: 'Practice 2: generators, aaram se sochne wale' },
  blocks: [
    { en: 'A generator produces only what somebody asks for. That is why it can describe endless things, and why it saves memory with huge files. The tests take a few values with `[...]` or `take`.', hi: 'Generator sirf wahi banata hai jo koi maange. Isliye endless cheezein bata sakta hai aur badi files mein memory bachata hai. Tests kuch values `[...]` ya `take` se lete hain.' },
    { exercise: { task: { en: '`days(start, n)`: `n` ISO dates from `start` on (UTC), one after the other.', hi: '`days(start, n)`: `start` se `n` ISO dates (UTC), ek ke baad ek.' }, starter: '', solution: `function* days(start, n) {
  const d = new Date(start);
  for (let i = 0; i < n; i++) {
    yield d.toISOString().slice(0, 10);
    d.setUTCDate(d.getUTCDate() + 1);
  }
}`, test: `return jsx({"do":[["x","[[...days('2026-02-27', 3)], [...days('2026-01-01', 0)]]"]]},["[[\\"2026-02-27\\", \\"2026-02-28\\", \\"2026-03-01\\"], []]"]);` } },
    { exercise: { task: { en: '`collatz(n)`: even: half, odd: 3n + 1, down to 1 (n and 1 included).', hi: '`collatz(n)`: even: aadha, odd: 3n + 1, 1 tak (n aur 1 shaamil).' }, starter: '', solution: `function* collatz(n) {
  while (n !== 1) {
    yield n;
    n = n % 2 ? 3 * n + 1 : n / 2;
  }
  yield 1;
}`, test: 'return jsx({"do":[["x","[[...collatz(6)], [...collatz(1)]]"]]},["[[6, 3, 10, 5, 16, 8, 4, 2, 1], [1]]"]);' } },
    { exercise: { task: { en: '`cycle(list)`: the values again and again without end; an empty list ends at once.', hi: '`cycle(list)`: values baar-baar bina ant; khaali list turant khatam.' }, starter: '', solution: `function* cycle(list) {
  while (list.length) yield* list;
}`, test: `return jsx({"do":[["x","[cycle(['a', 'b']).take(5).toArray(), [...cycle([])]]"]]},["[[\\"a\\", \\"b\\", \\"a\\", \\"b\\", \\"a\\"], []]"]);` } },
    { exercise: { task: { en: '`pairwise(iterable)`: neighbours `[1, 2]`, `[2, 3]` …; works with every iterable and holds only one old value.', hi: '`pairwise(iterable)`: padosi `[1, 2]`, `[2, 3]` …; har iterable par, sirf ek purani value rakhe.' }, starter: '', solution: `function* pairwise(iterable) {
  let before;
  let first = true;
  for (const x of iterable) {
    if (!first) yield [before, x];
    before = x;
    first = false;
  }
}`, test: `return jsx({"do":[["x","[[...pairwise([1, 2, 3])], [...pairwise('ab')], [...pairwise([1])]]"]]},["[[[1, 2], [2, 3]], [[\\"a\\", \\"b\\"]], []]"]);` } },
    { exercise: { task: { en: '`takeWhile(iterable, test)`: values as long as the test is true; `dropWhile(iterable, test)`: everything from the first false on.', hi: '`takeWhile(iterable, test)`: jab tak test true; `dropWhile(iterable, test)`: pehle false se aage sab.' }, starter: '', solution: `function* takeWhile(iterable, test) {
  for (const x of iterable) {
    if (!test(x)) return;
    yield x;
  }
}
function* dropWhile(iterable, test) {
  let open = false;
  for (const x of iterable) {
    open ||= !test(x);
    if (open) yield x;
  }
}`, test: 'return jsx({"do":[["x","(() => { const small = (x) => x < 3; return [[...takeWhile([1, 2, 3, 1], small)], [...dropWhile([1, 2, 3, 1], small)]]; })()"]]},["[[1, 2], [3, 1]]"]);' } },
    { exercise: { task: { en: '`mergeSortedGen(a, b)`: two ascending iterables as one ascending sequence, lazily (one value of each in the hand).', hi: '`mergeSortedGen(a, b)`: do badhte iterables ek badhte sequence mein, lazy (har ek ki ek value haath mein).' }, starter: '', solution: `function* mergeSortedGen(a, b) {
  const [x, y] = [a[Symbol.iterator](), b[Symbol.iterator]()];
  let [m, n] = [x.next(), y.next()];
  while (!m.done || !n.done) {
    if (n.done || (!m.done && m.value <= n.value)) {
      yield m.value;
      m = x.next();
    } else {
      yield n.value;
      n = y.next();
    }
  }
}`, test: 'return jsx({"do":[["x","[[...mergeSortedGen([1, 4, 6], [2, 3, 9])], [...mergeSortedGen([], [1])]]"]]},["[[1, 2, 3, 4, 6, 9], [1]]"]);' } },
    { exercise: { task: { en: `\`linesOf(chunks)\`: text arrives in pieces (\`'ab\\nc'\`, \`'d\\n'\`, \`'e'\`): yield whole lines, the rest at the end.`, hi: `\`linesOf(chunks)\`: text tukdon mein aata hai (\`'ab\\nc'\`, \`'d\\n'\`, \`'e'\`): poori lines, bacha ant mein.` }, starter: '', solution: `function* linesOf(chunks) {
  let rest = '';
  for (const piece of chunks) {
    const lines = (rest + piece).split('\\n');
    rest = lines.pop();
    yield* lines;
  }
  if (rest) yield rest;
}`, test: `return jsx({"do":[["x","[[...linesOf(['ab\\\\nc', 'd\\\\n', 'e'])], [...linesOf(['x\\\\n'])]]"]]},["[[\\"ab\\", \\"cd\\", \\"e\\"], [\\"x\\"]]"]);` } },
    { exercise: { task: { en: '`walkTree(node, depth = 0)`: goes through `{ name, children }` and yields `[depth, name]`, parents first.', hi: '`walkTree(node, depth = 0)`: `{ name, children }` par chale, `[depth, name]` de, parents pehle.' }, starter: '', solution: `function* walkTree(node, depth = 0) {
  yield [depth, node.name];
  for (const child of node.children ?? [])
    yield* walkTree(child, depth + 1);
}`, test: `return jsx({"do":[["x","[...walkTree({ name: 'src', children: [{ name: 'js', children: [{ name: 'a.js' }] }, { name: 'css' }] })]"]]},["[[0, \\"src\\"], [1, \\"js\\"], [2, \\"a.js\\"], [1, \\"css\\"]]"]);` } },
    { exercise: { task: { en: `\`ids(prefix)\`: endless ids \`t-1\`, \`t-2\` …; whoever calls \`next('reset')\` begins again at 1.`, hi: `\`ids(prefix)\`: endless ids \`t-1\`, \`t-2\` …; \`next('reset')\` bulane par phir 1 se.` }, starter: '', solution: `function* ids(prefix) {
  let n = 1;
  for (;;) {
    const wish = yield \`\${prefix}-\${n}\`;
    n = wish === 'reset' ? 1 : n + 1;
  }
}`, test: `return jsx({"do":[["x","(() => { const g = ids('t'); return [g.next().value, g.next().value, g.next('reset').value, g.next().value]; })()"]]},["[\\"t-1\\", \\"t-2\\", \\"t-1\\", \\"t-2\\"]"]);` } },
    { exercise: { task: { en: `\`closing(log)\`: yields 1, 2, 3; whatever happens (end, \`break\`, error), at the end \`'closed'\` is written into \`log\`.`, hi: `\`closing(log)\`: 1, 2, 3 de; kuch bhi ho (ant, \`break\`, error), ant mein \`log\` mein \`'closed'\`.` }, starter: '', solution: `function* closing(log) {
  try {
    yield 1;
    yield 2;
    yield 3;
  } finally {
    log.push('closed');
  }
}`, test: 'return jsx({"do":[["x","(() => { const log = []; for (const x of closing(log)) if (x === 2) break; const rest = [...closing(log)]; return [log, rest]; })()"]]},["[[\\"closed\\", \\"closed\\"], [1, 2, 3]]"]);' } },
    { exercise: { task: { en: '`spiralOut()`: endless places `[x, y]` around the start in a square spiral: right, down, left, up (y grows downwards), steps 1, 1, 2, 2, 3, 3 …', hi: '`spiralOut()`: start ke gird square spiral mein endless jagah `[x, y]`: right, down, left, up (y neeche badhta), steps 1, 1, 2, 2, 3, 3 …' }, starter: '', solution: `function* spiralOut() {
  let [x, y] = [0, 0];
  const ways = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ];
  yield [x, y];
  for (let i = 0; ; i++) {
    const [dx, dy] = ways[i % 4];
    for (let n = 0; n <= Math.floor(i / 2); n++) {
      x += dx;
      y += dy;
      yield [x, y];
    }
  }
}`, test: 'return jsx({"do":[["x","spiralOut().take(10).toArray()"]]},["[[0, 0], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1], [2, -1]]"]);' } },
    { exercise: { task: { en: `A phone book with a **default**: \`withDefault(object, make)\`: a proxy; reading a missing key creates it with \`make()\` (like Python's defaultdict): \`groups.fruit.push('fig')\` works at once.`, hi: `**Default** wali phone book: \`withDefault(object, make)\`: proxy; missing key padhte hi \`make()\` se bane (Python ke defaultdict jaisa): \`groups.fruit.push('fig')\` turant chale.` }, starter: '', solution: `const withDefault = (object, make) =>
  new Proxy(object, {
    get(target, key) {
      if (typeof key === 'string' && !(key in target)) target[key] = make();
      return target[key];
    },
  });`, test: `return jsx({"do":[["x","(() => { const o = {}; const g = withDefault(o, () => []); g.fruit.push('fig'); g.fruit.push('kiwi'); g.tea.push('mint'); return o; })()"]]},["{ fruit: [\\"fig\\", \\"kiwi\\"], tea: [\\"mint\\"] }"]);` } },
    { exercise: { task: { en: `\`typed(shape)\`: a proxy for \`{}\` that only accepts keys of \`shape\` with the right \`typeof\`; otherwise \`TypeError('age must be number')\` or \`TypeError('unknown key x')\`.`, hi: `\`typed(shape)\`: \`{}\` ka proxy jo sirf \`shape\` ki keys sahi \`typeof\` ke saath le; warna \`TypeError('age must be number')\` ya \`TypeError('unknown key x')\`.` }, starter: '', solution: `const typed = (shape) =>
  new Proxy(
    {},
    {
      set(target, key, value) {
        if (!Object.hasOwn(shape, key))
          throw new TypeError(\`unknown key \${key}\`);
        if (typeof value !== shape[key])
          throw new TypeError(\`\${key} must be \${shape[key]}\`);
        target[key] = value;
        return true;
      },
    },
  );`, test: `return jsx({"do":[["x","(() => { const p = typed({ age: 'number', name: 'string' }); const t = (f) => { try { f(); return 'ok'; } catch (e) { return e.message; } }; return [t(() => { p.age = 5; }), t(() => { p.age = '5'; }), t(() => { p.x = 1; }), p.age]; })()"]]},["[\\"ok\\", \\"age must be number\\", \\"unknown key x\\", 5]"]);` } },
    { exercise: { task: { en: `\`urlBuilder()\`: every property adds a part of the path, a call gives the text: \`urlBuilder().users.asha.posts()\` → \`'/users/asha/posts'\`.`, hi: `\`urlBuilder()\`: har property path ka hissa jode, call text de: \`urlBuilder().users.asha.posts()\` → \`'/users/asha/posts'\`.` }, starter: '', solution: `const urlBuilder = (path = '') =>
  new Proxy(() => path || '/', {
    get: (_, key) => urlBuilder(\`\${path}/\${key}\`),
  });`, test: 'return jsx({"do":[["x","[urlBuilder().users.asha.posts(), urlBuilder()()]"]]},["[\\"/users/asha/posts\\", \\"/\\"]"]);' } },
  ],
};
