export default {
  id: 'js-pr-sets',
  title: { en: 'Sets, maps and grids', hi: 'Sets, maps aur grids' },
  blocks: [
    { exercise: { task: { en: `Write the function \`allDifferent\`. Are all entries different?

- \`allDifferent([1, 2, 3])\` → \`true\`
- \`allDifferent([1, 2, 1])\` → \`false\``, hi: `Function \`allDifferent\` likho. Kya saari entries alag?

- \`allDifferent([1, 2, 3])\` → \`true\`
- \`allDifferent([1, 2, 1])\` → \`false\`` }, starter: `function allDifferent(list) {
  
}`, solution: `function allDifferent(list) {
  return new Set(list).size === list.length;
}`, test: 'return jsx({"f":"allDifferent","args":["[1, 2, 3]","[1, 2, 1]","[]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`inAll\`. Entries that are in **every** list (order of the first).

- \`inAll([[1, 2, 3], [2, 3, 4], [3, 2]])\` → \`[2, 3]\`
- \`inAll([[1], [2]])\` → \`[]\``, hi: `Function \`inAll\` likho. Entries jo **har** list mein (pehli ka order).

- \`inAll([[1, 2, 3], [2, 3, 4], [3, 2]])\` → \`[2, 3]\`
- \`inAll([[1], [2]])\` → \`[]\`` }, starter: `function inAll(lists) {
  
}`, solution: `function inAll(lists) {
  return lists[0].filter((x) => lists.every((l) => l.includes(x)));
}`, test: 'return jsx({"f":"inAll","args":["[[1, 2, 3], [2, 3, 4], [3, 2]]","[[1], [2]]"]},["[2, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`inExactlyOne\`. Entries that are in exactly one of the two lists.

- \`inExactlyOne([1, 2], [2, 3])\` → \`[1, 3]\`
- \`inExactlyOne([1], [1])\` → \`[]\``, hi: `Function \`inExactlyOne\` likho. Entries jo do lists mein se theek ek mein.

- \`inExactlyOne([1, 2], [2, 3])\` → \`[1, 3]\`
- \`inExactlyOne([1], [1])\` → \`[]\`` }, starter: `function inExactlyOne(a, b) {
  
}`, solution: `function inExactlyOne(a, b) {
  return [
    ...a.filter((x) => !b.includes(x)),
    ...b.filter((x) => !a.includes(x)),
  ];
}`, test: 'return jsx({"f":"inExactlyOne","args":["[1, 2], [2, 3]","[1], [1]"]},["[1, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`isSubset\`. Is each entry of \`a\` also in \`b\`?

- \`isSubset([1, 2], [2, 1, 5])\` → \`true\`
- \`isSubset([1, 9], [1])\` → \`false\``, hi: `Function \`isSubset\` likho. Kya \`a\` ki har entry \`b\` mein?

- \`isSubset([1, 2], [2, 1, 5])\` → \`true\`
- \`isSubset([1, 9], [1])\` → \`false\`` }, starter: `function isSubset(a, b) {
  
}`, solution: `function isSubset(a, b) {
  return a.every((x) => b.includes(x));
}`, test: 'return jsx({"f":"isSubset","args":["[1, 2], [2, 1, 5]","[1, 9], [1]","[], [1]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`jaccard\`. Similarity of two sets of words: common / all, two digits.

- \`jaccard('red tea cup', 'red cup')\` → \`0.67\`
- \`jaccard('a', 'b')\` → \`0\``, hi: `Function \`jaccard\` likho. Words ke do sets ki similarity: common / kul, do digits.

- \`jaccard('red tea cup', 'red cup')\` → \`0.67\`
- \`jaccard('a', 'b')\` → \`0\`` }, starter: `function jaccard(a, b) {
  
}`, solution: `function jaccard(a, b) {
  const x = new Set(a.split(' '));
  const y = new Set(b.split(' '));
  const both = [...x].filter((w) => y.has(w)).length;
  return Math.round((both / new Set([...x, ...y]).size) * 100) / 100;
}`, test: `return jsx({"f":"jaccard","args":["'red tea cup', 'red cup'","'a', 'b'"]},["0.67","0"]);` } },
    { exercise: { task: { en: `Write the function \`firstDuplicate\`. The first entry that has already been there; otherwise null.

- \`firstDuplicate([3, 1, 4, 1, 3])\` → \`1\`
- \`firstDuplicate([1, 2])\` → \`null\``, hi: `Function \`firstDuplicate\` likho. Pehli entry jo pehle aa chuki; warna null.

- \`firstDuplicate([3, 1, 4, 1, 3])\` → \`1\`
- \`firstDuplicate([1, 2])\` → \`null\`` }, starter: `function firstDuplicate(list) {
  
}`, solution: `function firstDuplicate(list) {
  const seen = new Set();
  for (const x of list) {
    if (seen.has(x)) return x;
    seen.add(x);
  }
  return null;
}`, test: 'return jsx({"f":"firstDuplicate","args":["[3, 1, 4, 1, 3]","[1, 2]"]},["1","null"]);' } },
    { exercise: { task: { en: `Write the function \`stockAfter\`. Stock as an object and movements \`['pen', -2]\`: the new stock; never below 0.

- \`stockAfter({ pen: 5 }, [['pen', -2], ['mug', 3], ['pen', -9]])\` → \`{ pen: 0, mug: 3 }\`
- \`stockAfter({}, [])\` → \`{}\``, hi: `Function \`stockAfter\` likho. Stock object aur movements \`['pen', -2]\`: naya stock; 0 se neeche nahi.

- \`stockAfter({ pen: 5 }, [['pen', -2], ['mug', 3], ['pen', -9]])\` → \`{ pen: 0, mug: 3 }\`
- \`stockAfter({}, [])\` → \`{}\`` }, starter: `function stockAfter(stock, moves) {
  
}`, solution: `function stockAfter(stock, moves) {
  return moves.reduce(
    (s, [k, n]) => ({ ...s, [k]: Math.max(0, (s[k] ?? 0) + n) }),
    stock,
  );
}`, test: `return jsx({"f":"stockAfter","args":["{ pen: 5 }, [['pen', -2], ['mug', 3], ['pen', -9]]","{}, []"]},[["{ pen: 0, mug: 3 }","{ mug: 3, pen: 0 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`friendsOf\`. Pairs of friends → object with a sorted list for each person.

- \`friendsOf([['A', 'B'], ['C', 'A']])\` → \`{ A: ["B", "C"], B: ["A"], C: ["A"] }\`
- \`friendsOf([])\` → \`{}\``, hi: `Function \`friendsOf\` likho. Doston ke pairs → har person ki sorted list ka object.

- \`friendsOf([['A', 'B'], ['C', 'A']])\` → \`{ A: ["B", "C"], B: ["A"], C: ["A"] }\`
- \`friendsOf([])\` → \`{}\`` }, starter: `function friendsOf(pairs) {
  
}`, solution: `function friendsOf(pairs) {
  const out = {};
  for (const [a, b] of pairs) {
    (out[a] ??= []).push(b);
    (out[b] ??= []).push(a);
  }
  for (const l of Object.values(out)) l.sort();
  return out;
}`, test: `return jsx({"f":"friendsOf","args":["[['A', 'B'], ['C', 'A']]","[]"]},["{ A: [\\"B\\", \\"C\\"], B: [\\"A\\"], C: [\\"A\\"] }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`suggestions\`. Who is no friend yet but shares the most friends with \`name\`? (friends object; equal: alphabetically; nobody: null)

- \`suggestions({ A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D', 'E'], D: ['B', 'C'], E: ['C'] }, 'A')\` → \`"D"\`
- \`suggestions({ A: [], B: [] }, 'A')\` → \`null\``, hi: `Function \`suggestions\` likho. Kaun abhi dost nahi par \`name\` ke saath sabse zyada common dost? (friends object; barabar: alphabetically; koi nahi: null)

- \`suggestions({ A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D', 'E'], D: ['B', 'C'], E: ['C'] }, 'A')\` → \`"D"\`
- \`suggestions({ A: [], B: [] }, 'A')\` → \`null\`` }, starter: `function suggestions(friends, name) {
  
}`, solution: `function suggestions(friends, name) {
  const count = {};
  for (const f of friends[name])
    for (const x of friends[f])
      if (x !== name && !friends[name].includes(x))
        count[x] = (count[x] ?? 0) + 1;
  return (
    Object.keys(count).sort(
      (a, b) => count[b] - count[a] || (a < b ? -1 : 1),
    )[0] ?? null
  );
}`, test: `return jsx({"f":"suggestions","args":["{ A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D', 'E'], D: ['B', 'C'], E: ['C'] }, 'A'","{ A: [], B: [] }, 'A'"]},["\\"D\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`makeGrid\`. A grid with \`h\` rows and \`w\` columns; each field gets \`row * w + column\`.

- \`makeGrid(2, 3)\` → \`[[0, 1, 2], [3, 4, 5]]\`
- \`makeGrid(1, 1)\` → \`[[0]]\``, hi: `Function \`makeGrid\` likho. \`h\` rows, \`w\` columns ka grid; har field \`row * w + column\`.

- \`makeGrid(2, 3)\` → \`[[0, 1, 2], [3, 4, 5]]\`
- \`makeGrid(1, 1)\` → \`[[0]]\`` }, starter: `function makeGrid(h, w) {
  
}`, solution: `function makeGrid(h, w) {
  return Array.from({ length: h }, (_, y) =>
    Array.from({ length: w }, (_, x) => y * w + x),
  );
}`, test: 'return jsx({"f":"makeGrid","args":["2, 3","1, 1"]},["[[0, 1, 2], [3, 4, 5]]","[[0]]"]);' } },
    { exercise: { task: { en: `Write the function \`rowSums\`. The sums of all rows and of all columns: \`[rows, columns]\`.

- \`rowSums([[1, 2], [3, 4]])\` → \`[[3, 7], [4, 6]]\`
- \`rowSums([[5, 5, 5]])\` → \`[[15], [5, 5, 5]]\``, hi: `Function \`rowSums\` likho. Saari rows aur columns ke jod: \`[rows, columns]\`.

- \`rowSums([[1, 2], [3, 4]])\` → \`[[3, 7], [4, 6]]\`
- \`rowSums([[5, 5, 5]])\` → \`[[15], [5, 5, 5]]\`` }, starter: `function rowSums(g) {
  
}`, solution: `function rowSums(g) {
  const sum = (l) => l.reduce((a, b) => a + b, 0);
  return [g.map(sum), g[0].map((_, x) => sum(g.map((r) => r[x])))];
}`, test: 'return jsx({"f":"rowSums","args":["[[1, 2], [3, 4]]","[[5, 5, 5]]"]},["[[3, 7], [4, 6]]","[[15], [5, 5, 5]]"]);' } },
    { exercise: { task: { en: `Write the function \`neighbours8\`. How many mines (\`'*'\`) touch the field \`[y, x]\`? (8 directions)

- \`neighbours8(['*..', '.*.', '...'], 0, 1)\` → \`2\`
- \`neighbours8(['...'], 0, 0)\` → \`0\``, hi: `Function \`neighbours8\` likho. Field \`[y, x]\` ko kitni mines (\`'*'\`) chhooti hain? (8 disha)

- \`neighbours8(['*..', '.*.', '...'], 0, 1)\` → \`2\`
- \`neighbours8(['...'], 0, 0)\` → \`0\`` }, starter: `function neighbours8(g, y, x) {
  
}`, solution: `function neighbours8(g, y, x) {
  let n = 0;
  for (let a = -1; a <= 1; a++)
    for (let b = -1; b <= 1; b++)
      if ((a || b) && g[y + a]?.[x + b] === '*') n++;
  return n;
}`, test: `return jsx({"f":"neighbours8","args":["['*..', '.*.', '...'], 0, 1","['...'], 0, 0"]},["2","0"]);` } },
    { exercise: { task: { en: `Write the function \`mineField\`. The complete field for Minesweeper: \`'*'\` stays, all others get their number.

- \`mineField(['*..', '...', '..*'])\` → \`["*10", "121", "01*"]\`
- \`mineField(['..'])\` → \`["00"]\``, hi: `Function \`mineField\` likho. Minesweeper ka poora field: \`'*'\` rahe, baaki ko number.

- \`mineField(['*..', '...', '..*'])\` → \`["*10", "121", "01*"]\`
- \`mineField(['..'])\` → \`["00"]\`` }, starter: `function mineField(g) {
  
}`, solution: `function mineField(g) {
  return g.map((row, y) =>
    [...row]
      .map((c, x) => {
        if (c === '*') return c;
        let n = 0;
        for (let a = -1; a <= 1; a++)
          for (let b = -1; b <= 1; b++) if (g[y + a]?.[x + b] === '*') n++;
        return n;
      })
      .join(''),
  );
}`, test: `return jsx({"f":"mineField","args":["['*..', '...', '..*']","['..']"]},["[\\"*10\\", \\"121\\", \\"01*\\"]","[\\"00\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`flipGrid\`. Mirror a grid of texts left–right (\`'h'\`) or top–bottom (\`'v'\`).

- \`flipGrid(['ab', 'cd'], 'h')\` → \`["ba", "dc"]\`
- \`flipGrid(['ab', 'cd'], 'v')\` → \`["cd", "ab"]\``, hi: `Function \`flipGrid\` likho. Texts ke grid ko left–right (\`'h'\`) ya upar–neeche (\`'v'\`) mirror.

- \`flipGrid(['ab', 'cd'], 'h')\` → \`["ba", "dc"]\`
- \`flipGrid(['ab', 'cd'], 'v')\` → \`["cd", "ab"]\`` }, starter: `function flipGrid(g, how) {
  
}`, solution: `function flipGrid(g, how) {
  return how === 'v'
    ? g.toReversed()
    : g.map((r) => [...r].reverse().join(''));
}`, test: `return jsx({"f":"flipGrid","args":["['ab', 'cd'], 'h'","['ab', 'cd'], 'v'"]},["[\\"ba\\", \\"dc\\"]","[\\"cd\\", \\"ab\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`cropGrid\`. Cut empty (\`'.'\`) rows and columns away at the edges.

- \`cropGrid(['....', '.x..', '.xx.', '....'])\` → \`["x.", "xx"]\`
- \`cropGrid(['x'])\` → \`["x"]\``, hi: `Function \`cropGrid\` likho. Kinare ki khaali (\`'.'\`) rows aur columns kaato.

- \`cropGrid(['....', '.x..', '.xx.', '....'])\` → \`["x.", "xx"]\`
- \`cropGrid(['x'])\` → \`["x"]\`` }, starter: `function cropGrid(g) {
  
}`, solution: `function cropGrid(g) {
  const rows = g
    .map((r, y) => (/[^.]/.test(r) ? y : -1))
    .filter((y) => y >= 0);
  const cols = [...g[0]]
    .map((_, x) => (g.some((r) => r[x] !== '.') ? x : -1))
    .filter((x) => x >= 0);
  return g
    .slice(rows[0], rows.at(-1) + 1)
    .map((r) => r.slice(cols[0], cols.at(-1) + 1));
}`, test: `return jsx({"f":"cropGrid","args":["['....', '.x..', '.xx.', '....']","['x']"]},["[\\"x.\\", \\"xx\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`gravity\`. Stones \`'o'\` fall down, \`'#'\` stays: the grid afterwards.

- \`gravity(['o.o', '.#.', '...'])\` → \`["...", ".#.", "o.o"]\`
- \`gravity(['o', '.', '#', '.'])\` → \`[".", "o", "#", "."]\``, hi: `Function \`gravity\` likho. Patthar \`'o'\` girte hain, \`'#'\` rehta hai: baad ka grid.

- \`gravity(['o.o', '.#.', '...'])\` → \`["...", ".#.", "o.o"]\`
- \`gravity(['o', '.', '#', '.'])\` → \`[".", "o", "#", "."]\`` }, starter: `function gravity(g) {
  
}`, solution: `function gravity(g) {
  const a = g.map((r) => [...r]);
  for (let x = 0; x < a[0].length; x++) {
    let free = a.length - 1;
    for (let y = a.length - 1; y >= 0; y--) {
      if (a[y][x] === '#') free = y - 1;
      else if (a[y][x] === 'o') {
        a[y][x] = '.';
        a[free--][x] = 'o';
      }
    }
  }
  return a.map((r) => r.join(''));
}`, test: `return jsx({"f":"gravity","args":["['o.o', '.#.', '...']","['o', '.', '#', '.']"]},["[\\"...\\", \\".#.\\", \\"o.o\\"]","[\\".\\", \\"o\\", \\"#\\", \\".\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`slide2048\`. A row of 2048 to the left: equal neighbours melt together once.

- \`slide2048([2, 2, 4, 0])\` → \`[4, 4, 0, 0]\`
- \`slide2048([2, 2, 2, 2])\` → \`[4, 4, 0, 0]\``, hi: `Function \`slide2048\` likho. 2048 ki row baayein: barabar padosi ek baar mil jaate hain.

- \`slide2048([2, 2, 4, 0])\` → \`[4, 4, 0, 0]\`
- \`slide2048([2, 2, 2, 2])\` → \`[4, 4, 0, 0]\`` }, starter: `function slide2048(row) {
  
}`, solution: `function slide2048(row) {
  const l = row.filter(Boolean);
  const out = [];
  for (let i = 0; i < l.length; i++) {
    if (l[i] === l[i + 1]) {
      out.push(l[i] * 2);
      i++;
    } else out.push(l[i]);
  }
  return [...out, ...Array(row.length - out.length).fill(0)];
}`, test: 'return jsx({"f":"slide2048","args":["[2, 2, 4, 0]","[2, 2, 2, 2]","[0, 4, 0, 4]"]},["[4, 4, 0, 0]","[4, 4, 0, 0]","[8, 0, 0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`fullRows\`. Tetris: remove all full rows, put empty ones on top: \`[number, grid]\`.

- \`fullRows([[0, 1], [1, 1], [1, 1]])\` → \`[2, [[0, 0], [0, 0], [0, 1]]]\`
- \`fullRows([[0, 0]])\` → \`[0, [[0, 0]]]\``, hi: `Function \`fullRows\` likho. Tetris: bhari rows hatao, upar khaali: \`[number, grid]\`.

- \`fullRows([[0, 1], [1, 1], [1, 1]])\` → \`[2, [[0, 0], [0, 0], [0, 1]]]\`
- \`fullRows([[0, 0]])\` → \`[0, [[0, 0]]]\`` }, starter: `function fullRows(g) {
  
}`, solution: `function fullRows(g) {
  const left = g.filter((r) => r.includes(0));
  const n = g.length - left.length;
  return [
    n,
    [
      ...Array.from({ length: n }, () => Array(g[0].length).fill(0)),
      ...left,
    ],
  ];
}`, test: 'return jsx({"f":"fullRows","args":["[[0, 1], [1, 1], [1, 1]]","[[0, 0]]"]},["[2, [[0, 0], [0, 0], [0, 1]]]","[0, [[0, 0]]]"]);' } },
    { exercise: { task: { en: `Write the function \`connectFour\`. Who has four in a row (across, down, diagonal)? Grid of texts, \`'.'\` empty. The sign or null.

- \`connectFour(['....', 'x...', 'xo..', 'xoo.', 'xoxo'])\` → \`"x"\`
- \`connectFour(['xoxo'])\` → \`null\``, hi: `Function \`connectFour\` likho. Kiske chaar ek line mein (aada, khada, tircha)? Texts ka grid, \`'.'\` khaali. Sign ya null.

- \`connectFour(['....', 'x...', 'xo..', 'xoo.', 'xoxo'])\` → \`"x"\`
- \`connectFour(['xoxo'])\` → \`null\`` }, starter: `function connectFour(g) {
  
}`, solution: `function connectFour(g) {
  for (let y = 0; y < g.length; y++)
    for (let x = 0; x < g[0].length; x++) {
      const c = g[y][x];
      if (
        c !== '.' &&
        [
          [0, 1],
          [1, 0],
          [1, 1],
          [1, -1],
        ].some(([a, b]) =>
          [1, 2, 3].every((k) => g[y + a * k]?.[x + b * k] === c),
        )
      )
        return c;
    }
  return null;
}`, test: `return jsx({"f":"connectFour","args":["['....', 'x...', 'xo..', 'xoo.', 'xoxo']","['xoxo']","['...x', '..xo', '.xoo', 'xoox']"]},["\\"x\\"","null","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`visibleTrees\`. How many trees can be seen from the edge? A tree is visible if all trees in one direction to the edge are smaller.

- \`visibleTrees([[3, 0, 3], [2, 5, 1], [6, 5, 3]])\` → \`9\`
- \`visibleTrees([[1]])\` → \`1\``, hi: `Function \`visibleTrees\` likho. Kinare se kitne ped dikhte hain? Ped dikhta hai agar ek disha mein kinare tak saare chhote.

- \`visibleTrees([[3, 0, 3], [2, 5, 1], [6, 5, 3]])\` → \`9\`
- \`visibleTrees([[1]])\` → \`1\`` }, starter: `function visibleTrees(g) {
  
}`, solution: `function visibleTrees(g) {
  let n = 0;
  g.forEach((row, y) =>
    row.forEach((h, x) => {
      const col = g.map((r) => r[x]);
      if (
        [
          row.slice(0, x),
          row.slice(x + 1),
          col.slice(0, y),
          col.slice(y + 1),
        ].some((l) => l.every((v) => v < h))
      )
        n++;
    }),
  );
  return n;
}`, test: 'return jsx({"f":"visibleTrees","args":["[[3, 0, 3], [2, 5, 1], [6, 5, 3]]","[[1]]","[[5, 5, 5], [5, 1, 5], [5, 5, 5]]"]},["9","1","8"]);' } },
  ],
};
