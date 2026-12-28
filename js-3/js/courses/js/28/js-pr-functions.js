export default {
  id: 'js-pr-functions',
  title: { en: 'Functions that make functions, iterators, async', hi: 'Functions banane wale functions, iterators, async' },
  blocks: [
    { exercise: { task: { en: `Write the function \`countdownList\`. A generator gives \`n\`, \`n − 1\` … 0. Give its values as a list (write the generator inside).

- \`countdownList(3)\` → \`[3, 2, 1, 0]\`
- \`countdownList(0)\` → \`[0]\``, hi: `Function \`countdownList\` likho. Generator \`n\`, \`n − 1\` … 0 de. Values list mein do (generator andar likho).

- \`countdownList(3)\` → \`[3, 2, 1, 0]\`
- \`countdownList(0)\` → \`[0]\`` }, starter: `function countdownList(n) {
  
}`, solution: `function countdownList(n) {
  function* down() {
    for (let i = n; i >= 0; i--) yield i;
  }
  return [...down()];
}`, test: 'return jsx({"f":"countdownList","args":["3","0"],"src":[["/function\\\\s*\\\\*/","Use a generator (function*)","Generator (function*) use karo"]]},["[3, 2, 1, 0]","[0]"]);' } },
    { exercise: { task: { en: 'Write `counter(start, step)`: gives a function; each call gives the next number, beginning with `start`.', hi: '`counter(start, step)` likho: function de; har call agla number, `start` se.' }, starter: '', solution: `function counter(start, step) {
  let next = start;
  return () => {
    const now = next;
    next += step;
    return now;
  };
}`, test: 'return jsx({"do":[["x","(() => { const c = counter(5, 3); const d = counter(0, 1); return [c(), c(), d(), c(), d()]; })()"]]},["[5, 8, 0, 11, 1]"]);' } },
    { exercise: { task: { en: 'Write `limitCalls(fn, n)`: works `n` times, afterwards it always gives the last result.', hi: '`limitCalls(fn, n)` likho: `n` baar chale, phir hamesha aakhri result.' }, starter: '', solution: `function limitCalls(fn, n) {
  let last;
  return (...args) => {
    if (n > 0) {
      n--;
      last = fn(...args);
    }
    return last;
  };
}`, test: 'return jsx({"do":[["x","(() => { let k = 0; const f = limitCalls((x) => { k++; return x * 2; }, 2); return [f(1), f(2), f(3), f(4), k]; })()"]]},["[2, 4, 4, 4, 2]"]);' } },
    { exercise: { task: { en: 'Write `every2(fn)`: calls `fn` only at every second call (the 2nd, 4th …), otherwise it gives `null`.', hi: '`every2(fn)` likho: `fn` sirf har doosre call par (2nd, 4th …), warna `null`.' }, starter: '', solution: `function every2(fn) {
  let n = 0;
  return (...args) => (++n % 2 === 0 ? fn(...args) : null);
}`, test: 'return jsx({"do":[["x","(() => { const f = every2((x) => x * 10); return [f(1), f(2), f(3), f(4)]; })()"]]},["[null, 20, null, 40]"]);' } },
    { exercise: { task: { en: 'Write the generator `take(n, source)`: the first `n` values of any iterable, also an endless one.', hi: 'Generator `take(n, source)` likho: kisi bhi iterable ki pehli `n` values, endless bhi.' }, starter: '', solution: `function* take(n, source) {
  if (n <= 0) return;
  for (const x of source) {
    yield x;
    if (--n === 0) return;
  }
}`, test: `return jsx({"do":[["x","[...take(2, ['a', 'b', 'c'])]"],["x","(() => { function* all() { let i = 0; for (;;) yield i++; } return [...take(4, all())]; })()"],["x","[...take(0, [1])].length"]]},["[\\"a\\", \\"b\\"]","[0, 1, 2, 3]","0"]);` } },
    { exercise: { task: { en: 'Write the generator `chunksOfText(text, n)`: pieces of `n` signs. And make a class `Range(a, b)` that can be used in `for … of` (both included).', hi: 'Generator `chunksOfText(text, n)`: `n` signs ke tukde. Aur class `Range(a, b)` jo `for … of` mein chale (dono shaamil).' }, starter: '', solution: `function* chunksOfText(text, n) {
  for (let i = 0; i < text.length; i += n) yield text.slice(i, i + n);
}
class Range {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  *[Symbol.iterator]() {
    for (let i = this.a; i <= this.b; i++) yield i;
  }
}`, test: `return jsx({"do":[["x","[...chunksOfText('abcdefg', 3)]"],["x","(() => { let s = 0; for (const x of new Range(1, 4)) s += x; return [s, Math.max(...new Range(2, 9))]; })()"]]},["[\\"abc\\", \\"def\\", \\"g\\"]","[10, 9]"]);` } },
    { exercise: { task: { en: `Write \`later(ms, value)\` and \`firstOf(promises)\`: the value of the promise that is ready first (don't use \`Promise.race\`).`, hi: '`later(ms, value)` aur `firstOf(promises)` likho: jo promise pehle ready, uski value (`Promise.race` mat use karo).' }, starter: '', solution: `const later = (ms, value) =>
  new Promise((resolve) => setTimeout(resolve, ms, value));
const firstOf = (promises) =>
  new Promise((resolve, reject) => {
    for (const p of promises) p.then(resolve, reject);
  });`, test: `return jsx({"do":[["x","firstOf([later(80, 'slow'), later(10, 'fast')])"],["x","firstOf([later(60, 'slow'), Promise.reject(new Error('broken'))]).catch((e) => e.message)"]],"src":[["!/Promise\\\\.race/","Build it yourself","Khud banao"]]},["\\"fast\\"","\\"broken\\""]);` } },
    { exercise: { task: { en: 'Write your own `all(promises)` like `Promise.all`: results in the right order, first error wins, an empty list gives `[]`.', hi: '`Promise.all` jaisa apna `all(promises)`: results sahi order mein, pehla error jeete, khaali list `[]`.' }, starter: '', solution: `function all(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let left = promises.length;
    if (!left) resolve(results);
    promises.forEach((p, i) => {
      Promise.resolve(p).then((value) => {
        results[i] = value;
        if (--left === 0) resolve(results);
      }, reject);
    });
  });
}`, test: `return jsx({"do":[["x","all([new Promise((r) => setTimeout(r, 30, 'a')), 'b', Promise.resolve('c')])"],["x","all([])"],["x","all([Promise.resolve(1), Promise.reject(new Error('x'))]).catch((e) => e.message)"]],"src":[["!/Promise\\\\.all/","Build it yourself","Khud banao"]]},["[\\"a\\", \\"b\\", \\"c\\"]","[]","\\"x\\""]);` } },
    { exercise: { task: { en: 'Write `mapLimit(list, limit, work)`: async `work` for all entries, never more than `limit` at the same time, results in order.', hi: '`mapLimit(list, limit, work)` likho: sab entries par async `work`, ek saath `limit` se zyada nahi, results order mein.' }, starter: '', solution: `async function mapLimit(list, limit, work) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < list.length) {
      const i = next++;
      results[i] = await work(list[i]);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}`, test: 'return jsx({"do":[["x","(async () => { let now = 0; let max = 0; const r = await mapLimit([30, 10, 20, 5], 2, async (ms) => { now++; max = Math.max(max, now); await new Promise((d) => setTimeout(d, ms)); now--; return ms * 2; }); return [r, max]; })()"]]},["[[60, 20, 40, 10], 2]"]);' } },
    { exercise: { task: { en: 'Write `retryAsync(fn, tries)`: calls the async function until it works, at most `tries` times; then the last error.', hi: '`retryAsync(fn, tries)` likho: async function chalne tak bulao, zyada se zyada `tries` baar; phir aakhri error.' }, starter: '', solution: `async function retryAsync(fn, tries) {
  for (let i = 1; ; i++) {
    try {
      return await fn(i);
    } catch (error) {
      if (i >= tries) throw error;
    }
  }
}`, test: `return jsx({"do":[["x","retryAsync(async (i) => { if (i < 3) throw new Error('no'); return \`try \${i}\`; }, 5)"],["x","retryAsync(async (i) => { throw new Error(\`bad \${i}\`); }, 2).catch((e) => e.message)"]]},["\\"try 3\\"","\\"bad 2\\""]);` } },
    { exercise: { task: { en: 'Write a class `Bank` with `open(name)`, `pay(name, amount)`, `send(from, to, amount)` and `balance(name)`. Not enough money or an unknown name throws an error, and nothing may change then.', hi: 'Class `Bank` likho: `open(name)`, `pay(name, amount)`, `send(from, to, amount)`, `balance(name)`. Paisa kam ya anjaan naam: error, aur kuch na badle.' }, starter: '', solution: `class Bank {
  #accounts = new Map();
  #get(name) {
    if (!this.#accounts.has(name)) throw new Error(\`unknown: \${name}\`);
    return this.#accounts.get(name);
  }
  open(name) {
    this.#accounts.set(name, 0);
  }
  pay(name, amount) {
    this.#accounts.set(name, this.#get(name) + amount);
  }
  balance(name) {
    return this.#get(name);
  }
  send(from, to, amount) {
    const a = this.#get(from);
    const b = this.#get(to);
    if (a < amount) throw new Error('not enough money');
    this.#accounts.set(from, a - amount);
    this.#accounts.set(to, b + amount);
  }
}`, test: `return jsx({"do":[["x","(() => { const b = new Bank(); b.open('A'); b.open('B'); b.pay('A', 100); b.send('A', 'B', 30); const out = [b.balance('A'), b.balance('B')]; for (const f of [() => b.send('A', 'B', 999), () => b.send('A', 'X', 10), () => b.balance('Q')]) { try { f(); } catch (e) { out.push(e.message); } } return [...out, b.balance('A')]; })()"]]},["[70, 30, \\"not enough money\\", \\"unknown: X\\", \\"unknown: Q\\", 70]"]);` } },
    { exercise: { task: { en: `Write a class \`Matrix(rows)\` with \`add(m)\`, \`times(m)\` (matrix or number), \`transpose()\`, all giving a new \`Matrix\`, and \`toString()\` (\`'1 2\\n3 4'\`).`, hi: `Class \`Matrix(rows)\` likho: \`add(m)\`, \`times(m)\` (matrix ya number), \`transpose()\`, sab nayi \`Matrix\`, aur \`toString()\` (\`'1 2\\n3 4'\`).` }, starter: '', solution: `class Matrix {
  constructor(rows) {
    this.rows = rows;
  }
  add(m) {
    return new Matrix(
      this.rows.map((r, y) => r.map((v, x) => v + m.rows[y][x])),
    );
  }
  times(m) {
    if (typeof m === 'number')
      return new Matrix(this.rows.map((r) => r.map((v) => v * m)));
    return new Matrix(
      this.rows.map((r) =>
        m.rows[0].map((_, x) =>
          r.reduce((s, v, k) => s + v * m.rows[k][x], 0),
        ),
      ),
    );
  }
  transpose() {
    return new Matrix(
      this.rows[0].map((_, x) => this.rows.map((r) => r[x])),
    );
  }
  toString() {
    return this.rows.map((r) => r.join(' ')).join('\\n');
  }
}`, test: 'return jsx({"do":[["x","(() => { const m = new Matrix([[1, 2], [3, 4]]); return [String(m.add(m)), String(m.times(m)), String(m.times(10)), String(m.transpose()), String(m)]; })()"]]},["[\\"2 4\\\\n6 8\\", \\"7 10\\\\n15 22\\", \\"10 20\\\\n30 40\\", \\"1 3\\\\n2 4\\", \\"1 2\\\\n3 4\\"]"]);' } },
    { exercise: { task: { en: 'Write a class `Poly` for polynomials from coefficients (`[1, 0, 2]` = 1 + 2x²): `at(x)`, `plus(p)`, `times(p)`, `derive()`, and `coeffs`.', hi: 'Class `Poly` likho, coefficients se (`[1, 0, 2]` = 1 + 2x²): `at(x)`, `plus(p)`, `times(p)`, `derive()`, aur `coeffs`.' }, starter: '', solution: `class Poly {
  constructor(coeffs) {
    this.coeffs = coeffs;
  }
  at(x) {
    return this.coeffs.reduceRight((s, c) => s * x + c, 0);
  }
  plus(p) {
    const n = Math.max(this.coeffs.length, p.coeffs.length);
    return new Poly(
      Array.from(
        { length: n },
        (_, i) => (this.coeffs[i] ?? 0) + (p.coeffs[i] ?? 0),
      ),
    );
  }
  times(p) {
    const out = Array(this.coeffs.length + p.coeffs.length - 1).fill(0);
    this.coeffs.forEach((a, i) =>
      p.coeffs.forEach((b, j) => (out[i + j] += a * b)),
    );
    return new Poly(out);
  }
  derive() {
    return new Poly(this.coeffs.slice(1).map((c, i) => c * (i + 1)));
  }
}`, test: 'return jsx({"do":[["x","(() => { const p = new Poly([1, 0, 2]); const q = new Poly([1, 1]); return [p.at(3), p.plus(q).coeffs, p.times(q).coeffs, p.derive().coeffs]; })()"]]},["[19, [2, 1, 2], [1, 1, 2, 2], [0, 4]]"]);' } },
  ],
};
