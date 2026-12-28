export default {
  id: 'js-ts-generics',
  title: { en: 'Generics: types as parameters', hi: 'Generics: types parameters ki tarah' },
  blocks: [
    { en: `A function that gives the first entry of a list: for numbers it gives a number, for texts a text. With **generics** you say exactly that:

\`\`\`
function first<T>(list: T[]): T | undefined {
  return list[0];
}
const a = first([1, 2]);        // number | undefined
const b = first(['x']);         // string | undefined
\`\`\`

\`T\` is a placeholder for a type; TypeScript fills it in from the call.

- Several: \`<K, V>\`
- With a condition: \`<T extends { id: number }>\`: only things that have an \`id\`
- \`<T, K extends keyof T>(obj: T, key: K): T[K]\`: the key must exist, and the result has exactly its type
- Also for types: \`type Result<T> = { ok: true; value: T } | { ok: false; error: string }\`

You already know some: \`Array<number>\`, \`Map<string, number>\`, \`Promise<string>\`.`, hi: `List ki pehli entry dene wala function: numbers ke liye number, texts ke liye text. **Generics** se theek yahi kehte ho:

\`\`\`
function first<T>(list: T[]): T | undefined {
  return list[0];
}
const a = first([1, 2]);        // number | undefined
const b = first(['x']);         // string | undefined
\`\`\`

\`T\` type ka placeholder; TypeScript call se bharta hai.

- Kai: \`<K, V>\`
- Shart ke saath: \`<T extends { id: number }>\`: sirf \`id\` wali cheezein
- \`<T, K extends keyof T>(obj: T, key: K): T[K]\`: key honi chahiye, aur result ka theek wahi type
- Types ke liye bhi: \`type Result<T> = { ok: true; value: T } | { ok: false; error: string }\`

Kuch pehle se jaante ho: \`Array<number>\`, \`Map<string, number>\`, \`Promise<string>\`.` },
    { title: { en: 'One function for all types', hi: 'Sab types ke liye ek function' }, code: `function groupBy<T, K extends string>(list: T[], key: (item: T) => K): Record<K, T[]> {
  const out = {} as Record<K, T[]>;
  for (const item of list) (out[key(item)] ??= []).push(item);
  return out;
}
const words = ['tea', 'rice', 'dal', 'milk'];
console.log(groupBy(words, (w) => \`length \${w.length}\`));

type Result<T> = { ok: true; value: T } | { ok: false; error: string };
const parse = (text: string): Result<number> => {
  const n = Number(text);
  return Number.isNaN(n) ? { ok: false, error: \`"\${text}" is no number\` } : { ok: true, value: n };
};
for (const t of ['12', 'tea']) {
  const r = parse(t);
  console.log(r.ok ? r.value * 2 : r.error);
}`, lang: 'ts' },
    { exercise: { task: { en: `Write the function \`lastItem\`. Generic: the last entry of a list, \`undefined\` for an empty one. The type of the result follows the list.

- \`lastItem([1, 2, 3])\` → \`3\`
- \`lastItem(['a'])\` → \`"a"\``, hi: `Function \`lastItem\` likho. Generic: list ki aakhri entry, khaali ho toh \`undefined\`. Result ka type list ke hisaab se.

- \`lastItem([1, 2, 3])\` → \`3\`
- \`lastItem(['a'])\` → \`"a"\`` }, lang: 'ts', types: [['ok', `const n: number | undefined = lastItem([1]); const s: string | undefined = lastItem(['x']);`], ['bad', `const n: number | undefined = lastItem(['x']);`]], starter: `function lastItem<T>(list: T[]): T | undefined {
  
}`, solution: `function lastItem<T>(list: T[]): T | undefined {
  return list[list.length - 1];
}`, test: `return jsx({"f":"lastItem","args":["[1, 2, 3]","['a']"]},["3","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`pluckAll\`. Generic: \`pluckAll(list, key)\` gives this field of all objects. \`key\` may only be a field that exists.

- \`pluckAll([{ name: 'A', age: 5 }, { name: 'B', age: 7 }], 'age')\` → \`[5, 7]\`
- \`pluckAll([{ x: 1 }], 'x')\` → \`[1]\``, hi: `Function \`pluckAll\` likho. Generic: \`pluckAll(list, key)\` saare objects ka ye field. \`key\` sirf maujood field.

- \`pluckAll([{ name: 'A', age: 5 }, { name: 'B', age: 7 }], 'age')\` → \`[5, 7]\`
- \`pluckAll([{ x: 1 }], 'x')\` → \`[1]\`` }, lang: 'ts', types: [['ok', `const n: number[] = pluckAll([{ a: 1, b: 'x' }], 'a'); const s: string[] = pluckAll([{ a: 1, b: 'x' }], 'b');`], ['bad', `pluckAll([{ a: 1 }], 'zzz');`]], starter: `function pluckAll<T, K extends keyof T>(list: T[], key: K): T[K][] {
  
}`, solution: `function pluckAll<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((x) => x[key]);
}`, test: `return jsx({"f":"pluckAll","args":["[{ name: 'A', age: 5 }, { name: 'B', age: 7 }], 'age'","[{ x: 1 }], 'x'"]},["[5, 7]","[1]"]);` } },
    { exercise: { task: { en: `Write the function \`findById\`. Generic: finds the entry with this \`id\`. Allowed for everything that has a number \`id\`.

- \`findById([{ id: 1, n: 'a' }, { id: 2, n: 'b' }], 2)\` → \`{ id: 2, n: "b" }\`
- \`findById([{ id: 5 }], 5)\` → \`{ id: 5 }\``, hi: `Function \`findById\` likho. Generic: is \`id\` wali entry. Har us cheez ke liye jiska \`id\` number ho.

- \`findById([{ id: 1, n: 'a' }, { id: 2, n: 'b' }], 2)\` → \`{ id: 2, n: "b" }\`
- \`findById([{ id: 5 }], 5)\` → \`{ id: 5 }\`` }, lang: 'ts', types: [['ok', `const x = findById([{ id: 1, name: 'A' }], 1); const s: string | undefined = x?.name;`], ['bad', `findById([{ name: 'A' }], 1);`]], starter: `function findById<T extends { id: number }>(
  list: T[],
  id: number,
): T | undefined {
  
}`, solution: `function findById<T extends { id: number }>(
  list: T[],
  id: number,
): T | undefined {
  return list.find((x) => x.id === id);
}`, test: `return jsx({"f":"findById","args":["[{ id: 1, n: 'a' }, { id: 2, n: 'b' }], 2","[{ id: 5 }], 5"]},["{ id: 2, n: \\"b\\" }","{ id: 5 }"]);` } },
    { exercise: { task: { en: 'Write the generic class `Stack<T>`: `push(x)`, `pop()` (`T | undefined`), `peek()`, and the getter `size`.', hi: 'Generic class `Stack<T>` likho: `push(x)`, `pop()` (`T | undefined`), `peek()`, aur getter `size`.' }, lang: 'ts', types: [['ok', `const s = new Stack<string>(); s.push('a'); const x: string | undefined = s.pop();`], ['bad', 'const s = new Stack<string>(); s.push(5);']], starter: '', solution: `class Stack<T> {
  private items: T[] = [];
  push(x: T): void {
    this.items.push(x);
  }
  pop(): T | undefined {
    return this.items.pop();
  }
  peek(): T | undefined {
    return this.items.at(-1);
  }
  get size(): number {
    return this.items.length;
  }
}`, test: 'return jsx({"do":[["x","(() => { const s = new Stack(); s.push(1); s.push(2); return [s.peek(), s.pop(), s.size, s.pop(), s.size]; })()"]]},["[2, 2, 1, 1, 0]"]);' } },
    { exercise: { task: { en: 'Write the type `Pair<A, B>` as a tuple and the function `swapPair(pair)` that turns it round, with exact types.', hi: 'Type `Pair<A, B>` tuple mein aur function `swapPair(pair)` jo palat de, exact types ke saath.' }, lang: 'ts', types: [['ok', `const p: Pair<string, number> = swapPair([1, 'x']);`], ['bad', `const p: Pair<number, string> = swapPair([1, 'x']);`]], starter: '', solution: `type Pair<A, B> = [A, B];

function swapPair<A, B>([a, b]: Pair<A, B>): Pair<B, A> {
  return [b, a];
}`, test: `return jsx({"do":[["x","swapPair([1, 'x'])"]]},["[\\"x\\", 1]"]);` } },
    { quiz: [{ q: { en: 'What does `T` stand for in `function id<T>(x: T): T`?', hi: '`function id<T>(x: T): T` mein `T` kya hai?' }, options: [{ en: 'For the word "text"', hi: 'Shabd "text"' }, { en: 'For a type that is only decided by the call', hi: 'Type jo call se tay hota hai' }, { en: 'For `any`', hi: '`any`' }], answer: 1, why: { en: 'With `any` you would lose the type, with `T` it is passed on.', hi: '`any` se type kho jaata, `T` se aage jaata hai.' } }] },
  ],
};
