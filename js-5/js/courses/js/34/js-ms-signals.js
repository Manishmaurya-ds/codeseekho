export default {
  id: 'js-ms-signals',
  title: { en: 'Reactive values (signals), the heart of modern frameworks', hi: 'Reactive values (signals), modern frameworks ka dil' },
  blocks: [
    { en: 'Vue, Solid, Svelte, Angular: all have **signals**. An effect notes by itself which values it reads, and runs again when one of them changes. The trick is one global variable: "who is running right now?"', hi: 'Vue, Solid, Svelte, Angular: sabme **signals**. Effect khud yaad rakhta hai kaunsi values padhi, aur unme se koi badle toh phir chalta hai. Trick ek global variable: "abhi kaun chal raha hai?"' },
    { exercise: { task: { en: '**Step 1.** `signal(value)` gives a function: `count()` reads, `count(5)` writes. `effect(f)`: runs `f` at once; every signal that is read meanwhile remembers the effect and runs it again after a **real** change (`Object.is`).', hi: '**Step 1.** `signal(value)` function de: `count()` padhe, `count(5)` likhe. `effect(f)`: `f` turant chale; beech mein padha har signal effect yaad rakhe aur **asli** badlaav (`Object.is`) par phir chalaye.' }, starter: `let running = null; // the effect that is running at the moment

// Step 1: write here`, solution: `let running = null; // the effect that is running at the moment

function signal(value) {
  const readers = new Set();
  return (...next) => {
    if (!next.length) {
      if (running) {
        readers.add(running);
        running.sources.add(readers);
      }
      return value;
    }
    if (Object.is(next[0], value)) return value;
    value = next[0];
    for (const e of [...readers]) e.run();
    return value;
  };
}
function effect(f) {
  const me = {
    sources: new Set(),
    run() {
      for (const readers of me.sources) readers.delete(me);
      me.sources.clear();
      const before = running;
      running = me;
      try {
        f();
      } finally {
        running = before;
      }
    },
  };
  me.run();
  return me;
}`, test: `return jsx({"do":[["x","(() => { const log = []; const a = signal(1); const b = signal('x'); effect(() => log.push(a() + b())); a(2); a(2); b('y'); return [log, a(), running]; })()"],["x","(() => { const log = []; const on = signal(true); const a = signal(1); effect(() => log.push(on() ? a() : 'off')); on(false); a(2); a(3); on(true); return log; })()"]]},["[[\\"1x\\", \\"2x\\", \\"2y\\"], 2, null]","[1, \\"off\\", 3]"]);` } },
    { exercise: { task: { en: '**Step 2.** `computed(f)`: a value that follows from others: `const double = computed(() => count() * 2)`; `double()` reads it; effects that read it run again when it changes. `stop(e)`: an effect that never runs again.', hi: '**Step 2.** `computed(f)`: value jo doosron se bane: `const double = computed(() => count() * 2)`; `double()` padhe; use padhne wale effects badalne par phir chalein. `stop(e)`: effect jo phir kabhi na chale.' }, starter: `let running = null; // the effect that is running at the moment

function signal(value) {
  const readers = new Set();
  return (...next) => {
    if (!next.length) {
      if (running) {
        readers.add(running);
        running.sources.add(readers);
      }
      return value;
    }
    if (Object.is(next[0], value)) return value;
    value = next[0];
    for (const e of [...readers]) e.run();
    return value;
  };
}
function effect(f) {
  const me = {
    sources: new Set(),
    run() {
      for (const readers of me.sources) readers.delete(me);
      me.sources.clear();
      const before = running;
      running = me;
      try {
        f();
      } finally {
        running = before;
      }
    },
  };
  me.run();
  return me;
}

// Step 2: write here`, solution: `let running = null; // the effect that is running at the moment

function signal(value) {
  const readers = new Set();
  return (...next) => {
    if (!next.length) {
      if (running) {
        readers.add(running);
        running.sources.add(readers);
      }
      return value;
    }
    if (Object.is(next[0], value)) return value;
    value = next[0];
    for (const e of [...readers]) e.run();
    return value;
  };
}
function effect(f) {
  const me = {
    sources: new Set(),
    run() {
      for (const readers of me.sources) readers.delete(me);
      me.sources.clear();
      const before = running;
      running = me;
      try {
        f();
      } finally {
        running = before;
      }
    },
  };
  me.run();
  return me;
}

function computed(f) {
  const result = signal(undefined);
  effect(() => result(f()));
  return () => result();
}
function stop(e) {
  for (const readers of e.sources) readers.delete(e);
  e.sources.clear();
}`, test: 'return jsx({"do":[["x","(() => { const log = []; const n = signal(3); const even = computed(() => n() % 2 === 0); const e = effect(() => log.push(even())); n(5); n(6); n(8); stop(e); n(7); return [log, even()]; })()"]]},["[[false, true], false]"]);' } },
    { exercise: { task: { en: '**Step 3.** `batch(f)`: several changes, but every effect runs only **once** at the end. (Change `signal` a little: effects are collected while a batch is running. Here you put a new `run` around it: `queue` holds the waiting effects, or `null`.)', hi: '**Step 3.** `batch(f)`: kai badlaav, par har effect ant mein sirf **ek baar**. (Effects batch ke dauraan jama hon. Yahan `effect` ko lapeto: `queue` mein waiting effects, ya `null`.)' }, starter: `let running = null; // the effect that is running at the moment

function signal(value) {
  const readers = new Set();
  return (...next) => {
    if (!next.length) {
      if (running) {
        readers.add(running);
        running.sources.add(readers);
      }
      return value;
    }
    if (Object.is(next[0], value)) return value;
    value = next[0];
    for (const e of [...readers]) e.run();
    return value;
  };
}
function effect(f) {
  const me = {
    sources: new Set(),
    run() {
      for (const readers of me.sources) readers.delete(me);
      me.sources.clear();
      const before = running;
      running = me;
      try {
        f();
      } finally {
        running = before;
      }
    },
  };
  me.run();
  return me;
}

function computed(f) {
  const result = signal(undefined);
  effect(() => result(f()));
  return () => result();
}
function stop(e) {
  for (const readers of e.sources) readers.delete(e);
  e.sources.clear();
}

// Step 3: write here`, solution: `let running = null; // the effect that is running at the moment

function signal(value) {
  const readers = new Set();
  return (...next) => {
    if (!next.length) {
      if (running) {
        readers.add(running);
        running.sources.add(readers);
      }
      return value;
    }
    if (Object.is(next[0], value)) return value;
    value = next[0];
    for (const e of [...readers]) e.run();
    return value;
  };
}
function effect(f) {
  const me = {
    sources: new Set(),
    run() {
      for (const readers of me.sources) readers.delete(me);
      me.sources.clear();
      const before = running;
      running = me;
      try {
        f();
      } finally {
        running = before;
      }
    },
  };
  me.run();
  return me;
}

function computed(f) {
  const result = signal(undefined);
  effect(() => result(f()));
  return () => result();
}
function stop(e) {
  for (const readers of e.sources) readers.delete(e);
  e.sources.clear();
}

let queue = null;
const plainEffect = effect;
effect = function (f) {
  const e = plainEffect(f);
  const run = e.run;
  e.run = () => (queue ? queue.add(run) : run());
  return e;
};
function batch(f) {
  if (queue) return f();
  queue = new Set();
  try {
    f();
  } finally {
    const waiting = queue;
    queue = null;
    for (const run of waiting) run();
  }
}`, test: `return jsx({"do":[["x","(() => { const log = []; const a = signal(1); const b = signal(2); effect(() => log.push(a() + b())); batch(() => { a(10); b(20); batch(() => a(11)); log.push('in'); }); a(0); return log; })()"]]},["[3, \\"in\\", 31, 20]"]);` } },
    { exercise: { task: { en: '**Step 4.** Now a page follows: `text(node, f)`: an effect that sets `node.textContent = f()`. `store(object)`: a `Proxy` in which each property is a signal: reading `s.count` notes the reader, writing `s.count = 5` informs it.', hi: '**Step 4.** Ab page bhi follow kare: `text(node, f)`: effect jo `node.textContent = f()` set kare. `store(object)`: `Proxy` jisme har property signal: `s.count` padhna reader yaad rakhe, `s.count = 5` use bataye.' }, starter: `let running = null; // the effect that is running at the moment

function signal(value) {
  const readers = new Set();
  return (...next) => {
    if (!next.length) {
      if (running) {
        readers.add(running);
        running.sources.add(readers);
      }
      return value;
    }
    if (Object.is(next[0], value)) return value;
    value = next[0];
    for (const e of [...readers]) e.run();
    return value;
  };
}
function effect(f) {
  const me = {
    sources: new Set(),
    run() {
      for (const readers of me.sources) readers.delete(me);
      me.sources.clear();
      const before = running;
      running = me;
      try {
        f();
      } finally {
        running = before;
      }
    },
  };
  me.run();
  return me;
}

function computed(f) {
  const result = signal(undefined);
  effect(() => result(f()));
  return () => result();
}
function stop(e) {
  for (const readers of e.sources) readers.delete(e);
  e.sources.clear();
}

let queue = null;
const plainEffect = effect;
effect = function (f) {
  const e = plainEffect(f);
  const run = e.run;
  e.run = () => (queue ? queue.add(run) : run());
  return e;
};
function batch(f) {
  if (queue) return f();
  queue = new Set();
  try {
    f();
  } finally {
    const waiting = queue;
    queue = null;
    for (const run of waiting) run();
  }
}

// Step 4: write here`, solution: `let running = null; // the effect that is running at the moment

function signal(value) {
  const readers = new Set();
  return (...next) => {
    if (!next.length) {
      if (running) {
        readers.add(running);
        running.sources.add(readers);
      }
      return value;
    }
    if (Object.is(next[0], value)) return value;
    value = next[0];
    for (const e of [...readers]) e.run();
    return value;
  };
}
function effect(f) {
  const me = {
    sources: new Set(),
    run() {
      for (const readers of me.sources) readers.delete(me);
      me.sources.clear();
      const before = running;
      running = me;
      try {
        f();
      } finally {
        running = before;
      }
    },
  };
  me.run();
  return me;
}

function computed(f) {
  const result = signal(undefined);
  effect(() => result(f()));
  return () => result();
}
function stop(e) {
  for (const readers of e.sources) readers.delete(e);
  e.sources.clear();
}

let queue = null;
const plainEffect = effect;
effect = function (f) {
  const e = plainEffect(f);
  const run = e.run;
  e.run = () => (queue ? queue.add(run) : run());
  return e;
};
function batch(f) {
  if (queue) return f();
  queue = new Set();
  try {
    f();
  } finally {
    const waiting = queue;
    queue = null;
    for (const run of waiting) run();
  }
}

const text = (node, f) =>
  effect(() => {
    node.textContent = f();
  });
function store(object) {
  const signals = new Map();
  const get = (key) => {
    if (!signals.has(key)) signals.set(key, signal(object[key]));
    return signals.get(key);
  };
  return new Proxy(object, {
    get: (_, key) => get(key)(),
    set(_, key, value) {
      object[key] = value;
      get(key)(value);
      return true;
    },
  });
}`, test: `return jsx({"do":[["x","(() => { const s = store({ first: 'Mia', last: 'Sharma', age: 21 }); const p = document.createElement('p'); let n = 0; text(p, () => { n++; return \`\${s.first} \${s.last}\`; }); const a = p.textContent; s.age = 22; s.last = 'Rao'; return [a, p.textContent, n, s.age]; })()"]]},["[\\"Mia Sharma\\", \\"Mia Rao\\", 2, 22]"]);` } },
  ],
};
