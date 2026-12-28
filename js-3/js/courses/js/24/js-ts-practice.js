export default {
  id: 'js-ts-practice',
  title: { en: 'Practice: twenty typed functions', hi: 'Practice: bees typed functions' },
  blocks: [
    { en: 'Everything at once: types for the inputs and the output, and the function must work. The compiler and the results are both checked.', hi: 'Sab ek saath: input aur output ke types, aur function chalna chahiye. Compiler aur results dono jaanche jaate hain.' },
    { exercise: { task: { en: `Write the function \`tsWordCount\`. Text to \`Record<string, number>\`: how often each word (small letters) appears.

- \`tsWordCount('Tea tea milk')\` → \`{ tea: 2, milk: 1 }\`
- \`tsWordCount('')\` → \`{}\``, hi: `Function \`tsWordCount\` likho. Text se \`Record<string, number>\`: har word (chhote akshar) kitni baar.

- \`tsWordCount('Tea tea milk')\` → \`{ tea: 2, milk: 1 }\`
- \`tsWordCount('')\` → \`{}\`` }, lang: 'ts', types: [['bad', `const x: Record<string, string> = tsWordCount('a');`]], starter: `function tsWordCount(text: string): Record<string, number> {
  
}`, solution: `function tsWordCount(text: string): Record<string, number> {
  const out: Record<string, number> = {};
  for (const w of text.toLowerCase().match(/\\S+/g) ?? [])
    out[w] = (out[w] ?? 0) + 1;
  return out;
}`, test: `return jsx({"f":"tsWordCount","args":["'Tea tea milk'","''"]},[["{ tea: 2, milk: 1 }","{ milk: 1, tea: 2 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`tsSum\`. The list holds numbers, and some of them may be \`null\`. Sum of the real ones.

- \`tsSum([1, null, 3])\` → \`4\`
- \`tsSum([])\` → \`0\``, hi: `Function \`tsSum\` likho. List mein numbers, kuch \`null\` ho sakte hain. Asli numbers ka jod.

- \`tsSum([1, null, 3])\` → \`4\`
- \`tsSum([])\` → \`0\`` }, lang: 'ts', types: [['bad', `tsSum(['1']);`]], starter: `function tsSum(list: (number | null)[]): number {
  
}`, solution: `function tsSum(list: (number | null)[]): number {
  return list.reduce<number>((a, b) => a + (b ?? 0), 0);
}`, test: 'return jsx({"f":"tsSum","args":["[1, null, 3]","[]"]},["4","0"]);' } },
    { exercise: { task: { en: `Write the function \`tsUnique\`. Generic: a list without repetitions.

- \`tsUnique([1, 1, 2])\` → \`[1, 2]\`
- \`tsUnique(['a', 'b', 'a'])\` → \`["a", "b"]\``, hi: `Function \`tsUnique\` likho. Generic: bina repetition list.

- \`tsUnique([1, 1, 2])\` → \`[1, 2]\`
- \`tsUnique(['a', 'b', 'a'])\` → \`["a", "b"]\`` }, lang: 'ts', types: [['ok', `const s: string[] = tsUnique(['a']);`], ['bad', 'const s: string[] = tsUnique([1]);']], starter: `function tsUnique<T>(list: T[]): T[] {
  
}`, solution: `function tsUnique<T>(list: T[]): T[] {
  return [...new Set(list)];
}`, test: `return jsx({"f":"tsUnique","args":["[1, 1, 2]","['a', 'b', 'a']"]},["[1, 2]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`tsZip\`. Generic with two types: pairs \`[A, B][]\`, as long as the shorter list.

- \`tsZip([1, 2], ['a', 'b', 'c'])\` → \`[[1, "a"], [2, "b"]]\`
- \`tsZip([], [1])\` → \`[]\``, hi: `Function \`tsZip\` likho. Do types wala generic: pairs \`[A, B][]\`, chhoti list jitna.

- \`tsZip([1, 2], ['a', 'b', 'c'])\` → \`[[1, "a"], [2, "b"]]\`
- \`tsZip([], [1])\` → \`[]\`` }, lang: 'ts', types: [['ok', `const z: [number, string][] = tsZip([1], ['a']);`], ['bad', `const z: [string, number][] = tsZip([1], ['a']);`]], starter: `function tsZip<A, B>(a: A[], b: B[]): [A, B][] {
  
}`, solution: `function tsZip<A, B>(a: A[], b: B[]): [A, B][] {
  return a.slice(0, b.length).map((x, i) => [x, b[i]]);
}`, test: `return jsx({"f":"tsZip","args":["[1, 2], ['a', 'b', 'c']","[], [1]"]},["[[1, \\"a\\"], [2, \\"b\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`tsPartition\`. Generic: two lists, first the ones for which \`test\` is true.

- \`tsPartition([1, 2, 3], (x) => x > 1)\` → \`[[2, 3], [1]]\`
- \`tsPartition([], () => true)\` → \`[[], []]\``, hi: `Function \`tsPartition\` likho. Generic: do lists, pehle wo jinke liye \`test\` true.

- \`tsPartition([1, 2, 3], (x) => x > 1)\` → \`[[2, 3], [1]]\`
- \`tsPartition([], () => true)\` → \`[[], []]\`` }, lang: 'ts', types: [['bad', 'tsPartition([1], (x: string) => true);']], starter: `function tsPartition<T>(list: T[], test: (item: T) => boolean): [T[], T[]] {
  
}`, solution: `function tsPartition<T>(list: T[], test: (item: T) => boolean): [T[], T[]] {
  return [list.filter(test), list.filter((x) => !test(x))];
}`, test: 'return jsx({"f":"tsPartition","args":["[1, 2, 3], (x) => x > 1","[], () => true"]},["[[2, 3], [1]]","[[], []]"]);' } },
    { exercise: { task: { en: `Write the function \`tsSortBy\`. Generic: a sorted copy by a number that \`score\` gives.

- \`tsSortBy([{ n: 3 }, { n: 1 }], (x) => x.n)\` → \`[{ n: 1 }, { n: 3 }]\`
- \`tsSortBy(['ccc', 'a'], (x) => x.length)\` → \`["a", "ccc"]\``, hi: `Function \`tsSortBy\` likho. Generic: \`score\` ke number se sorted copy.

- \`tsSortBy([{ n: 3 }, { n: 1 }], (x) => x.n)\` → \`[{ n: 1 }, { n: 3 }]\`
- \`tsSortBy(['ccc', 'a'], (x) => x.length)\` → \`["a", "ccc"]\`` }, lang: 'ts', types: [['bad', `tsSortBy(['a'], (x) => x);`]], starter: `function tsSortBy<T>(list: T[], score: (item: T) => number): T[] {
  
}`, solution: `function tsSortBy<T>(list: T[], score: (item: T) => number): T[] {
  return list.toSorted((a, b) => score(a) - score(b));
}`, test: `return jsx({"f":"tsSortBy","args":["[{ n: 3 }, { n: 1 }], (x) => x.n","['ccc', 'a'], (x) => x.length"]},["[{ n: 1 }, { n: 3 }]","[\\"a\\", \\"ccc\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`tsOmitKey\`. An object without one key; the result has the type \`Omit<T, K>\`.

- \`tsOmitKey({ a: 1, b: 2 }, 'a')\` → \`{ b: 2 }\`
- \`tsOmitKey({ x: 'y' }, 'x')\` → \`{}\``, hi: `Function \`tsOmitKey\` likho. Object bina ek key; result ka type \`Omit<T, K>\`.

- \`tsOmitKey({ a: 1, b: 2 }, 'a')\` → \`{ b: 2 }\`
- \`tsOmitKey({ x: 'y' }, 'x')\` → \`{}\`` }, lang: 'ts', types: [['bad', `tsOmitKey({ a: 1 }, 'zzz');`], ['bad', `tsOmitKey({ a: 1, b: 2 }, 'a').a;`]], starter: `function tsOmitKey<T extends object, K extends keyof T>(
  obj: T,
  key: K,
): Omit<T, K> {
  
}`, solution: `function tsOmitKey<T extends object, K extends keyof T>(
  obj: T,
  key: K,
): Omit<T, K> {
  const { [key]: _, ...rest } = obj;
  return rest;
}`, test: `return jsx({"f":"tsOmitKey","args":["{ a: 1, b: 2 }, 'a'","{ x: 'y' }, 'x'"]},["{ b: 2 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`tsParseTime\`. \`'09:30'\` → \`{ h: 9, m: 30 }\`, wrong texts → \`null\`.

- \`tsParseTime('09:30')\` → \`{ h: 9, m: 30 }\`
- \`tsParseTime('25:00')\` → \`null\``, hi: `Function \`tsParseTime\` likho. \`'09:30'\` → \`{ h: 9, m: 30 }\`, galat text → \`null\`.

- \`tsParseTime('09:30')\` → \`{ h: 9, m: 30 }\`
- \`tsParseTime('25:00')\` → \`null\`` }, lang: 'ts', types: [['bad', `tsParseTime('09:30').h;`], ['ok', `tsParseTime('09:30')?.h;`]], starter: `function tsParseTime(text: string): { h: number; m: number } | null {
  
}`, solution: `function tsParseTime(text: string): { h: number; m: number } | null {
  const m = text.match(/^([01]\\d|2[0-3]):([0-5]\\d)$/);
  return m ? { h: Number(m[1]), m: Number(m[2]) } : null;
}`, test: `return jsx({"f":"tsParseTime","args":["'09:30'","'25:00'","'x'"]},["{ h: 9, m: 30 }","null","null"]);` } },
    { exercise: { task: { en: `Write the function \`tsMapValues\`. Generic: change all values of an object with a function; the keys stay known.

- \`tsMapValues({ a: 1, b: 2 }, (x) => x * 10)\` → \`{ a: 10, b: 20 }\`
- \`tsMapValues({}, (x) => x)\` → \`{}\``, hi: `Function \`tsMapValues\` likho. Generic: object ki saari values function se badlo; keys pata rahein.

- \`tsMapValues({ a: 1, b: 2 }, (x) => x * 10)\` → \`{ a: 10, b: 20 }\`
- \`tsMapValues({}, (x) => x)\` → \`{}\`` }, lang: 'ts', types: [['ok', `const r: Record<'a', string> = tsMapValues({ a: 1 }, (n) => n.toFixed(1));`], ['bad', `const r: Record<'zzz', string> = tsMapValues({ a: 1 }, String);`]], starter: `function tsMapValues<K extends string, V, W>(
  obj: Record<K, V>,
  fn: (value: V) => W,
): Record<K, W> {
  
}`, solution: `function tsMapValues<K extends string, V, W>(
  obj: Record<K, V>,
  fn: (value: V) => W,
): Record<K, W> {
  return Object.fromEntries(
    Object.entries<V>(obj).map(([k, v]) => [k, fn(v)]),
  ) as Record<K, W>;
}`, test: 'return jsx({"f":"tsMapValues","args":["{ a: 1, b: 2 }, (x) => x * 10","{}, (x) => x"]},["{ a: 10, b: 20 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`tsClampAll\`. A \`readonly number[]\` may not be changed: give a new list with all values between \`min\` and \`max\`.

- \`tsClampAll([1, 50, 200], 10, 100)\` → \`[10, 50, 100]\`
- \`tsClampAll([], 0, 1)\` → \`[]\``, hi: `Function \`tsClampAll\` likho. \`readonly number[]\` badal nahi sakte: nayi list, saari values \`min\` aur \`max\` ke beech.

- \`tsClampAll([1, 50, 200], 10, 100)\` → \`[10, 50, 100]\`
- \`tsClampAll([], 0, 1)\` → \`[]\`` }, lang: 'ts', types: [['ok', 'tsClampAll([1, 2] as const, 0, 1);']], starter: `function tsClampAll(
  list: readonly number[],
  min: number,
  max: number,
): number[] {
  
}`, solution: `function tsClampAll(
  list: readonly number[],
  min: number,
  max: number,
): number[] {
  return list.map((n) => Math.min(max, Math.max(min, n)));
}`, test: 'return jsx({"f":"tsClampAll","args":["[1, 50, 200], 10, 100","[], 0, 1"]},["[10, 50, 100]","[]"]);' } },
    { exercise: { task: { en: 'Write `pipe2(f, g)`: a function that first uses `f`, then `g`. The types have to fit together.', hi: `\`pipe2(f, g)\` likho: function jo pehle \`f\`, phir \`g\`. Types jud'ne chahiye.` }, lang: 'ts', types: [['ok', 'const f: (x: number) => string = pipe2((n: number) => n > 1, (b: boolean) => String(b));'], ['bad', 'pipe2((n: number) => n + 1, (s: string) => s);']], starter: '', solution: `function pipe2<A, B, C>(f: (x: A) => B, g: (x: B) => C): (x: A) => C {
  return (x) => g(f(x));
}`, test: 'return jsx({"do":[["x","pipe2((n) => n + 1, String)(5)"]]},["\\"6\\""]);' } },
    { exercise: { task: { en: 'Write `once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R`: runs only the first time, later the same result.', hi: '`once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R` likho: sirf pehli baar chale, baad mein wahi result.' }, lang: 'ts', types: [['ok', `const f = once((a: number, b: string) => a > 1); const b: boolean = f(1, 'x');`], ['bad', `once((a: number) => a)('x');`]], starter: '', solution: `function once<A extends unknown[], R>(
  fn: (...args: A) => R,
): (...args: A) => R {
  let done = false;
  let result: R;
  return (...args) => {
    if (!done) {
      result = fn(...args);
      done = true;
    }
    return result;
  };
}`, test: 'return jsx({"do":[["x","(() => { let n = 0; const f = once((x) => { n++; return x * 2; }); return [f(5), f(9), n]; })()"]]},["[10, 10, 1]"]);' } },
    { exercise: { task: { en: 'A typed store: `createStore(initial)` with `get()`, `set(change: Partial<T>)` and `subscribe(fn)`, which gives a function for unsubscribing.', hi: 'Typed store: `createStore(initial)` jisme `get()`, `set(change: Partial<T>)`, `subscribe(fn)` jo unsubscribe function de.' }, lang: 'ts', types: [['ok', 'const s = createStore({ n: 1 }); const n: number = s.get().n; s.set({}); const stop: () => void = s.subscribe((x) => { x.n.toFixed(); });'], ['bad', `createStore({ n: 1 }).set({ n: 'x' });`], ['bad', 'createStore({ n: 1 }).set({ m: 1 });']], starter: '', solution: `function createStore<T extends object>(initial: T) {
  let state = initial;
  const listeners = new Set<(state: T) => void>();
  return {
    get: (): T => state,
    set(change: Partial<T>): void {
      state = { ...state, ...change };
      for (const fn of listeners) fn(state);
    },
    subscribe(fn: (state: T) => void): () => void {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    },
  };
}`, test: `return jsx({"do":[["x","(() => { const s = createStore({ n: 1, t: 'a' }); const seen = []; const stop = s.subscribe((x) => seen.push(x.n)); s.set({ n: 2 }); stop(); s.set({ n: 3 }); return [s.get(), seen]; })()"]]},["[{ n: 3, t: \\"a\\" }, [2]]"]);` } },
  ],
};
