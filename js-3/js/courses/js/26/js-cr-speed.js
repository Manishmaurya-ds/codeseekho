export default {
  id: 'js-cr-speed',
  title: { en: 'Speed and memory', hi: 'Speed aur memory' },
  blocks: [
    { en: `First measure, then change. In the browser: developer tools → **Performance** and **Memory**, **Lighthouse**. In code: \`performance.now()\`.

- **The right data structure** beats everything: \`Set.has\` instead of \`list.includes\` in a loop turns 10 seconds into 10 milliseconds.
- **Do less**: \`debounce\` (only after a pause), \`throttle\` (at most every x ms), caching, pages instead of 10,000 rows (**virtual scrolling**)
- **Later**: \`import()\` when it is needed, \`loading="lazy"\`
- **Page**: collect changes; read first, then write; animate \`transform\` and \`opacity\`
- **Memory leaks**: timers, listeners and big lists that nobody removes. \`WeakMap\` for data that belongs to an object. A growing curve in the Memory tab tells you.
- **Core Web Vitals**, by which search engines judge: **LCP** (biggest thing visible, under 2.5 s), **INP** (reaction to a click, under 200 ms), **CLS** (nothing jumps, under 0.1)`, hi: `Pehle naapo, phir badlo. Browser mein: developer tools → **Performance** aur **Memory**, **Lighthouse**. Code mein: \`performance.now()\`.

- **Sahi data structure** sabse bada: loop mein \`list.includes\` ki jagah \`Set.has\` 10 second ko 10 millisecond karta hai.
- **Kam karo**: \`debounce\` (ruk jaane ke baad), \`throttle\` (har x ms mein ek), caching, 10,000 rows ki jagah pages (**virtual scrolling**)
- **Baad mein**: zaroorat par \`import()\`, \`loading="lazy"\`
- **Page**: badlaav jodo; pehle padho phir likho; \`transform\` aur \`opacity\` animate
- **Memory leaks**: timers, listeners, badi lists jo koi nahi hatata. Object ke data ke liye \`WeakMap\`. Memory tab ka badhta curve batata hai.
- **Core Web Vitals**, jinse search engines jaanchte hain: **LCP** (sabse badi cheez dikhe, 2.5 s se kam), **INP** (click ka jawab, 200 ms se kam), **CLS** (kuch na uchhle, 0.1 se kam)` },
    { title: { en: 'Set against list', hi: 'Set banaam list' }, code: `const ids = Array.from({ length: 20000 }, (_, i) => i * 3);
const asked = Array.from({ length: 2000 }, (_, i) => i * 7);

const time = (name, work) => {
  const t = performance.now();
  const result = work();
  return { name, result, ms: performance.now() - t };
};
const slow = time('list', () => asked.filter((x) => ids.includes(x)).length);
const fast = time('set', () => { const set = new Set(ids); return asked.filter((x) => set.has(x)).length; });
console.log(slow.result === fast.result, fast.ms < slow.ms ? 'the Set is faster' : 'measure again');` },
    { exercise: { task: { en: 'Write `throttle(fn, ms)`: calls `fn` at once, then at most once in `ms`; the last call in the pause is made up for at the end.', hi: '`throttle(fn, ms)` likho: `fn` turant, phir `ms` mein zyada se zyada ek baar; pause ka aakhri call ant mein ho.' }, starter: '', solution: `function throttle(fn, ms) {
  let last = -Infinity;
  let timer = null;
  return (...args) => {
    const wait = last + ms - Date.now();
    clearTimeout(timer);
    if (wait <= 0) {
      last = Date.now();
      fn(...args);
    } else {
      timer = setTimeout(() => {
        last = Date.now();
        fn(...args);
      }, wait);
    }
  };
}`, test: 'return jsx({"do":[["x","(async () => { const got = []; const f = throttle((x) => got.push(x), 60); f(1); f(2); f(3); const first = [...got]; await new Promise((r) => setTimeout(r, 150)); return [first, got]; })()"]]},["[[1], [1, 3]]"]);' } },
    { exercise: { task: { en: 'The function is right, but far too slow for 20,000 entries. Make it fast (each list only once).', hi: 'Function sahi hai, par 20,000 entries ke liye bahut slow. Tez banao (har list sirf ek baar).' }, starter: `function missing(all, seen) {
  return all.filter((x) => !seen.includes(x));
}`, solution: `function missing(all, seen) {
  const known = new Set(seen);
  return all.filter((x) => !known.has(x));
}`, test: 'return jsx({"do":[["x","missing([1, 2, 3, 4], [2, 4])"],["x","(() => { const all = Array.from({ length: 60000 }, (_, i) => i); const t = performance.now(); const n = missing(all, all.slice(1).reverse()).length; return [n, performance.now() - t < 600]; })()"]],"src":[["!/includes|indexOf/","includes goes through the whole list each time","includes har baar poori list dekhta hai"]]},["[1, 3]","[1, true]"]);' } },
    { exercise: { task: { en: `Write the function \`visibleRange\`. **Virtual scrolling**: a list with \`count\` rows of \`row\` px in a window of \`height\` px, scrolled by \`top\` px. Which rows must exist? \`[first, last]\`, with 2 extra rows on each side, never outside the list.

- \`visibleRange(1000, 20, 100, 0)\` → \`[0, 6]\`
- \`visibleRange(1000, 20, 100, 400)\` → \`[18, 26]\``, hi: `Function \`visibleRange\` likho. **Virtual scrolling**: \`count\` rows, har \`row\` px, window \`height\` px, \`top\` px scroll. Kaunsi rows honi chahiye? \`[first, last]\`, dono taraf 2 extra, list se bahar nahi.

- \`visibleRange(1000, 20, 100, 0)\` → \`[0, 6]\`
- \`visibleRange(1000, 20, 100, 400)\` → \`[18, 26]\`` }, starter: `function visibleRange(count, row, height, top) {
  
}`, solution: `function visibleRange(count, row, height, top) {
  return [
    Math.max(0, Math.floor(top / row) - 2),
    Math.min(count - 1, Math.ceil((top + height) / row) - 1 + 2),
  ];
}`, test: 'return jsx({"f":"visibleRange","args":["1000, 20, 100, 0","1000, 20, 100, 400","10, 20, 100, 100"]},["[0, 6]","[18, 26]","[3, 9]"]);' } },
    { exercise: { task: { en: 'Write a class `LruCache(size)`: `get(key)` and `set(key, value)`; when it is full, the entry that was not used for the longest time goes. (A `Map` remembers the order.)', hi: 'Class `LruCache(size)` likho: `get(key)`, `set(key, value)`; bharne par sabse der se na use hui entry jaaye. (`Map` order yaad rakhta hai.)' }, starter: '', solution: `class LruCache {
  #map = new Map();
  constructor(size) {
    this.size = size;
  }
  get(key) {
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, value);
    return value;
  }
  set(key, value) {
    this.#map.delete(key);
    this.#map.set(key, value);
    if (this.#map.size > this.size)
      this.#map.delete(this.#map.keys().next().value);
  }
}`, test: `return jsx({"do":[["x","(() => { const c = new LruCache(2); c.set('a', 1); c.set('b', 2); c.get('a'); c.set('c', 3); return [c.get('a'), c.get('b') === undefined, c.get('c')]; })()"],["x","(() => { const c = new LruCache(2); c.set('a', 1); c.set('b', 2); c.set('a', 5); c.set('c', 3); return [c.get('a'), c.get('b') === undefined]; })()"]]},["[1, true, 3]","[5, true]"]);` } },
    { quiz: [{ q: { en: 'A single-page app gets slower and slower while it is used. First suspicion?', hi: 'Single-page app use karte karte slow hoti jaati hai. Pehla shak?' }, options: [{ en: 'Listeners and timers that are never removed', hi: 'Listeners aur timers jo kabhi nahi hatte' }, { en: 'The internet', hi: 'Internet' }, { en: 'Too much CSS', hi: 'Zyada CSS' }], answer: 0, why: { en: 'Clean up when a part of the page disappears.', hi: 'Page ka hissa jaaye toh safai karo.' } }] },
  ],
};
