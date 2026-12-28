export default {
  id: 'js-cr-functional',
  title: { en: 'Functional style: small, pure, combined', hi: 'Functional style: chhote, pure, jude hue' },
  blocks: [
    { en: `A **pure function** gives the same output for the same input and changes nothing outside. It can be tested in one line and never surprises you. Keep the calculating pure, and push everything else (page, network, clock, randomness) to the edge of the program.

Tools of this style:

- **Composition**: \`pipe(trim, lower, slug)\`: the output of one is the input of the next
- **Currying**: \`const add = (a) => (b) => a + b\`: give the arguments one after the other
- **Higher-order functions**: take or give back functions (\`map\`, \`debounce\`)
- **Immutability**: never change what you were given; make a copy
- Functions as data: a table of functions instead of a long \`switch\``, hi: `**Pure function** same input par same output deta hai aur bahar kuch nahi badalta. Ek line mein test, kabhi hairaan nahi karta. Calculation pure rakho, baaki sab (page, network, ghadi, randomness) program ke kinare.

Is style ke tools:

- **Composition**: \`pipe(trim, lower, slug)\`: ek ka output doosre ka input
- **Currying**: \`const add = (a) => (b) => a + b\`: arguments ek ke baad ek
- **Higher-order functions**: functions lete ya dete hain (\`map\`, \`debounce\`)
- **Immutability**: jo mila use kabhi mat badlo; copy banao
- Functions as data: lambe \`switch\` ki jagah functions ki table` },
    { title: { en: 'A pipeline', hi: 'Pipeline' }, code: `const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const replace = (from, to) => (s) => s.replaceAll(from, to);

const slug = pipe(trim, lower, replace(' ', '-'), replace('&', 'and'));
console.log(slug('  Tea & Cake  '));
console.log(['A B', 'C & D'].map(slug));` },
    { exercise: { task: { en: 'Write `pipe(...fns)` and `compose(...fns)` (the same from right to left). Without functions the value comes back unchanged.', hi: '`pipe(...fns)` aur `compose(...fns)` (wahi, daayein se baayein) likho. Bina functions value waisi hi wapas.' }, starter: '', solution: `const pipe =
  (...fns) =>
  (x) =>
    fns.reduce((v, f) => f(v), x);
const compose =
  (...fns) =>
  (x) =>
    fns.reduceRight((v, f) => f(v), x);`, test: `return jsx({"do":[["x","pipe((x) => x + 1, (x) => x * 10)(1)"],["x","compose((x) => x + 1, (x) => x * 10)(1)"],["x","[pipe()(5), compose()('a')]"]]},["20","11","[5, \\"a\\"]"]);` } },
    { exercise: { task: { en: 'Write `curry(fn)`: `curry((a, b, c) => a + b + c)` may be called as `(1)(2)(3)`, `(1, 2)(3)` or `(1, 2, 3)`.', hi: '`curry(fn)` likho: `curry((a, b, c) => a + b + c)` ko `(1)(2)(3)`, `(1, 2)(3)` ya `(1, 2, 3)` se bula sako.' }, starter: '', solution: `const curry = (fn) => {
  const collect = (...args) =>
    args.length >= fn.length
      ? fn(...args)
      : (...more) => collect(...args, ...more);
  return collect;
};`, test: `return jsx({"do":[["x","(() => { const f = curry((a, b, c) => [a, b, c].join('')); return [f(1)(2)(3), f(1, 2)(3), f(1, 2, 3), f(1)(2, 3)]; })()"],["x","(() => { const add = curry((a, b) => a + b); const add5 = add(5); return [add5(1), add5(2)]; })()"]]},["[\\"123\\", \\"123\\", \\"123\\", \\"123\\"]","[6, 7]"]);` } },
    { exercise: { task: { en: 'Write `memoize(fn)`: keeps results by the arguments (as JSON) and calls `fn` only once for the same ones.', hi: '`memoize(fn)` likho: arguments (JSON) se results yaad, same par `fn` sirf ek baar.' }, starter: '', solution: `function memoize(fn) {
  const known = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!known.has(key)) known.set(key, fn(...args));
    return known.get(key);
  };
}`, test: 'return jsx({"do":[["x","(() => { let n = 0; const f = memoize((a, b) => { n++; return a * b; }); return [f(2, 3), f(2, 3), f(3, 2), n]; })()"],["x","(() => { let n = 0; const f = memoize((o) => { n++; return o.x; }); return [f({ x: undefined }) === undefined, f({ x: undefined }) === undefined, n]; })()"]]},["[6, 6, 6, 2]","[true, true, 1]"]);' } },
    { exercise: { task: { en: 'Write `partial(fn, ...first)` and `flip(fn)` (first two arguments swapped).', hi: '`partial(fn, ...first)` aur `flip(fn)` (pehle do arguments ulte) likho.' }, starter: '', solution: `const partial =
  (fn, ...first) =>
  (...rest) =>
    fn(...first, ...rest);
const flip =
  (fn) =>
  (a, b, ...rest) =>
    fn(b, a, ...rest);`, test: 'return jsx({"do":[["x","partial((a, b, c) => `${a}-${b}-${c}`, 1, 2)(3)"],["x","flip((a, b) => a - b)(1, 10)"]]},["\\"1-2-3\\"","9"]);' } },
    { exercise: { task: { en: `Write the function \`noChange\`. This one is not pure: it changes the list. (Compare with the next task.) Remove all entries smaller than \`min\` from the list itself.

- \`noChange([5, 1, 8, 2], 4)\` ⟶ \`[5, 8]\`
- \`noChange([1], 0)\` ⟶ \`[1]\``, hi: `Function \`noChange\` likho. Ye pure nahi: list badalta hai. (Agle task se milao.) \`min\` se chhoti entries isi list se hatao.

- \`noChange([5, 1, 8, 2], 4)\` ⟶ \`[5, 8]\`
- \`noChange([1], 0)\` ⟶ \`[1]\`` }, starter: `function noChange(list, min) {
  
}`, solution: `function noChange(list, min) {
  for (let i = list.length - 1; i >= 0; i--)
    if (list[i] < min) list.splice(i, 1);
}`, test: 'return jsx({"f":"noChange","args":["[5, 1, 8, 2], 4","[1], 0"],"mut":0},["[5, 8]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`setIn\`. Pure change deep inside: \`setIn(obj, ['a', 'b'], 5)\` gives a copy in which only this place is new. Missing levels are created.

- \`setIn({ a: { b: 1, c: 2 }, d: 3 }, ['a', 'b'], 5)\` → \`{ a: { b: 5, c: 2 }, d: 3 }\`
- \`setIn({}, ['x', 'y'], 1)\` → \`{ x: { y: 1 } }\``, hi: `Function \`setIn\` likho. Gehrai mein pure badlaav: \`setIn(obj, ['a', 'b'], 5)\` copy de jisme sirf ye jagah nayi. Na hone wale levels bane.

- \`setIn({ a: { b: 1, c: 2 }, d: 3 }, ['a', 'b'], 5)\` → \`{ a: { b: 5, c: 2 }, d: 3 }\`
- \`setIn({}, ['x', 'y'], 1)\` → \`{ x: { y: 1 } }\`` }, starter: `function setIn(obj, [key, ...rest], value) {
  
}`, solution: `function setIn(obj, [key, ...rest], value) {
  return {
    ...obj,
    [key]: rest.length ? setIn(obj?.[key] ?? {}, rest, value) : value,
  };
}`, test: `return jsx({"f":"setIn","args":["{ a: { b: 1, c: 2 }, d: 3 }, ['a', 'b'], 5","{}, ['x', 'y'], 1","{ a: 1 }, ['a'], 2"]},["{ a: { b: 5, c: 2 }, d: 3 }","{ x: { y: 1 } }","{ a: 2 }"]);` } },
    { quiz: [{ q: { en: 'Which function is pure?', hi: 'Kaunsa function pure hai?' }, options: ['`() => Date.now()`', '`(list) => [...list].sort()`', '`(list) => list.sort()`'], answer: 1, why: { en: '`list.sort()` changes the list of the caller, and `Date.now()` is different each time.', hi: '`list.sort()` bulane wale ki list badalta hai, `Date.now()` har baar alag.' } }] },
  ],
};
