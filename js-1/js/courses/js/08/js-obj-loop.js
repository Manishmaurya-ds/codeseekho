export default {
  id: 'js-obj-loop',
  title: { en: 'Go through objects: keys, values, entries', hi: 'Objects mein ghoomna: keys, values, entries' },
  blocks: [
    { en: `An object has no \`map\` or \`filter\`. But it can be turned into a list, and back:

\`Object.entries(o)\` → list of \`[key, value]\` → \`filter\`, \`map\`, \`sort\` → \`Object.fromEntries(list)\` → object.

The order: keys that look like whole numbers come first, sorted; then all others in the order in which they were added.`, hi: `Object mein \`map\` ya \`filter\` nahi. Par use list bana sakte ho, aur wapas:

\`Object.entries(o)\` → \`[key, value]\` ki list → \`filter\`, \`map\`, \`sort\` → \`Object.fromEntries(list)\` → object.

Order: poore number jaisi keys pehle, sorted; phir baaki jis order mein jodi gayi.` },
    { en: `| You write | What it does |
|---|---|
| \`Object.keys(o)\` | a list of the names |
| \`Object.values(o)\` | a list of the values |
| \`Object.entries(o)\` | a list of pairs |
| \`Object.fromEntries(list)\` | an object from pairs |
| \`Object.groupBy(list, fn)\` | groups a list under keys |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Object.keys(o)\` | naamon ki list |
| \`Object.values(o)\` | values ki list |
| \`Object.entries(o)\` | pairs ki list |
| \`Object.fromEntries(list)\` | pairs se object |
| \`Object.groupBy(list, fn)\` | list ko keys ke neeche group kare |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const stock = { pens: 12, cups: 0, bags: 5 };

console.log(Object.keys(stock));
console.log(Object.values(stock));
console.log(Object.entries(stock));
console.log(
  Object.fromEntries([
    ['a', 1],
    ['b', 2],
  ]),
);
console.log(Object.groupBy([1, 2, 3], (n) => (n % 2 ? 'odd' : 'even')));` },
    { quiz: [{ q: { en: 'Which one do you need? An object from pairs.', hi: 'Kaunsa chahiye? Pairs se object.' }, options: ['`Object.keys(o)`', '`Object.values(o)`', '`Object.fromEntries(list)`', '`Object.groupBy(list, fn)`'], answer: 2, why: { en: '`Object.fromEntries(list)`: an object from pairs.', hi: '`Object.fromEntries(list)`: pairs se object.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const stock = { pens: 12, cups: 0, bags: 5 };
console.log(Object.groupBy([1, 2, 3], (n) => (n % 2 ? 'odd' : 'even')));`, out: true, answer: '{ odd: [1, 3], even: [2] }', why: { en: '`Object.groupBy(list, fn)`: groups a list under keys.', hi: '`Object.groupBy(list, fn)`: list ko keys ke neeche group kare.' } }] },
    { exercise: { task: { en: `Write the function \`countKeys\`. How many properties has the object?

- \`countKeys({ a: 1, b: 2 })\` → \`2\`
- \`countKeys({})\` → \`0\``, hi: `Function \`countKeys\` likho. Object mein kitni properties?

- \`countKeys({ a: 1, b: 2 })\` → \`2\`
- \`countKeys({})\` → \`0\`` }, starter: `function countKeys(o) {
  
}`, solution: `function countKeys(o) {
  return Object.keys(o).length;
}`, test: 'return jsx({"f":"countKeys","args":["{ a: 1, b: 2 }","{}"]},["2","0"]);' } },
    { exercise: { task: { en: `Write the function \`sumValues\`. The sum of all values.

- \`sumValues({ a: 1, b: 2 })\` → \`3\`
- \`sumValues({})\` → \`0\``, hi: `Function \`sumValues\` likho. Saari values ka jod.

- \`sumValues({ a: 1, b: 2 })\` → \`3\`
- \`sumValues({})\` → \`0\`` }, starter: `function sumValues(o) {
  
}`, solution: `function sumValues(o) {
  return Object.values(o).reduce((a, b) => a + b, 0);
}`, test: 'return jsx({"f":"sumValues","args":["{ a: 1, b: 2 }","{}"]},["3","0"]);' } },
    { exercise: { task: { en: `Write the function \`invert\`. Keys and values change places.

- \`invert({ a: 'x', b: 'y' })\` → \`{ x: "a", y: "b" }\`
- \`invert({})\` → \`{}\``, hi: `Function \`invert\` likho. Keys aur values jagah badlein.

- \`invert({ a: 'x', b: 'y' })\` → \`{ x: "a", y: "b" }\`
- \`invert({})\` → \`{}\`` }, starter: `function invert(o) {
  
}`, solution: `function invert(o) {
  return Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
}`, test: `return jsx({"f":"invert","args":["{ a: 'x', b: 'y' }","{}"]},["{ x: \\"a\\", y: \\"b\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`mapValues\`. It applies \`fn\` to every value and gives a new object.

- \`mapValues({ a: 1, b: 2 }, (n) => n * 10)\` → \`{ a: 10, b: 20 }\`
- \`mapValues({}, (x) => x)\` → \`{}\``, hi: `Function \`mapValues\` likho. Har value par \`fn\`, naya object.

- \`mapValues({ a: 1, b: 2 }, (n) => n * 10)\` → \`{ a: 10, b: 20 }\`
- \`mapValues({}, (x) => x)\` → \`{}\`` }, starter: `function mapValues(o, fn) {
  
}`, solution: `function mapValues(o, fn) {
  return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fn(v)]));
}`, test: 'return jsx({"f":"mapValues","args":["{ a: 1, b: 2 }, (n) => n * 10","{}, (x) => x"]},["{ a: 10, b: 20 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`filterObject\`. Only the properties for which \`test(value, key)\` is true.

- \`filterObject({ a: 1, b: 20 }, (v) => v > 5)\` → \`{ b: 20 }\`
- \`filterObject({ x: 1, y: 1 }, (v, k) => k === 'x')\` → \`{ x: 1 }\``, hi: `Function \`filterObject\` likho. Sirf wo properties jinke liye \`test(value, key)\` true.

- \`filterObject({ a: 1, b: 20 }, (v) => v > 5)\` → \`{ b: 20 }\`
- \`filterObject({ x: 1, y: 1 }, (v, k) => k === 'x')\` → \`{ x: 1 }\`` }, starter: `function filterObject(o, test) {
  
}`, solution: `function filterObject(o, test) {
  return Object.fromEntries(
    Object.entries(o).filter(([k, v]) => test(v, k)),
  );
}`, test: `return jsx({"f":"filterObject","args":["{ a: 1, b: 20 }, (v) => v > 5","{ x: 1, y: 1 }, (v, k) => k === 'x'"]},["{ b: 20 }","{ x: 1 }"]);` } },
    { exercise: { task: { en: `Write the function \`keyOfBiggest\`. The name of the biggest value, or null.

- \`keyOfBiggest({ pens: 12, bags: 50, cups: 3 })\` → \`"bags"\`
- \`keyOfBiggest({})\` → \`null\``, hi: `Function \`keyOfBiggest\` likho. Sabse badi value ka naam, ya null.

- \`keyOfBiggest({ pens: 12, bags: 50, cups: 3 })\` → \`"bags"\`
- \`keyOfBiggest({})\` → \`null\`` }, starter: `function keyOfBiggest(o) {
  
}`, solution: `function keyOfBiggest(o) {
  let best = null;
  for (const [k, v] of Object.entries(o)) {
    if (best === null || v > o[best]) best = k;
  }
  return best;
}`, test: 'return jsx({"f":"keyOfBiggest","args":["{ pens: 12, bags: 50, cups: 3 }","{}"]},["\\"bags\\"","null"]);' } },
    { exercise: { task: { en: `Write the function \`soldOut\`. The names of all products with stock 0, sorted.

- \`soldOut({ cups: 0, bags: 5, ants: 0 })\` → \`["ants", "cups"]\`
- \`soldOut({ a: 1 })\` → \`[]\``, hi: `Function \`soldOut\` likho. Stock 0 wale saare products ke naam, sorted.

- \`soldOut({ cups: 0, bags: 5, ants: 0 })\` → \`["ants", "cups"]\`
- \`soldOut({ a: 1 })\` → \`[]\`` }, starter: `function soldOut(stock) {
  
}`, solution: `function soldOut(stock) {
  return Object.keys(stock)
    .filter((k) => stock[k] === 0)
    .sort();
}`, test: 'return jsx({"f":"soldOut","args":["{ cups: 0, bags: 5, ants: 0 }","{ a: 1 }"]},["[\\"ants\\", \\"cups\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`toQuery\`. \`{ q: 'tea', page: 2 }\` becomes \`'q=tea&page=2'\`.

- \`toQuery({ q: 'tea', page: 2 })\` → \`"q=tea&page=2"\`
- \`toQuery({})\` → \`""\``, hi: `Function \`toQuery\` likho. \`{ q: 'tea', page: 2 }\` se \`'q=tea&page=2'\`.

- \`toQuery({ q: 'tea', page: 2 })\` → \`"q=tea&page=2"\`
- \`toQuery({})\` → \`""\`` }, starter: `function toQuery(o) {
  
}`, solution: `function toQuery(o) {
  return Object.entries(o)
    .map(([k, v]) => \`\${k}=\${v}\`)
    .join('&');
}`, test: `return jsx({"f":"toQuery","args":["{ q: 'tea', page: 2 }","{}"]},["\\"q=tea&page=2\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`sortObject\`. The same object with the keys in alphabetical order. As text, so that the order counts: use \`JSON.stringify\` at the end.

- \`sortObject({ b: 1, a: 2 })\` → \`"{\\"a\\":2,\\"b\\":1}"\`
- \`sortObject({ z: 0 })\` → \`"{\\"z\\":0}"\``, hi: `Function \`sortObject\` likho. Wahi object, keys alphabet order mein. Order gine isliye ant mein \`JSON.stringify\`.

- \`sortObject({ b: 1, a: 2 })\` → \`"{\\"a\\":2,\\"b\\":1}"\`
- \`sortObject({ z: 0 })\` → \`"{\\"z\\":0}"\`` }, starter: `function sortObject(o) {
  
}`, solution: `function sortObject(o) {
  return JSON.stringify(
    Object.fromEntries(
      Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)),
    ),
  );
}`, test: 'return jsx({"f":"sortObject","args":["{ b: 1, a: 2 }","{ z: 0 }"]},["\\"{\\\\\\"a\\\\\\":2,\\\\\\"b\\\\\\":1}\\"","\\"{\\\\\\"z\\\\\\":0}\\""]);' } },
    { exercise: { task: { en: `Write the function \`priceList\`. \`{ tea: 15, bun: 20 }\` becomes the lines \`['tea: 15', 'bun: 20']\`, the cheapest first.

- \`priceList({ bun: 20, tea: 15 })\` → \`["tea: 15", "bun: 20"]\`
- \`priceList({})\` → \`[]\``, hi: `Function \`priceList\` likho. \`{ tea: 15, bun: 20 }\` se lines \`['tea: 15', 'bun: 20']\`, sasta pehle.

- \`priceList({ bun: 20, tea: 15 })\` → \`["tea: 15", "bun: 20"]\`
- \`priceList({})\` → \`[]\`` }, starter: `function priceList(o) {
  
}`, solution: `function priceList(o) {
  return Object.entries(o)
    .sort((a, b) => a[1] - b[1])
    .map(([k, v]) => \`\${k}: \${v}\`);
}`, test: 'return jsx({"f":"priceList","args":["{ bun: 20, tea: 15 }","{}"]},["[\\"tea: 15\\", \\"bun: 20\\"]","[]"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`swapPairs\`: makes an object from a list of \`[value, key]\`.

- \`swapPairs([[1, 'a'], [2, 'b']])\` → \`{ a: 1, b: 2 }\`
- \`swapPairs([['x', 'y']])\` → \`{ y: "x" }\``, hi: `**Galti dhoondho.** \`swapPairs\`: \`[value, key]\` ki list se object.

- \`swapPairs([[1, 'a'], [2, 'b']])\` → \`{ a: 1, b: 2 }\`
- \`swapPairs([['x', 'y']])\` → \`{ y: "x" }\`` }, starter: `function swapPairs(list) {
  return Object.fromEntries(list.map(([v, k]) => [v, k]));
}`, solution: `function swapPairs(list) {
  return Object.fromEntries(list.map(([v, k]) => [k, v]));
}`, test: `return jsx({"f":"swapPairs","args":["[[1, 'a'], [2, 'b']]","[['x', 'y']]"]},["{ a: 1, b: 2 }","{ y: \\"x\\" }"]);` } },
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const o = { b: 1, 2: 'x', a: 1, 1: 'y' };
console.log(Object.keys(o).join());`, out: true, answer: '1,2,b,a', why: { en: 'Whole numbers as keys come first, in their order.', hi: 'Poore number wali keys pehle, apne order mein.' } }] },
  ],
};
