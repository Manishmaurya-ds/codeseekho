export default {
  id: 'js-generators',
  title: { en: 'Generators: functions that pause', hi: 'Generators: rukne wale functions' },
  blocks: [
    { en: `Writing iterators by hand is tedious. A **generator** does it for you: \`function*\` with a star, and \`yield\` instead of \`return\`.

\`yield value\` gives out a value and **pauses** the function. At the next request it goes on exactly there, with all its variables. So a generator may even be endless: it only calculates what somebody asks for (lazy).

- \`yield* other\` hands on everything from another generator or list
- \`it.next(x)\`: \`x\` becomes the result of the waiting \`yield\`; so you can talk to it
- \`it.return(v)\` ends it early, \`it.throw(e)\` throws an error into it`, hi: `Haath se iterator likhna thakau hai. **Generator** ye karta hai: star wala \`function*\`, aur \`return\` ki jagah \`yield\`.

\`yield value\` value bahar deta hai aur function ko **rokta** hai. Agli maang par theek wahin se chalta hai, saare variables ke saath. Isliye generator endless bhi ho sakta hai: sirf utna calculate karta hai jitna koi maange (lazy).

- \`yield* other\` doosre generator ya list ka sab aage deta hai
- \`it.next(x)\`: \`x\` ruke hue \`yield\` ka result ban jaata hai; yaani baat kar sakte ho
- \`it.return(v)\` jaldi khatam, \`it.throw(e)\` andar error phenkta hai` },
    { title: { en: 'Endless, but only when asked', hi: 'Endless, par maangne par hi' }, code: `function* ids() {
  let n = 1;
  while (true) yield \`ID-\${n++}\`;
}
const next = ids();
console.log(next.next().value, next.next().value);

function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) { yield a; [a, b] = [b, a + b]; }
}
for (const n of fibonacci()) {
  if (n > 50) break;
  console.log(n);
}

function* tree(node) {
  yield node.name;
  for (const child of node.children ?? []) yield* tree(child);
}
console.log([...tree({ name: 'a', children: [{ name: 'b' }, { name: 'c', children: [{ name: 'd' }] }] })]);` },
    { exercise: { task: { en: 'Write the generator `countTo(n)`: 1, 2, … n.', hi: 'Generator `countTo(n)` likho: 1, 2, … n.' }, starter: '', solution: `function* countTo(n) {
  for (let i = 1; i <= n; i++) yield i;
}`, test: 'return jsx({"do":[["x","[...countTo(4)]"],["x","[...countTo(0)]"]],"src":[["/function\\\\s*\\\\*/","Write function*","function* likho"]]},["[1, 2, 3, 4]","[]"]);' } },
    { exercise: { task: { en: 'Write the endless generator `evenNumbers()`: 0, 2, 4 …', hi: 'Endless generator `evenNumbers()` likho: 0, 2, 4 …' }, starter: '', solution: `function* evenNumbers() {
  let n = 0;
  while (true) {
    yield n;
    n += 2;
  }
}`, test: 'return jsx({"do":[["x","(() => { const it = evenNumbers(); return [it.next().value, it.next().value, it.next().value]; })()"]]},["[0, 2, 4]"]);' } },
    { exercise: { task: { en: 'Write `take(n, iterable)` as a generator: the first `n` values. It must also work with endless generators.', hi: '`take(n, iterable)` generator likho: pehli `n` values. Endless generators ke saath bhi chale.' }, starter: '', solution: `function* take(n, iterable) {
  if (n <= 0) return;
  let i = 0;
  for (const x of iterable) {
    yield x;
    if (++i >= n) return;
  }
}`, test: 'return jsx({"do":[["x","[...take(2, [5, 6, 7])]"],["x","(() => { let asked = 0; function* g() { while (true) { asked++; yield asked; } } return [[...take(3, g())], asked]; })()","Do not ask for more values than needed","Zaroorat se zyada values mat maango"],["x","[...take(0, [1])]"]]},["[5, 6]","[[1, 2, 3], 3]","[]"]);' } },
    { exercise: { task: { en: 'Write lazy versions of map and filter: `mapGen(iterable, fn)` and `filterGen(iterable, test)`.', hi: 'map aur filter ke lazy roop: `mapGen(iterable, fn)` aur `filterGen(iterable, test)`.' }, starter: '', solution: `function* mapGen(iterable, fn) {
  for (const x of iterable) yield fn(x);
}
function* filterGen(iterable, test) {
  for (const x of iterable) if (test(x)) yield x;
}`, test: 'return jsx({"do":[["x","[...mapGen(filterGen([1, 2, 3, 4], (n) => n % 2 === 0), (n) => n * 10)]"],["x","(() => { let n = 0; const it = mapGen([1, 2, 3], (x) => { n++; return x; }); it.next(); return n; })()"]]},["[20, 40]","1"]);' } },
    { exercise: { task: { en: 'Write the generator `zip(a, b)`: pairs `[a1, b1]`, `[a2, b2]` … until one of them is empty. Both may be any iterables.', hi: 'Generator `zip(a, b)`: pairs `[a1, b1]`, `[a2, b2]` … jab tak ek khaali na ho. Dono koi bhi iterable.' }, starter: '', solution: `function* zip(a, b) {
  const x = a[Symbol.iterator]();
  const y = b[Symbol.iterator]();
  while (true) {
    const p = x.next();
    const q = y.next();
    if (p.done || q.done) return;
    yield [p.value, q.value];
  }
}`, test: `return jsx({"do":[["x","[...zip([1, 2, 3], 'ab')]"],["x","[...zip([], [1])]"]]},["[[1, \\"a\\"], [2, \\"b\\"]]","[]"]);` } },
    { exercise: { task: { en: 'Write `flattenGen(list)`: goes through nested lists of any depth and yields the single values (`yield*`).', hi: '`flattenGen(list)` likho: kitni bhi gehri nested lists mein ghoome aur alag-alag values yield kare (`yield*`).' }, starter: '', solution: `function* flattenGen(list) {
  for (const x of list) {
    if (Array.isArray(x)) yield* flattenGen(x);
    else yield x;
  }
}`, test: 'return jsx({"do":[["x","[...flattenGen([1, [2, [3, [4]]], 5])]"],["x","[...flattenGen([[], [[]]])]"]]},["[1, 2, 3, 4, 5]","[]"]);' } },
    { exercise: { task: { en: 'Write the generator `average()`: it gets numbers with `next(n)` and always gives the average so far. (The first `next()` only starts it.)', hi: 'Generator `average()`: `next(n)` se numbers le aur hamesha ab tak ka average de. (Pehla `next()` sirf shuru karta hai.)' }, starter: '', solution: `function* average() {
  let sum = 0;
  let count = 0;
  let result = 0;
  while (true) {
    sum += yield result;
    count++;
    result = sum / count;
  }
}`, test: 'return jsx({"do":[["x","(() => { const a = average(); a.next(); return [a.next(10).value, a.next(20).value, a.next(0).value]; })()"]]},["[10, 15, 10]"]);' } },
    { exercise: { task: { en: 'Write `chunk(iterable, size)` as a generator: lists of `size` values each, the last one may be shorter.', hi: '`chunk(iterable, size)` generator: `size` values ki lists, aakhri chhoti ho sakti hai.' }, starter: '', solution: `function* chunk(iterable, size) {
  let part = [];
  for (const x of iterable) {
    part.push(x);
    if (part.length === size) {
      yield part;
      part = [];
    }
  }
  if (part.length) yield part;
}`, test: `return jsx({"do":[["x","[...chunk([1, 2, 3, 4, 5], 2)]"],["x","[...chunk('abcd', 4)]"]]},["[[1, 2], [3, 4], [5]]","[[\\"a\\", \\"b\\", \\"c\\", \\"d\\"]]"]);` } },
    { quiz: [{ q: { en: 'When does the code of a generator begin to run?', hi: 'Generator ka code kab chalna shuru hota hai?' }, options: [{ en: 'When it is called', hi: 'Bulane par' }, { en: 'At the first `next()`', hi: 'Pehle `next()` par' }, { en: 'When the page is loaded', hi: 'Page load hone par' }], answer: 1, why: { en: 'The call only gives the iterator.', hi: 'Call sirf iterator deta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function* g() {
  const x = yield 1;
  yield x * 2;
}
const it = g();
console.log(it.next().value, it.next(5).value, it.next().done);`, out: true, answer: '1 10 true', why: { en: 'It pauses at each yield; the 5 comes from outside.', hi: 'Har yield par rukta hai; 5 bahar se aata hai.' } }] },
  ],
};
