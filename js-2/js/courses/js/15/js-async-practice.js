export default {
  id: 'js-async-practice',
  title: { en: 'Practice: async', hi: 'Practice: async' },
  blocks: [
    { en: 'Problems from the daily work with servers and time.', hi: 'Servers aur time ke rozana kaam ke problems.' },
    { exercise: { task: { en: `Write the function \`delayEcho\`. Waits as many ms as the text has signs and gives the text in capitals.

- \`delayEcho('abc')\` → \`"ABC"\`
- \`delayEcho('')\` → \`""\``, hi: `Function \`delayEcho\` likho. Text mein jitne signs utne ms ruke, text bade aksharon mein de.

- \`delayEcho('abc')\` → \`"ABC"\`
- \`delayEcho('')\` → \`""\`` }, starter: `async function delayEcho(text) {
  
}`, solution: `async function delayEcho(text) {
  await new Promise((r) => setTimeout(r, text.length));
  return text.toUpperCase();
}`, test: `return jsx({"f":"delayEcho","args":["'abc'","''"]},[{"soon":"\\"ABC\\""},{"soon":"\\"\\""}]);` } },
    { exercise: { task: { en: `Write the function \`fastest\`. \`servers\` is a list of async functions. The value of the fastest that works; none works: null.

- \`fastest([async () => { throw new Error('x'); }, async () => 'b'])\` → \`"b"\`
- \`fastest([async () => { throw new Error('x'); }])\` → \`null\``, hi: `Function \`fastest\` likho. \`servers\` async functions ki list. Sabse tez kaam karne wale ki value; koi nahi: null.

- \`fastest([async () => { throw new Error('x'); }, async () => 'b'])\` → \`"b"\`
- \`fastest([async () => { throw new Error('x'); }])\` → \`null\`` }, starter: `async function fastest(servers) {
  
}`, solution: `async function fastest(servers) {
  try {
    return await Promise.any(servers.map((s) => s()));
  } catch {
    return null;
  }
}`, test: `return jsx({"f":"fastest","args":["[async () => { throw new Error('x'); }, async () => 'b']","[async () => { throw new Error('x'); }]"]},[{"soon":"\\"b\\""},{"soon":"null"}]);` } },
    { exercise: { task: { en: `Write the function \`loadWithNames\`. \`getIds()\` gives ids, \`getName(id)\` a name or an error. The result: an object id → name, failed ones \`'?'\`. All names at the same time.

- \`loadWithNames(async () => [1, 2], async (id) => { if (id === 2) throw new Error('x'); return 'Asha'; })\` → \`{ 1: "Asha", 2: "?" }\`
- \`loadWithNames(async () => [], async () => 'x')\` → \`{}\``, hi: `Function \`loadWithNames\` likho. \`getIds()\` ids deta hai, \`getName(id)\` naam ya error. Result: id → naam object, fail wale \`'?'\`. Saare naam ek saath.

- \`loadWithNames(async () => [1, 2], async (id) => { if (id === 2) throw new Error('x'); return 'Asha'; })\` → \`{ 1: "Asha", 2: "?" }\`
- \`loadWithNames(async () => [], async () => 'x')\` → \`{}\`` }, starter: `async function loadWithNames(getIds, getName) {
  
}`, solution: `async function loadWithNames(getIds, getName) {
  const ids = await getIds();
  const names = await Promise.all(
    ids.map((id) => getName(id).catch(() => '?')),
  );
  return Object.fromEntries(ids.map((id, i) => [id, names[i]]));
}`, test: `return jsx({"f":"loadWithNames","args":["async () => [1, 2], async (id) => { if (id === 2) throw new Error('x'); return 'Asha'; }","async () => [], async () => 'x'"]},[{"soon":"{ 1: \\"Asha\\", 2: \\"?\\" }"},{"soon":"{}"}]);` } },
    { exercise: { task: { en: `Write the function \`reduceAsync\`. \`reduce\` with an async function: one step after the other.

- \`reduceAsync([1, 2, 3], async (a, b) => a + b, 0)\` → \`6\`
- \`reduceAsync([], async () => 1, 'start')\` → \`"start"\``, hi: `Function \`reduceAsync\` likho. Async function wala \`reduce\`: ek ke baad ek step.

- \`reduceAsync([1, 2, 3], async (a, b) => a + b, 0)\` → \`6\`
- \`reduceAsync([], async () => 1, 'start')\` → \`"start"\`` }, starter: `async function reduceAsync(list, fn, start) {
  
}`, solution: `async function reduceAsync(list, fn, start) {
  let value = start;
  for (const x of list) value = await fn(value, x);
  return value;
}`, test: `return jsx({"f":"reduceAsync","args":["[1, 2, 3], async (a, b) => a + b, 0","[], async () => 1, 'start'"]},[{"soon":"6"},{"soon":"\\"start\\""}]);` } },
    { exercise: { task: { en: `Write the function \`timed\`. Runs the async \`fn\` and gives \`{ value, slow }\`: slow is true when it took longer than \`limit\` ms (but it waits anyway).

- \`timed(async () => 5, 1000)\` → \`{ value: 5, slow: false }\`
- \`timed(() => new Promise((r) => setTimeout(() => r('x'), 40)), 10)\` → \`{ value: "x", slow: true }\``, hi: `Function \`timed\` likho. Async \`fn\` chalaye, \`{ value, slow }\` de: \`limit\` ms se zyada laga toh slow true (par intezaar kare).

- \`timed(async () => 5, 1000)\` → \`{ value: 5, slow: false }\`
- \`timed(() => new Promise((r) => setTimeout(() => r('x'), 40)), 10)\` → \`{ value: "x", slow: true }\`` }, starter: `async function timed(fn, limit) {
  
}`, solution: `async function timed(fn, limit) {
  const start = performance.now();
  const value = await fn();
  return { value, slow: performance.now() - start > limit };
}`, test: `return jsx({"f":"timed","args":["async () => 5, 1000","() => new Promise((r) => setTimeout(() => r('x'), 40)), 10"]},[{"soon":["{ value: 5, slow: false }","{ slow: false, value: 5 }"]},{"soon":["{ value: \\"x\\", slow: true }","{ slow: true, value: \\"x\\" }"]}]);` } },
    { exercise: { task: { en: 'Write `parallelObject({ a: promise, b: promise })`: a promise for an object with the finished values.', hi: '`parallelObject({ a: promise, b: promise })` likho: poori values wale object ka promise.' }, starter: '', solution: `async function parallelObject(object) {
  const entries = await Promise.all(
    Object.entries(object).map(async ([k, p]) => [k, await p]),
  );
  return Object.fromEntries(entries);
}`, test: 'return jsx({"do":[["x","parallelObject({ a: wait(10).then(() => 1), b: Promise.resolve(2), c: 3 })"],["x","parallelObject({})"]]},["{ a: 1, b: 2, c: 3 }","{}"]);' } },
    { exercise: { task: { en: 'Write `Semaphore(n)`: `await s.enter()` waits until one of `n` places is free, `s.leave()` frees one.', hi: '`Semaphore(n)` likho: `await s.enter()` `n` mein se jagah khaali hone tak ruke, `s.leave()` ek khaali kare.' }, starter: '', solution: `class Semaphore {
  #free;
  #waiting = [];
  constructor(n) {
    this.#free = n;
  }
  async enter() {
    if (this.#free > 0) {
      this.#free--;
      return;
    }
    await new Promise((resolve) => this.#waiting.push(resolve));
  }
  leave() {
    const next = this.#waiting.shift();
    if (next) next();
    else this.#free++;
  }
}`, test: 'return jsx({"do":[["x","(async () => { const s = new Semaphore(2); let now = 0, most = 0; await Promise.all([1, 2, 3, 4, 5].map(async () => { await s.enter(); now++; most = Math.max(most, now); await wait(5); now--; s.leave(); })); return most; })()"]]},["2"]);' } },
    { exercise: { task: { en: 'Write `batcher(send, ms)`: the function it gives collects values for `ms` milliseconds and then calls `send(list)` once.', hi: '`batcher(send, ms)` likho: jo function wo de, `ms` tak values ikattha kare, phir `send(list)` ek baar.' }, starter: '', solution: `function batcher(send, ms) {
  let list = [];
  let timer = null;
  return (value) => {
    list.push(value);
    timer ??= setTimeout(() => {
      send(list);
      list = [];
      timer = null;
    }, ms);
  };
}`, test: 'return jsx({"do":[["x","(async () => { const l = []; const f = batcher((x) => l.push(x), 20); f(1); f(2); await wait(60); f(3); await wait(60); return l; })()"]]},["[[1, 2], [3]]"]);' } },
    { exercise: { task: { en: 'Write a tiny promise of your own: the class `MiniPromise(run)` with `then(fn)`, for good results only. `then` gives a new MiniPromise with the result of `fn`.', hi: 'Apna chhota promise: class `MiniPromise(run)` jisme `then(fn)`, sirf achhe results. `then` `fn` ke result ka naya MiniPromise de.' }, starter: '', solution: `class MiniPromise {
  #done = false;
  #value;
  #waiting = [];
  constructor(run) {
    run((value) => {
      if (this.#done) return;
      this.#done = true;
      this.#value = value;
      for (const fn of this.#waiting) queueMicrotask(() => fn(value));
    });
  }
  then(fn) {
    return new MiniPromise((resolve) => {
      const go = (v) => resolve(fn(v));
      if (this.#done) queueMicrotask(() => go(this.#value));
      else this.#waiting.push(go);
    });
  }
}`, test: `return jsx({"do":[["x","new Promise((ok) => new MiniPromise((r) => setTimeout(() => r(5), 5)).then((x) => x * 2).then((x) => ok(x + 1)))"],["x","(async () => { const l = []; new MiniPromise((r) => r(1)).then((x) => l.push(x)); l.push('first'); await wait(5); return l; })()"]]},["11","[\\"first\\", 1]"]);` } },
  ],
};
