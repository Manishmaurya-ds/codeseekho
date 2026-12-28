export default {
  id: 'js-mh-data',
  title: { en: 'Data work: tables, statistics, AI', hi: 'Data ka kaam: tables, statistics, AI' },
  blocks: [
    { exercise: { task: { en: `Write the function \`groupAgg\`. A small SQL in JavaScript: rows, a column to group by, and \`{ total: ['sum', 'price'], n: ['count'], best: ['max', 'price'] }\` (\`sum\`, \`count\`, \`max\`, \`min\`, \`avg\`). List of objects in the order of the first occurrence.

- \`groupAgg([], 'x', {})\` → \`[]\``, hi: `Function \`groupAgg\` likho. JavaScript mein chhota SQL: rows, group column, aur \`{ total: ['sum', 'price'], n: ['count'], best: ['max', 'price'] }\` (\`sum\`, \`count\`, \`max\`, \`min\`, \`avg\`). Objects ki list, pehli baar aane ke order mein.

- \`groupAgg([], 'x', {})\` → \`[]\`` }, starter: `function groupAgg(rows, by, what) {
  
}`, solution: `function groupAgg(rows, by, what) {
  const tools = {
    count: (l) => l.length,
    sum: (l) => l.reduce((a, b) => a + b, 0),
    avg: (l) => l.reduce((a, b) => a + b, 0) / l.length,
    max: (l) => Math.max(...l),
    min: (l) => Math.min(...l),
  };
  return [...Map.groupBy(rows, (r) => r[by])].map(([key, group]) => ({
    [by]: key,
    ...Object.fromEntries(
      Object.entries(what).map(([name, [tool, column]]) => [
        name,
        tools[tool](group.map((r) => r[column])),
      ]),
    ),
  }));
}`, test: `return jsx({"f":"groupAgg","args":["[{ city: 'Pune', price: 5 }, { city: 'Delhi', price: 7 }, { city: 'Pune', price: 9 }], 'city', { total: ['sum', 'price'], n: ['count'], mean: ['avg', 'price'] }","[], 'x', {}"]},[["[{ city: \\"Pune\\", total: 14, n: 2, mean: 7 }, { city: \\"Delhi\\", total: 7, n: 1, mean: 7 }]","[{ city: \\"Pune\\", mean: 7, n: 2, total: 14 }, { city: \\"Delhi\\", mean: 7, n: 1, total: 7 }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`pivotTable\`. Rows \`{ row, column, value }\` into a table: \`[header, …rows]\`; the header is \`['', …columns]\` (both sorted), sums in the cells, 0 if empty.

- \`pivotTable([])\` → \`[[""]]\``, hi: `Function \`pivotTable\` likho. Rows \`{ row, column, value }\` ko table mein: \`[header, …rows]\`; header \`['', …columns]\` (dono sorted), cells mein jod, khaali 0.

- \`pivotTable([])\` → \`[[""]]\`` }, starter: `function pivotTable(data) {
  
}`, solution: `function pivotTable(data) {
  const names = (key) => [...new Set(data.map((d) => d[key]))].sort();
  const columns = names('column');
  return [
    ['', ...columns],
    ...names('row').map((r) => [
      r,
      ...columns.map((c) =>
        data
          .filter((d) => d.row === r && d.column === c)
          .reduce((s, d) => s + d.value, 0),
      ),
    ]),
  ];
}`, test: `return jsx({"f":"pivotTable","args":["[{ row: 'Tea', column: 'Mon', value: 3 }, { row: 'Cup', column: 'Tue', value: 1 }, { row: 'Tea', column: 'Mon', value: 2 }]","[]"]},["[[\\"\\", \\"Mon\\", \\"Tue\\"], [\\"Cup\\", 0, 1], [\\"Tea\\", 5, 0]]","[[\\"\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`zScores\`. How unusual is each value? (value − mean) / standard deviation, two digits; all equal: 0.

- \`zScores([2, 4, 4, 4, 5, 5, 7, 9])\` → \`[-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2]\`
- \`zScores([3, 3])\` → \`[0, 0]\``, hi: `Function \`zScores\` likho. Har value kitni ajeeb? (value − mean) / standard deviation, do digits; sab barabar: 0.

- \`zScores([2, 4, 4, 4, 5, 5, 7, 9])\` → \`[-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2]\`
- \`zScores([3, 3])\` → \`[0, 0]\`` }, starter: `function zScores(list) {
  
}`, solution: `function zScores(list) {
  const mean = list.reduce((a, b) => a + b, 0) / list.length;
  const deviation = Math.sqrt(
    list.reduce((s, x) => s + (x - mean) ** 2, 0) / list.length,
  );
  return list.map((x) =>
    deviation ? Math.round(((x - mean) / deviation) * 100) / 100 : 0,
  );
}`, test: 'return jsx({"f":"zScores","args":["[2, 4, 4, 4, 5, 5, 7, 9]","[3, 3]"]},["[-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2]","[0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`decisionStump\`. The simplest learning machine: find the limit at which \`value >= limit\` best predicts \`yes\` (values that occur, the smallest best one). Points \`[value, yes]\`. \`[limit, how many right]\`

- \`decisionStump([[1, false], [2, false], [5, true], [7, true], [3, true]])\` → \`[3, 5]\`
- \`decisionStump([[4, true]])\` → \`[4, 1]\``, hi: `Function \`decisionStump\` likho. Sabse saada learning machine: woh limit dhoondho jahan \`value >= limit\` \`yes\` sabse achha bataye (jo values hain, unme sabse chhoti best). Points \`[value, yes]\`. \`[limit, kitne sahi]\`

- \`decisionStump([[1, false], [2, false], [5, true], [7, true], [3, true]])\` → \`[3, 5]\`
- \`decisionStump([[4, true]])\` → \`[4, 1]\`` }, starter: `function decisionStump(points) {
  
}`, solution: `function decisionStump(points) {
  let best = [null, -1];
  for (const limit of [...new Set(points.map((p) => p[0]))].sort(
    (a, b) => a - b,
  )) {
    const right = points.filter(([x, yes]) => x >= limit === yes).length;
    if (right > best[1]) best = [limit, right];
  }
  return best;
}`, test: 'return jsx({"f":"decisionStump","args":["[[1, false], [2, false], [5, true], [7, true], [3, true]]","[[4, true]]"]},["[3, 5]","[4, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`naiveBayes\`. Spam or not? For both kinds count how often each word occurs in the examples \`[text, kind]\`. The score of a kind: the product of \`(count + 1) / (words of the kind + different words altogether)\` for the words of the new text, times the share of the kind. The better kind.

- \`naiveBayes([['a', 'x'], ['b', 'y']], 'b')\` → \`"y"\``, hi: `Function \`naiveBayes\` likho. Spam ya nahi? Dono kinds ke liye examples \`[text, kind]\` mein har word gino. Kind ka score: naye text ke words ke \`(count + 1) / (kind ke words + kul alag words)\` ka guna, times kind ka hissa. Behtar kind.

- \`naiveBayes([['a', 'x'], ['b', 'y']], 'b')\` → \`"y"\`` }, starter: `function naiveBayes(examples, text) {
  
}`, solution: `function naiveBayes(examples, text) {
  const kinds = Map.groupBy(examples, (e) => e[1]);
  const all = new Set(examples.flatMap((e) => e[0].split(' ')));
  let best = [null, -1];
  for (const [kind, list] of kinds) {
    const words = list.flatMap((e) => e[0].split(' '));
    let score = list.length / examples.length;
    for (const w of text.split(' '))
      score *=
        (words.filter((x) => x === w).length + 1) /
        (words.length + all.size);
    if (score > best[1]) best = [kind, score];
  }
  return best[0];
}`, test: `return jsx({"f":"naiveBayes","args":["[['win money now', 'spam'], ['win a prize', 'spam'], ['tea at five', 'ok'], ['money for tea', 'ok']], 'win a tea prize'","[['a', 'x'], ['b', 'y']], 'b'"]},["\\"spam\\"","\\"y\\""]);` } },
    { exercise: { task: { en: `Write the function \`learnLine\`. **Gradient descent**: find \`w\` for \`y ≈ w · x\`. Begin with 0; in each of \`rounds\` rounds \`w -= rate · mean(2 · (w·x − y) · x)\`. Three digits.

- \`learnLine([[1, 2], [2, 4], [3, 6]], 0.05, 50)\` → \`2\`
- \`learnLine([[1, 3]], 0.1, 1)\` → \`0.6\``, hi: `Function \`learnLine\` likho. **Gradient descent**: \`y ≈ w · x\` ka \`w\` dhoondho. 0 se; har round \`w -= rate · mean(2 · (w·x − y) · x)\`. Teen digits.

- \`learnLine([[1, 2], [2, 4], [3, 6]], 0.05, 50)\` → \`2\`
- \`learnLine([[1, 3]], 0.1, 1)\` → \`0.6\`` }, starter: `function learnLine(points, rate, rounds) {
  
}`, solution: `function learnLine(points, rate, rounds) {
  let w = 0;
  for (let i = 0; i < rounds; i++) {
    const slope =
      points.reduce((s, [x, y]) => s + 2 * (w * x - y) * x, 0) /
      points.length;
    w -= rate * slope;
  }
  return Math.round(w * 1000) / 1000;
}`, test: 'return jsx({"f":"learnLine","args":["[[1, 2], [2, 4], [3, 6]], 0.05, 50","[[1, 3]], 0.1, 1"]},["2","0.6"]);' } },
    { exercise: { task: { en: `Write the function \`neuronLayer\`. One layer of a neural network: for each neuron \`{ weights, bias }\`: sum of input · weight, plus bias, then **ReLU** (below 0 becomes 0).

- \`neuronLayer([1, 2], [{ weights: [1, 1], bias: 0 }, { weights: [-1, 0], bias: 0.5 }])\` → \`[3, 0]\`
- \`neuronLayer([0], [{ weights: [9], bias: 3 }])\` → \`[3]\``, hi: `Function \`neuronLayer\` likho. Neural network ki ek layer: har neuron \`{ weights, bias }\`: input · weight ka jod, plus bias, phir **ReLU** (0 se kam = 0).

- \`neuronLayer([1, 2], [{ weights: [1, 1], bias: 0 }, { weights: [-1, 0], bias: 0.5 }])\` → \`[3, 0]\`
- \`neuronLayer([0], [{ weights: [9], bias: 3 }])\` → \`[3]\`` }, starter: `function neuronLayer(input, neurons) {
  
}`, solution: `function neuronLayer(input, neurons) {
  return neurons.map(({ weights, bias }) =>
    Math.max(
      0,
      weights.reduce((s, w, i) => s + w * input[i], bias),
    ),
  );
}`, test: 'return jsx({"f":"neuronLayer","args":["[1, 2], [{ weights: [1, 1], bias: 0 }, { weights: [-1, 0], bias: 0.5 }]","[0], [{ weights: [9], bias: 3 }]"]},["[3, 0]","[3]"]);' } },
    { exercise: { task: { en: `Write the function \`attentionWeights\`. The heart of language models: how much attention does a word (\`query\`) give to the others (\`keys\`)? Dot products, divided by the root of the length, then \`softmax\`. Three digits.

- \`attentionWeights([1, 0], [[1, 0], [0, 1]])\` → \`[0.67, 0.33]\`
- \`attentionWeights([0, 0], [[5, 5], [1, 1]])\` → \`[0.5, 0.5]\``, hi: `Function \`attentionWeights\` likho. Language models ka dil: ek word (\`query\`) doosron (\`keys\`) par kitna dhyaan de? Dot products, length ke root se bhaag, phir \`softmax\`. Teen digits.

- \`attentionWeights([1, 0], [[1, 0], [0, 1]])\` → \`[0.67, 0.33]\`
- \`attentionWeights([0, 0], [[5, 5], [1, 1]])\` → \`[0.5, 0.5]\`` }, starter: `function attentionWeights(query, keys) {
  
}`, solution: `function attentionWeights(query, keys) {
  const scores = keys.map((k) =>
    Math.exp(
      k.reduce((s, x, i) => s + x * query[i], 0) / Math.sqrt(query.length),
    ),
  );
  const total = scores.reduce((a, b) => a + b, 0);
  return scores.map((s) => Math.round((s / total) * 1000) / 1000);
}`, test: 'return jsx({"f":"attentionWeights","args":["[1, 0], [[1, 0], [0, 1]]","[0, 0], [[5, 5], [1, 1]]"]},["[0.67, 0.33]","[0.5, 0.5]"]);' } },
    { exercise: { task: { en: `Write the function \`bytePairs\`. How language models cut text: join the most frequent neighbouring pair of pieces (equal: the first), \`rounds\` times; stop when no pair occurs twice. Pieces of the word list, start with single letters.

- \`bytePairs('aabaabaac', 2)\` → \`["aab", "aab", "aa", "c"]\`
- \`bytePairs('abc', 5)\` → \`["a", "b", "c"]\``, hi: `Function \`bytePairs\` likho. Language models text kaise kaat-te hain: sabse aam padosi pair jodo (barabar: pehla), \`rounds\` baar; koi pair do baar nahi toh ruko. Shuru single letters se.

- \`bytePairs('aabaabaac', 2)\` → \`["aab", "aab", "aa", "c"]\`
- \`bytePairs('abc', 5)\` → \`["a", "b", "c"]\`` }, starter: `function bytePairs(text, rounds) {
  
}`, solution: `function bytePairs(text, rounds) {
  let pieces = [...text];
  for (let r = 0; r < rounds; r++) {
    const count = new Map();
    for (let i = 1; i < pieces.length; i++) {
      const pair = pieces[i - 1] + ' ' + pieces[i];
      count.set(pair, (count.get(pair) ?? 0) + 1);
    }
    const [pair, n] = [...count].reduce(
      (a, b) => (b[1] > a[1] ? b : a),
      ['', 0],
    );
    if (n < 2) break;
    const [a, b] = pair.split(' ');
    const next = [];
    for (let i = 0; i < pieces.length; i++) {
      if (pieces[i] === a && pieces[i + 1] === b) {
        next.push(a + b);
        i++;
      } else next.push(pieces[i]);
    }
    pieces = next;
  }
  return pieces;
}`, test: `return jsx({"f":"bytePairs","args":["'aabaabaac', 2","'abc', 5"]},["[\\"aab\\", \\"aab\\", \\"aa\\", \\"c\\"]","[\\"a\\", \\"b\\", \\"c\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`imageBlur\`. Blur a grey picture (table of numbers): each pixel becomes the mean of itself and its (up to 8) neighbours, rounded.

- \`imageBlur([[0, 0, 0], [0, 90, 0], [0, 0, 0]])\` → \`[[23, 15, 23], [15, 10, 15], [23, 15, 23]]\`
- \`imageBlur([[5]])\` → \`[[5]]\``, hi: `Function \`imageBlur\` likho. Grey picture (numbers ki table) blur karo: har pixel khud aur (8 tak) padosiyon ka mean, rounded.

- \`imageBlur([[0, 0, 0], [0, 90, 0], [0, 0, 0]])\` → \`[[23, 15, 23], [15, 10, 15], [23, 15, 23]]\`
- \`imageBlur([[5]])\` → \`[[5]]\`` }, starter: `function imageBlur(grid) {
  
}`, solution: `function imageBlur(grid) {
  return grid.map((row, y) =>
    row.map((_, x) => {
      const near = [y - 1, y, y + 1].flatMap((r) =>
        (grid[r] ?? []).slice(Math.max(0, x - 1), x + 2),
      );
      return Math.round(near.reduce((a, b) => a + b, 0) / near.length);
    }),
  );
}`, test: 'return jsx({"f":"imageBlur","args":["[[0, 0, 0], [0, 90, 0], [0, 0, 0]]","[[5]]"]},["[[23, 15, 23], [15, 10, 15], [23, 15, 23]]","[[5]]"]);' } },
    { exercise: { task: { en: `Write the function \`edgeFind\`. Find edges in a picture: difference to the right neighbour plus difference to the one below (missing: 0), 1 if it is at least \`limit\`, otherwise 0.

- \`edgeFind([[0, 0, 9], [0, 0, 9]], 5)\` → \`[[0, 1, 0], [0, 1, 0]]\`
- \`edgeFind([[1, 1], [9, 9]], 8)\` → \`[[1, 1], [0, 0]]\``, hi: `Function \`edgeFind\` likho. Picture mein kinaare: right padosi se fark plus neeche wale se fark (nahi: 0), kam se kam \`limit\` toh 1, warna 0.

- \`edgeFind([[0, 0, 9], [0, 0, 9]], 5)\` → \`[[0, 1, 0], [0, 1, 0]]\`
- \`edgeFind([[1, 1], [9, 9]], 8)\` → \`[[1, 1], [0, 0]]\`` }, starter: `function edgeFind(grid, limit) {
  
}`, solution: `function edgeFind(grid, limit) {
  return grid.map((row, y) =>
    row.map((v, x) =>
      Math.abs(v - (row[x + 1] ?? v)) +
        Math.abs(v - (grid[y + 1]?.[x] ?? v)) >=
      limit
        ? 1
        : 0,
    ),
  );
}`, test: 'return jsx({"f":"edgeFind","args":["[[0, 0, 9], [0, 0, 9]], 5","[[1, 1], [9, 9]], 8"]},["[[0, 1, 0], [0, 1, 0]]","[[1, 1], [0, 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`rollingZ\`. Alarm for sensors: which places are more than \`k\` times the standard deviation away from the mean of the \`n\` values **before**? (Deviation 0: every difference counts.)

- \`rollingZ([1, 2, 1, 2, 9, 1], 4, 3)\` → \`[4]\`
- \`rollingZ([5, 5, 5, 6], 3, 2)\` → \`[3]\``, hi: `Function \`rollingZ\` likho. Sensor alarm: kaunsi jagah **pehle** ke \`n\` values ke mean se \`k\` standard deviation se zyada door? (Deviation 0: har fark ginega.)

- \`rollingZ([1, 2, 1, 2, 9, 1], 4, 3)\` → \`[4]\`
- \`rollingZ([5, 5, 5, 6], 3, 2)\` → \`[3]\`` }, starter: `function rollingZ(list, n, k) {
  
}`, solution: `function rollingZ(list, n, k) {
  const out = [];
  for (let i = n; i < list.length; i++) {
    const before = list.slice(i - n, i);
    const mean = before.reduce((a, b) => a + b, 0) / n;
    const deviation = Math.sqrt(
      before.reduce((s, x) => s + (x - mean) ** 2, 0) / n,
    );
    if (Math.abs(list[i] - mean) > k * deviation) out.push(i);
  }
  return out;
}`, test: 'return jsx({"f":"rollingZ","args":["[1, 2, 1, 2, 9, 1], 4, 3","[5, 5, 5, 6], 3, 2","[1], 3, 1"]},["[4]","[3]","[]"]);' } },
  ],
};
