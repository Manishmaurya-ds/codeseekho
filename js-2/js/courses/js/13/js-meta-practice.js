export default {
  id: 'js-meta-practice',
  title: { en: 'Practice: a small framework from proxies', hi: 'Practice: proxies se chhota framework' },
  blocks: [
    { en: 'Now you build the heart of modern frameworks: values that tell others when they change. First by hand, then with a Proxy.', hi: 'Ab modern frameworks ka dil banaoge: values jo badalne par doosron ko batayein. Pehle haath se, phir Proxy se.' },
    { exercise: { task: { en: 'Write `signal(start)`: gives `[read, write]`; and `effect(fn)`: calls `fn` at once, and again each time a signal that `fn` has read changes. (Remember the running effect in a variable; `read` adds it to a Set.)', hi: '`signal(start)` likho: `[read, write]` de; aur `effect(fn)`: `fn` turant bulaye, aur phir jab `fn` ka padha koi signal badle. (Chal raha effect variable mein yaad rakho; `read` use Set mein jode.)' }, starter: '', solution: `let running = null;
function signal(value) {
  const listeners = new Set();
  const read = () => {
    if (running) listeners.add(running);
    return value;
  };
  const write = (next) => {
    if (Object.is(next, value)) return;
    value = next;
    for (const fn of [...listeners]) fn();
  };
  return [read, write];
}
function effect(fn) {
  const run = () => {
    running = run;
    fn();
    running = null;
  };
  run();
}`, test: 'return jsx({"do":[["x","(() => { const [n, setN] = signal(1); const l = []; effect(() => l.push(n() * 2)); setN(5); setN(5); setN(6); return l; })()"],["x","(() => { const [a, setA] = signal(1), [b, setB] = signal(10); const l = []; effect(() => l.push(a())); setB(11); setA(2); return l; })()"]]},["[2, 10, 12]","[1, 2]"]);' } },
    { exercise: { task: { en: 'Now `reactive(object)` with a Proxy, and `watch(fn)`: `fn` runs at once and again when a property that it has read is written.', hi: 'Ab Proxy se `reactive(object)`, aur `watch(fn)`: `fn` turant chale aur phir jab uski padhi property likhi jaaye.' }, starter: '', solution: `let active = null;
function reactive(object) {
  const readers = new Map();
  return new Proxy(object, {
    get(target, key, receiver) {
      if (active) {
        if (!readers.has(key)) readers.set(key, new Set());
        readers.get(key).add(active);
      }
      return Reflect.get(target, key, receiver);
    },
    set(target, key, value, receiver) {
      const changed = !Object.is(target[key], value);
      const ok = Reflect.set(target, key, value, receiver);
      if (changed) for (const fn of [...(readers.get(key) ?? [])]) fn();
      return ok;
    },
  });
}
function watch(fn) {
  const run = () => {
    active = run;
    fn();
    active = null;
  };
  run();
}`, test: 'return jsx({"do":[["x","(() => { const s = reactive({ price: 10, count: 2, x: 0 }); const l = []; watch(() => l.push(s.price * s.count)); s.count = 3; s.x = 1; s.price = 20; return l; })()"]]},["[20, 30, 60]"]);' } },
    { exercise: { task: { en: 'Write `chainable(object)`: `chainable({ add: (a, b) => a + b, double: (a) => a * 2 })(5).add(3).double().value` is 16. Each method gets the current value as its first parameter.', hi: '`chainable(object)` likho: `chainable({ add: (a, b) => a + b, double: (a) => a * 2 })(5).add(3).double().value` 16 hai. Har method ko pehla parameter current value.' }, starter: '', solution: `function chainable(methods) {
  const wrap = (value) =>
    new Proxy(
      {},
      {
        get(_, key) {
          if (key === 'value') return value;
          return (...args) => wrap(methods[key](value, ...args));
        },
      },
    );
  return wrap;
}`, test: `return jsx({"do":[["x","chainable({ add: (a, b) => a + b, double: (a) => a * 2 })(5).add(3).double().value"],["x","chainable({ up: (t) => t.toUpperCase() })('abc').up().value"]]},["16","\\"ABC\\""]);` } },
    { exercise: { task: { en: 'Write the generator `combinations(list, k)`: all choices of `k` elements in their order.', hi: 'Generator `combinations(list, k)`: `k` elements ke saare chunaav, order mein.' }, starter: '', solution: `function* combinations(list, k) {
  if (k === 0) {
    yield [];
    return;
  }
  for (let i = 0; i <= list.length - k; i++) {
    for (const rest of combinations(list.slice(i + 1), k - 1))
      yield [list[i], ...rest];
  }
}`, test: `return jsx({"do":[["x","[...combinations(['a', 'b', 'c'], 2)].map((x) => x.join(''))"],["x","[...combinations([1, 2], 0)].length"]]},["[\\"ab\\", \\"ac\\", \\"bc\\"]","1"]);` } },
    { exercise: { task: { en: 'Write the generator `primes()`: all prime numbers without end.', hi: 'Generator `primes()`: saare prime numbers, bina ant.' }, starter: '', solution: `function* primes() {
  const found = [];
  for (let n = 2; ; n++) {
    if (found.every((p) => n % p !== 0)) {
      found.push(n);
      yield n;
    }
  }
}`, test: 'return jsx({"do":[["x","(() => { const l = []; for (const p of primes()) { if (l.length === 8) break; l.push(p); } return l; })()"]]},["[2, 3, 5, 7, 11, 13, 17, 19]"]);' } },
    { exercise: { task: { en: 'Write a scheduler: `runTasks(generators)` runs several generators in turn, one `yield` each, and gives a list of everything they yielded.', hi: 'Scheduler likho: `runTasks(generators)` kai generators baari-baari chalaye, har ek ka ek `yield`, aur sab yield ki hui values ki list de.' }, starter: '', solution: `function runTasks(generators) {
  const queue = [...generators];
  const output = [];
  while (queue.length) {
    const task = queue.shift();
    const { value, done } = task.next();
    if (done) continue;
    output.push(value);
    queue.push(task);
  }
  return output;
}`, test: `return jsx({"do":[["x","(() => { function* g(n, k) { for (let i = 1; i <= k; i++) yield n + i; } return runTasks([g('a', 3), g('b', 1), g('c', 2)]); })()"]]},["[\\"a1\\", \\"b1\\", \\"c1\\", \\"a2\\", \\"c2\\", \\"a3\\"]"]);` } },
  ],
};
