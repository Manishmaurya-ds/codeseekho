export default {
  id: 'js-ft-3',
  title: { en: 'Test 3: arrays', hi: 'Test 3: arrays' },
  blocks: [
    { exercise: { task: { en: `Write the function \`onlyBig\`. All numbers over the average.

- \`onlyBig([1, 2, 9])\` → \`[9]\`
- \`onlyBig([5, 5])\` → \`[]\``, hi: `Function \`onlyBig\` likho. Average se bade saare numbers.

- \`onlyBig([1, 2, 9])\` → \`[9]\`
- \`onlyBig([5, 5])\` → \`[]\`` }, starter: `function onlyBig(l) {
  
}`, solution: `function onlyBig(l) {
  const m = l.reduce((a, b) => a + b, 0) / l.length;
  return l.filter((x) => x > m);
}`, test: 'return jsx({"f":"onlyBig","args":["[1, 2, 9]","[5, 5]"]},["[9]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`eachTwice\`. Each element twice in a row: \`[1, 2]\` → \`[1, 1, 2, 2]\`.

- \`eachTwice([1, 2])\` → \`[1, 1, 2, 2]\`
- \`eachTwice([])\` → \`[]\``, hi: `Function \`eachTwice\` likho. Har element lagataar do baar: \`[1, 2]\` → \`[1, 1, 2, 2]\`.

- \`eachTwice([1, 2])\` → \`[1, 1, 2, 2]\`
- \`eachTwice([])\` → \`[]\`` }, starter: `function eachTwice(l) {
  
}`, solution: `function eachTwice(l) {
  return l.flatMap((x) => [x, x]);
}`, test: 'return jsx({"f":"eachTwice","args":["[1, 2]","[]"]},["[1, 1, 2, 2]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`secondLargest\`. The second largest **different** number, or null.

- \`secondLargest([5, 9, 9, 2])\` → \`5\`
- \`secondLargest([3, 3])\` → \`null\``, hi: `Function \`secondLargest\` likho. Doosra sabse bada **alag** number, ya null.

- \`secondLargest([5, 9, 9, 2])\` → \`5\`
- \`secondLargest([3, 3])\` → \`null\`` }, starter: `function secondLargest(l) {
  
}`, solution: `function secondLargest(l) {
  return [...new Set(l)].sort((a, b) => b - a)[1] ?? null;
}`, test: 'return jsx({"f":"secondLargest","args":["[5, 9, 9, 2]","[3, 3]"]},["5","null"]);' } },
    { exercise: { task: { en: `Write the function \`rotatedRight\`. Move everything \`k\` places to the right; what falls out comes in front.

- \`rotatedRight([1, 2, 3, 4], 1)\` → \`[4, 1, 2, 3]\`
- \`rotatedRight([1, 2, 3], 4)\` → \`[3, 1, 2]\``, hi: `Function \`rotatedRight\` likho. Sab \`k\` jagah right; jo gire woh aage.

- \`rotatedRight([1, 2, 3, 4], 1)\` → \`[4, 1, 2, 3]\`
- \`rotatedRight([1, 2, 3], 4)\` → \`[3, 1, 2]\`` }, starter: `function rotatedRight(l, k) {
  
}`, solution: `function rotatedRight(l, k) {
  const n = k % l.length;
  return [...l.slice(l.length - n), ...l.slice(0, l.length - n)];
}`, test: 'return jsx({"f":"rotatedRight","args":["[1, 2, 3, 4], 1","[1, 2, 3], 4"]},["[4, 1, 2, 3]","[3, 1, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`pairSum\`. All pairs of places \`[i, j]\` (i < j) with the sum \`goal\`.

- \`pairSum([1, 3, 2, 2], 4)\` → \`[[0, 1], [2, 3]]\`
- \`pairSum([1], 1)\` → \`[]\``, hi: `Function \`pairSum\` likho. Saare jagah pairs \`[i, j]\` (i < j) jinka jod \`goal\`.

- \`pairSum([1, 3, 2, 2], 4)\` → \`[[0, 1], [2, 3]]\`
- \`pairSum([1], 1)\` → \`[]\`` }, starter: `function pairSum(l, goal) {
  
}`, solution: `function pairSum(l, goal) {
  return l.flatMap((a, i) =>
    l.flatMap((b, j) => (j > i && a + b === goal ? [[i, j]] : [])),
  );
}`, test: 'return jsx({"f":"pairSum","args":["[1, 3, 2, 2], 4","[1], 1"]},["[[0, 1], [2, 3]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`adultNames\`. People \`{ name, age }\`: names of adults, alphabetically.

- \`adultNames([{ name: 'Zoya', age: 20 }, { name: 'Amit', age: 30 }, { name: 'Kid', age: 5 }])\` → \`["Amit", "Zoya"]\`
- \`adultNames([])\` → \`[]\``, hi: `Function \`adultNames\` likho. Log \`{ name, age }\`: adults ke naam, alphabetical.

- \`adultNames([{ name: 'Zoya', age: 20 }, { name: 'Amit', age: 30 }, { name: 'Kid', age: 5 }])\` → \`["Amit", "Zoya"]\`
- \`adultNames([])\` → \`[]\`` }, starter: `function adultNames(p) {
  
}`, solution: `function adultNames(p) {
  return p
    .filter((x) => x.age >= 18)
    .map((x) => x.name)
    .sort();
}`, test: `return jsx({"f":"adultNames","args":["[{ name: 'Zoya', age: 20 }, { name: 'Amit', age: 30 }, { name: 'Kid', age: 5 }]","[]"]},["[\\"Amit\\", \\"Zoya\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`piecesOf\`. Cut a list into pieces of \`n\`.

- \`piecesOf([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 4], [5]]\`
- \`piecesOf([], 3)\` → \`[]\``, hi: `Function \`piecesOf\` likho. List ko \`n\` ke tukdon mein.

- \`piecesOf([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 4], [5]]\`
- \`piecesOf([], 3)\` → \`[]\`` }, starter: `function piecesOf(l, n) {
  
}`, solution: `function piecesOf(l, n) {
  const out = [];
  for (let i = 0; i < l.length; i += n) out.push(l.slice(i, i + n));
  return out;
}`, test: 'return jsx({"f":"piecesOf","args":["[1, 2, 3, 4, 5], 2","[], 3"]},["[[1, 2], [3, 4], [5]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`unpaired\`. Every number occurs twice, only one once: which? Without counting (\`^\`).

- \`unpaired([4, 1, 2, 1, 2])\` → \`4\`
- \`unpaired([7])\` → \`7\``, hi: `Function \`unpaired\` likho. Har number do baar, ek hi ek baar: kaunsa? Bina gine (\`^\`).

- \`unpaired([4, 1, 2, 1, 2])\` → \`4\`
- \`unpaired([7])\` → \`7\`` }, starter: `function unpaired(l) {
  
}`, solution: `function unpaired(l) {
  return l.reduce((a, b) => a ^ b, 0);
}`, test: 'return jsx({"f":"unpaired","args":["[4, 1, 2, 1, 2]","[7]"]},["4","7"]);' } },
    { exercise: { task: { en: `Write the function \`peaks\`. Places of all numbers that are bigger than both neighbours.

- \`peaks([1, 5, 2, 8, 3])\` → \`[1, 3]\`
- \`peaks([1, 2, 3])\` → \`[]\``, hi: `Function \`peaks\` likho. Un numbers ki jagah jo dono padosiyon se bade.

- \`peaks([1, 5, 2, 8, 3])\` → \`[1, 3]\`
- \`peaks([1, 2, 3])\` → \`[]\`` }, starter: `function peaks(l) {
  
}`, solution: `function peaks(l) {
  return l.flatMap((x, i) =>
    i > 0 && i < l.length - 1 && x > l[i - 1] && x > l[i + 1] ? [i] : [],
  );
}`, test: 'return jsx({"f":"peaks","args":["[1, 5, 2, 8, 3]","[1, 2, 3]"]},["[1, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`cumulMax\`. For each place the biggest number so far.

- \`cumulMax([3, 1, 4, 1, 5])\` → \`[3, 3, 4, 4, 5]\`
- \`cumulMax([2])\` → \`[2]\``, hi: `Function \`cumulMax\` likho. Har jagah ab tak ka sabse bada number.

- \`cumulMax([3, 1, 4, 1, 5])\` → \`[3, 3, 4, 4, 5]\`
- \`cumulMax([2])\` → \`[2]\`` }, starter: `function cumulMax(l) {
  
}`, solution: `function cumulMax(l) {
  let m = -Infinity;
  return l.map((x) => (m = Math.max(m, x)));
}`, test: 'return jsx({"f":"cumulMax","args":["[3, 1, 4, 1, 5]","[2]"]},["[3, 3, 4, 4, 5]","[2]"]);' } },
    { exercise: { task: { en: `Write the function \`rowsToColumns\`. Rows into columns: \`[[1, 2], [3, 4]]\` → \`[[1, 3], [2, 4]]\`.

- \`rowsToColumns([[1, 2], [3, 4], [5, 6]])\` → \`[[1, 3, 5], [2, 4, 6]]\`
- \`rowsToColumns([[1]])\` → \`[[1]]\``, hi: `Function \`rowsToColumns\` likho. Rows ko columns: \`[[1, 2], [3, 4]]\` → \`[[1, 3], [2, 4]]\`.

- \`rowsToColumns([[1, 2], [3, 4], [5, 6]])\` → \`[[1, 3, 5], [2, 4, 6]]\`
- \`rowsToColumns([[1]])\` → \`[[1]]\`` }, starter: `function rowsToColumns(g) {
  
}`, solution: `function rowsToColumns(g) {
  return g[0].map((_, c) => g.map((r) => r[c]));
}`, test: 'return jsx({"f":"rowsToColumns","args":["[[1, 2], [3, 4], [5, 6]]","[[1]]"]},["[[1, 3, 5], [2, 4, 6]]","[[1]]"]);' } },
    { exercise: { task: { en: `Write the function \`differ\`. Elements that are in exactly one of the two lists, in order, first list first.

- \`differ([1, 2, 3], [2, 4])\` → \`[1, 3, 4]\`
- \`differ([1], [1])\` → \`[]\``, hi: `Function \`differ\` likho. Jo theek ek list mein hain, order mein, pehli list pehle.

- \`differ([1, 2, 3], [2, 4])\` → \`[1, 3, 4]\`
- \`differ([1], [1])\` → \`[]\`` }, starter: `function differ(a, b) {
  
}`, solution: `function differ(a, b) {
  return [
    ...a.filter((x) => !b.includes(x)),
    ...b.filter((x) => !a.includes(x)),
  ];
}`, test: 'return jsx({"f":"differ","args":["[1, 2, 3], [2, 4]","[1], [1]"]},["[1, 3, 4]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`insertSorted\`. Insert a number into a sorted list so that it stays sorted (new list).

- \`insertSorted([1, 3, 5], 4)\` → \`[1, 3, 4, 5]\`
- \`insertSorted([], 1)\` → \`[1]\``, hi: `Function \`insertSorted\` likho. Sorted list mein number aise daalo ki sorted rahe (nayi list).

- \`insertSorted([1, 3, 5], 4)\` → \`[1, 3, 4, 5]\`
- \`insertSorted([], 1)\` → \`[1]\`` }, starter: `function insertSorted(l, x) {
  
}`, solution: `function insertSorted(l, x) {
  const i = l.findIndex((y) => y > x);
  return i < 0 ? [...l, x] : [...l.slice(0, i), x, ...l.slice(i)];
}`, test: 'return jsx({"f":"insertSorted","args":["[1, 3, 5], 4","[], 1","[1, 2], 9"]},["[1, 3, 4, 5]","[1]","[1, 2, 9]"]);' } },
    { exercise: { task: { en: `Write the function \`runsUp\`. The length of the longest stretch that rises all the time.

- \`runsUp([1, 2, 2, 3, 4, 5, 1])\` → \`4\`
- \`runsUp([])\` → \`0\``, hi: `Function \`runsUp\` likho. Lagataar badhne wala sabse lamba hissa: length.

- \`runsUp([1, 2, 2, 3, 4, 5, 1])\` → \`4\`
- \`runsUp([])\` → \`0\`` }, starter: `function runsUp(l) {
  
}`, solution: `function runsUp(l) {
  let best = 0;
  let n = 0;
  l.forEach((x, i) => {
    n = i && x > l[i - 1] ? n + 1 : 1;
    best = Math.max(best, n);
  });
  return best;
}`, test: 'return jsx({"f":"runsUp","args":["[1, 2, 2, 3, 4, 5, 1]","[]"]},["4","0"]);' } },
    { exercise: { task: { en: `Write the function \`shelfOrder\`. Sort books by \`year\`, equal years by \`title\`; only the titles.

- \`shelfOrder([{ title: 'B', year: 2020 }, { title: 'A', year: 2020 }, { title: 'C', year: 1999 }])\` → \`["C", "A", "B"]\`
- \`shelfOrder([])\` → \`[]\``, hi: `Function \`shelfOrder\` likho. Books \`year\` se sort, same year \`title\` se; sirf titles.

- \`shelfOrder([{ title: 'B', year: 2020 }, { title: 'A', year: 2020 }, { title: 'C', year: 1999 }])\` → \`["C", "A", "B"]\`
- \`shelfOrder([])\` → \`[]\`` }, starter: `function shelfOrder(b) {
  
}`, solution: `function shelfOrder(b) {
  return b
    .toSorted((x, y) => x.year - y.year || x.title.localeCompare(y.title))
    .map((x) => x.title);
}`, test: `return jsx({"f":"shelfOrder","args":["[{ title: 'B', year: 2020 }, { title: 'A', year: 2020 }, { title: 'C', year: 1999 }]","[]"]},["[\\"C\\", \\"A\\", \\"B\\"]","[]"]);` } },
  ],
};
