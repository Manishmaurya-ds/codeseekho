export default {
  id: 'js-iterators',
  title: { en: 'Iterators: how for … of works inside', hi: 'Iterators: for … of andar se kaise chalta hai' },
  blocks: [
    { en: `Why can \`for … of\` go through a list, a text, a Map and a Set, but not through a normal object? Because the first four know a simple agreement:

1. The object has a method with the special name \`[Symbol.iterator]\`. It gives an **iterator**.
2. The iterator has a method \`next()\`. Each call gives \`{ value, done }\`. When \`done\` is true, it is over.

Whatever follows this agreement works with \`for … of\`, with spread \`[...x]\`, with destructuring, \`Array.from\`, \`new Set(x)\` and \`Promise.all\`. You can teach it to your own objects.`, hi: `\`for … of\` list, text, Map, Set mein kyun chalta hai, par normal object mein nahi? Kyunki pehle chaar ek simple samjhauta jaante hain:

1. Object mein khaas naam \`[Symbol.iterator]\` ka method. Wo **iterator** deta hai.
2. Iterator mein \`next()\` method. Har call \`{ value, done }\` deta hai. \`done\` true ho toh khatam.

Jo ye samjhauta maane wo \`for … of\`, spread \`[...x]\`, destructuring, \`Array.from\`, \`new Set(x)\`, \`Promise.all\` ke saath chalta hai. Apne objects ko bhi sikha sakte ho.` },
    { title: { en: 'By hand, and your own iterable', hi: 'Haath se, aur apna iterable' }, code: `const it = ['a', 'b'][Symbol.iterator]();
console.log(it.next(), it.next(), it.next());

const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let n = this.from;
    return {
      next: () => (n > 0 ? { value: n--, done: false } : { value: undefined, done: true }),
    };
  },
};
console.log([...countdown]);
for (const n of countdown) console.log(n);
const [first, ...rest] = countdown;
console.log(first, rest);` },
    { exercise: { task: { en: 'Teach the object `week` the agreement, so that `[...week]` gives its days.', hi: 'Object `week` ko samjhauta sikhao, taaki `[...week]` uske din de.' }, starter: `const week = {
  days: ['Mon', 'Tue', 'Wed'],
};`, solution: `const week = {
  days: ['Mon', 'Tue', 'Wed'],
  [Symbol.iterator]() {
    let i = 0;
    return {
      next: () =>
        i < this.days.length
          ? { value: this.days[i++], done: false }
          : { value: undefined, done: true },
    };
  },
};`, test: `return jsx({"do":[["x","[...week]"],["x","(() => { let s = ''; for (const d of week) s += d; return s; })()"]]},["[\\"Mon\\", \\"Tue\\", \\"Wed\\"]","\\"MonTueWed\\""]);` } },
    { exercise: { task: { en: 'Write the class `Range(from, to)` that can be used in `for … of`, both ends included. It must work several times with the same object.', hi: 'Class `Range(from, to)` likho jo `for … of` mein chale, dono sire shaamil. Same object ke saath kai baar chale.' }, starter: '', solution: `class Range {
  constructor(from, to) {
    this.from = from;
    this.to = to;
  }
  [Symbol.iterator]() {
    let n = this.from;
    const to = this.to;
    return {
      next: () =>
        n <= to
          ? { value: n++, done: false }
          : { value: undefined, done: true },
    };
  }
}`, test: 'return jsx({"do":[["x","[...new Range(2, 5)]"],["x","(() => { const r = new Range(1, 2); return [[...r], [...r], Math.max(...r)]; })()"],["x","[...new Range(3, 1)]"]]},["[2, 3, 4, 5]","[[1, 2], [1, 2], 2]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`takeN\`. The first \`n\` values of anything that can be gone through, with \`next()\` by hand (never ask for more than needed).

- \`takeN([1, 2, 3], 2)\` → \`[1, 2]\`
- \`takeN('hello', 3)\` → \`["h", "e", "l"]\``, hi: `Function \`takeN\` likho. Kisi bhi iterable ki pehli \`n\` values, haath se \`next()\` (zaroorat se zyada mat maango).

- \`takeN([1, 2, 3], 2)\` → \`[1, 2]\`
- \`takeN('hello', 3)\` → \`["h", "e", "l"]\`` }, starter: `function takeN(iterable, n) {
  
}`, solution: `function takeN(iterable, n) {
  const it = iterable[Symbol.iterator]();
  const list = [];
  while (list.length < n) {
    const { value, done } = it.next();
    if (done) break;
    list.push(value);
  }
  return list;
}`, test: `return jsx({"f":"takeN","args":["[1, 2, 3], 2","'hello', 3","new Set([5]), 4"]},["[1, 2]","[\\"h\\", \\"e\\", \\"l\\"]","[5]"]);` } },
    { exercise: { task: { en: `Write the function \`isIterable\`. Can the value be used in \`for … of\`?

- \`isIterable('abc')\` → \`true\`
- \`isIterable([1])\` → \`true\``, hi: `Function \`isIterable\` likho. Kya value \`for … of\` mein chal sakti hai?

- \`isIterable('abc')\` → \`true\`
- \`isIterable([1])\` → \`true\`` }, starter: `function isIterable(x) {
  
}`, solution: `function isIterable(x) {
  return typeof x?.[Symbol.iterator] === 'function';
}`, test: `return jsx({"f":"isIterable","args":["'abc'","[1]","{}","5","null","new Map()"]},["true","true","false","false","false","true"]);` } },
    { quiz: [{ q: { en: 'What does `next()` give at the end?', hi: 'Ant mein `next()` kya deta hai?' }, options: ['`null`', '`{ value: undefined, done: true }`', { en: 'An error', hi: 'Error' }], answer: 1, why: { en: '`done: true` tells the loop to stop.', hi: '`done: true` loop ko rukne ko kehta hai.' } }] },
  ],
};
