export default {
  id: 'js-arr-basics',
  title: { en: 'Make a list, read it, change it', hi: 'List banao, padho, badlo' },
  blocks: [
    { en: `An **array** is a list of values in a fixed order: \`['tea', 'milk', 'bread']\`. Each place has a number (index), beginning with 0. A list may hold anything: numbers, texts, objects, functions, other lists, also mixed.

- read: \`list[0]\`, from the end: \`list.at(-1)\`
- write: \`list[1] = 'curd'\`
- \`list.length\` is the number of elements. The last index is always \`length - 1\`.
- A place that does not exist gives \`undefined\`, no error.

\`const\` does not protect the content: \`const list = []\` may be filled, only the name cannot get another list.`, hi: `**Array** values ki list hai fixed order mein: \`['tea', 'milk', 'bread']\`. Har jagah ka number (index), 0 se. List mein kuch bhi: numbers, texts, objects, functions, aur lists, mix bhi.

- padho: \`list[0]\`, ant se: \`list.at(-1)\`
- likho: \`list[1] = 'curd'\`
- \`list.length\` elements ki ginti. Aakhri index hamesha \`length - 1\`.
- Jo jagah nahi hai wo \`undefined\`, error nahi.

\`const\` content ko nahi bachata: \`const list = []\` bhar sakte ho, sirf naam ko doosri list nahi de sakte.` },
    { title: { en: 'A shopping list', hi: 'Shopping list' }, code: `const list = ['tea', 'milk', 'bread'];
console.log(list[0], list.at(-1), list.length);

list[1] = 'curd';
list[3] = 'rice';
console.log(list);
console.log(list[99]);

const mixed = [7, 'seven', true, [1, 2], { a: 1 }];
console.log(mixed.length, mixed[3][1]);

list.length = 2;        // cuts off the rest
console.log(list);` },
    { exercise: { task: { en: `Make a list \`planets\` with \`'Mercury'\`, \`'Venus'\`, \`'Earth'\`, \`'Mars'\`.`, hi: `List \`planets\` banao: \`'Mercury'\`, \`'Venus'\`, \`'Earth'\`, \`'Mars'\`.` }, starter: '', solution: `const planets = ['Mercury', 'Venus', 'Earth', 'Mars'];`, test: 'return jsx({"do":[["x","planets"]]},["[\\"Mercury\\", \\"Venus\\", \\"Earth\\", \\"Mars\\"]"]);' } },
    { exercise: { task: { en: `In \`week\` two entries are wrong: put \`'Tue'\` at the second place and \`'Fri'\` at the last one.`, hi: `\`week\` mein do entries galat: doosri jagah \`'Tue'\` aur aakhri jagah \`'Fri'\` rakho.` }, starter: `const week = ['Mon', '???', 'Wed', 'Thu', '???'];`, solution: `const week = ['Mon', '???', 'Wed', 'Thu', '???'];
week[1] = 'Tue';
week[4] = 'Fri';`, test: 'return jsx({"do":[["x","week"]]},["[\\"Mon\\", \\"Tue\\", \\"Wed\\", \\"Thu\\", \\"Fri\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`lastOf\`. It gives the last element, or null for an empty list.

- \`lastOf([1, 2, 3])\` → \`3\`
- \`lastOf([])\` → \`null\``, hi: `Function \`lastOf\` likho. Aakhri element, khaali list par null.

- \`lastOf([1, 2, 3])\` → \`3\`
- \`lastOf([])\` → \`null\`` }, starter: `function lastOf(list) {
  
}`, solution: `function lastOf(list) {
  return list.length ? list.at(-1) : null;
}`, test: `return jsx({"f":"lastOf","args":["[1, 2, 3]","[]","['x']"]},["3","null","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`secondLast\`. It gives the second element from the end, or null if there is none.

- \`secondLast([1, 2, 3])\` → \`2\`
- \`secondLast([1])\` → \`null\``, hi: `Function \`secondLast\` likho. Ant se doosra element, na ho toh null.

- \`secondLast([1, 2, 3])\` → \`2\`
- \`secondLast([1])\` → \`null\`` }, starter: `function secondLast(list) {
  
}`, solution: `function secondLast(list) {
  return list.at(-2) ?? null;
}`, test: `return jsx({"f":"secondLast","args":["[1, 2, 3]","[1]","['a', 'b']"]},["2","null","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`isEmpty\`. It says whether the list is empty.

- \`isEmpty([])\` → \`true\`
- \`isEmpty([0])\` → \`false\``, hi: `Function \`isEmpty\` likho. Kya list khaali hai?

- \`isEmpty([])\` → \`true\`
- \`isEmpty([0])\` → \`false\`` }, starter: `function isEmpty(list) {
  
}`, solution: `function isEmpty(list) {
  return list.length === 0;
}`, test: 'return jsx({"f":"isEmpty","args":["[]","[0]","[[]]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`swapEnds\`. It gives a copy in which the first and the last element are swapped.

- \`swapEnds([1, 2, 3])\` → \`[3, 2, 1]\`
- \`swapEnds(['a', 'b'])\` → \`["b", "a"]\``, hi: `Function \`swapEnds\` likho. Copy jisme pehla aur aakhri element badle hue.

- \`swapEnds([1, 2, 3])\` → \`[3, 2, 1]\`
- \`swapEnds(['a', 'b'])\` → \`["b", "a"]\`` }, starter: `function swapEnds(list) {
  
}`, solution: `function swapEnds(list) {
  const copy = [...list];
  const last = copy.length - 1;
  [copy[0], copy[last]] = [copy[last], copy[0]];
  return copy;
}`, test: `return jsx({"f":"swapEnds","args":["[1, 2, 3]","['a', 'b']","[5]"]},["[3, 2, 1]","[\\"b\\", \\"a\\"]","[5]"]);` } },
    { exercise: { task: { en: `Write the function \`sumOfEnds\`. The first plus the last number.

- \`sumOfEnds([4, 9, 6])\` → \`10\`
- \`sumOfEnds([5])\` → \`10\``, hi: `Function \`sumOfEnds\` likho. Pehla plus aakhri number.

- \`sumOfEnds([4, 9, 6])\` → \`10\`
- \`sumOfEnds([5])\` → \`10\`` }, starter: `function sumOfEnds(list) {
  
}`, solution: `function sumOfEnds(list) {
  return list[0] + list.at(-1);
}`, test: 'return jsx({"f":"sumOfEnds","args":["[4, 9, 6]","[5]","[1, -1]"]},["10","10","0"]);' } },
    { exercise: { task: { en: `Write the function \`cellOf\`. A table is a list of rows. It gives the cell in row \`r\`, column \`c\` (both from 0), or null when it does not exist.

- \`cellOf([[1, 2], [3, 4]], 1, 0)\` → \`3\`
- \`cellOf([[1]], 5, 5)\` → \`null\``, hi: `Function \`cellOf\` likho. Table rows ki list hai. Row \`r\`, column \`c\` (dono 0 se) ka cell, na ho toh null.

- \`cellOf([[1, 2], [3, 4]], 1, 0)\` → \`3\`
- \`cellOf([[1]], 5, 5)\` → \`null\`` }, starter: `function cellOf(table, r, c) {
  
}`, solution: `function cellOf(table, r, c) {
  return table[r]?.[c] ?? null;
}`, test: `return jsx({"f":"cellOf","args":["[[1, 2], [3, 4]], 1, 0","[[1]], 5, 5","[['a', 'b']], 0, 1"]},["3","null","\\"b\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`middleOf\`: gives the element in the middle of a list with an odd length.

- \`middleOf([1, 2, 3])\` → \`2\`
- \`middleOf([9])\` → \`9\``, hi: `**Galti dhoondho.** \`middleOf\`: odd length list ka beech ka element.

- \`middleOf([1, 2, 3])\` → \`2\`
- \`middleOf([9])\` → \`9\`` }, starter: `function middleOf(list) {
  return list[list.length / 2];
}`, solution: `function middleOf(list) {
  return list[(list.length - 1) / 2];
}`, test: `return jsx({"f":"middleOf","args":["[1, 2, 3]","[9]","['a', 'b', 'c', 'd', 'e']"]},["2","9","\\"c\\""]);` } },
    { quiz: [{ q: { en: 'A list has 8 elements. Which index has the last one?', hi: 'List mein 8 elements. Aakhri ka index?' }, options: ['8', '7', '-1'], answer: 1, why: { en: 'Counting starts at 0. (`at(-1)` works, but `list[-1]` is undefined.)', hi: 'Ginti 0 se. (`at(-1)` chalta hai, par `list[-1]` undefined.)' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = [1, 2];
a[5] = 9;
console.log(a.length, a[3]);`, out: true, answer: '6 undefined', why: { en: 'Index 5 is written, so the length becomes 6.', hi: 'Index 5 likha, isliye length 6.' } }] },
  ],
};
