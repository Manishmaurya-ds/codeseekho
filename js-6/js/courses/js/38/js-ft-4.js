export default {
  id: 'js-ft-4',
  title: { en: 'Test 4: objects, maps, dates', hi: 'Test 4: objects, maps, dates' },
  blocks: [
    { exercise: { task: { en: `Write the function \`piecesLeft\`. \`{ tea: 3, cup: 0 }\`: total number of pieces.

- \`piecesLeft({ tea: 3, cup: 2 })\` → \`5\`
- \`piecesLeft({})\` → \`0\``, hi: `Function \`piecesLeft\` likho. \`{ tea: 3, cup: 0 }\`: kul pieces.

- \`piecesLeft({ tea: 3, cup: 2 })\` → \`5\`
- \`piecesLeft({})\` → \`0\`` }, starter: `function piecesLeft(s) {
  
}`, solution: `function piecesLeft(s) {
  return Object.values(s).reduce((a, b) => a + b, 0);
}`, test: 'return jsx({"f":"piecesLeft","args":["{ tea: 3, cup: 2 }","{}"]},["5","0"]);' } },
    { exercise: { task: { en: `Write the function \`missingKeys\`. Which of the needed keys are missing (or \`undefined\`)?

- \`missingKeys({ name: 'Mia', mail: undefined }, ['name', 'mail', 'age'])\` → \`["mail", "age"]\`
- \`missingKeys({}, [])\` → \`[]\``, hi: `Function \`missingKeys\` likho. Zaroori keys mein kaunsi nahi (ya \`undefined\`)?

- \`missingKeys({ name: 'Mia', mail: undefined }, ['name', 'mail', 'age'])\` → \`["mail", "age"]\`
- \`missingKeys({}, [])\` → \`[]\`` }, starter: `function missingKeys(o, keys) {
  
}`, solution: `function missingKeys(o, keys) {
  return keys.filter((k) => o[k] === undefined);
}`, test: `return jsx({"f":"missingKeys","args":["{ name: 'Mia', mail: undefined }, ['name', 'mail', 'age']","{}, []"]},["[\\"mail\\", \\"age\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`keysToValues\`. Swap keys and values.

- \`keysToValues({ a: 'x', b: 'y' })\` → \`{ x: "a", y: "b" }\`
- \`keysToValues({})\` → \`{}\``, hi: `Function \`keysToValues\` likho. Keys aur values badlo.

- \`keysToValues({ a: 'x', b: 'y' })\` → \`{ x: "a", y: "b" }\`
- \`keysToValues({})\` → \`{}\`` }, starter: `function keysToValues(o) {
  
}`, solution: `function keysToValues(o) {
  return Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
}`, test: `return jsx({"f":"keysToValues","args":["{ a: 'x', b: 'y' }","{}"]},["{ x: \\"a\\", y: \\"b\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`deepName\`. \`user.address.city\` or \`'unknown'\`, without a crash.

- \`deepName({ address: { city: 'Pune' } })\` → \`"Pune"\`
- \`deepName({})\` → \`"unknown"\``, hi: `Function \`deepName\` likho. \`user.address.city\` ya \`'unknown'\`, bina crash.

- \`deepName({ address: { city: 'Pune' } })\` → \`"Pune"\`
- \`deepName({})\` → \`"unknown"\`` }, starter: `function deepName(u) {
  
}`, solution: `function deepName(u) {
  return u?.address?.city ?? 'unknown';
}`, test: `return jsx({"f":"deepName","args":["{ address: { city: 'Pune' } }","{}","null"]},["\\"Pune\\"","\\"unknown\\"","\\"unknown\\""]);` } },
    { exercise: { task: { en: `Write the function \`groupCity\`. Names grouped by city.

- \`groupCity([{ name: 'A', city: 'X' }, { name: 'B', city: 'Y' }, { name: 'C', city: 'X' }])\` → \`{ X: ["A", "C"], Y: ["B"] }\`
- \`groupCity([])\` → \`{}\``, hi: `Function \`groupCity\` likho. Naam city ke hisaab se group.

- \`groupCity([{ name: 'A', city: 'X' }, { name: 'B', city: 'Y' }, { name: 'C', city: 'X' }])\` → \`{ X: ["A", "C"], Y: ["B"] }\`
- \`groupCity([])\` → \`{}\`` }, starter: `function groupCity(p) {
  
}`, solution: `function groupCity(p) {
  const out = {};
  for (const { name, city } of p) (out[city] ??= []).push(name);
  return out;
}`, test: `return jsx({"f":"groupCity","args":["[{ name: 'A', city: 'X' }, { name: 'B', city: 'Y' }, { name: 'C', city: 'X' }]","[]"]},["{ X: [\\"A\\", \\"C\\"], Y: [\\"B\\"] }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`addStocks\`. Add up two stocks: \`{ tea: 1 }\`, \`{ tea: 2, cup: 1 }\` → \`{ tea: 3, cup: 1 }\`; the inputs stay.

- \`addStocks({ tea: 1 }, { tea: 2, cup: 1 })\` → \`{ tea: 3, cup: 1 }\`
- \`addStocks({}, {})\` → \`{}\``, hi: `Function \`addStocks\` likho. Do stocks jodo: \`{ tea: 1 }\`, \`{ tea: 2, cup: 1 }\` → \`{ tea: 3, cup: 1 }\`; inputs waise hi.

- \`addStocks({ tea: 1 }, { tea: 2, cup: 1 })\` → \`{ tea: 3, cup: 1 }\`
- \`addStocks({}, {})\` → \`{}\`` }, starter: `function addStocks(a, b) {
  
}`, solution: `function addStocks(a, b) {
  const out = { ...a };
  for (const [k, n] of Object.entries(b)) out[k] = (out[k] ?? 0) + n;
  return out;
}`, test: 'return jsx({"f":"addStocks","args":["{ tea: 1 }, { tea: 2, cup: 1 }","{}, {}"]},[["{ tea: 3, cup: 1 }","{ cup: 1, tea: 3 }"],"{}"]);' } },
    { exercise: { task: { en: `Write the function \`wordMap\`. A \`Map\` word → number of occurrences, as list of pairs, in the order of the first occurrence.

- \`wordMap('to be or not to be')\` → \`[["to", 2], ["be", 2], ["or", 1], ["not", 1]]\`
- \`wordMap('a')\` → \`[["a", 1]]\``, hi: `Function \`wordMap\` likho. \`Map\` word → kitni baar, pairs ki list, pehli baar aane ke order mein.

- \`wordMap('to be or not to be')\` → \`[["to", 2], ["be", 2], ["or", 1], ["not", 1]]\`
- \`wordMap('a')\` → \`[["a", 1]]\`` }, starter: `function wordMap(t) {
  
}`, solution: `function wordMap(t) {
  const m = new Map();
  for (const w of t.split(' ')) m.set(w, (m.get(w) ?? 0) + 1);
  return [...m];
}`, test: `return jsx({"f":"wordMap","args":["'to be or not to be'","'a'"]},["[[\\"to\\", 2], [\\"be\\", 2], [\\"or\\", 1], [\\"not\\", 1]]","[[\\"a\\", 1]]"]);` } },
    { exercise: { task: { en: `Write the function \`sameKeys\`. Do two objects have the same keys (any order)?

- \`sameKeys({ a: 1, b: 2 }, { b: 5, a: 0 })\` → \`true\`
- \`sameKeys({ a: 1 }, { b: 1 })\` → \`false\``, hi: `Function \`sameKeys\` likho. Kya do objects ki keys same (koi bhi order)?

- \`sameKeys({ a: 1, b: 2 }, { b: 5, a: 0 })\` → \`true\`
- \`sameKeys({ a: 1 }, { b: 1 })\` → \`false\`` }, starter: `function sameKeys(a, b) {
  
}`, solution: `function sameKeys(a, b) {
  return (
    Object.keys(a).sort().join('|') === Object.keys(b).sort().join('|')
  );
}`, test: 'return jsx({"f":"sameKeys","args":["{ a: 1, b: 2 }, { b: 5, a: 0 }","{ a: 1 }, { b: 1 }"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`cheapest\`. The name of the cheapest product in \`{ name: price }\`; empty: null.

- \`cheapest({ tea: 20, cup: 5 })\` → \`"cup"\`
- \`cheapest({})\` → \`null\``, hi: `Function \`cheapest\` likho. \`{ name: price }\` mein sabse saste product ka naam; khaali: null.

- \`cheapest({ tea: 20, cup: 5 })\` → \`"cup"\`
- \`cheapest({})\` → \`null\`` }, starter: `function cheapest(p) {
  
}`, solution: `function cheapest(p) {
  return Object.entries(p).reduce(
    (a, b) => (b[1] < a[1] ? b : a),
    [null, Infinity],
  )[0];
}`, test: 'return jsx({"f":"cheapest","args":["{ tea: 20, cup: 5 }","{}"]},["\\"cup\\"","null"]);' } },
    { exercise: { task: { en: `Write the function \`weekend\`. Is an ISO date a Saturday or Sunday (UTC)?

- \`weekend('2026-01-03')\` → \`true\`
- \`weekend('2026-01-05')\` → \`false\``, hi: `Function \`weekend\` likho. ISO date Saturday ya Sunday (UTC)?

- \`weekend('2026-01-03')\` → \`true\`
- \`weekend('2026-01-05')\` → \`false\`` }, starter: `function weekend(d) {
  
}`, solution: `function weekend(d) {
  return [0, 6].includes(new Date(d).getUTCDay());
}`, test: `return jsx({"f":"weekend","args":["'2026-01-03'","'2026-01-05'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`daysLeft\`. Whole days from \`a\` to \`b\` (ISO dates).

- \`daysLeft('2026-02-27', '2026-03-02')\` → \`3\`
- \`daysLeft('2026-01-01', '2026-01-01')\` → \`0\``, hi: `Function \`daysLeft\` likho. \`a\` se \`b\` tak poore din (ISO dates).

- \`daysLeft('2026-02-27', '2026-03-02')\` → \`3\`
- \`daysLeft('2026-01-01', '2026-01-01')\` → \`0\`` }, starter: `function daysLeft(a, b) {
  
}`, solution: `function daysLeft(a, b) {
  return (Date.parse(b) - Date.parse(a)) / 86400000;
}`, test: `return jsx({"f":"daysLeft","args":["'2026-02-27', '2026-03-02'","'2026-01-01', '2026-01-01'"]},["3","0"]);` } },
    { exercise: { task: { en: `Write the function \`updateById\`. A new list in which the object with \`id\` gets the \`changes\`; nothing else changes.

- \`updateById([{ id: 1, n: 1 }, { id: 2, n: 1 }], 2, { n: 9 })\` → \`[{ id: 1, n: 1 }, { id: 2, n: 9 }]\`
- \`updateById([], 1, {})\` → \`[]\``, hi: `Function \`updateById\` likho. Nayi list jisme \`id\` wale object ko \`changes\` milein; baaki kuch nahi.

- \`updateById([{ id: 1, n: 1 }, { id: 2, n: 1 }], 2, { n: 9 })\` → \`[{ id: 1, n: 1 }, { id: 2, n: 9 }]\`
- \`updateById([], 1, {})\` → \`[]\`` }, starter: `function updateById(l, id, changes) {
  
}`, solution: `function updateById(l, id, changes) {
  return l.map((x) => (x.id === id ? { ...x, ...changes } : x));
}`, test: 'return jsx({"f":"updateById","args":["[{ id: 1, n: 1 }, { id: 2, n: 1 }], 2, { n: 9 }","[], 1, {}"]},["[{ id: 1, n: 1 }, { id: 2, n: 9 }]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`pathSet\`. \`setPath({}, 'a.b', 1)\` → \`{ a: { b: 1 } }\`, without changing the input.

- \`pathSet({}, 'a.b', 1)\` → \`{ a: { b: 1 } }\`
- \`pathSet({ a: { c: 2 } }, 'a.b', 1)\` → \`{ a: { c: 2, b: 1 } }\``, hi: `Function \`pathSet\` likho. \`setPath({}, 'a.b', 1)\` → \`{ a: { b: 1 } }\`, input badle bina.

- \`pathSet({}, 'a.b', 1)\` → \`{ a: { b: 1 } }\`
- \`pathSet({ a: { c: 2 } }, 'a.b', 1)\` → \`{ a: { c: 2, b: 1 } }\`` }, starter: `function pathSet(o, path, value) {
  
}`, solution: `function pathSet(o, path, value) {
  const [k, ...rest] = path.split('.');
  return {
    ...o,
    [k]: rest.length ? pathSet(o[k] ?? {}, rest.join('.'), value) : value,
  };
}`, test: `return jsx({"f":"pathSet","args":["{}, 'a.b', 1","{ a: { c: 2 } }, 'a.b', 1","{}, 'x', 5"]},["{ a: { b: 1 } }",["{ a: { c: 2, b: 1 } }","{ a: { b: 1, c: 2 } }"],"{ x: 5 }"]);` } },
    { exercise: { task: { en: `Write the function \`uniqueBy\`. Only the first object of each \`key\` value.

- \`uniqueBy([{ id: 1, n: 'a' }, { id: 1, n: 'b' }, { id: 2, n: 'c' }], 'id')\` → \`[{ id: 1, n: "a" }, { id: 2, n: "c" }]\`
- \`uniqueBy([], 'x')\` → \`[]\``, hi: `Function \`uniqueBy\` likho. Har \`key\` value ka sirf pehla object.

- \`uniqueBy([{ id: 1, n: 'a' }, { id: 1, n: 'b' }, { id: 2, n: 'c' }], 'id')\` → \`[{ id: 1, n: "a" }, { id: 2, n: "c" }]\`
- \`uniqueBy([], 'x')\` → \`[]\`` }, starter: `function uniqueBy(l, key) {
  
}`, solution: `function uniqueBy(l, key) {
  const seen = new Set();
  return l.filter((x) => !seen.has(x[key]) && seen.add(x[key]));
}`, test: `return jsx({"f":"uniqueBy","args":["[{ id: 1, n: 'a' }, { id: 1, n: 'b' }, { id: 2, n: 'c' }], 'id'","[], 'x'"]},["[{ id: 1, n: \\"a\\" }, { id: 2, n: \\"c\\" }]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`topTwo\`. The two people with the most points \`{ name: points }\` as \`'Mia (9), Dev (7)'\`.

- \`topTwo({ Dev: 7, Mia: 9, Zoya: 1 })\` → \`"Mia (9), Dev (7)"\`
- \`topTwo({ A: 1 })\` → \`"A (1)"\``, hi: `Function \`topTwo\` likho. Sabse zyada points wale do \`{ name: points }\`: \`'Mia (9), Dev (7)'\`.

- \`topTwo({ Dev: 7, Mia: 9, Zoya: 1 })\` → \`"Mia (9), Dev (7)"\`
- \`topTwo({ A: 1 })\` → \`"A (1)"\`` }, starter: `function topTwo(p) {
  
}`, solution: `function topTwo(p) {
  return Object.entries(p)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([n, x]) => \`\${n} (\${x})\`)
    .join(', ');
}`, test: 'return jsx({"f":"topTwo","args":["{ Dev: 7, Mia: 9, Zoya: 1 }","{ A: 1 }"]},["\\"Mia (9), Dev (7)\\"","\\"A (1)\\""]);' } },
  ],
};
