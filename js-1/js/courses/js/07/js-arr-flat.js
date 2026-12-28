export default {
  id: 'js-arr-flat',
  title: { en: 'Lists in lists: flat and flatMap', hi: 'List ke andar list: flat aur flatMap' },
  blocks: [
    { en: '`flat(depth)` presses nested lists flat: one level by default, `flat(Infinity)` completely. `flatMap(fn)` is `map` followed by `flat(1)`: your function may give **zero, one or several** values for each element. So it can enlarge and filter at the same time.', hi: '`flat(depth)` nested lists ko seedha karta hai: default ek level, `flat(Infinity)` poora. `flatMap(fn)` matlab `map` phir `flat(1)`: tumhara function har element ke liye **zero, ek ya kai** values de sakta hai. Isse badhana aur filter saath mein.' },
    { title: { en: 'Tables, words and gaps', hi: 'Tables, words aur gaps' }, code: `const board = [[1, 2], [3, [4, 5]]];
console.log(board.flat());
console.log(board.flat(Infinity));

console.log(['good morning', 'my friend'].flatMap((t) => t.split(' ')));
console.log([1, 2, 3].flatMap((n) => (n === 2 ? [] : [n, n * 10])));` },
    { exercise: { task: { en: `Write the function \`allSeats\`. Rows \`'A'\`, \`'B'\` … and \`n\` seats: \`['A1', 'A2', 'B1', 'B2']\`.

- \`allSeats(['A', 'B'], 2)\` → \`["A1", "A2", "B1", "B2"]\`
- \`allSeats(['X'], 1)\` → \`["X1"]\``, hi: `Function \`allSeats\` likho. Rows \`'A'\`, \`'B'\` … aur \`n\` seats: \`['A1', 'A2', 'B1', 'B2']\`.

- \`allSeats(['A', 'B'], 2)\` → \`["A1", "A2", "B1", "B2"]\`
- \`allSeats(['X'], 1)\` → \`["X1"]\`` }, starter: `function allSeats(rows, n) {
  
}`, solution: `function allSeats(rows, n) {
  return rows.flatMap((r) =>
    Array.from({ length: n }, (_, i) => r + (i + 1)),
  );
}`, test: `return jsx({"f":"allSeats","args":["['A', 'B'], 2","['X'], 1"]},["[\\"A1\\", \\"A2\\", \\"B1\\", \\"B2\\"]","[\\"X1\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`allTags\`. Articles have a list \`tags\`. All tags, each only once, sorted.

- \`allTags([{ tags: ['js', 'css'] }, { tags: ['js'] }])\` → \`["css", "js"]\`
- \`allTags([])\` → \`[]\``, hi: `Function \`allTags\` likho. Articles mein \`tags\` list. Saare tags, har ek ek baar, sorted.

- \`allTags([{ tags: ['js', 'css'] }, { tags: ['js'] }])\` → \`["css", "js"]\`
- \`allTags([])\` → \`[]\`` }, starter: `function allTags(articles) {
  
}`, solution: `function allTags(articles) {
  return [...new Set(articles.flatMap((a) => a.tags))].sort();
}`, test: `return jsx({"f":"allTags","args":["[{ tags: ['js', 'css'] }, { tags: ['js'] }]","[]"]},["[\\"css\\", \\"js\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`flatDeep\`. All levels into one, without \`flat\`. Recursion!

- \`flatDeep([1, [2, [3, [4]]]])\` → \`[1, 2, 3, 4]\`
- \`flatDeep([])\` → \`[]\``, hi: `Function \`flatDeep\` likho. Saare levels ek mein, bina \`flat\`. Recursion!

- \`flatDeep([1, [2, [3, [4]]]])\` → \`[1, 2, 3, 4]\`
- \`flatDeep([])\` → \`[]\`` }, starter: `function flatDeep(list) {
  
}`, solution: `function flatDeep(list) {
  return list.reduce(
    (all, x) => all.concat(Array.isArray(x) ? flatDeep(x) : [x]),
    [],
  );
}`, test: 'return jsx({"f":"flatDeep","args":["[1, [2, [3, [4]]]]","[]"],"src":[["!/\\\\.flat/","Without flat and flatMap","Bina flat aur flatMap"]]},["[1, 2, 3, 4]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`pairsOf\`. All pairs from two lists: \`['a', 'b']\` and \`[1, 2]\` give \`['a1', 'a2', 'b1', 'b2']\`.

- \`pairsOf(['a', 'b'], [1, 2])\` → \`["a1", "a2", "b1", "b2"]\`
- \`pairsOf([], [1])\` → \`[]\``, hi: `Function \`pairsOf\` likho. Do lists ke saare pairs: \`['a', 'b']\` aur \`[1, 2]\` se \`['a1', 'a2', 'b1', 'b2']\`.

- \`pairsOf(['a', 'b'], [1, 2])\` → \`["a1", "a2", "b1", "b2"]\`
- \`pairsOf([], [1])\` → \`[]\`` }, starter: `function pairsOf(a, b) {
  
}`, solution: `function pairsOf(a, b) {
  return a.flatMap((x) => b.map((y) => \`\${x}\${y}\`));
}`, test: `return jsx({"f":"pairsOf","args":["['a', 'b'], [1, 2]","[], [1]"]},["[\\"a1\\", \\"a2\\", \\"b1\\", \\"b2\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`wordsOfLines\`. A text with several lines: all words in one list.

- \`wordsOfLines('one two\\nthree')\` → \`["one", "two", "three"]\`
- \`wordsOfLines('x')\` → \`["x"]\``, hi: `Function \`wordsOfLines\` likho. Kai lines ka text: saare words ek list mein.

- \`wordsOfLines('one two\\nthree')\` → \`["one", "two", "three"]\`
- \`wordsOfLines('x')\` → \`["x"]\`` }, starter: `function wordsOfLines(text) {
  
}`, solution: `function wordsOfLines(text) {
  return text.split('\\n').flatMap((line) => line.split(' '));
}`, test: `return jsx({"f":"wordsOfLines","args":["'one two\\\\nthree'","'x'"]},["[\\"one\\", \\"two\\", \\"three\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`validNumbers\`. Texts to numbers; everything that is no number is left out. With flatMap.

- \`validNumbers(['1', 'x', '3'])\` → \`[1, 3]\`
- \`validNumbers(['a'])\` → \`[]\``, hi: `Function \`validNumbers\` likho. Texts se numbers; jo number nahi wo chhodo. flatMap se.

- \`validNumbers(['1', 'x', '3'])\` → \`[1, 3]\`
- \`validNumbers(['a'])\` → \`[]\`` }, starter: `function validNumbers(texts) {
  
}`, solution: `function validNumbers(texts) {
  return texts.flatMap((t) => (Number.isNaN(Number(t)) ? [] : [Number(t)]));
}`, test: `return jsx({"f":"validNumbers","args":["['1', 'x', '3']","['a']"],"src":[["/flatMap/","Use flatMap","flatMap use karo"]]},["[1, 3]","[]"]);` } },
  ],
};
