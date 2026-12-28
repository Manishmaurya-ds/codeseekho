export default {
  id: 'js-arr-make',
  title: { en: 'Make and fill lists: Array.from, fill, keys, entries', hi: 'Lists banana aur bharna: Array.from, fill, keys, entries' },
  blocks: [
    { en: `Lists with 100 elements are not typed by hand. \`Array.from({ length: n }, (_, i) => …)\` is the pattern to remember: it makes n places and asks your function for each value. \`_\` is the usual name for a parameter you don't need.`, hi: '100 elements ki list haath se nahi likhte. `Array.from({ length: n }, (_, i) => …)` yaad rakhne wala pattern: n jagah banata hai aur har value ke liye function se poochta hai. `_` us parameter ka naam jo nahi chahiye.' },
    { en: `| You write | What it does |
|---|---|
| \`Array.from({ length: n }, fn)\` | a list with n elements, made by a function |
| \`Array.from(x)\` | a real list from anything you can go through (text, Set, Map …) |
| \`Array.of(a, b)\` | a list of exactly these values |
| \`new Array(n)\` | n empty places (rarely useful alone) |
| \`a.fill(x, i, j)\` | writes the same value everywhere (or from i up to j) |
| \`a.keys()\` | the positions |
| \`a.values()\` | the elements |
| \`a.entries()\` | pairs of position and element |
| \`Array.isArray(x)\` | is it a list? |
| \`a.copyWithin(to, from, end)\` | copies a piece inside of the same list (rare) |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Array.from({ length: n }, fn)\` | function se bani n elements ki list |
| \`Array.from(x)\` | kisi bhi iterable se asli list (text, Set, Map …) |
| \`Array.of(a, b)\` | theek inhi values ki list |
| \`new Array(n)\` | n khaali jagah (akele kam kaam ka) |
| \`a.fill(x, i, j)\` | har jagah same value (ya i se j tak) |
| \`a.keys()\` | positions |
| \`a.values()\` | elements |
| \`a.entries()\` | position aur element ke pairs |
| \`Array.isArray(x)\` | list hai? |
| \`a.copyWithin(to, from, end)\` | usi list ke andar tukda copy (kam use) |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log(Array.from({ length: 5 }, (_, i) => i * i));
console.log(Array.from('abc'));
console.log(Array.from(new Set([1, 1, 2])));
console.log(Array.of(7));
console.log(Array.of(1, 2));
console.log(new Array(3).length);
console.log(new Array(3).fill(0));
console.log([1, 2, 3, 4].fill(9, 1, 3));
console.log([...['a', 'b'].keys()]);
console.log([...['a', 'b'].values()]);
console.log([...['a', 'b'].entries()]);
console.log(Array.isArray([]));
console.log(Array.isArray('abc'));
console.log([1, 2, 3, 4, 5].copyWithin(0, 3));` },
    { quiz: [{ q: { en: 'Which one do you need? Pairs of position and element.', hi: 'Kaunsa chahiye? Position aur element ke pairs.' }, options: ['`a.copyWithin(to, from, end)`', '`Array.from({ length: n }, fn)`', '`a.entries()`', '`Array.isArray(x)`'], answer: 2, why: { en: '`a.entries()`: pairs of position and element.', hi: '`a.entries()`: position aur element ke pairs.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log([...['a', 'b'].keys()]);`, out: true, answer: '[0, 1]', why: { en: '`a.keys()`: the positions.', hi: '`a.keys()`: positions.' } }] },
    { exercise: { task: { en: `Write the function \`range\`. The numbers from \`from\` to \`to\`, both included.

- \`range(3, 7)\` → \`[3, 4, 5, 6, 7]\`
- \`range(1, 1)\` → \`[1]\``, hi: `Function \`range\` likho. \`from\` se \`to\` tak ke numbers, dono shaamil.

- \`range(3, 7)\` → \`[3, 4, 5, 6, 7]\`
- \`range(1, 1)\` → \`[1]\`` }, starter: `function range(from, to) {
  
}`, solution: `function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}`, test: 'return jsx({"f":"range","args":["3, 7","1, 1","-2, 1"]},["[3, 4, 5, 6, 7]","[1]","[-2, -1, 0, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`zeros\`. A list with \`n\` zeros.

- \`zeros(3)\` → \`[0, 0, 0]\`
- \`zeros(0)\` → \`[]\``, hi: `Function \`zeros\` likho. \`n\` zeros ki list.

- \`zeros(3)\` → \`[0, 0, 0]\`
- \`zeros(0)\` → \`[]\`` }, starter: `function zeros(n) {
  
}`, solution: `function zeros(n) {
  return new Array(n).fill(0);
}`, test: 'return jsx({"f":"zeros","args":["3","0"]},["[0, 0, 0]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`emptyGrid\`. A grid with \`rows\` rows and \`cols\` columns full of \`'.'\`. Each row must be a list of its own.

- \`emptyGrid(2, 3)\` → \`[[".", ".", "."], [".", ".", "."]]\`
- \`emptyGrid(1, 1)\` → \`[["."]]\``, hi: `Function \`emptyGrid\` likho. \`rows\` rows aur \`cols\` columns ka \`'.'\` se bhara grid. Har row apni alag list.

- \`emptyGrid(2, 3)\` → \`[[".", ".", "."], [".", ".", "."]]\`
- \`emptyGrid(1, 1)\` → \`[["."]]\`` }, starter: `function emptyGrid(rows, cols) {
  
}`, solution: `function emptyGrid(rows, cols) {
  return Array.from({ length: rows }, () => new Array(cols).fill('.'));
}`, test: `return jsx({"f":"emptyGrid","args":["2, 3","1, 1"],"do":[["x","(() => { const g = emptyGrid(2, 2); g[0][0] = 'X'; return g[1][0]; })()","Every row needs a list of its own: changing one row must not change the others","Har row ki apni list: ek row badalne se doosri na badle"]]},["[[\\".\\", \\".\\", \\".\\"], [\\".\\", \\".\\", \\".\\"]]","[[\\".\\"]]","\\".\\""]);` } },
    { exercise: { task: { en: `Write the function \`lettersOf\`. The letters from \`a\` on, \`n\` of them.

- \`lettersOf(3)\` → \`["a", "b", "c"]\`
- \`lettersOf(1)\` → \`["a"]\``, hi: `Function \`lettersOf\` likho. \`a\` se shuru \`n\` akshar.

- \`lettersOf(3)\` → \`["a", "b", "c"]\`
- \`lettersOf(1)\` → \`["a"]\`` }, starter: `function lettersOf(n) {
  
}`, solution: `function lettersOf(n) {
  return Array.from({ length: n }, (_, i) => String.fromCodePoint(97 + i));
}`, test: 'return jsx({"f":"lettersOf","args":["3","26","1"]},["[\\"a\\", \\"b\\", \\"c\\"]","[\\"a\\", \\"b\\", \\"c\\", \\"d\\", \\"e\\", \\"f\\", \\"g\\", \\"h\\", \\"i\\", \\"j\\", \\"k\\", \\"l\\", \\"m\\", \\"n\\", \\"o\\", \\"p\\", \\"q\\", \\"r\\", \\"s\\", \\"t\\", \\"u\\", \\"v\\", \\"w\\", \\"x\\", \\"y\\", \\"z\\"]","[\\"a\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`stepsList\`. From \`start\` up to at most \`end\` in steps: \`(0, 10, 4)\` gives \`[0, 4, 8]\`.

- \`stepsList(0, 10, 4)\` → \`[0, 4, 8]\`
- \`stepsList(5, 5, 1)\` → \`[5]\``, hi: `Function \`stepsList\` likho. \`start\` se zyada se zyada \`end\` tak steps mein: \`(0, 10, 4)\` se \`[0, 4, 8]\`.

- \`stepsList(0, 10, 4)\` → \`[0, 4, 8]\`
- \`stepsList(5, 5, 1)\` → \`[5]\`` }, starter: `function stepsList(start, end, step) {
  
}`, solution: `function stepsList(start, end, step) {
  return Array.from(
    { length: Math.floor((end - start) / step) + 1 },
    (_, i) => start + i * step,
  );
}`, test: 'return jsx({"f":"stepsList","args":["0, 10, 4","5, 5, 1","1, 2, 0.5"]},["[0, 4, 8]","[5]","[1, 1.5, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`repeatList\`. The list \`n\` times in a row.

- \`repeatList([1, 2], 3)\` → \`[1, 2, 1, 2, 1, 2]\`
- \`repeatList(['x'], 1)\` → \`["x"]\``, hi: `Function \`repeatList\` likho. List \`n\` baar lagataar.

- \`repeatList([1, 2], 3)\` → \`[1, 2, 1, 2, 1, 2]\`
- \`repeatList(['x'], 1)\` → \`["x"]\`` }, starter: `function repeatList(list, n) {
  
}`, solution: `function repeatList(list, n) {
  return Array.from({ length: n }, () => list).flat();
}`, test: `return jsx({"f":"repeatList","args":["[1, 2], 3","['x'], 1","[1], 0"]},["[1, 2, 1, 2, 1, 2]","[\\"x\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`withPositions\`. \`['a', 'b']\` becomes \`[['a', 0], ['b', 1]]\`.

- \`withPositions(['a', 'b'])\` → \`[["a", 0], ["b", 1]]\`
- \`withPositions([])\` → \`[]\``, hi: `Function \`withPositions\` likho. \`['a', 'b']\` se \`[['a', 0], ['b', 1]]\`.

- \`withPositions(['a', 'b'])\` → \`[["a", 0], ["b", 1]]\`
- \`withPositions([])\` → \`[]\`` }, starter: `function withPositions(list) {
  
}`, solution: `function withPositions(list) {
  return [...list.entries()].map(([i, x]) => [x, i]);
}`, test: `return jsx({"f":"withPositions","args":["['a', 'b']","[]"]},["[[\\"a\\", 0], [\\"b\\", 1]]","[]"]);` } },
    { quiz: [{ q: { en: 'Why is `new Array(3).fill([])` dangerous?', hi: '`new Array(3).fill([])` khatarnak kyun?' }, options: [{ en: 'All three places hold the same list', hi: 'Teeno jagah ek hi list hai' }, { en: 'It gives an error', hi: 'Error aata hai' }, { en: 'The lists are too short', hi: 'Lists chhoti hain' }], answer: 0, why: { en: '`fill` writes one value three times. Take `Array.from({ length: 3 }, () => [])`.', hi: '`fill` ek hi value teen baar likhta hai. `Array.from({ length: 3 }, () => [])` lo.' } }] },
  ],
};
