export default {
  id: 'js-memo',
  title: { en: 'Remember results: memoize', hi: 'Results yaad rakho: memoize' },
  blocks: [
    { en: `If a function is pure and slow, it is a waste to calculate the same thing twice. **Memoize** means: keep each result under its parameters, and look there first.

The recursive Fibonacci function is the classic example: \`fib(40)\` without memory needs more than 300 million calls, with memory 40.

Only for pure functions! A function that asks for the time or for random numbers must not be memoized.`, hi: `Function pure aur slow ho toh same cheez do baar calculate karna waste hai. **Memoize** matlab: har result ko uske parameters ke naam se rakho, aur pehle wahan dekho.

Recursive Fibonacci classic example: \`fib(40)\` bina yaad ke 30 crore se zyada calls, yaad ke saath 40.

Sirf pure functions ke liye! Time ya random poochne wale function ko memoize mat karo.` },
    { title: { en: '300 million calls or 40', hi: '30 crore calls ya 40' }, code: `function memoize(fn) {
  const memory = new Map();
  return (n) => {
    if (!memory.has(n)) memory.set(n, fn(n));
    return memory.get(n);
  };
}

let calls = 0;
const fib = memoize((n) => {
  calls++;
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
});
console.log(fib(40), 'with', calls, 'calls');` },
    { exercise: { task: { en: 'Write `memoize(fn)` for functions with one parameter.', hi: 'Ek parameter wale functions ke liye `memoize(fn)` likho.' }, starter: '', solution: `function memoize(fn) {
  const memory = new Map();
  return (key) => {
    if (!memory.has(key)) memory.set(key, fn(key));
    return memory.get(key);
  };
}`, test: 'return jsx({"do":[["x","(() => { let n = 0; const f = memoize((x) => { n++; return x * x; }); return [f(4), f(4), f(5), n]; })()"],["x","(() => { let n = 0; const f = memoize(() => { n++; return undefined; }); f(1); f(1); return n; })()","A result may also be undefined: use has(), not get()","Result undefined bhi ho sakta hai: get() nahi, has() use karo"]]},["[16, 16, 25, 2]","1"]);' } },
    { exercise: { task: { en: 'Write `memoizeMany(fn)` for any number of parameters. Use `JSON.stringify(args)` as the key.', hi: 'Kitne bhi parameters ke liye `memoizeMany(fn)`. Key ke liye `JSON.stringify(args)`.' }, starter: '', solution: `function memoizeMany(fn) {
  const memory = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!memory.has(key)) memory.set(key, fn(...args));
    return memory.get(key);
  };
}`, test: 'return jsx({"do":[["x","(() => { let n = 0; const f = memoizeMany((a, b) => { n++; return a + b; }); return [f(1, 2), f(1, 2), f(2, 1), n]; })()"]]},["[3, 3, 3, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`gridPaths\`. How many ways lead from the top left to the bottom right corner of a grid with \`rows\` × \`cols\` fields, going only right or down? Use a memory, \`(17, 17)\` must be fast.

- \`gridPaths(2, 2)\` → \`2\`
- \`gridPaths(3, 3)\` → \`6\``, hi: `Function \`gridPaths\` likho. \`rows\` × \`cols\` grid mein upar left se neeche right tak kitne raaste, sirf right ya neeche? Yaad rakho, \`(17, 17)\` fast ho.

- \`gridPaths(2, 2)\` → \`2\`
- \`gridPaths(3, 3)\` → \`6\`` }, starter: `function gridPaths(rows, cols) {
  
}`, solution: `const memory = new Map();
function gridPaths(rows, cols) {
  if (rows === 1 || cols === 1) return 1;
  const key = \`\${rows},\${cols}\`;
  if (!memory.has(key)) {
    memory.set(key, gridPaths(rows - 1, cols) + gridPaths(rows, cols - 1));
  }
  return memory.get(key);
}`, test: 'return jsx({"f":"gridPaths","args":["2, 2","3, 3","1, 9","17, 17"]},["2","6","1","601080390"]);' } },
    { quiz: [{ q: { en: 'Which function must NOT be memoized?', hi: 'Kise memoize NAHI karna chahiye?' }, options: ['`(n) => n ** 3`', '`() => Date.now()`', '`(text) => text.length`'], answer: 1, why: { en: 'It would give the time of the first call forever.', hi: 'Wo hamesha pehle call ka time deta.' } }] },
  ],
};
