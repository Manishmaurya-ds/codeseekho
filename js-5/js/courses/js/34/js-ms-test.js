export default {
  id: 'js-ms-test',
  title: { en: 'A test framework and a scheduler', hi: 'Test framework aur scheduler' },
  blocks: [
    { exercise: { task: { en: `**Step 1.** \`expect(value)\` with \`toBe\` (\`Object.is\`), \`toEqual\` (deep), \`toContain\`, \`toThrow(text?)\`, and \`not\` in front of each. A failure throws \`Error('Expected 3 to be 4')\`; the words: \`to be\`, \`to equal\`, \`to contain\`, \`to throw\` (values with \`JSON.stringify\`), with \`not\`: \`Expected 3 not to be 3\`.`, hi: `**Step 1.** \`expect(value)\`: \`toBe\` (\`Object.is\`), \`toEqual\` (deep), \`toContain\`, \`toThrow(text?)\`, aur har ek ke aage \`not\`. Fail par \`Error('Expected 3 to be 4')\` throw; words: \`to be\`, \`to equal\`, \`to contain\`, \`to throw\` (values \`JSON.stringify\` se), \`not\` ke saath: \`Expected 3 not to be 3\`.` }, starter: '// Step 1: write here', solution: `function equal(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    !a ||
    !b ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]))
  );
}
function expect(value, not = false) {
  const show = (x) =>
    typeof x === 'function' ? 'function' : JSON.stringify(x);
  const check = (ok, words) => {
    if (ok === not)
      throw Error(\`Expected \${show(value)}\${not ? ' not' : ''} \${words}\`);
  };
  return {
    get not() {
      return expect(value, !not);
    },
    toBe: (x) => check(Object.is(value, x), \`to be \${show(x)}\`),
    toEqual: (x) => check(equal(value, x), \`to equal \${show(x)}\`),
    toContain: (x) => check(value.includes(x), \`to contain \${show(x)}\`),
    toThrow(text = '') {
      let error = null;
      try {
        value();
      } catch (e) {
        error = e;
      }
      check(
        error !== null && error.message.includes(text),
        \`to throw\${text ? \` \${show(text)}\` : ''}\`,
      );
    },
  };
}`, test: `return jsx({"do":[["x","(() => { const go = (f) => { try { f(); return 'ok'; } catch (e) { return e.message; } }; return [go(() => expect(3).toBe(3)), go(() => expect(3).toBe(4)), go(() => expect({ a: [1] }).toEqual({ a: [1] })), go(() => expect([1, 2]).toEqual([1])), go(() => expect('tea').not.toContain('ea')), go(() => expect(() => { throw Error('no tea'); }).toThrow('tea')), go(() => expect(() => 1).toThrow()), go(() => expect(NaN).toBe(NaN))]; })()"]]},["[\\"ok\\", \\"Expected 3 to be 4\\", \\"ok\\", \\"Expected [1,2] to equal [1]\\", \\"Expected \\\\\\"tea\\\\\\" not to contain \\\\\\"ea\\\\\\"\\", \\"ok\\", \\"Expected function to throw\\", \\"ok\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `suite()` gives `{ describe, it, beforeEach, run }`: `describe` can be nested, `it` collects, `run()` executes all in order (also asynchronous ones; a test that takes longer than 100 ms fails with `Timeout`) and gives `{ passed, failed, lines }` with lines such as `✓ cart > adds` and `✗ cart > pays: Expected 1 to be 2`. `beforeEach` counts for its `describe` and all inside.', hi: '**Step 2.** `suite()` `{ describe, it, beforeEach, run }` de: `describe` andar `describe`, `it` jama kare, `run()` sab order mein (async bhi; 100 ms se zyada `Timeout` se fail) aur `{ passed, failed, lines }` de, lines `✓ cart > adds`, `✗ cart > pays: Expected 1 to be 2`. `beforeEach` apne `describe` aur andar ke sab ke liye.' }, starter: `function equal(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    !a ||
    !b ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]))
  );
}
function expect(value, not = false) {
  const show = (x) =>
    typeof x === 'function' ? 'function' : JSON.stringify(x);
  const check = (ok, words) => {
    if (ok === not)
      throw Error(\`Expected \${show(value)}\${not ? ' not' : ''} \${words}\`);
  };
  return {
    get not() {
      return expect(value, !not);
    },
    toBe: (x) => check(Object.is(value, x), \`to be \${show(x)}\`),
    toEqual: (x) => check(equal(value, x), \`to equal \${show(x)}\`),
    toContain: (x) => check(value.includes(x), \`to contain \${show(x)}\`),
    toThrow(text = '') {
      let error = null;
      try {
        value();
      } catch (e) {
        error = e;
      }
      check(
        error !== null && error.message.includes(text),
        \`to throw\${text ? \` \${show(text)}\` : ''}\`,
      );
    },
  };
}

// Step 2: write here`, solution: `function equal(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    !a ||
    !b ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]))
  );
}
function expect(value, not = false) {
  const show = (x) =>
    typeof x === 'function' ? 'function' : JSON.stringify(x);
  const check = (ok, words) => {
    if (ok === not)
      throw Error(\`Expected \${show(value)}\${not ? ' not' : ''} \${words}\`);
  };
  return {
    get not() {
      return expect(value, !not);
    },
    toBe: (x) => check(Object.is(value, x), \`to be \${show(x)}\`),
    toEqual: (x) => check(equal(value, x), \`to equal \${show(x)}\`),
    toContain: (x) => check(value.includes(x), \`to contain \${show(x)}\`),
    toThrow(text = '') {
      let error = null;
      try {
        value();
      } catch (e) {
        error = e;
      }
      check(
        error !== null && error.message.includes(text),
        \`to throw\${text ? \` \${show(text)}\` : ''}\`,
      );
    },
  };
}

function suite() {
  const tests = [];
  let path = [];
  let before = [];
  return {
    describe(name, f) {
      const old = [path, before];
      path = [...path, name];
      before = [...before];
      f();
      [path, before] = old;
    },
    beforeEach: (f) => before.push(f),
    it(name, f) {
      const hooks = before;
      tests.push({ name: [...path, name].join(' > '), f, hooks });
    },
    async run() {
      const lines = [];
      let passed = 0;
      for (const { name, f, hooks } of tests) {
        let timer;
        try {
          for (const h of hooks) await h();
          await Promise.race([
            f(),
            new Promise((_, no) => {
              timer = setTimeout(() => no(Error('Timeout')), 100);
            }),
          ]);
          passed++;
          lines.push(\`✓ \${name}\`);
        } catch (e) {
          lines.push(\`✗ \${name}: \${e.message}\`);
        } finally {
          clearTimeout(timer);
        }
      }
      return { passed, failed: tests.length - passed, lines };
    },
  };
}`, test: `return jsx({"do":[["x","(async () => { const { describe, it, beforeEach, run } = suite(); let cart; describe('cart', () => { beforeEach(() => { cart = []; }); it('adds', () => { cart.push(1); expect(cart).toEqual([1]); }); it('is empty again', () => expect(cart.length).toBe(0)); describe('pay', () => { it('later', async () => { await new Promise((r) => setTimeout(r, 5)); expect(1).toBe(2); }); it('never', () => new Promise(() => {})); }); }); it('alone', () => {}); return run(); })()"]]},[["{ passed: 3, failed: 2, lines: [\\"✓ cart > adds\\", \\"✓ cart > is empty again\\", \\"✗ cart > pay > later: Expected 1 to be 2\\", \\"✗ cart > pay > never: Timeout\\", \\"✓ alone\\"] }","{ failed: 2, lines: [\\"✓ cart > adds\\", \\"✓ cart > is empty again\\", \\"✗ cart > pay > later: Expected 1 to be 2\\", \\"✗ cart > pay > never: Timeout\\", \\"✓ alone\\"], passed: 3 }"]]);` } },
    { exercise: { task: { en: '**Step 3.** `pool(limit)`: `add(work, priority = 0)` starts async work, but never more than `limit` at once; waiting work with a higher priority comes first (equal: first come). `add` gives a promise for the result. `idle()` is fulfilled when nothing is left.', hi: '**Step 3.** `pool(limit)`: `add(work, priority = 0)` async kaam shuru kare, ek saath `limit` se zyada kabhi nahi; waiting mein badi priority pehle (barabar: pehle aaya). `add` result ka promise de. `idle()` tab fulfil jab kuch na bache.' }, starter: `function equal(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    !a ||
    !b ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]))
  );
}
function expect(value, not = false) {
  const show = (x) =>
    typeof x === 'function' ? 'function' : JSON.stringify(x);
  const check = (ok, words) => {
    if (ok === not)
      throw Error(\`Expected \${show(value)}\${not ? ' not' : ''} \${words}\`);
  };
  return {
    get not() {
      return expect(value, !not);
    },
    toBe: (x) => check(Object.is(value, x), \`to be \${show(x)}\`),
    toEqual: (x) => check(equal(value, x), \`to equal \${show(x)}\`),
    toContain: (x) => check(value.includes(x), \`to contain \${show(x)}\`),
    toThrow(text = '') {
      let error = null;
      try {
        value();
      } catch (e) {
        error = e;
      }
      check(
        error !== null && error.message.includes(text),
        \`to throw\${text ? \` \${show(text)}\` : ''}\`,
      );
    },
  };
}

function suite() {
  const tests = [];
  let path = [];
  let before = [];
  return {
    describe(name, f) {
      const old = [path, before];
      path = [...path, name];
      before = [...before];
      f();
      [path, before] = old;
    },
    beforeEach: (f) => before.push(f),
    it(name, f) {
      const hooks = before;
      tests.push({ name: [...path, name].join(' > '), f, hooks });
    },
    async run() {
      const lines = [];
      let passed = 0;
      for (const { name, f, hooks } of tests) {
        let timer;
        try {
          for (const h of hooks) await h();
          await Promise.race([
            f(),
            new Promise((_, no) => {
              timer = setTimeout(() => no(Error('Timeout')), 100);
            }),
          ]);
          passed++;
          lines.push(\`✓ \${name}\`);
        } catch (e) {
          lines.push(\`✗ \${name}: \${e.message}\`);
        } finally {
          clearTimeout(timer);
        }
      }
      return { passed, failed: tests.length - passed, lines };
    },
  };
}

// Step 3: write here`, solution: `function equal(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    !a ||
    !b ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]))
  );
}
function expect(value, not = false) {
  const show = (x) =>
    typeof x === 'function' ? 'function' : JSON.stringify(x);
  const check = (ok, words) => {
    if (ok === not)
      throw Error(\`Expected \${show(value)}\${not ? ' not' : ''} \${words}\`);
  };
  return {
    get not() {
      return expect(value, !not);
    },
    toBe: (x) => check(Object.is(value, x), \`to be \${show(x)}\`),
    toEqual: (x) => check(equal(value, x), \`to equal \${show(x)}\`),
    toContain: (x) => check(value.includes(x), \`to contain \${show(x)}\`),
    toThrow(text = '') {
      let error = null;
      try {
        value();
      } catch (e) {
        error = e;
      }
      check(
        error !== null && error.message.includes(text),
        \`to throw\${text ? \` \${show(text)}\` : ''}\`,
      );
    },
  };
}

function suite() {
  const tests = [];
  let path = [];
  let before = [];
  return {
    describe(name, f) {
      const old = [path, before];
      path = [...path, name];
      before = [...before];
      f();
      [path, before] = old;
    },
    beforeEach: (f) => before.push(f),
    it(name, f) {
      const hooks = before;
      tests.push({ name: [...path, name].join(' > '), f, hooks });
    },
    async run() {
      const lines = [];
      let passed = 0;
      for (const { name, f, hooks } of tests) {
        let timer;
        try {
          for (const h of hooks) await h();
          await Promise.race([
            f(),
            new Promise((_, no) => {
              timer = setTimeout(() => no(Error('Timeout')), 100);
            }),
          ]);
          passed++;
          lines.push(\`✓ \${name}\`);
        } catch (e) {
          lines.push(\`✗ \${name}: \${e.message}\`);
        } finally {
          clearTimeout(timer);
        }
      }
      return { passed, failed: tests.length - passed, lines };
    },
  };
}

function pool(limit) {
  const waiting = [];
  const sleepers = [];
  let active = 0;
  function next() {
    if (!active && !waiting.length) for (const f of sleepers.splice(0)) f();
    while (active < limit && waiting.length) {
      const top = waiting.reduce((best, x) =>
        x.priority > best.priority ? x : best,
      );
      waiting.splice(waiting.indexOf(top), 1);
      active++;
      Promise.try(top.work)
        .then(top.resolve, top.reject)
        .finally(() => {
          active--;
          next();
        });
    }
  }
  return {
    add(work, priority = 0) {
      return new Promise((resolve, reject) => {
        waiting.push({ work, priority, resolve, reject });
        next();
      });
    },
    idle: () =>
      new Promise((resolve) => {
        sleepers.push(resolve);
        next();
      }),
  };
}`, test: `return jsx({"do":[["x","(async () => { const log = []; let now = 0; let most = 0; const job = (name, ms) => async () => { now++; most = Math.max(most, now); await new Promise((r) => setTimeout(r, ms)); now--; log.push(name); if (name === 'bad') throw Error('x'); return name; }; const p = pool(2); const a = p.add(job('a', 20)); p.add(job('b', 10)); p.add(job('low', 5)); p.add(job('high', 5), 5); const bad = p.add(job('bad', 1)).catch((e) => e.message); await p.idle(); return [log, most, await a, await bad]; })()"]]},["[[\\"b\\", \\"high\\", \\"a\\", \\"low\\", \\"bad\\"], 2, \\"a\\", \\"x\\"]"]);` } },
  ],
};
