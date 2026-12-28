export default {
  id: 'js-arr-copy',
  title: { en: 'Copies: slice, concat, spread and the trap', hi: 'Copies: slice, concat, spread aur jaal' },
  blocks: [
    { en: `\`const b = a\` is **not a copy**: both names belong to the same list. A real copy is \`[...a]\` or \`a.slice()\`.

But this copy is **shallow**: it copies only the first level. Lists or objects inside are still shared. For everything down to the bottom there is \`structuredClone(a)\`.

Modern code prefers methods that leave the old list alone. Since 2023 there are safe twins of the changing ones: \`toSorted\`, \`toReversed\`, \`toSpliced\` and \`with\`.`, hi: `\`const b = a\` **copy nahi**: dono naam ek hi list ke. Asli copy \`[...a]\` ya \`a.slice()\`.

Par ye copy **shallow** hai: sirf pehla level. Andar ki lists ya objects ab bhi shared. Neeche tak sab ke liye \`structuredClone(a)\`.

Naya code un methods ko pasand karta hai jo purani list na chhedein. 2023 se badalne walon ke safe judwa hain: \`toSorted\`, \`toReversed\`, \`toSpliced\`, \`with\`.` },
    { en: `| You write | What it does |
|---|---|
| \`[...a]\` | a copy; you can add things: \`[0, ...a, 9]\` |
| \`a.slice(i, j)\` | a copy of the piece from i up to j (j not included) |
| \`a.concat(b, c)\` | a new list from several lists |
| \`a.toSorted(fn)\` | a sorted copy |
| \`a.toReversed()\` | a copy in the opposite order |
| \`a.toSpliced(i, n, x)\` | a copy with elements removed or inserted |
| \`a.with(i, x)\` | a copy in which one element is replaced |
| \`structuredClone(a)\` | a complete copy, also of everything inside |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`[...a]\` | copy; cheezein jod sakte ho: \`[0, ...a, 9]\` |
| \`a.slice(i, j)\` | i se j tak (j shaamil nahi) ka copy |
| \`a.concat(b, c)\` | kai lists se nayi list |
| \`a.toSorted(fn)\` | sort ki hui copy |
| \`a.toReversed()\` | ulte order ki copy |
| \`a.toSpliced(i, n, x)\` | elements hataye ya daale hui copy |
| \`a.with(i, x)\` | ek element badla hua copy |
| \`structuredClone(a)\` | poori copy, andar ki sab cheezein bhi |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const a = [3, 1, 2];

console.log([0, ...a, 9]);
console.log(a.slice(1));
console.log(a.slice(-1));
console.log(a.concat([8, 9], 10));
console.log(a.toSorted());
console.log(a);
console.log(a.toReversed());
console.log(a.toSpliced(1, 1, 'new'));
console.log(a.with(0, 99));
console.log(a);
const deep = [[1]],
  twin = structuredClone(deep);
twin[0].push(2);
console.log(deep);` },
    { quiz: [{ q: { en: 'Which one do you need? A new list from several lists.', hi: 'Kaunsa chahiye? Kai lists se nayi list.' }, options: ['`a.toSpliced(i, n, x)`', '`a.concat(b, c)`', '`a.toSorted(fn)`', '`a.toReversed()`'], answer: 1, why: { en: '`a.concat(b, c)`: a new list from several lists.', hi: '`a.concat(b, c)`: kai lists se nayi list.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = [3, 1, 2];
console.log(a.slice(1));`, out: true, answer: '[1, 2]', why: { en: '`a.slice(i, j)`: a copy of the piece from i up to j (j not included).', hi: '`a.slice(i, j)`: i se j tak (j shaamil nahi) ka copy.' } }] },
    { exercise: { task: { en: `Write the function \`withoutFirst\`. A new list without the first element; the old one stays.

- \`withoutFirst([1, 2, 3])\` → \`[2, 3]\`
- \`withoutFirst([1])\` → \`[]\``, hi: `Function \`withoutFirst\` likho. Pehle element ke bina nayi list; purani waisi.

- \`withoutFirst([1, 2, 3])\` → \`[2, 3]\`
- \`withoutFirst([1])\` → \`[]\`` }, starter: `function withoutFirst(list) {
  
}`, solution: `function withoutFirst(list) {
  return list.slice(1);
}`, test: 'return jsx({"f":"withoutFirst","args":["[1, 2, 3]","[1]","[]"]},["[2, 3]","[]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`withoutIndex\`. A new list without the element at position \`i\`.

- \`withoutIndex(['a', 'b', 'c'], 1)\` → \`["a", "c"]\`
- \`withoutIndex([1, 2], 0)\` → \`[2]\``, hi: `Function \`withoutIndex\` likho. Position \`i\` ke bina nayi list.

- \`withoutIndex(['a', 'b', 'c'], 1)\` → \`["a", "c"]\`
- \`withoutIndex([1, 2], 0)\` → \`[2]\`` }, starter: `function withoutIndex(list, i) {
  
}`, solution: `function withoutIndex(list, i) {
  return [...list.slice(0, i), ...list.slice(i + 1)];
}`, test: `return jsx({"f":"withoutIndex","args":["['a', 'b', 'c'], 1","[1, 2], 0"]},["[\\"a\\", \\"c\\"]","[2]"]);` } },
    { exercise: { task: { en: `Write the function \`replacedAt\`. A new list in which position \`i\` has the new value.

- \`replacedAt([1, 2, 3], 1, 9)\` → \`[1, 9, 3]\`
- \`replacedAt(['a'], 0, 'b')\` → \`["b"]\``, hi: `Function \`replacedAt\` likho. Nayi list jisme position \`i\` par nayi value.

- \`replacedAt([1, 2, 3], 1, 9)\` → \`[1, 9, 3]\`
- \`replacedAt(['a'], 0, 'b')\` → \`["b"]\`` }, starter: `function replacedAt(list, i, value) {
  
}`, solution: `function replacedAt(list, i, value) {
  return list.with(i, value);
}`, test: `return jsx({"f":"replacedAt","args":["[1, 2, 3], 1, 9","['a'], 0, 'b'"]},["[1, 9, 3]","[\\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`mergeLists\`. Any number of lists become one.

- \`mergeLists([1, 2], [3], [4, 5])\` → \`[1, 2, 3, 4, 5]\`
- \`mergeLists([])\` → \`[]\``, hi: `Function \`mergeLists\` likho. Kitni bhi lists ek ban jaayein.

- \`mergeLists([1, 2], [3], [4, 5])\` → \`[1, 2, 3, 4, 5]\`
- \`mergeLists([])\` → \`[]\`` }, starter: `function mergeLists(...lists) {
  
}`, solution: `function mergeLists(...lists) {
  return [].concat(...lists);
}`, test: 'return jsx({"f":"mergeLists","args":["[1, 2], [3], [4, 5]","[]","[[1]], [2]"]},["[1, 2, 3, 4, 5]","[]","[[1], 2]"]);' } },
    { exercise: { task: { en: `Write the function \`takeFirst\`. The first \`n\` elements.

- \`takeFirst([1, 2, 3, 4], 2)\` → \`[1, 2]\`
- \`takeFirst([1], 5)\` → \`[1]\``, hi: `Function \`takeFirst\` likho. Pehle \`n\` elements.

- \`takeFirst([1, 2, 3, 4], 2)\` → \`[1, 2]\`
- \`takeFirst([1], 5)\` → \`[1]\`` }, starter: `function takeFirst(list, n) {
  
}`, solution: `function takeFirst(list, n) {
  return list.slice(0, n);
}`, test: 'return jsx({"f":"takeFirst","args":["[1, 2, 3, 4], 2","[1], 5","[1, 2], 0"]},["[1, 2]","[1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`pageOf\`. Page \`page\` (from 1) with \`size\` elements each.

- \`pageOf(['a', 'b', 'c', 'd', 'e'], 2, 2)\` → \`["c", "d"]\`
- \`pageOf(['a', 'b', 'c'], 2, 2)\` → \`["c"]\``, hi: `Function \`pageOf\` likho. Page \`page\` (1 se), har par \`size\` elements.

- \`pageOf(['a', 'b', 'c', 'd', 'e'], 2, 2)\` → \`["c", "d"]\`
- \`pageOf(['a', 'b', 'c'], 2, 2)\` → \`["c"]\`` }, starter: `function pageOf(list, page, size) {
  
}`, solution: `function pageOf(list, page, size) {
  return list.slice((page - 1) * size, page * size);
}`, test: `return jsx({"f":"pageOf","args":["['a', 'b', 'c', 'd', 'e'], 2, 2","['a', 'b', 'c'], 2, 2","[1], 5, 10"]},["[\\"c\\", \\"d\\"]","[\\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`chunksOf\`. It cuts the list into pieces of \`size\` elements; the last one may be shorter.

- \`chunksOf([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 4], [5]]\`
- \`chunksOf([], 3)\` → \`[]\``, hi: `Function \`chunksOf\` likho. List ko \`size\` ke tukdon mein; aakhri chhota ho sakta hai.

- \`chunksOf([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 4], [5]]\`
- \`chunksOf([], 3)\` → \`[]\`` }, starter: `function chunksOf(list, size) {
  
}`, solution: `function chunksOf(list, size) {
  const result = [];
  for (let i = 0; i < list.length; i += size)
    result.push(list.slice(i, i + size));
  return result;
}`, test: 'return jsx({"f":"chunksOf","args":["[1, 2, 3, 4, 5], 2","[], 3","[1, 2], 5"]},["[[1, 2], [3, 4], [5]]","[]","[[1, 2]]"]);' } },
    { exercise: { task: { en: '`addItem(cart, item)` changes the old cart. Repair it so that a new list is given back and the old one stays as it is.', hi: '`addItem(cart, item)` purana cart badal deta hai. Theek karo: nayi list wapas de, purani waisi rahe.' }, starter: `function addItem(cart, item) {
  cart.push(item);
  return cart;
}`, solution: `function addItem(cart, item) {
  return [...cart, item];
}`, test: `return jsx({"do":[["x","addItem(['pen'], 'book')"],["x","(() => { const old = ['pen']; addItem(old, 'book'); return old; })()","The old cart must not change","Purana cart badalna nahi chahiye"]]},["[\\"pen\\", \\"book\\"]","[\\"pen\\"]"]);` } },
    { quiz: [{ q: { en: '`const b = [...a]` with `a = [[1], [2]]`. Then `b[0].push(9)`. What is `a[0]`?', hi: '`const b = [...a]`, `a = [[1], [2]]`. Phir `b[0].push(9)`. `a[0]` kya hai?' }, options: ['`[1]`', '`[1, 9]`'], answer: 1, why: { en: 'The spread copies only the outer list. The inner lists are shared.', hi: 'Spread sirf bahar ki list copy karta hai. Andar ki lists shared.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = [1];
const b = a,
  c = [...a];
a.push(2);
console.log(b.length, c.length);`, out: true, answer: '2 1', why: { en: '`b` is only a second name, `c` is a copy.', hi: '`b` sirf doosra naam, `c` copy.' } }] },
  ],
};
