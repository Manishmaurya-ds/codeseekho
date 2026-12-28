export default {
  id: 'js-pr-things',
  title: { en: 'Lists of things', hi: 'Cheezon ki lists' },
  blocks: [
    { exercise: { task: { en: `Write the function \`namesOlder\`. Names of all people \`{ name, age }\` older than \`age\`, alphabetically.

- \`namesOlder([{ name: 'Mia', age: 30 }, { name: 'Dev', age: 40 }], 20)\` → \`["Dev", "Mia"]\`
- \`namesOlder([], 5)\` → \`[]\``, hi: `Function \`namesOlder\` likho. \`age\` se bade logon \`{ name, age }\` ke naam, alphabetically.

- \`namesOlder([{ name: 'Mia', age: 30 }, { name: 'Dev', age: 40 }], 20)\` → \`["Dev", "Mia"]\`
- \`namesOlder([], 5)\` → \`[]\`` }, starter: `function namesOlder(people, age) {
  
}`, solution: `function namesOlder(people, age) {
  return people
    .filter((p) => p.age > age)
    .map((p) => p.name)
    .sort();
}`, test: `return jsx({"f":"namesOlder","args":["[{ name: 'Mia', age: 30 }, { name: 'Dev', age: 40 }], 20","[], 5"]},["[\\"Dev\\", \\"Mia\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`totalStock\`. Value of the stock: sum of \`price * count\`.

- \`totalStock([{ price: 10, count: 3 }, { price: 5, count: 0 }])\` → \`30\`
- \`totalStock([])\` → \`0\``, hi: `Function \`totalStock\` likho. Stock ki value: \`price * count\` ka jod.

- \`totalStock([{ price: 10, count: 3 }, { price: 5, count: 0 }])\` → \`30\`
- \`totalStock([])\` → \`0\`` }, starter: `function totalStock(items) {
  
}`, solution: `function totalStock(items) {
  return items.reduce((s, { price, count }) => s + price * count, 0);
}`, test: 'return jsx({"f":"totalStock","args":["[{ price: 10, count: 3 }, { price: 5, count: 0 }]","[]"]},["30","0"]);' } },
    { exercise: { task: { en: `Write the function \`cheapestItem\`. The name of the cheapest thing that is in stock (\`count > 0\`); nothing: null.

- \`cheapestItem([{ name: 'Pen', price: 10, count: 0 }, { name: 'Mug', price: 90, count: 2 }])\` → \`"Mug"\`
- \`cheapestItem([])\` → \`null\``, hi: `Function \`cheapestItem\` likho. Stock (\`count > 0\`) mein sabse sasti cheez ka naam; na ho: null.

- \`cheapestItem([{ name: 'Pen', price: 10, count: 0 }, { name: 'Mug', price: 90, count: 2 }])\` → \`"Mug"\`
- \`cheapestItem([])\` → \`null\`` }, starter: `function cheapestItem(items) {
  
}`, solution: `function cheapestItem(items) {
  return (
    items
      .filter((i) => i.count > 0)
      .reduce((a, b) => (a && a.price <= b.price ? a : b), null)?.name ??
    null
  );
}`, test: `return jsx({"f":"cheapestItem","args":["[{ name: 'Pen', price: 10, count: 0 }, { name: 'Mug', price: 90, count: 2 }]","[]"]},["\\"Mug\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`toggleTag\`. If the tag is in the list, remove it, otherwise add it at the end (new list).

- \`toggleTag(['a', 'b'], 'a')\` → \`["b"]\`
- \`toggleTag(['a'], 'z')\` → \`["a", "z"]\``, hi: `Function \`toggleTag\` likho. Tag list mein ho toh hatao, warna ant mein jodo (nayi list).

- \`toggleTag(['a', 'b'], 'a')\` → \`["b"]\`
- \`toggleTag(['a'], 'z')\` → \`["a", "z"]\`` }, starter: `function toggleTag(tags, tag) {
  
}`, solution: `function toggleTag(tags, tag) {
  return tags.includes(tag)
    ? tags.filter((t) => t !== tag)
    : [...tags, tag];
}`, test: `return jsx({"f":"toggleTag","args":["['a', 'b'], 'a'","['a'], 'z'"]},["[\\"b\\"]","[\\"a\\", \\"z\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`moveUp\`. Move the entry with index \`i\` one place up; the first stays (new list).

- \`moveUp(['a', 'b', 'c'], 2)\` → \`["a", "c", "b"]\`
- \`moveUp(['a', 'b'], 0)\` → \`["a", "b"]\``, hi: `Function \`moveUp\` likho. Index \`i\` ki entry ek jagah upar; pehli wahin (nayi list).

- \`moveUp(['a', 'b', 'c'], 2)\` → \`["a", "c", "b"]\`
- \`moveUp(['a', 'b'], 0)\` → \`["a", "b"]\`` }, starter: `function moveUp(list, i) {
  
}`, solution: `function moveUp(list, i) {
  const l = [...list];
  if (i > 0) [l[i - 1], l[i]] = [l[i], l[i - 1]];
  return l;
}`, test: `return jsx({"f":"moveUp","args":["['a', 'b', 'c'], 2","['a', 'b'], 0"]},["[\\"a\\", \\"c\\", \\"b\\"]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`moveItem\`. Take the entry from place \`from\` and put it at place \`to\` (new list), like dragging.

- \`moveItem(['a', 'b', 'c', 'd'], 0, 2)\` → \`["b", "c", "a", "d"]\`
- \`moveItem(['a', 'b', 'c'], 2, 0)\` → \`["c", "a", "b"]\``, hi: `Function \`moveItem\` likho. \`from\` jagah ki entry \`to\` par (nayi list), drag jaisa.

- \`moveItem(['a', 'b', 'c', 'd'], 0, 2)\` → \`["b", "c", "a", "d"]\`
- \`moveItem(['a', 'b', 'c'], 2, 0)\` → \`["c", "a", "b"]\`` }, starter: `function moveItem(list, from, to) {
  
}`, solution: `function moveItem(list, from, to) {
  const l = [...list];
  l.splice(to, 0, ...l.splice(from, 1));
  return l;
}`, test: `return jsx({"f":"moveItem","args":["['a', 'b', 'c', 'd'], 0, 2","['a', 'b', 'c'], 2, 0"]},["[\\"b\\", \\"c\\", \\"a\\", \\"d\\"]","[\\"c\\", \\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`indexOfId\`. The index of the entry with this \`id\`, −1 if there is none.

- \`indexOfId([{ id: 5 }, { id: 7 }], 7)\` → \`1\`
- \`indexOfId([], 1)\` → \`-1\``, hi: `Function \`indexOfId\` likho. Is \`id\` wali entry ka index, na ho toh −1.

- \`indexOfId([{ id: 5 }, { id: 7 }], 7)\` → \`1\`
- \`indexOfId([], 1)\` → \`-1\`` }, starter: `function indexOfId(list, id) {
  
}`, solution: `function indexOfId(list, id) {
  return list.findIndex((x) => x.id === id);
}`, test: 'return jsx({"f":"indexOfId","args":["[{ id: 5 }, { id: 7 }], 7","[], 1"]},["1","-1"]);' } },
    { exercise: { task: { en: `Write the function \`upsert\`. Entry with the same \`id\` there: replace it; otherwise add it (new list).

- \`upsert([{ id: 1, n: 'a' }], { id: 1, n: 'b' })\` → \`[{ id: 1, n: "b" }]\`
- \`upsert([{ id: 1, n: 'a' }], { id: 2, n: 'c' })\` → \`[{ id: 1, n: "a" }, { id: 2, n: "c" }]\``, hi: `Function \`upsert\` likho. Same \`id\` ki entry ho: badlo; warna jodo (nayi list).

- \`upsert([{ id: 1, n: 'a' }], { id: 1, n: 'b' })\` → \`[{ id: 1, n: "b" }]\`
- \`upsert([{ id: 1, n: 'a' }], { id: 2, n: 'c' })\` → \`[{ id: 1, n: "a" }, { id: 2, n: "c" }]\`` }, starter: `function upsert(list, item) {
  
}`, solution: `function upsert(list, item) {
  return list.some((x) => x.id === item.id)
    ? list.map((x) => (x.id === item.id ? item : x))
    : [...list, item];
}`, test: `return jsx({"f":"upsert","args":["[{ id: 1, n: 'a' }], { id: 1, n: 'b' }","[{ id: 1, n: 'a' }], { id: 2, n: 'c' }"]},["[{ id: 1, n: \\"b\\" }]","[{ id: 1, n: \\"a\\" }, { id: 2, n: \\"c\\" }]"]);` } },
    { exercise: { task: { en: `Write the function \`roundRobin\`. Everybody plays once against everybody: list of \`'A-B'\` in the order of the list.

- \`roundRobin(['A', 'B', 'C'])\` → \`["A-B", "A-C", "B-C"]\`
- \`roundRobin(['X'])\` → \`[]\``, hi: `Function \`roundRobin\` likho. Sab ek baar sabke khilaaf: \`'A-B'\` ki list, list ke order mein.

- \`roundRobin(['A', 'B', 'C'])\` → \`["A-B", "A-C", "B-C"]\`
- \`roundRobin(['X'])\` → \`[]\`` }, starter: `function roundRobin(teams) {
  
}`, solution: `function roundRobin(teams) {
  return teams.flatMap((a, i) =>
    teams.slice(i + 1).map((b) => \`\${a}-\${b}\`),
  );
}`, test: `return jsx({"f":"roundRobin","args":["['A', 'B', 'C']","['X']"]},["[\\"A-B\\", \\"A-C\\", \\"B-C\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`teamsOfTwo\`. Neighbours in pairs; somebody left over is alone.

- \`teamsOfTwo(['A', 'B', 'C'])\` → \`[["A", "B"], ["C"]]\`
- \`teamsOfTwo(['A', 'B'])\` → \`[["A", "B"]]\``, hi: `Function \`teamsOfTwo\` likho. Padosi pairs mein; bacha hua akela.

- \`teamsOfTwo(['A', 'B', 'C'])\` → \`[["A", "B"], ["C"]]\`
- \`teamsOfTwo(['A', 'B'])\` → \`[["A", "B"]]\`` }, starter: `function teamsOfTwo(names) {
  
}`, solution: `function teamsOfTwo(names) {
  return Array.from({ length: Math.ceil(names.length / 2) }, (_, i) =>
    names.slice(i * 2, i * 2 + 2),
  );
}`, test: `return jsx({"f":"teamsOfTwo","args":["['A', 'B', 'C']","['A', 'B']","[]"]},["[[\\"A\\", \\"B\\"], [\\"C\\"]]","[[\\"A\\", \\"B\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`everyNth\`. Every n-th entry, beginning with the first.

- \`everyNth([1, 2, 3, 4, 5], 2)\` → \`[1, 3, 5]\`
- \`everyNth(['a', 'b'], 3)\` → \`["a"]\``, hi: `Function \`everyNth\` likho. Har n-vi entry, pehli se.

- \`everyNth([1, 2, 3, 4, 5], 2)\` → \`[1, 3, 5]\`
- \`everyNth(['a', 'b'], 3)\` → \`["a"]\`` }, starter: `function everyNth(list, n) {
  
}`, solution: `function everyNth(list, n) {
  return list.filter((_, i) => i % n === 0);
}`, test: `return jsx({"f":"everyNth","args":["[1, 2, 3, 4, 5], 2","['a', 'b'], 3"]},["[1, 3, 5]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`interleaveAll\`. Several lists alternately: first all first ones, then all second ones …

- \`interleaveAll([[1, 2, 3], ['a', 'b'], [true]])\` → \`[1, "a", true, 2, "b", 3]\`
- \`interleaveAll([[]])\` → \`[]\``, hi: `Function \`interleaveAll\` likho. Kai lists baari baari: pehle saari pehli, phir saari doosri …

- \`interleaveAll([[1, 2, 3], ['a', 'b'], [true]])\` → \`[1, "a", true, 2, "b", 3]\`
- \`interleaveAll([[]])\` → \`[]\`` }, starter: `function interleaveAll(lists) {
  
}`, solution: `function interleaveAll(lists) {
  return Array.from(
    { length: Math.max(...lists.map((l) => l.length)) },
    (_, i) => lists.filter((l) => i < l.length).map((l) => l[i]),
  ).flat();
}`, test: `return jsx({"f":"interleaveAll","args":["[[1, 2, 3], ['a', 'b'], [true]]","[[]]"]},["[1, \\"a\\", true, 2, \\"b\\", 3]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`countBy2\`. How many entries for each value of the field?

- \`countBy2([{ city: 'Goa' }, { city: 'Pune' }, { city: 'Goa' }], 'city')\` → \`{ Goa: 2, Pune: 1 }\`
- \`countBy2([], 'x')\` → \`{}\``, hi: `Function \`countBy2\` likho. Field ki har value ki kitni entries?

- \`countBy2([{ city: 'Goa' }, { city: 'Pune' }, { city: 'Goa' }], 'city')\` → \`{ Goa: 2, Pune: 1 }\`
- \`countBy2([], 'x')\` → \`{}\`` }, starter: `function countBy2(list, field) {
  
}`, solution: `function countBy2(list, field) {
  return list.reduce(
    (o, x) => ({ ...o, [x[field]]: (o[x[field]] ?? 0) + 1 }),
    {},
  );
}`, test: `return jsx({"f":"countBy2","args":["[{ city: 'Goa' }, { city: 'Pune' }, { city: 'Goa' }], 'city'","[], 'x'"]},["{ Goa: 2, Pune: 1 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`sumByField\`. Sum the field \`value\` for each value of the field \`group\`.

- \`sumByField([{ c: 'a', n: 2 }, { c: 'b', n: 5 }, { c: 'a', n: 3 }], 'c', 'n')\` → \`{ a: 5, b: 5 }\`
- \`sumByField([], 'x', 'y')\` → \`{}\``, hi: `Function \`sumByField\` likho. \`group\` ki har value ke liye \`value\` ka jod.

- \`sumByField([{ c: 'a', n: 2 }, { c: 'b', n: 5 }, { c: 'a', n: 3 }], 'c', 'n')\` → \`{ a: 5, b: 5 }\`
- \`sumByField([], 'x', 'y')\` → \`{}\`` }, starter: `function sumByField(list, group, value) {
  
}`, solution: `function sumByField(list, group, value) {
  const out = {};
  for (const x of list) out[x[group]] = (out[x[group]] ?? 0) + x[value];
  return out;
}`, test: `return jsx({"f":"sumByField","args":["[{ c: 'a', n: 2 }, { c: 'b', n: 5 }, { c: 'a', n: 3 }], 'c', 'n'","[], 'x', 'y'"]},["{ a: 5, b: 5 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`bestPerGroup\`. For each group the entry with the highest \`score\`: list in the order of the groups.

- \`bestPerGroup([{ g: 'a', score: 1 }, { g: 'b', score: 5 }, { g: 'a', score: 9 }])\` → \`[{ g: "a", score: 9 }, { g: "b", score: 5 }]\`
- \`bestPerGroup([])\` → \`[]\``, hi: `Function \`bestPerGroup\` likho. Har group ki sabse zyada \`score\` wali entry: groups ke order mein list.

- \`bestPerGroup([{ g: 'a', score: 1 }, { g: 'b', score: 5 }, { g: 'a', score: 9 }])\` → \`[{ g: "a", score: 9 }, { g: "b", score: 5 }]\`
- \`bestPerGroup([])\` → \`[]\`` }, starter: `function bestPerGroup(list) {
  
}`, solution: `function bestPerGroup(list) {
  return [
    ...list
      .reduce(
        (m, x) =>
          m.has(x.g) && m.get(x.g).score >= x.score ? m : m.set(x.g, x),
        new Map(),
      )
      .values(),
  ];
}`, test: `return jsx({"f":"bestPerGroup","args":["[{ g: 'a', score: 1 }, { g: 'b', score: 5 }, { g: 'a', score: 9 }]","[]"]},["[{ g: \\"a\\", score: 9 }, { g: \\"b\\", score: 5 }]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sortByTwo\`. Sort by \`city\`, inside of a city by \`age\` downwards (new list).

- \`sortByTwo([{ city: 'Pune', age: 1 }, { city: 'Goa', age: 2 }, { city: 'Goa', age: 9 }])\` → \`[{ city: "Goa", age: 9 }, { city: "Goa", age: 2 }, { city: "Pune", age: 1 }]\`
- \`sortByTwo([])\` → \`[]\``, hi: `Function \`sortByTwo\` likho. \`city\` se sort, city ke andar \`age\` ghatte (nayi list).

- \`sortByTwo([{ city: 'Pune', age: 1 }, { city: 'Goa', age: 2 }, { city: 'Goa', age: 9 }])\` → \`[{ city: "Goa", age: 9 }, { city: "Goa", age: 2 }, { city: "Pune", age: 1 }]\`
- \`sortByTwo([])\` → \`[]\`` }, starter: `function sortByTwo(list) {
  
}`, solution: `function sortByTwo(list) {
  return list.toSorted(
    (a, b) => a.city.localeCompare(b.city) || b.age - a.age,
  );
}`, test: `return jsx({"f":"sortByTwo","args":["[{ city: 'Pune', age: 1 }, { city: 'Goa', age: 2 }, { city: 'Goa', age: 9 }]","[]"]},[["[{ city: \\"Goa\\", age: 9 }, { city: \\"Goa\\", age: 2 }, { city: \\"Pune\\", age: 1 }]","[{ age: 9, city: \\"Goa\\" }, { age: 2, city: \\"Goa\\" }, { age: 1, city: \\"Pune\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`sortByOrder\`. Sort texts by a given order; unknown ones at the end, alphabetically.

- \`sortByOrder(['l', 's', 'x', 'm', 'a'], ['s', 'm', 'l'])\` → \`["s", "m", "l", "a", "x"]\`
- \`sortByOrder([], ['s'])\` → \`[]\``, hi: `Function \`sortByOrder\` likho. Texts ko diye order se; anjaan ant mein, alphabetically.

- \`sortByOrder(['l', 's', 'x', 'm', 'a'], ['s', 'm', 'l'])\` → \`["s", "m", "l", "a", "x"]\`
- \`sortByOrder([], ['s'])\` → \`[]\`` }, starter: `function sortByOrder(list, order) {
  
}`, solution: `function sortByOrder(list, order) {
  const at = (x) => (order.includes(x) ? order.indexOf(x) : order.length);
  return list.toSorted((a, b) => at(a) - at(b) || (a < b ? -1 : 1));
}`, test: `return jsx({"f":"sortByOrder","args":["['l', 's', 'x', 'm', 'a'], ['s', 'm', 'l']","[], ['s']"]},["[\\"s\\", \\"m\\", \\"l\\", \\"a\\", \\"x\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`diffLists\`. Compare two lists of ids: \`{ added, removed, same }\`.

- \`diffLists([1, 2, 3], [2, 3, 4])\` → \`{ added: [4], removed: [1], same: [2, 3] }\`
- \`diffLists([], [1])\` → \`{ added: [1], removed: [], same: [] }\``, hi: `Function \`diffLists\` likho. Do id lists milao: \`{ added, removed, same }\`.

- \`diffLists([1, 2, 3], [2, 3, 4])\` → \`{ added: [4], removed: [1], same: [2, 3] }\`
- \`diffLists([], [1])\` → \`{ added: [1], removed: [], same: [] }\`` }, starter: `function diffLists(before, after) {
  
}`, solution: `function diffLists(before, after) {
  return {
    added: after.filter((x) => !before.includes(x)),
    removed: before.filter((x) => !after.includes(x)),
    same: after.filter((x) => before.includes(x)),
  };
}`, test: 'return jsx({"f":"diffLists","args":["[1, 2, 3], [2, 3, 4]","[], [1]"]},["{ added: [4], removed: [1], same: [2, 3] }","{ added: [1], removed: [], same: [] }"]);' } },
    { exercise: { task: { en: `Write the function \`cartesian\`. All combinations of two lists: \`[['S', 'red'], …]\`.

- \`cartesian(['S', 'M'], ['red', 'blue'])\` → \`[["S", "red"], ["S", "blue"], ["M", "red"], ["M", "blue"]]\`
- \`cartesian([], [1])\` → \`[]\``, hi: `Function \`cartesian\` likho. Do lists ke saare combinations: \`[['S', 'red'], …]\`.

- \`cartesian(['S', 'M'], ['red', 'blue'])\` → \`[["S", "red"], ["S", "blue"], ["M", "red"], ["M", "blue"]]\`
- \`cartesian([], [1])\` → \`[]\`` }, starter: `function cartesian(a, b) {
  
}`, solution: `function cartesian(a, b) {
  return a.flatMap((x) => b.map((y) => [x, y]));
}`, test: `return jsx({"f":"cartesian","args":["['S', 'M'], ['red', 'blue']","[], [1]"]},["[[\\"S\\", \\"red\\"], [\\"S\\", \\"blue\\"], [\\"M\\", \\"red\\"], [\\"M\\", \\"blue\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`variants\`. Any number of lists: all combinations (sizes × colours × materials).

- \`variants([['S', 'M'], ['red'], ['cotton', 'wool']])\` → \`[["S", "red", "cotton"], ["S", "red", "wool"], ["M", "red", "cotton"], ["M", "red", "wool"]]\`
- \`variants([['x']])\` → \`[["x"]]\``, hi: `Function \`variants\` likho. Kitni bhi lists: saare combinations (sizes × colours × materials).

- \`variants([['S', 'M'], ['red'], ['cotton', 'wool']])\` → \`[["S", "red", "cotton"], ["S", "red", "wool"], ["M", "red", "cotton"], ["M", "red", "wool"]]\`
- \`variants([['x']])\` → \`[["x"]]\`` }, starter: `function variants(lists) {
  
}`, solution: `function variants(lists) {
  return lists.reduce(
    (all, l) => all.flatMap((a) => l.map((x) => [...a, x])),
    [[]],
  );
}`, test: `return jsx({"f":"variants","args":["[['S', 'M'], ['red'], ['cotton', 'wool']]","[['x']]"]},["[[\\"S\\", \\"red\\", \\"cotton\\"], [\\"S\\", \\"red\\", \\"wool\\"], [\\"M\\", \\"red\\", \\"cotton\\"], [\\"M\\", \\"red\\", \\"wool\\"]]","[[\\"x\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`windows\`. All sections of \`k\` neighbours.

- \`windows([1, 2, 3, 4], 2)\` → \`[[1, 2], [2, 3], [3, 4]]\`
- \`windows([1], 2)\` → \`[]\``, hi: `Function \`windows\` likho. \`k\` padosiyon ke saare hisse.

- \`windows([1, 2, 3, 4], 2)\` → \`[[1, 2], [2, 3], [3, 4]]\`
- \`windows([1], 2)\` → \`[]\`` }, starter: `function windows(list, k) {
  
}`, solution: `function windows(list, k) {
  return list.slice(k - 1).map((_, i) => list.slice(i, i + k));
}`, test: `return jsx({"f":"windows","args":["[1, 2, 3, 4], 2","[1], 2","['a', 'b', 'c'], 3"]},["[[1, 2], [2, 3], [3, 4]]","[]","[[\\"a\\", \\"b\\", \\"c\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`splitWhen\`. Begin a new section whenever \`test(entry)\` is true.

- \`splitWhen([1, 2, 9, 3, 9, 4], (x) => x === 9)\` → \`[[1, 2], [9, 3], [9, 4]]\`
- \`splitWhen([1, 2], () => false)\` → \`[[1, 2]]\``, hi: `Function \`splitWhen\` likho. Jab bhi \`test(entry)\` true ho, naya hissa shuru.

- \`splitWhen([1, 2, 9, 3, 9, 4], (x) => x === 9)\` → \`[[1, 2], [9, 3], [9, 4]]\`
- \`splitWhen([1, 2], () => false)\` → \`[[1, 2]]\`` }, starter: `function splitWhen(list, test) {
  
}`, solution: `function splitWhen(list, test) {
  const out = [[]];
  for (const x of list) {
    if (test(x) && out.at(-1).length) out.push([]);
    out.at(-1).push(x);
  }
  return out;
}`, test: 'return jsx({"f":"splitWhen","args":["[1, 2, 9, 3, 9, 4], (x) => x === 9","[1, 2], () => false"]},["[[1, 2], [9, 3], [9, 4]]","[[1, 2]]"]);' } },
    { exercise: { task: { en: `Write the function \`shuffleWith\`. Fisher–Yates with a given source of randomness \`random()\` (0 to 1): from the end, \`j = floor(random() * (i + 1))\`, swap. New list.

- \`shuffleWith([1, 2, 3, 4], () => 0)\` → \`[2, 3, 4, 1]\`
- \`shuffleWith([1, 2, 3], () => 0.5)\` → \`[1, 3, 2]\``, hi: `Function \`shuffleWith\` likho. Diye random source \`random()\` (0 se 1) ke saath Fisher–Yates: ant se, \`j = floor(random() * (i + 1))\`, badlo. Nayi list.

- \`shuffleWith([1, 2, 3, 4], () => 0)\` → \`[2, 3, 4, 1]\`
- \`shuffleWith([1, 2, 3], () => 0.5)\` → \`[1, 3, 2]\`` }, starter: `function shuffleWith(list, random) {
  
}`, solution: `function shuffleWith(list, random) {
  const l = [...list];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
}`, test: 'return jsx({"f":"shuffleWith","args":["[1, 2, 3, 4], () => 0","[1, 2, 3], () => 0.5"]},["[2, 3, 4, 1]","[1, 3, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`pickWeighted\`. Prizes \`{ name, weight }\` and a number \`r\` from 0 to 1: which prize falls on it?

- \`pickWeighted([{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.05)\` → \`"car"\`
- \`pickWeighted([{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.5)\` → \`"pen"\``, hi: `Function \`pickWeighted\` likho. Prizes \`{ name, weight }\` aur 0 se 1 ka number \`r\`: kaunsa prize?

- \`pickWeighted([{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.05)\` → \`"car"\`
- \`pickWeighted([{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.5)\` → \`"pen"\`` }, starter: `function pickWeighted(prizes, r) {
  
}`, solution: `function pickWeighted(prizes, r) {
  let x = r * prizes.reduce((s, p) => s + p.weight, 0);
  for (const p of prizes) {
    x -= p.weight;
    if (x < 0) return p.name;
  }
  return prizes.at(-1).name;
}`, test: `return jsx({"f":"pickWeighted","args":["[{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.05","[{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.5"]},["\\"car\\"","\\"pen\\""]);` } },
  ],
};
