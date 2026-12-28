export default {
  id: 'js-in-data',
  title: { en: 'Data and AI', hi: 'Data aur AI' },
  blocks: [
    { en: 'Models are mostly trained in Python, but shown, fed and more and more also run in the browser with JavaScript. These functions are the small building blocks behind it.', hi: 'Models zyadatar Python mein train hote hain, par JavaScript se dikhaye, khilaye aur ab browser mein chalaye bhi jaate hain. Ye functions unke chhote building blocks hain.' },
    { exercise: { task: { en: `Write the function \`sigmoid2\`. \`1 / (1 + e^-x)\`, four digits.

- \`sigmoid2(0)\` → \`0.5\`
- \`sigmoid2(2)\` → \`0.8808\``, hi: `Function \`sigmoid2\` likho. \`1 / (1 + e^-x)\`, chaar digits.

- \`sigmoid2(0)\` → \`0.5\`
- \`sigmoid2(2)\` → \`0.8808\`` }, starter: `function sigmoid2(x) {
  
}`, solution: `function sigmoid2(x) {
  return Math.round(1e4 / (1 + Math.exp(-x))) / 1e4;
}`, test: 'return jsx({"f":"sigmoid2","args":["0","2","-5"]},["0.5","0.8808","0.0067"]);' } },
    { exercise: { task: { en: `Write the function \`softmax\`. Numbers to probabilities: \`e^x / sum\`, three digits. Subtract the maximum first, so that nothing becomes infinite.

- \`softmax([1, 2, 3])\` → \`[0.09, 0.245, 0.665]\`
- \`softmax([1000, 1000])\` → \`[0.5, 0.5]\``, hi: `Function \`softmax\` likho. Numbers se probabilities: \`e^x / jod\`, teen digits. Pehle maximum ghatao, taaki kuch infinite na ho.

- \`softmax([1, 2, 3])\` → \`[0.09, 0.245, 0.665]\`
- \`softmax([1000, 1000])\` → \`[0.5, 0.5]\`` }, starter: `function softmax(l) {
  
}`, solution: `function softmax(l) {
  const m = Math.max(...l);
  const e = l.map((x) => Math.exp(x - m));
  const s = e.reduce((a, b) => a + b);
  return e.map((x) => Math.round((x / s) * 1000) / 1000);
}`, test: 'return jsx({"f":"softmax","args":["[1, 2, 3]","[1000, 1000]","[5]"]},["[0.09, 0.245, 0.665]","[0.5, 0.5]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`cosineSim\`. Similarity of two vectors: dot product / lengths, three digits; a zero vector gives 0.

- \`cosineSim([1, 0], [1, 1])\` → \`0.707\`
- \`cosineSim([1, 2], [2, 4])\` → \`1\``, hi: `Function \`cosineSim\` likho. Do vectors ki similarity: dot product / lengths, teen digits; zero vector 0.

- \`cosineSim([1, 0], [1, 1])\` → \`0.707\`
- \`cosineSim([1, 2], [2, 4])\` → \`1\`` }, starter: `function cosineSim(a, b) {
  
}`, solution: `function cosineSim(a, b) {
  const dot = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0);
  const n = Math.sqrt(dot(a, a) * dot(b, b));
  return n ? Math.round((dot(a, b) / n) * 1000) / 1000 : 0;
}`, test: 'return jsx({"f":"cosineSim","args":["[1, 0], [1, 1]","[1, 2], [2, 4]","[0, 0], [1, 1]"]},["0.707","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`semanticSearch\`. Documents \`{ text, v }\` and the vector of the question: the \`k\` most similar texts.

- \`semanticSearch([{ text: 'tea', v: [1, 0] }, { text: 'milk', v: [0.8, 0.6] }, { text: 'car', v: [0, 1] }], [1, 0.1], 2)\` → \`["tea", "milk"]\`
- \`semanticSearch([{ text: 'x', v: [1, 1] }], [1, 0], 5)\` → \`["x"]\``, hi: `Function \`semanticSearch\` likho. Documents \`{ text, v }\` aur sawaal ka vector: \`k\` sabse similar texts.

- \`semanticSearch([{ text: 'tea', v: [1, 0] }, { text: 'milk', v: [0.8, 0.6] }, { text: 'car', v: [0, 1] }], [1, 0.1], 2)\` → \`["tea", "milk"]\`
- \`semanticSearch([{ text: 'x', v: [1, 1] }], [1, 0], 5)\` → \`["x"]\`` }, starter: `function semanticSearch(docs, q, k) {
  
}`, solution: `function semanticSearch(docs, q, k) {
  const s = (a, b) =>
    a.reduce((t, v, i) => t + v * b[i], 0) /
    Math.hypot(...a) /
    Math.hypot(...b);
  return docs
    .toSorted((a, b) => s(b.v, q) - s(a.v, q))
    .slice(0, k)
    .map((d) => d.text);
}`, test: `return jsx({"f":"semanticSearch","args":["[{ text: 'tea', v: [1, 0] }, { text: 'milk', v: [0.8, 0.6] }, { text: 'car', v: [0, 1] }], [1, 0.1], 2","[{ text: 'x', v: [1, 1] }], [1, 0], 5"]},["[\\"tea\\", \\"milk\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`knnGuess\`. Points \`[x, y, label]\`: the most frequent label among the \`k\` nearest to \`[x, y]\`.

- \`knnGuess([[0, 0, 'a'], [1, 0, 'a'], [5, 5, 'b'], [6, 5, 'b']], [1, 1], 3)\` → \`"a"\`
- \`knnGuess([[0, 0, 'x']], [9, 9], 1)\` → \`"x"\``, hi: `Function \`knnGuess\` likho. Points \`[x, y, label]\`: \`[x, y]\` ke \`k\` sabse paas walon mein sabse zyada label.

- \`knnGuess([[0, 0, 'a'], [1, 0, 'a'], [5, 5, 'b'], [6, 5, 'b']], [1, 1], 3)\` → \`"a"\`
- \`knnGuess([[0, 0, 'x']], [9, 9], 1)\` → \`"x"\`` }, starter: `function knnGuess(p, [x, y], k) {
  
}`, solution: `function knnGuess(p, [x, y], k) {
  const n = {};
  for (const [, , l] of p
    .toSorted(
      (a, b) =>
        Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y),
    )
    .slice(0, k))
    n[l] = (n[l] ?? 0) + 1;
  return Object.keys(n).reduce((a, b) => (n[b] > n[a] ? b : a));
}`, test: `return jsx({"f":"knnGuess","args":["[[0, 0, 'a'], [1, 0, 'a'], [5, 5, 'b'], [6, 5, 'b']], [1, 1], 3","[[0, 0, 'x']], [9, 9], 1"]},["\\"a\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`perceptron\`. Weights and start value: 1 if \`w · x + b > 0\`, otherwise 0, for each input.

- \`perceptron([1, 1], -1.5, [[0, 0], [0, 1], [1, 1]])\` → \`[0, 0, 1]\`
- \`perceptron([-1], 0.5, [[0], [1]])\` → \`[1, 0]\``, hi: `Function \`perceptron\` likho. Weights aur start value: \`w · x + b > 0\` toh 1, warna 0, har input ke liye.

- \`perceptron([1, 1], -1.5, [[0, 0], [0, 1], [1, 1]])\` → \`[0, 0, 1]\`
- \`perceptron([-1], 0.5, [[0], [1]])\` → \`[1, 0]\`` }, starter: `function perceptron(w, b, inputs) {
  
}`, solution: `function perceptron(w, b, inputs) {
  return inputs.map((x) =>
    x.reduce((s, v, i) => s + v * w[i], b) > 0 ? 1 : 0,
  );
}`, test: 'return jsx({"f":"perceptron","args":["[1, 1], -1.5, [[0, 0], [0, 1], [1, 1]]","[-1], 0.5, [[0], [1]]"]},["[0, 0, 1]","[1, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`confusion\`. Truth and guess (true/false): \`{ tp, fp, fn, tn }\`.

- \`confusion([true, true, false, false], [true, false, true, false])\` → \`{ tp: 1, fp: 1, fn: 1, tn: 1 }\`
- \`confusion([], [])\` → \`{ tp: 0, fp: 0, fn: 0, tn: 0 }\``, hi: `Function \`confusion\` likho. Sach aur andaza (true/false): \`{ tp, fp, fn, tn }\`.

- \`confusion([true, true, false, false], [true, false, true, false])\` → \`{ tp: 1, fp: 1, fn: 1, tn: 1 }\`
- \`confusion([], [])\` → \`{ tp: 0, fp: 0, fn: 0, tn: 0 }\`` }, starter: `function confusion(truth, guess) {
  
}`, solution: `function confusion(truth, guess) {
  return truth.reduce(
    (o, t, i) => {
      o[t ? (guess[i] ? 'tp' : 'fn') : guess[i] ? 'fp' : 'tn']++;
      return o;
    },
    { tp: 0, fp: 0, fn: 0, tn: 0 },
  );
}`, test: 'return jsx({"f":"confusion","args":["[true, true, false, false], [true, false, true, false]","[], []"]},[["{ tp: 1, fp: 1, fn: 1, tn: 1 }","{ fn: 1, fp: 1, tn: 1, tp: 1 }"],["{ tp: 0, fp: 0, fn: 0, tn: 0 }","{ fn: 0, fp: 0, tn: 0, tp: 0 }"]]);' } },
    { exercise: { task: { en: `Write the function \`f1Score\`. Precision, recall and F1 from tp, fp, fn: \`[p, r, f]\` with two digits.

- \`f1Score(8, 2, 4)\` → \`[0.8, 0.67, 0.73]\`
- \`f1Score(5, 0, 0)\` → \`[1, 1, 1]\``, hi: `Function \`f1Score\` likho. tp, fp, fn se precision, recall, F1: \`[p, r, f]\` do digits.

- \`f1Score(8, 2, 4)\` → \`[0.8, 0.67, 0.73]\`
- \`f1Score(5, 0, 0)\` → \`[1, 1, 1]\`` }, starter: `function f1Score(tp, fp, fn) {
  
}`, solution: `function f1Score(tp, fp, fn) {
  const p = tp / (tp + fp);
  const r = tp / (tp + fn);
  return [p, r, (2 * p * r) / (p + r)].map(
    (x) => Math.round(x * 100) / 100,
  );
}`, test: 'return jsx({"f":"f1Score","args":["8, 2, 4","5, 0, 0"]},["[0.8, 0.67, 0.73]","[1, 1, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`oneHot\`. Each value of the list as a row of 0 and 1, columns in alphabetical order.

- \`oneHot(['red', 'blue', 'red'])\` → \`[[0, 1], [1, 0], [0, 1]]\`
- \`oneHot(['x'])\` → \`[[1]]\``, hi: `Function \`oneHot\` likho. List ki har value 0 aur 1 ki row, columns alphabetical.

- \`oneHot(['red', 'blue', 'red'])\` → \`[[0, 1], [1, 0], [0, 1]]\`
- \`oneHot(['x'])\` → \`[[1]]\`` }, starter: `function oneHot(l) {
  
}`, solution: `function oneHot(l) {
  const c = [...new Set(l)].sort();
  return l.map((x) => c.map((k) => (k === x ? 1 : 0)));
}`, test: `return jsx({"f":"oneHot","args":["['red', 'blue', 'red']","['x']"]},["[[0, 1], [1, 0], [0, 1]]","[[1]]"]);` } },
    { exercise: { task: { en: `Write the function \`chunkText\`. Long texts for an AI: pieces of \`size\` words that overlap by \`over\` words.

- \`chunkText('a b c d e f g', 4, 1)\` → \`["a b c d", "d e f g"]\`
- \`chunkText('one two', 5, 2)\` → \`["one two"]\``, hi: `Function \`chunkText\` likho. AI ke liye lambe text: \`size\` words ke tukde, \`over\` words overlap.

- \`chunkText('a b c d e f g', 4, 1)\` → \`["a b c d", "d e f g"]\`
- \`chunkText('one two', 5, 2)\` → \`["one two"]\`` }, starter: `function chunkText(t, size, over) {
  
}`, solution: `function chunkText(t, size, over) {
  const w = t.split(' ');
  const out = [];
  for (let i = 0; ; i += size - over) {
    out.push(w.slice(i, i + size).join(' '));
    if (i + size >= w.length) return out;
  }
}`, test: `return jsx({"f":"chunkText","args":["'a b c d e f g', 4, 1","'one two', 5, 2"]},["[\\"a b c d\\", \\"d e f g\\"]","[\\"one two\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`tokenCost\`. A rough estimate: 4 signs are one token; price per million tokens for input and output; rupees with four digits.

- \`tokenCost('a'.repeat(4000), 500, 200, 800)\` → \`0.6\`
- \`tokenCost('', 0, 1, 1)\` → \`0\``, hi: `Function \`tokenCost\` likho. Andaza: 4 signs = ek token; input aur output ki price per million tokens; rupees chaar digits.

- \`tokenCost('a'.repeat(4000), 500, 200, 800)\` → \`0.6\`
- \`tokenCost('', 0, 1, 1)\` → \`0\`` }, starter: `function tokenCost(prompt, outTokens, inPrice, outPrice) {
  
}`, solution: `function tokenCost(prompt, outTokens, inPrice, outPrice) {
  return (
    Math.round(
      ((Math.ceil(prompt.length / 4) * inPrice + outTokens * outPrice) /
        1e6) *
        1e4,
    ) / 1e4
  );
}`, test: `return jsx({"f":"tokenCost","args":["'a'.repeat(4000), 500, 200, 800","'', 0, 1, 1"]},["0.6","0"]);` } },
    { exercise: { task: { en: `Write the function \`kMeansStep\`. One step of k-means in one dimension: assign numbers to the nearest centre, new centres = averages (empty ones stay), one digit.

- \`kMeansStep([1, 2, 9, 11], [0, 10])\` → \`[1.5, 10]\`
- \`kMeansStep([5], [5, 100])\` → \`[5, 100]\``, hi: `Function \`kMeansStep\` likho. Ek dimension mein k-means ka ek step: numbers sabse paas wale center ko, naye centers = average (khaali rahein), ek digit.

- \`kMeansStep([1, 2, 9, 11], [0, 10])\` → \`[1.5, 10]\`
- \`kMeansStep([5], [5, 100])\` → \`[5, 100]\`` }, starter: `function kMeansStep(l, centers) {
  
}`, solution: `function kMeansStep(l, centers) {
  const g = centers.map(() => []);
  for (const x of l)
    g[
      centers.reduce(
        (b, c, i) => (Math.abs(c - x) < Math.abs(centers[b] - x) ? i : b),
        0,
      )
    ].push(x);
  return g.map((v, i) =>
    v.length
      ? Math.round((v.reduce((a, b) => a + b) / v.length) * 10) / 10
      : centers[i],
  );
}`, test: 'return jsx({"f":"kMeansStep","args":["[1, 2, 9, 11], [0, 10]","[5], [5, 100]"]},["[1.5, 10]","[5, 100]"]);' } },
    { exercise: { task: { en: `Write the function \`tfidf\`. Which word of text \`i\` is most typical: count in it × log(number of texts / texts with it); the first of equals.

- \`tfidf(['tea tea milk', 'milk rice', 'rice milk'], 0)\` → \`"tea"\`
- \`tfidf(['a b', 'a c'], 1)\` → \`"c"\``, hi: `Function \`tfidf\` likho. Text \`i\` ka sabse khaas word: usme ginti × log(texts / us word wale texts); barabar mein pehla.

- \`tfidf(['tea tea milk', 'milk rice', 'rice milk'], 0)\` → \`"tea"\`
- \`tfidf(['a b', 'a c'], 1)\` → \`"c"\`` }, starter: `function tfidf(texts, i) {
  
}`, solution: `function tfidf(texts, i) {
  const docs = texts.map((t) => t.split(' '));
  const s = (w) =>
    docs[i].filter((x) => x === w).length *
    Math.log(docs.length / docs.filter((d) => d.includes(w)).length);
  return [...new Set(docs[i])].reduce((a, b) => (s(b) > s(a) ? b : a));
}`, test: `return jsx({"f":"tfidf","args":["['tea tea milk', 'milk rice', 'rice milk'], 0","['a b', 'a c'], 1"]},["\\"tea\\"","\\"c\\""]);` } },
    { exercise: { task: { en: `Write the function \`csvProfile\`. Columns of a table (list of objects): \`{ column: { filled, kinds } }\`: number of filled values and different values.

- \`csvProfile([{ a: 1, b: '' }, { a: 1, b: 'x' }])\` → \`{ a: { filled: 2, kinds: 1 }, b: { filled: 1, kinds: 1 } }\`
- \`csvProfile([{ q: null }])\` → \`{ q: { filled: 0, kinds: 0 } }\``, hi: `Function \`csvProfile\` likho. Table (objects ki list) ke columns: \`{ column: { filled, kinds } }\`: bhari aur alag values ki ginti.

- \`csvProfile([{ a: 1, b: '' }, { a: 1, b: 'x' }])\` → \`{ a: { filled: 2, kinds: 1 }, b: { filled: 1, kinds: 1 } }\`
- \`csvProfile([{ q: null }])\` → \`{ q: { filled: 0, kinds: 0 } }\`` }, starter: `function csvProfile(rows) {
  
}`, solution: `function csvProfile(rows) {
  return Object.fromEntries(
    Object.keys(rows[0]).map((k) => {
      const v = rows.map((r) => r[k]).filter((x) => x !== '' && x != null);
      return [k, { filled: v.length, kinds: new Set(v).size }];
    }),
  );
}`, test: `return jsx({"f":"csvProfile","args":["[{ a: 1, b: '' }, { a: 1, b: 'x' }]","[{ q: null }]"]},["{ a: { filled: 2, kinds: 1 }, b: { filled: 1, kinds: 1 } }","{ q: { filled: 0, kinds: 0 } }"]);` } },
  ],
};
