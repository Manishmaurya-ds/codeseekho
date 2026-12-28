export default {
  id: 'js-iterator-helpers',
  title: { en: 'Iterator helpers: map and filter without lists', hi: 'Iterator helpers: bina list ke map aur filter' },
  blocks: [
    { en: `Since 2025 iterators have methods of their own: \`map\`, \`filter\`, \`take\`, \`drop\`, \`flatMap\`, \`reduce\`, \`toArray\`, \`some\`, \`every\`, \`find\`, \`forEach\`. They work **lazily**: one value after the other runs through the whole chain, no list is built in between. So you can work with endless sources and very big Maps.

\`Iterator.from(x)\` makes such an iterator from anything that can be gone through.`, hi: `2025 se iterators ke apne methods hain: \`map\`, \`filter\`, \`take\`, \`drop\`, \`flatMap\`, \`reduce\`, \`toArray\`, \`some\`, \`every\`, \`find\`, \`forEach\`. Ye **lazy** hain: ek-ek value poori chain se guzarti hai, beech mein list nahi banti. Isliye endless sources aur bahut bade Maps ke saath kaam kar sakte ho.

\`Iterator.from(x)\` kisi bhi iterable se aisa iterator banata hai.` },
    { en: `| You write | What it does |
|---|---|
| \`it.map(fn)\` | changes each value |
| \`it.filter(test)\` | only values that pass |
| \`it.take(k)\` | at most k values |
| \`it.drop(k)\` | leaves out the first k |
| \`it.flatMap(fn)\` | each value may become several |
| \`it.reduce(fn, start)\` | makes one value of all |
| \`it.toArray()\` | a real list |
| \`it.find(test), some, every, forEach\` | like with lists, stops as early as possible |
| \`Iterator.from(x)\` | an iterator from anything |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`it.map(fn)\` | har value badle |
| \`it.filter(test)\` | sirf pass values |
| \`it.take(k)\` | zyada se zyada k values |
| \`it.drop(k)\` | pehli k chhode |
| \`it.flatMap(fn)\` | har value kai ban sake |
| \`it.reduce(fn, start)\` | sab se ek value |
| \`it.toArray()\` | asli list |
| \`it.find(test), some, every, forEach\` | lists jaisa, jaldi se jaldi rukta hai |
| \`Iterator.from(x)\` | kisi se bhi iterator |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `function* n() {
  let i = 1;
  while (true) yield i++;
}

console.log(
  n()
    .map((x) => x * x)
    .take(3)
    .toArray(),
);
console.log(
  n()
    .filter((x) => x % 5 === 0)
    .take(3)
    .toArray(),
);
console.log(n().take(4).toArray());
console.log(n().drop(10).take(2).toArray());
console.log(
  n()
    .flatMap((x) => [x, -x])
    .take(4)
    .toArray(),
);
console.log(
  n()
    .take(10)
    .reduce((a, b) => a + b, 0),
);
console.log([1, 2].values().toArray());
console.log(n().find((x) => x * x > 50));
console.log(n().some((x) => x > 3));
console.log([2, 4].values().every((x) => x % 2 === 0));
console.log(
  Iterator.from('abc')
    .map((c) => c + c)
    .toArray(),
);` },
    { quiz: [{ q: { en: 'Which one do you need? Only values that pass.', hi: 'Kaunsa chahiye? Sirf pass values.' }, options: ['`it.take(k)`', '`it.drop(k)`', '`it.flatMap(fn)`', '`it.filter(test)`'], answer: 3, why: { en: '`it.filter(test)`: only values that pass.', hi: '`it.filter(test)`: sirf pass values.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function* n() {
  let i = 1;
  while (true) yield i++;
}
console.log(
  Iterator.from('abc')
    .map((c) => c + c)
    .toArray(),
);`, out: true, answer: '["aa", "bb", "cc"]', why: { en: '`Iterator.from(x)`: an iterator from anything.', hi: '`Iterator.from(x)`: kisi se bhi iterator.' } }] },
    { exercise: { task: { en: `Write the function \`firstSquaresOver\`. The first \`n\` square numbers bigger than \`limit\`, from an endless generator with helpers.

- \`firstSquaresOver(50, 3)\` → \`[64, 81, 100]\`
- \`firstSquaresOver(0, 1)\` → \`[1]\``, hi: `Function \`firstSquaresOver\` likho. \`limit\` se bade pehle \`n\` square numbers, endless generator aur helpers se.

- \`firstSquaresOver(50, 3)\` → \`[64, 81, 100]\`
- \`firstSquaresOver(0, 1)\` → \`[1]\`` }, starter: `function firstSquaresOver(limit, n) {
  
}`, solution: `function* naturals() {
  let i = 1;
  while (true) yield i++;
}
function firstSquaresOver(limit, n) {
  return naturals()
    .map((x) => x * x)
    .filter((x) => x > limit)
    .take(n)
    .toArray();
}`, test: 'return jsx({"f":"firstSquaresOver","args":["50, 3","0, 1"]},["[64, 81, 100]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`mapNames\`. From a big Map id → \`{ name, active }\` the names of the first two active ones, without building lists in between: \`map.values()\`.

- \`mapNames(new Map())\` → \`[]\``, hi: `Function \`mapNames\` likho. Bade Map id → \`{ name, active }\` se pehle do active naam, beech mein list banaye bina: \`map.values()\`.

- \`mapNames(new Map())\` → \`[]\`` }, starter: `function mapNames(map) {
  
}`, solution: `function mapNames(map) {
  return map
    .values()
    .filter((u) => u.active)
    .map((u) => u.name)
    .take(2)
    .toArray();
}`, test: `return jsx({"f":"mapNames","args":["new Map([[1, { name: 'A', active: false }], [2, { name: 'B', active: true }], [3, { name: 'C', active: true }], [4, { name: 'D', active: true }]])","new Map()"]},["[\\"B\\", \\"C\\"]","[]"]);` } },
  ],
};
