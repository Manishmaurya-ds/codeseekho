export default {
  id: 'js-rare-collections',
  title: { en: 'Map, WeakMap, iterators: the newest helpers', hi: 'Map, WeakMap, iterators: sabse naye helpers' },
  blocks: [
    { en: 'The language gets new parts every year. These here save the loops and `if`s that everybody has written a hundred times. (They need a new browser.)', hi: 'Language mein har saal naye hisse aate hain. Ye wahi loops aur `if` bachate hain jo sab ne sau baar likhe. (Naya browser chahiye.)' },
    { exercise: { task: { en: `Write the function \`groupWithInsert\`. Group words by their first letter: \`map.getOrInsert(key, []).push(word)\`. Give \`[...map]\`.

- \`groupWithInsert(['tea', 'cup', 'table'])\` → \`[["t", ["tea", "table"]], ["c", ["cup"]]]\`
- \`groupWithInsert([])\` → \`[]\``, hi: `Function \`groupWithInsert\` likho. Words ko pehle letter se group: \`map.getOrInsert(key, []).push(word)\`. \`[...map]\` do.

- \`groupWithInsert(['tea', 'cup', 'table'])\` → \`[["t", ["tea", "table"]], ["c", ["cup"]]]\`
- \`groupWithInsert([])\` → \`[]\`` }, starter: `function groupWithInsert(words) {
  
}`, solution: `function groupWithInsert(words) {
  const map = new Map();
  for (const w of words) map.getOrInsert(w[0], []).push(w);
  return [...map];
}`, test: `return jsx({"f":"groupWithInsert","args":["['tea', 'cup', 'table']","[]"]},["[[\\"t\\", [\\"tea\\", \\"table\\"]], [\\"c\\", [\\"cup\\"]]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`onceComputed\`. \`getOrInsertComputed(key, f)\` calls \`f\` only if the key is missing. For a list of keys with \`f = key => key * key\`: \`[...map]\` and how often \`f\` was called.

- \`onceComputed([3, 3, 4, 3])\` → \`[[[3, 9], [4, 16]], 2]\`
- \`onceComputed([])\` → \`[[], 0]\``, hi: `Function \`onceComputed\` likho. \`getOrInsertComputed(key, f)\` \`f\` tabhi bulata hai jab key na ho. Keys ki list, \`f = key => key * key\`: \`[...map]\` aur \`f\` kitni baar.

- \`onceComputed([3, 3, 4, 3])\` → \`[[[3, 9], [4, 16]], 2]\`
- \`onceComputed([])\` → \`[[], 0]\`` }, starter: `function onceComputed(keys) {
  
}`, solution: `function onceComputed(keys) {
  let calls = 0;
  const map = new Map();
  for (const k of keys) {
    map.getOrInsertComputed(k, (key) => {
      calls++;
      return key * key;
    });
  }
  return [[...map], calls];
}`, test: 'return jsx({"f":"onceComputed","args":["[3, 3, 4, 3]","[]"]},["[[[3, 9], [4, 16]], 2]","[[], 0]"]);' } },
    { exercise: { task: { en: `Write the function \`zipColumns\`. \`Iterator.zipKeyed({ name: […], age: […] })\` makes rows out of columns. Give the list of objects (\`toArray\`, each as \`{ ...row }\`).

- \`zipColumns({ name: ['Mia', 'Dev'], age: [21, 30] })\` → \`[{ name: "Mia", age: 21 }, { name: "Dev", age: 30 }]\`
- \`zipColumns({ a: [1, 2], b: [3] })\` → \`[{ a: 1, b: 3 }]\``, hi: `Function \`zipColumns\` likho. \`Iterator.zipKeyed({ name: […], age: […] })\` columns se rows. Objects ki list (\`toArray\`, har ek \`{ ...row }\`).

- \`zipColumns({ name: ['Mia', 'Dev'], age: [21, 30] })\` → \`[{ name: "Mia", age: 21 }, { name: "Dev", age: 30 }]\`
- \`zipColumns({ a: [1, 2], b: [3] })\` → \`[{ a: 1, b: 3 }]\`` }, starter: `function zipColumns(columns) {
  
}`, solution: `function zipColumns(columns) {
  return Iterator.zipKeyed(columns)
    .map((row) => ({ ...row }))
    .toArray();
}`, test: `return jsx({"f":"zipColumns","args":["{ name: ['Mia', 'Dev'], age: [21, 30] }","{ a: [1, 2], b: [3] }"]},[["[{ name: \\"Mia\\", age: 21 }, { name: \\"Dev\\", age: 30 }]","[{ age: 21, name: \\"Mia\\" }, { age: 30, name: \\"Dev\\" }]"],"[{ a: 1, b: 3 }]"]);` } },
    { exercise: { task: { en: `Write the function \`zipLongest\`. \`Iterator.zip([a, b], { mode: 'longest', padding: ['-', '-'] })\`: missing places are filled. List of pairs.

- \`zipLongest([1, 2, 3], ['a'])\` → \`[[1, "a"], [2, "-"], [3, "-"]]\`
- \`zipLongest([], ['x'])\` → \`[["-", "x"]]\``, hi: `Function \`zipLongest\` likho. \`Iterator.zip([a, b], { mode: 'longest', padding: ['-', '-'] })\`: khaali jagah bhari. Pairs ki list.

- \`zipLongest([1, 2, 3], ['a'])\` → \`[[1, "a"], [2, "-"], [3, "-"]]\`
- \`zipLongest([], ['x'])\` → \`[["-", "x"]]\`` }, starter: `function zipLongest(a, b) {
  
}`, solution: `function zipLongest(a, b) {
  return [
    ...Iterator.zip([a, b], { mode: 'longest', padding: ['-', '-'] }),
  ];
}`, test: `return jsx({"f":"zipLongest","args":["[1, 2, 3], ['a']","[], ['x']"]},["[[1, \\"a\\"], [2, \\"-\\"], [3, \\"-\\"]]","[[\\"-\\", \\"x\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`chainIterators\`. One after the other without copying: \`Iterator.concat(a, b)\`, and only the first \`n\`.

- \`chainIterators([1, 2], [3, 4], 3)\` → \`[1, 2, 3]\`
- \`chainIterators([], [5], 9)\` → \`[5]\``, hi: `Function \`chainIterators\` likho. Bina copy ke ek ke baad ek: \`Iterator.concat(a, b)\`, sirf pehle \`n\`.

- \`chainIterators([1, 2], [3, 4], 3)\` → \`[1, 2, 3]\`
- \`chainIterators([], [5], 9)\` → \`[5]\`` }, starter: `function chainIterators(a, b, n) {
  
}`, solution: `function chainIterators(a, b, n) {
  return Iterator.concat(a, b).take(n).toArray();
}`, test: 'return jsx({"f":"chainIterators","args":["[1, 2], [3, 4], 3","[], [5], 9"]},["[1, 2, 3]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`zeroKeys\`. Map treats \`0\` and \`-0\` as the same key, and \`NaN\` as equal to itself. How many keys has a map made of this list?

- \`zeroKeys([0, -0, NaN, NaN, '0'])\` → \`3\`
- \`zeroKeys([1, 1])\` → \`1\``, hi: `Function \`zeroKeys\` likho. Map \`0\` aur \`-0\` ko ek key maanta hai, \`NaN\` khud ke barabar. Is list se bane map mein kitni keys?

- \`zeroKeys([0, -0, NaN, NaN, '0'])\` → \`3\`
- \`zeroKeys([1, 1])\` → \`1\`` }, starter: `function zeroKeys(keys) {
  
}`, solution: `function zeroKeys(keys) {
  return new Map(keys.map((k) => [k, true])).size;
}`, test: `return jsx({"f":"zeroKeys","args":["[0, -0, NaN, NaN, '0']","[1, 1]"]},["3","1"]);` } },
    { exercise: { task: { en: `Write the function \`weakTally\`. Count clicks per object without changing the objects: \`WeakMap\`. You get a list of objects, some twice; give for each place how often this object was there up to then.

- \`weakTally((() => { const a = {}; const b = {}; return [a, b, a, a]; })())\` → \`[1, 1, 2, 3]\`
- \`weakTally([{}, {}])\` → \`[1, 1]\``, hi: `Function \`weakTally\` likho. Objects ko badle bina har object ke clicks gino: \`WeakMap\`. Objects ki list, kuch do baar; har jagah tak ye object kitni baar aaya.

- \`weakTally((() => { const a = {}; const b = {}; return [a, b, a, a]; })())\` → \`[1, 1, 2, 3]\`
- \`weakTally([{}, {}])\` → \`[1, 1]\`` }, starter: `function weakTally(list) {
  
}`, solution: `function weakTally(list) {
  const seen = new WeakMap();
  return list.map((x) => {
    seen.set(x, (seen.get(x) ?? 0) + 1);
    return seen.get(x);
  });
}`, test: 'return jsx({"f":"weakTally","args":["(() => { const a = {}; const b = {}; return [a, b, a, a]; })()","[{}, {}]"]},["[1, 1, 2, 3]","[1, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`setsMeet\`. The new set methods in one line each: \`[common, onlyInA, all, inExactlyOne]\` as lists.

- \`setsMeet([1, 2, 3], [2, 3, 4])\` → \`[[2, 3], [1], [1, 2, 3, 4], [1, 4]]\`
- \`setsMeet([1], [2])\` → \`[[], [1], [1, 2], [1, 2]]\``, hi: `Function \`setsMeet\` likho. Naye set methods, ek-ek line: \`[common, sirfA, sab, theekEkMein]\` lists mein.

- \`setsMeet([1, 2, 3], [2, 3, 4])\` → \`[[2, 3], [1], [1, 2, 3, 4], [1, 4]]\`
- \`setsMeet([1], [2])\` → \`[[], [1], [1, 2], [1, 2]]\`` }, starter: `function setsMeet(a, b) {
  
}`, solution: `function setsMeet(a, b) {
  const x = new Set(a);
  const y = new Set(b);
  return [
    x.intersection(y),
    x.difference(y),
    x.union(y),
    x.symmetricDifference(y),
  ].map((s) => [...s]);
}`, test: 'return jsx({"f":"setsMeet","args":["[1, 2, 3], [2, 3, 4]","[1], [2]"]},["[[2, 3], [1], [1, 2, 3, 4], [1, 4]]","[[], [1], [1, 2], [1, 2]]"]);' } },
  ],
};
