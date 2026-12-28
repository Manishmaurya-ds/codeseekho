export default {
  id: 'js-ft-9',
  title: { en: 'Test 9: algorithms', hi: 'Test 9: algorithms' },
  blocks: [
    { exercise: { task: { en: `Write the function \`findByHalving\`. The place of \`x\` in a sorted list by halving, or -1.

- \`findByHalving([1, 3, 5, 7, 9], 7)\` → \`3\`
- \`findByHalving([1, 3], 2)\` → \`-1\``, hi: `Function \`findByHalving\` likho. Sorted list mein \`x\` ki jagah halving se, ya -1.

- \`findByHalving([1, 3, 5, 7, 9], 7)\` → \`3\`
- \`findByHalving([1, 3], 2)\` → \`-1\`` }, starter: `function findByHalving(l, x) {
  
}`, solution: `function findByHalving(l, x) {
  let a = 0;
  let b = l.length - 1;
  while (a <= b) {
    const m = (a + b) >> 1;
    if (l[m] === x) return m;
    if (l[m] < x) a = m + 1;
    else b = m - 1;
  }
  return -1;
}`, test: 'return jsx({"f":"findByHalving","args":["[1, 3, 5, 7, 9], 7","[1, 3], 2","[], 1"],"src":[["!/indexOf|findIndex/","By halving","Halving se"]]},["3","-1","-1"]);' } },
    { exercise: { task: { en: `Write the function \`nestedRight\`. Are \`()[]{}\` nested correctly? Other signs do not matter.

- \`nestedRight('f(a[1], {b})')\` → \`true\`
- \`nestedRight('(]')\` → \`false\``, hi: `Function \`nestedRight\` likho. Kya \`()[]{}\` sahi nested? Baaki signs matter nahi.

- \`nestedRight('f(a[1], {b})')\` → \`true\`
- \`nestedRight('(]')\` → \`false\`` }, starter: `function nestedRight(t) {
  
}`, solution: `function nestedRight(t) {
  const s = [];
  const pair = { ')': '(', ']': '[', '}': '{' };
  for (const c of t) {
    if ('([{'.includes(c)) s.push(c);
    else if (pair[c] && s.pop() !== pair[c]) return false;
  }
  return !s.length;
}`, test: `return jsx({"f":"nestedRight","args":["'f(a[1], {b})'","'(]'","'(('"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`twoSumSorted\`. Sorted list: the two values with the sum \`goal\`, with two pointers, or null.

- \`twoSumSorted([1, 2, 4, 7, 11], 9)\` → \`[2, 7]\`
- \`twoSumSorted([1, 2], 9)\` → \`null\``, hi: `Function \`twoSumSorted\` likho. Sorted list: \`goal\` jod wali do values, do pointers se, ya null.

- \`twoSumSorted([1, 2, 4, 7, 11], 9)\` → \`[2, 7]\`
- \`twoSumSorted([1, 2], 9)\` → \`null\`` }, starter: `function twoSumSorted(l, goal) {
  
}`, solution: `function twoSumSorted(l, goal) {
  let a = 0;
  let b = l.length - 1;
  while (a < b) {
    const s = l[a] + l[b];
    if (s === goal) return [l[a], l[b]];
    if (s < goal) a++;
    else b--;
  }
  return null;
}`, test: 'return jsx({"f":"twoSumSorted","args":["[1, 2, 4, 7, 11], 9","[1, 2], 9"]},["[2, 7]","null"]);' } },
    { exercise: { task: { en: `Write the function \`windowMax\`. The biggest sum of \`k\` neighbours in one pass.

- \`windowMax([1, 4, 2, 10, 2, 3], 3)\` → \`16\`
- \`windowMax([5], 1)\` → \`5\``, hi: `Function \`windowMax\` likho. \`k\` padosiyon ka sabse bada jod, ek pass mein.

- \`windowMax([1, 4, 2, 10, 2, 3], 3)\` → \`16\`
- \`windowMax([5], 1)\` → \`5\`` }, starter: `function windowMax(l, k) {
  
}`, solution: `function windowMax(l, k) {
  let s = l.slice(0, k).reduce((a, b) => a + b, 0);
  let best = s;
  for (let i = k; i < l.length; i++) {
    s += l[i] - l[i - k];
    best = Math.max(best, s);
  }
  return best;
}`, test: 'return jsx({"f":"windowMax","args":["[1, 4, 2, 10, 2, 3], 3","[5], 1"]},["16","5"]);' } },
    { exercise: { task: { en: `Write the function \`sortByHand\`. Sort by hand (no \`sort\`): numbers ascending.

- \`sortByHand([3, 1, 2, 3])\` → \`[1, 2, 3, 3]\`
- \`sortByHand([])\` → \`[]\``, hi: `Function \`sortByHand\` likho. Haath se sort (bina \`sort\`): numbers badhte.

- \`sortByHand([3, 1, 2, 3])\` → \`[1, 2, 3, 3]\`
- \`sortByHand([])\` → \`[]\`` }, starter: `function sortByHand(l) {
  
}`, solution: `function sortByHand(l) {
  if (l.length < 2) return [...l];
  const [p, ...rest] = l;
  return [
    ...sortByHand(rest.filter((x) => x < p)),
    p,
    ...sortByHand(rest.filter((x) => x >= p)),
  ];
}`, test: 'return jsx({"f":"sortByHand","args":["[3, 1, 2, 3]","[]"],"src":[["!/\\\\.sort\\\\(|toSorted/","Without `sort`","Bina `sort`"]]},["[1, 2, 3, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`coinsNeeded\`. The fewest coins for \`amount\`, or -1.

- \`coinsNeeded([1, 3, 4], 6)\` → \`2\`
- \`coinsNeeded([5], 3)\` → \`-1\``, hi: `Function \`coinsNeeded\` likho. \`amount\` ke liye kam se kam coins, ya -1.

- \`coinsNeeded([1, 3, 4], 6)\` → \`2\`
- \`coinsNeeded([5], 3)\` → \`-1\`` }, starter: `function coinsNeeded(coins, amount) {
  
}`, solution: `function coinsNeeded(coins, amount) {
  const best = [0];
  for (let a = 1; a <= amount; a++)
    best[a] = Math.min(
      ...coins.map((c) => (c <= a ? best[a - c] + 1 : Infinity)),
      Infinity,
    );
  return best[amount] === Infinity ? -1 : best[amount];
}`, test: 'return jsx({"f":"coinsNeeded","args":["[1, 3, 4], 6","[5], 3","[2], 0"]},["2","-1","0"]);' } },
    { exercise: { task: { en: `Write the function \`stairWays\`. In how many ways can you climb \`n\` stairs with steps of 1, 2 or 3?

- \`stairWays(4)\` → \`7\`
- \`stairWays(1)\` → \`1\``, hi: `Function \`stairWays\` likho. \`n\` seedhiyan 1, 2 ya 3 ke kadam se kitne tareekon se?

- \`stairWays(4)\` → \`7\`
- \`stairWays(1)\` → \`1\`` }, starter: `function stairWays(n) {
  
}`, solution: `function stairWays(n) {
  let [a, b, c] = [0, 0, 1];
  for (let i = 0; i < n; i++) [a, b, c] = [b, c, a + b + c];
  return c;
}`, test: 'return jsx({"f":"stairWays","args":["4","1","10"]},["7","1","274"]);' } },
    { exercise: { task: { en: `Write the function \`islandSize\`. The size of the biggest island (\`#\`) in a map of lines; neighbours in four directions.

- \`islandSize(['##.', '.#.', '#.#'])\` → \`3\`
- \`islandSize(['..'])\` → \`0\``, hi: `Function \`islandSize\` likho. Lines ke map mein sabse bade island (\`#\`) ka size; chaar directions.

- \`islandSize(['##.', '.#.', '#.#'])\` → \`3\`
- \`islandSize(['..'])\` → \`0\`` }, starter: `function islandSize(map) {
  
}`, solution: `function islandSize(map) {
  const g = map.map((r) => [...r]);
  const size = (y, x) => {
    if (g[y]?.[x] !== '#') return 0;
    g[y][x] = '.';
    return (
      1 + size(y + 1, x) + size(y - 1, x) + size(y, x + 1) + size(y, x - 1)
    );
  };
  let best = 0;
  g.forEach((r, y) =>
    r.forEach((_, x) => {
      best = Math.max(best, size(y, x));
    }),
  );
  return best;
}`, test: `return jsx({"f":"islandSize","args":["['##.', '.#.', '#.#']","['..']"]},["3","0"]);` } },
    { exercise: { task: { en: `Write the function \`fewestSteps\`. Breadth-first search: the fewest flights from \`a\` to \`b\` in \`{ Goa: ['Pune'], … }\` (one-way), or -1.

- \`fewestSteps({ A: ['B', 'C'], B: ['D'], C: ['D'], D: [] }, 'A', 'D')\` → \`2\`
- \`fewestSteps({ A: [], B: ['A'] }, 'A', 'B')\` → \`-1\``, hi: `Function \`fewestSteps\` likho. Breadth-first search: \`{ Goa: ['Pune'], … }\` (one-way) mein \`a\` se \`b\` kam se kam flights, ya -1.

- \`fewestSteps({ A: ['B', 'C'], B: ['D'], C: ['D'], D: [] }, 'A', 'D')\` → \`2\`
- \`fewestSteps({ A: [], B: ['A'] }, 'A', 'B')\` → \`-1\`` }, starter: `function fewestSteps(map, a, b) {
  
}`, solution: `function fewestSteps(map, a, b) {
  const seen = new Set([a]);
  let row = [a];
  for (let n = 0; row.length; n++) {
    if (row.includes(b)) return n;
    const next = [];
    for (const x of row)
      for (const y of map[x] ?? [])
        if (!seen.has(y)) {
          seen.add(y);
          next.push(y);
        }
    row = next;
  }
  return -1;
}`, test: `return jsx({"f":"fewestSteps","args":["{ A: ['B', 'C'], B: ['D'], C: ['D'], D: [] }, 'A', 'D'","{ A: [], B: ['A'] }, 'A', 'B'","{ A: [] }, 'A', 'A'"]},["2","-1","0"]);` } },
    { exercise: { task: { en: `Write the function \`coursesPossible\`. Can all courses be finished, if \`[course, needs]\` pairs say what comes first (no circle)?

- \`coursesPossible(3, [[1, 0], [2, 1]])\` → \`true\`
- \`coursesPossible(2, [[0, 1], [1, 0]])\` → \`false\``, hi: `Function \`coursesPossible\` likho. Kya saare courses ho sakte hain, agar \`[course, needs]\` pairs pehle kya batayein (chakkar nahi)?

- \`coursesPossible(3, [[1, 0], [2, 1]])\` → \`true\`
- \`coursesPossible(2, [[0, 1], [1, 0]])\` → \`false\`` }, starter: `function coursesPossible(n, pairs) {
  
}`, solution: `function coursesPossible(n, pairs) {
  const needs = Array(n).fill(0);
  for (const [c] of pairs) needs[c]++;
  const free = needs.flatMap((x, i) => (x ? [] : [i]));
  for (let i = 0; i < free.length; i++)
    for (const [c, before] of pairs)
      if (before === free[i] && --needs[c] === 0) free.push(c);
  return free.length === n;
}`, test: 'return jsx({"f":"coursesPossible","args":["3, [[1, 0], [2, 1]]","2, [[0, 1], [1, 0]]"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`longestCommon\`. The length of the longest letter sequence (gaps allowed) that both texts have in common.

- \`longestCommon('abcde', 'ace')\` → \`3\`
- \`longestCommon('abc', 'xyz')\` → \`0\``, hi: `Function \`longestCommon\` likho. Dono texts mein common sabse lambi letter sequence (gap chalega) ki length.

- \`longestCommon('abcde', 'ace')\` → \`3\`
- \`longestCommon('abc', 'xyz')\` → \`0\`` }, starter: `function longestCommon(a, b) {
  
}`, solution: `function longestCommon(a, b) {
  let row = Array(b.length + 1).fill(0);
  for (const c of a) {
    const next = [0];
    for (let i = 0; i < b.length; i++)
      next.push(c === b[i] ? row[i] + 1 : Math.max(row[i + 1], next[i]));
    row = next;
  }
  return row.at(-1);
}`, test: `return jsx({"f":"longestCommon","args":["'abcde', 'ace'","'abc', 'xyz'"]},["3","0"]);` } },
    { exercise: { task: { en: `Write the function \`levelsOfTree\`. The values of a tree \`{ v, l, r }\` level by level.

- \`levelsOfTree({ v: 1, l: { v: 2 }, r: { v: 3, l: { v: 4 } } })\` → \`[[1], [2, 3], [4]]\`
- \`levelsOfTree(null)\` → \`[]\``, hi: `Function \`levelsOfTree\` likho. Tree \`{ v, l, r }\` ki values level by level.

- \`levelsOfTree({ v: 1, l: { v: 2 }, r: { v: 3, l: { v: 4 } } })\` → \`[[1], [2, 3], [4]]\`
- \`levelsOfTree(null)\` → \`[]\`` }, starter: `function levelsOfTree(t) {
  
}`, solution: `function levelsOfTree(t) {
  const out = [];
  let row = t ? [t] : [];
  while (row.length) {
    out.push(row.map((n) => n.v));
    row = row.flatMap((n) => [n.l, n.r].filter(Boolean));
  }
  return out;
}`, test: 'return jsx({"f":"levelsOfTree","args":["{ v: 1, l: { v: 2 }, r: { v: 3, l: { v: 4 } } }","null"]},["[[1], [2, 3], [4]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`parenAll\`. All correct arrangements of \`n\` pairs of brackets, sorted.

- \`parenAll(2)\` → \`["(())", "()()"]\`
- \`parenAll(3)\` → \`["((()))", "(()())", "(())()", "()(())", "()()()"]\``, hi: `Function \`parenAll\` likho. \`n\` bracket pairs ke saare sahi arrangement, sorted.

- \`parenAll(2)\` → \`["(())", "()()"]\`
- \`parenAll(3)\` → \`["((()))", "(()())", "(())()", "()(())", "()()()"]\`` }, starter: `function parenAll(n) {
  
}`, solution: `function parenAll(n) {
  const out = [];
  const go = (t, open, close) => {
    if (t.length === 2 * n) {
      out.push(t);
      return;
    }
    if (open < n) go(\`\${t}(\`, open + 1, close);
    if (close < open) go(\`\${t})\`, open, close + 1);
  };
  go('', 0, 0);
  return out.sort();
}`, test: 'return jsx({"f":"parenAll","args":["2","3","0"]},["[\\"(())\\", \\"()()\\"]","[\\"((()))\\", \\"(()())\\", \\"(())()\\", \\"()(())\\", \\"()()()\\"]","[\\"\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`nextGreater\`. For each number the next bigger one to its right, or -1; in one pass with a stack.

- \`nextGreater([2, 1, 5, 3])\` → \`[5, 5, -1, -1]\`
- \`nextGreater([])\` → \`[]\``, hi: `Function \`nextGreater\` likho. Har number ke right mein agla bada, ya -1; stack se ek pass.

- \`nextGreater([2, 1, 5, 3])\` → \`[5, 5, -1, -1]\`
- \`nextGreater([])\` → \`[]\`` }, starter: `function nextGreater(l) {
  
}`, solution: `function nextGreater(l) {
  const out = l.map(() => -1);
  const open = [];
  l.forEach((x, i) => {
    while (open.length && l[open.at(-1)] < x) out[open.pop()] = x;
    open.push(i);
  });
  return out;
}`, test: 'return jsx({"f":"nextGreater","args":["[2, 1, 5, 3]","[]"]},["[5, 5, -1, -1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`medianTwo\`. The median of two sorted lists together.

- \`medianTwo([1, 3], [2])\` → \`2\`
- \`medianTwo([1, 2], [3, 4])\` → \`2.5\``, hi: `Function \`medianTwo\` likho. Do sorted lists ka saath mein median.

- \`medianTwo([1, 3], [2])\` → \`2\`
- \`medianTwo([1, 2], [3, 4])\` → \`2.5\`` }, starter: `function medianTwo(a, b) {
  
}`, solution: `function medianTwo(a, b) {
  const all = [];
  let i = 0;
  let k = 0;
  while (i < a.length || k < b.length)
    all.push(k >= b.length || a[i] <= b[k] ? a[i++] : b[k++]);
  const m = all.length >> 1;
  return all.length % 2 ? all[m] : (all[m - 1] + all[m]) / 2;
}`, test: 'return jsx({"f":"medianTwo","args":["[1, 3], [2]","[1, 2], [3, 4]"]},["2","2.5"]);' } },
  ],
};
