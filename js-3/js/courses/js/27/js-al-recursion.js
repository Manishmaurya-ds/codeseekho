export default {
  id: 'js-al-recursion',
  title: { en: 'Recursion and backtracking', hi: 'Recursion aur backtracking' },
  blocks: [
    { en: `A function that calls itself needs two things: an **end** (the simplest case) and a **smaller step**.

**Backtracking** tries out everything in an orderly way: choose → go on → take the choice back. This is how you solve sudokus, find all ways and all combinations.

\`\`\`
function go(chosen) {
  if (done(chosen)) { out.push([...chosen]); return; }
  for (const x of possible(chosen)) {
    chosen.push(x);      // choose
    go(chosen);          // go on
    chosen.pop();        // take back
  }
}
\`\`\``, hi: `Khud ko bulane wale function ko do cheezein chahiye: **ant** (sabse simple case) aur **chhota step**.

**Backtracking** sab kuch tarteeb se aazmata hai: chuno → aage → chunav wapas. Sudoku, saare raaste, saare combinations aise nikalte hain.

\`\`\`
function go(chosen) {
  if (done(chosen)) { out.push([...chosen]); return; }
  for (const x of possible(chosen)) {
    chosen.push(x);      // choose
    go(chosen);          // go on
    chosen.pop();        // take back
  }
}
\`\`\`` },
    { exercise: { task: { en: `Write the function \`permutations\`. All orders of the entries (all are different), in the order in which they are found when you always choose from the left.

- \`permutations([1, 2, 3])\` → \`[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]\`
- \`permutations(['a'])\` → \`[["a"]]\``, hi: `Function \`permutations\` likho. Entries ke saare orders (sab alag), hamesha baayein se chunne par jo order aaye.

- \`permutations([1, 2, 3])\` → \`[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]\`
- \`permutations(['a'])\` → \`[["a"]]\`` }, starter: `function permutations(list) {
  
}`, solution: `function permutations(list) {
  return list.length
    ? list.flatMap((x, i) =>
        permutations([...list.slice(0, i), ...list.slice(i + 1)]).map(
          (p) => [x, ...p],
        ),
      )
    : [[]];
}`, test: `return jsx({"f":"permutations","args":["[1, 2, 3]","['a']","[]"]},["[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]","[[\\"a\\"]]","[[]]"]);` } },
    { exercise: { task: { en: `Write the function \`subsets\`. All parts of the list, from \`[]\` on: for each entry first all without it, then all with it.

- \`subsets([1, 2])\` → \`[[], [1], [2], [1, 2]]\`
- \`subsets([])\` → \`[[]]\``, hi: `Function \`subsets\` likho. List ke saare hisse, \`[]\` se: har entry ke liye pehle bina, phir uske saath.

- \`subsets([1, 2])\` → \`[[], [1], [2], [1, 2]]\`
- \`subsets([])\` → \`[[]]\`` }, starter: `function subsets(list) {
  
}`, solution: `function subsets(list) {
  return list.reduce(
    (all, x) => [...all, ...all.map((s) => [...s, x])],
    [[]],
  );
}`, test: 'return jsx({"f":"subsets","args":["[1, 2]","[]","[1, 2, 3]"]},["[[], [1], [2], [1, 2]]","[[]]","[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]"]);' } },
    { exercise: { task: { en: `Write the function \`combinations\`. All selections of \`k\` entries, order as in the list.

- \`combinations([1, 2, 3, 4], 2)\` → \`[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]\`
- \`combinations(['a', 'b'], 1)\` → \`[["a"], ["b"]]\``, hi: `Function \`combinations\` likho. \`k\` entries ke saare chunav, list wale order mein.

- \`combinations([1, 2, 3, 4], 2)\` → \`[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]\`
- \`combinations(['a', 'b'], 1)\` → \`[["a"], ["b"]]\`` }, starter: `function combinations(list, k) {
  
}`, solution: `function combinations(list, k) {
  if (k === 0) return [[]];
  return list.flatMap((x, i) =>
    combinations(list.slice(i + 1), k - 1).map((c) => [x, ...c]),
  );
}`, test: `return jsx({"f":"combinations","args":["[1, 2, 3, 4], 2","['a', 'b'], 1","[1], 2"]},["[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]","[[\\"a\\"], [\\"b\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sumWays\`. All selections of the numbers (each as often as you like) with this sum; numbers ascending.

- \`sumWays([2, 3, 5], 8)\` → \`[[2, 2, 2, 2], [2, 3, 3], [3, 5]]\`
- \`sumWays([4], 5)\` → \`[]\``, hi: `Function \`sumWays\` likho. Numbers (jitni baar chaho) se is sum ke saare chunav; numbers badhte.

- \`sumWays([2, 3, 5], 8)\` → \`[[2, 2, 2, 2], [2, 3, 3], [3, 5]]\`
- \`sumWays([4], 5)\` → \`[]\`` }, starter: `function sumWays(numbers, sum) {
  
}`, solution: `function sumWays(numbers, sum) {
  const out = [];
  const go = (i, left, chosen) => {
    if (left === 0) {
      out.push(chosen);
      return;
    }
    for (let j = i; j < numbers.length; j++)
      if (numbers[j] <= left)
        go(j, left - numbers[j], [...chosen, numbers[j]]);
  };
  go(0, sum, []);
  return out;
}`, test: 'return jsx({"f":"sumWays","args":["[2, 3, 5], 8","[4], 5"]},["[[2, 2, 2, 2], [2, 3, 3], [3, 5]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`bracketWays\`. All correct arrangements of \`n\` pairs of round brackets, \`(\` before \`)\` in the order.

- \`bracketWays(1)\` → \`["()"]\`
- \`bracketWays(3)\` → \`["((()))", "(()())", "(())()", "()(())", "()()()"]\``, hi: `Function \`bracketWays\` likho. \`n\` pairs round brackets ke saare sahi arrangements, order mein \`(\` pehle.

- \`bracketWays(1)\` → \`["()"]\`
- \`bracketWays(3)\` → \`["((()))", "(()())", "(())()", "()(())", "()()()"]\`` }, starter: `function bracketWays(n) {
  
}`, solution: `function bracketWays(n) {
  const out = [];
  const go = (s, open, close) => {
    if (s.length === 2 * n) {
      out.push(s);
      return;
    }
    if (open < n) go(\`\${s}(\`, open + 1, close);
    if (close < open) go(\`\${s})\`, open, close + 1);
  };
  go('', 0, 0);
  return out;
}`, test: 'return jsx({"f":"bracketWays","args":["1","3"]},["[\\"()\\"]","[\\"((()))\\", \\"(()())\\", \\"(())()\\", \\"()(())\\", \\"()()()\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`queens\`. In how many ways can \`n\` queens stand on an n × n board without attacking each other?

- \`queens(1)\` → \`1\`
- \`queens(4)\` → \`2\``, hi: `Function \`queens\` likho. \`n\` queens n × n board par bina hamle ke kitne tareekon se?

- \`queens(1)\` → \`1\`
- \`queens(4)\` → \`2\`` }, starter: `function queens(n) {
  
}`, solution: `function queens(n) {
  const go = (row, cols, a, b) => {
    if (row === n) return 1;
    let sum = 0;
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || a.has(row + c) || b.has(row - c)) continue;
      sum += go(
        row + 1,
        new Set(cols).add(c),
        new Set(a).add(row + c),
        new Set(b).add(row - c),
      );
    }
    return sum;
  };
  return go(0, new Set(), new Set(), new Set());
}`, test: 'return jsx({"f":"queens","args":["1","4","6","3"]},["1","2","4","0"]);' } },
    { exercise: { task: { en: `Write the function \`hanoi\`. Towers of Hanoi: all moves \`'A>C'\` for \`n\` discs from A to C with B as help.

- \`hanoi(1)\` → \`["A>C"]\`
- \`hanoi(2)\` → \`["A>B", "A>C", "B>C"]\``, hi: `Function \`hanoi\` likho. Tower of Hanoi: \`n\` discs A se C, B madad: saare moves \`'A>C'\`.

- \`hanoi(1)\` → \`["A>C"]\`
- \`hanoi(2)\` → \`["A>B", "A>C", "B>C"]\`` }, starter: `function hanoi(n, from = 'A', to = 'C', help = 'B') {
  
}`, solution: `function hanoi(n, from = 'A', to = 'C', help = 'B') {
  return n === 0
    ? []
    : [
        ...hanoi(n - 1, from, help, to),
        \`\${from}>\${to}\`,
        ...hanoi(n - 1, help, to, from),
      ];
}`, test: 'return jsx({"f":"hanoi","args":["1","2","3"]},["[\\"A>C\\"]","[\\"A>B\\", \\"A>C\\", \\"B>C\\"]","[\\"A>C\\", \\"A>B\\", \\"C>B\\", \\"A>C\\", \\"B>A\\", \\"B>C\\", \\"A>C\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`wordInGrid\`. Is the word in the grid, going up, down, left, right, each field used only once?

- \`wordInGrid(['CAT', 'XRS', 'YEE'], 'CARS')\` → \`true\`
- \`wordInGrid(['CAT', 'XRS', 'YEE'], 'CATC')\` → \`false\``, hi: `Function \`wordInGrid\` likho. Kya word grid mein hai, upar-neeche-baayein-daayein, har field ek baar?

- \`wordInGrid(['CAT', 'XRS', 'YEE'], 'CARS')\` → \`true\`
- \`wordInGrid(['CAT', 'XRS', 'YEE'], 'CATC')\` → \`false\`` }, starter: `function wordInGrid(grid, word) {
  
}`, solution: `function wordInGrid(grid, word) {
  const go = (y, x, i, used) => {
    if (grid[y]?.[x] !== word[i] || used.has(\`\${y},\${x}\`)) return false;
    if (i === word.length - 1) return true;
    const u = new Set(used).add(\`\${y},\${x}\`);
    return [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ].some(([dy, dx]) => go(y + dy, x + dx, i + 1, u));
  };
  return grid.some((row, y) =>
    [...row].some((_, x) => go(y, x, 0, new Set())),
  );
}`, test: `return jsx({"f":"wordInGrid","args":["['CAT', 'XRS', 'YEE'], 'CARS'","['CAT', 'XRS', 'YEE'], 'CATC'","['AB'], 'BA'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`solveSudoku\`. Solve a 4 × 4 sudoku (0 = empty; each row, column and 2 × 2 box holds 1 to 4). Give the finished grid.

- \`solveSudoku([[1, 2, 0, 4], [0, 4, 1, 0], [0, 1, 4, 0], [4, 0, 0, 1]])\` → \`[[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]]\`
- \`solveSudoku([[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]])\` → \`[[4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [1, 2, 3, 4]]\``, hi: `Function \`solveSudoku\` likho. 4 × 4 sudoku hal karo (0 = khaali; har row, column, 2 × 2 box mein 1 se 4). Poora grid do.

- \`solveSudoku([[1, 2, 0, 4], [0, 4, 1, 0], [0, 1, 4, 0], [4, 0, 0, 1]])\` → \`[[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]]\`
- \`solveSudoku([[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]])\` → \`[[4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [1, 2, 3, 4]]\`` }, starter: `function solveSudoku(grid) {
  
}`, solution: `function solveSudoku(grid) {
  const g = grid.map((r) => [...r]);
  const fits = (y, x, n) => {
    for (let i = 0; i < 4; i++)
      if (
        g[y][i] === n ||
        g[i][x] === n ||
        g[(y & 2) + (i >> 1)][(x & 2) + (i & 1)] === n
      )
        return false;
    return true;
  };
  const go = (k) => {
    if (k === 16) return true;
    const y = k >> 2;
    const x = k & 3;
    if (g[y][x]) return go(k + 1);
    for (let n = 1; n <= 4; n++) {
      if (!fits(y, x, n)) continue;
      g[y][x] = n;
      if (go(k + 1)) return true;
      g[y][x] = 0;
    }
    return false;
  };
  go(0);
  return g;
}`, test: 'return jsx({"f":"solveSudoku","args":["[[1, 2, 0, 4], [0, 4, 1, 0], [0, 1, 4, 0], [4, 0, 0, 1]]","[[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]]"]},["[[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]]","[[4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [1, 2, 3, 4]]"]);' } },
    { exercise: { task: { en: `Write the function \`floodFill\`. Like the paint bucket: from field \`[y, x]\` all connected fields of the same colour get the new colour. Give a new grid.

- \`floodFill([[1, 1, 0], [1, 0, 0]], [0, 0], 5)\` → \`[[5, 5, 0], [5, 0, 0]]\`
- \`floodFill([[2]], [0, 0], 2)\` → \`[[2]]\``, hi: `Function \`floodFill\` likho. Paint bucket jaisa: \`[y, x]\` se jude same rang ke saare fields naya rang. Naya grid do.

- \`floodFill([[1, 1, 0], [1, 0, 0]], [0, 0], 5)\` → \`[[5, 5, 0], [5, 0, 0]]\`
- \`floodFill([[2]], [0, 0], 2)\` → \`[[2]]\`` }, starter: `function floodFill(grid, [y, x], color) {
  
}`, solution: `function floodFill(grid, [y, x], color) {
  const g = grid.map((r) => [...r]);
  const old = g[y][x];
  if (old === color) return g;
  const go = (a, b) => {
    if (g[a]?.[b] !== old) return;
    g[a][b] = color;
    go(a + 1, b);
    go(a - 1, b);
    go(a, b + 1);
    go(a, b - 1);
  };
  go(y, x);
  return g;
}`, test: 'return jsx({"f":"floodFill","args":["[[1, 1, 0], [1, 0, 0]], [0, 0], 5","[[2]], [0, 0], 2"]},["[[5, 5, 0], [5, 0, 0]]","[[2]]"]);' } },
  ],
};
