export default {
  id: 'js-ft-5',
  title: { en: 'Test 5: functions, closures, recursion', hi: 'Test 5: functions, closures, recursion' },
  blocks: [
    { exercise: { task: { en: `Write the function \`compose\`. \`compose(f, g, h)(x)\` = \`f(g(h(x)))\`: apply a list of functions from right to left.

- \`compose([(x) => x + 1, (x) => x * 2], 5)\` → \`11\`
- \`compose([], 3)\` → \`3\``, hi: `Function \`compose\` likho. \`compose(f, g, h)(x)\` = \`f(g(h(x)))\`: functions ki list right se left.

- \`compose([(x) => x + 1, (x) => x * 2], 5)\` → \`11\`
- \`compose([], 3)\` → \`3\`` }, starter: `function compose(fs, x) {
  
}`, solution: `function compose(fs, x) {
  return fs.reduceRight((v, f) => f(v), x);
}`, test: 'return jsx({"f":"compose","args":["[(x) => x + 1, (x) => x * 2], 5","[], 3"]},["11","3"]);' } },
    { exercise: { task: { en: `Write the function \`counterFrom\`. A function \`next()\` that counts up from \`start\` in steps of \`step\`; the first three values.

- \`counterFrom(10, 5)\` → \`[10, 15, 20]\`
- \`counterFrom(0, -1)\` → \`[0, -1, -2]\``, hi: `Function \`counterFrom\` likho. Function \`next()\` jo \`start\` se \`step\` mein badhe; pehli teen values.

- \`counterFrom(10, 5)\` → \`[10, 15, 20]\`
- \`counterFrom(0, -1)\` → \`[0, -1, -2]\`` }, starter: `function counterFrom(start, step) {
  
}`, solution: `function counterFrom(start, step) {
  let n = start - step;
  const next = () => (n += step);
  return [next(), next(), next()];
}`, test: 'return jsx({"f":"counterFrom","args":["10, 5","0, -1"]},["[10, 15, 20]","[0, -1, -2]"]);' } },
    { exercise: { task: { en: `Write the function \`maxDepth\`. How deep are lists nested? \`[]\` is 1.

- \`maxDepth([1, [2, [3]]])\` → \`3\`
- \`maxDepth([])\` → \`1\``, hi: `Function \`maxDepth\` likho. Lists kitni gehri? \`[]\` = 1.

- \`maxDepth([1, [2, [3]]])\` → \`3\`
- \`maxDepth([])\` → \`1\`` }, starter: `function maxDepth(l) {
  
}`, solution: `function maxDepth(l) {
  return 1 + Math.max(0, ...l.filter(Array.isArray).map(maxDepth));
}`, test: 'return jsx({"f":"maxDepth","args":["[1, [2, [3]]]","[]"]},["3","1"]);' } },
    { exercise: { task: { en: `Write the function \`powerFast\`. \`x\` to the power of \`n\` (n ≥ 0) with recursion, without \`**\` and \`Math\`.

- \`powerFast(2, 10)\` → \`1024\`
- \`powerFast(5, 0)\` → \`1\``, hi: `Function \`powerFast\` likho. \`x\` ki power \`n\` (n ≥ 0) recursion se, bina \`**\` aur \`Math\`.

- \`powerFast(2, 10)\` → \`1024\`
- \`powerFast(5, 0)\` → \`1\`` }, starter: `function powerFast(x, n) {
  
}`, solution: `function powerFast(x, n) {
  if (n === 0) return 1;
  const half = powerFast(x, Math.floor(n / 2));
  return n % 2 ? half * half * x : half * half;
}`, test: 'return jsx({"f":"powerFast","args":["2, 10","5, 0"],"src":[["!/\\\\*\\\\*|Math\\\\.pow/","Without `**`","Bina `**`"]]},["1024","1"]);' } },
    { exercise: { task: { en: `Write the function \`partialSum\`. Sum of any number of arguments, texts with numbers count, everything else is skipped.

- \`partialSum(1, '2', 'x', null, 3)\` → \`6\`
- \`partialSum('a')\` → \`0\``, hi: `Function \`partialSum\` likho. Kitne bhi arguments ka jod, number wale texts ginein, baaki skip.

- \`partialSum(1, '2', 'x', null, 3)\` → \`6\`
- \`partialSum('a')\` → \`0\`` }, starter: `function partialSum(...xs) {
  
}`, solution: `function partialSum(...xs) {
  return xs
    .filter(
      (x) =>
        (typeof x === 'number' ||
          (typeof x === 'string' && x.trim() !== '')) &&
        !Number.isNaN(Number(x)),
    )
    .reduce((a, b) => a + Number(b), 0);
}`, test: `return jsx({"f":"partialSum","args":["1, '2', 'x', null, 3","'a'"]},["6","0"]);` } },
    { exercise: { task: { en: `Write the function \`memoCalls\`. Remember results: call \`square\` for each value of the list, but calculate each value only once. \`[results, calculations]\`

- \`memoCalls([2, 3, 2, 2])\` → \`[[4, 9, 4, 4], 2]\`
- \`memoCalls([])\` → \`[[], 0]\``, hi: `Function \`memoCalls\` likho. Results yaad rakho: list ki har value ka \`square\`, par har value ek hi baar calculate. \`[results, calculations]\`

- \`memoCalls([2, 3, 2, 2])\` → \`[[4, 9, 4, 4], 2]\`
- \`memoCalls([])\` → \`[[], 0]\`` }, starter: `function memoCalls(l) {
  
}`, solution: `function memoCalls(l) {
  let n = 0;
  const memo = new Map();
  const sq = (x) => {
    if (!memo.has(x)) {
      n++;
      memo.set(x, x * x);
    }
    return memo.get(x);
  };
  return [l.map(sq), n];
}`, test: 'return jsx({"f":"memoCalls","args":["[2, 3, 2, 2]","[]"]},["[[4, 9, 4, 4], 2]","[[], 0]"]);' } },
    { exercise: { task: { en: `Write the function \`letterOrders\`. All orders of the letters, sorted, without doubles.

- \`letterOrders('aab')\` → \`["aab", "aba", "baa"]\`
- \`letterOrders('ab')\` → \`["ab", "ba"]\``, hi: `Function \`letterOrders\` likho. Letters ke saare orders, sorted, bina double.

- \`letterOrders('aab')\` → \`["aab", "aba", "baa"]\`
- \`letterOrders('ab')\` → \`["ab", "ba"]\`` }, starter: `function letterOrders(t) {
  
}`, solution: `function letterOrders(t) {
  if (t.length < 2) return [t];
  return [
    ...new Set(
      [...t].flatMap((c, i) =>
        letterOrders(t.slice(0, i) + t.slice(i + 1)).map((r) => c + r),
      ),
    ),
  ].sort();
}`, test: `return jsx({"f":"letterOrders","args":["'aab'","'ab'"]},["[\\"aab\\", \\"aba\\", \\"baa\\"]","[\\"ab\\", \\"ba\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`predicates\`. \`allOf(f, g, …)\`: a function that is true if all tests are true. Filter a list with it.

- \`predicates([1, 2, 3, 4, 6, 9], [(x) => x % 2 === 0, (x) => x > 2])\` → \`[4, 6]\`
- \`predicates([1], [])\` → \`[1]\``, hi: `Function \`predicates\` likho. \`allOf(f, g, …)\`: function jo tab true jab saare tests true. Usse list filter karo.

- \`predicates([1, 2, 3, 4, 6, 9], [(x) => x % 2 === 0, (x) => x > 2])\` → \`[4, 6]\`
- \`predicates([1], [])\` → \`[1]\`` }, starter: `function predicates(l, tests) {
  
}`, solution: `function predicates(l, tests) {
  const allOf =
    (...fs) =>
    (x) =>
      fs.every((f) => f(x));
  return l.filter(allOf(...tests));
}`, test: 'return jsx({"f":"predicates","args":["[1, 2, 3, 4, 6, 9], [(x) => x % 2 === 0, (x) => x > 2]","[1], []"]},["[4, 6]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`treeSum\`. The sum of all \`value\`s of a tree \`{ value, children }\`.

- \`treeSum({ value: 1, children: [{ value: 2 }, { value: 3, children: [{ value: 4 }] }] })\` → \`10\`
- \`treeSum({ value: 5 })\` → \`5\``, hi: `Function \`treeSum\` likho. Tree \`{ value, children }\` ki saari \`value\` ka jod.

- \`treeSum({ value: 1, children: [{ value: 2 }, { value: 3, children: [{ value: 4 }] }] })\` → \`10\`
- \`treeSum({ value: 5 })\` → \`5\`` }, starter: `function treeSum(t) {
  
}`, solution: `function treeSum(t) {
  return t.value + (t.children ?? []).reduce((s, c) => s + treeSum(c), 0);
}`, test: 'return jsx({"f":"treeSum","args":["{ value: 1, children: [{ value: 2 }, { value: 3, children: [{ value: 4 }] }] }","{ value: 5 }"]},["10","5"]);' } },
    { exercise: { task: { en: `Write the function \`spreadMax\`. The biggest of any number of lists together; all empty: null.

- \`spreadMax([1, 5], [9], [])\` → \`9\`
- \`spreadMax([])\` → \`null\``, hi: `Function \`spreadMax\` likho. Kai lists mein sabse bada; sab khaali: null.

- \`spreadMax([1, 5], [9], [])\` → \`9\`
- \`spreadMax([])\` → \`null\`` }, starter: `function spreadMax(...ls) {
  
}`, solution: `function spreadMax(...ls) {
  const all = ls.flat();
  return all.length ? Math.max(...all) : null;
}`, test: 'return jsx({"f":"spreadMax","args":["[1, 5], [9], []","[]"]},["9","null"]);' } },
    { exercise: { task: { en: `Write the function \`undoRedo\`. A text with undo: words are appended, \`'undo'\` takes the last one back, \`'redo'\` brings it again (new word: no redo any more).

- \`undoRedo(['a', 'b', 'undo', 'c', 'undo', 'redo'])\` → \`"a c"\`
- \`undoRedo(['undo'])\` → \`""\``, hi: `Function \`undoRedo\` likho. Undo wala text: words judein, \`'undo'\` aakhri wapas, \`'redo'\` phir laaye (naya word: redo khatam).

- \`undoRedo(['a', 'b', 'undo', 'c', 'undo', 'redo'])\` → \`"a c"\`
- \`undoRedo(['undo'])\` → \`""\`` }, starter: `function undoRedo(steps) {
  
}`, solution: `function undoRedo(steps) {
  const now = [];
  let later = [];
  for (const s of steps) {
    if (s === 'undo') {
      if (now.length) later.push(now.pop());
    } else if (s === 'redo') {
      if (later.length) now.push(later.pop());
    } else {
      now.push(s);
      later = [];
    }
  }
  return now.join(' ');
}`, test: `return jsx({"f":"undoRedo","args":["['a', 'b', 'undo', 'c', 'undo', 'redo']","['undo']"]},["\\"a c\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`pipeText\`. Steps given as names: \`['trim', 'upper', 'reverse']\` applied to a text; unknown names are skipped.

- \`pipeText(' tea ', ['trim', 'upper', 'reverse'])\` → \`"AET"\`
- \`pipeText('a', ['x'])\` → \`"a"\``, hi: `Function \`pipeText\` likho. Naamon mein steps: \`['trim', 'upper', 'reverse']\` text par; anjaan naam skip.

- \`pipeText(' tea ', ['trim', 'upper', 'reverse'])\` → \`"AET"\`
- \`pipeText('a', ['x'])\` → \`"a"\`` }, starter: `function pipeText(t, steps) {
  
}`, solution: `function pipeText(t, steps) {
  const tools = {
    trim: (s) => s.trim(),
    upper: (s) => s.toUpperCase(),
    reverse: (s) => [...s].reverse().join(''),
  };
  return steps.reduce(
    (s, n) => (Object.hasOwn(tools, n) ? tools[n](s) : s),
    t,
  );
}`, test: `return jsx({"f":"pipeText","args":["' tea ', ['trim', 'upper', 'reverse']","'a', ['x']"]},["\\"AET\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`hanoiCount\`. How many moves does the tower with \`n\` discs need? With recursion.

- \`hanoiCount(3)\` → \`7\`
- \`hanoiCount(0)\` → \`0\``, hi: `Function \`hanoiCount\` likho. \`n\` disc wale tower ke kitne moves? Recursion se.

- \`hanoiCount(3)\` → \`7\`
- \`hanoiCount(0)\` → \`0\`` }, starter: `function hanoiCount(n) {
  
}`, solution: `function hanoiCount(n) {
  return n === 0 ? 0 : 2 * hanoiCount(n - 1) + 1;
}`, test: 'return jsx({"f":"hanoiCount","args":["3","0","10"]},["7","0","1023"]);' } },
    { exercise: { task: { en: `Write the function \`argsMissing\`. How many arguments are still missing until a function can run (\`f.length\`), if \`given\` are there? Never below 0.

- \`argsMissing((a, b, c) => a, 1)\` → \`2\`
- \`argsMissing(() => 1, 2)\` → \`0\``, hi: `Function \`argsMissing\` likho. Function (\`f.length\`) chalne ko kitne arguments baaki, agar \`given\` hain? 0 se kam nahi.

- \`argsMissing((a, b, c) => a, 1)\` → \`2\`
- \`argsMissing(() => 1, 2)\` → \`0\`` }, starter: `function argsMissing(f, given) {
  
}`, solution: `function argsMissing(f, given) {
  return Math.max(0, f.length - given);
}`, test: 'return jsx({"f":"argsMissing","args":["(a, b, c) => a, 1","() => 1, 2"]},["2","0"]);' } },
    { exercise: { task: { en: `Write the function \`subsetSums\`. All sums that can be made from the numbers (each at most once, also none), sorted, without doubles.

- \`subsetSums([1, 2])\` → \`[0, 1, 2, 3]\`
- \`subsetSums([3, 3])\` → \`[0, 3, 6]\``, hi: `Function \`subsetSums\` likho. Numbers se ban sakne wale saare jod (har ek zyada se zyada ek baar, koi nahi bhi), sorted, bina double.

- \`subsetSums([1, 2])\` → \`[0, 1, 2, 3]\`
- \`subsetSums([3, 3])\` → \`[0, 3, 6]\`` }, starter: `function subsetSums(l) {
  
}`, solution: `function subsetSums(l) {
  return [
    ...l.reduce(
      (s, x) => new Set([...s, ...[...s].map((y) => y + x)]),
      new Set([0]),
    ),
  ].sort((a, b) => a - b);
}`, test: 'return jsx({"f":"subsetSums","args":["[1, 2]","[3, 3]","[]"]},["[0, 1, 2, 3]","[0, 3, 6]","[0]"]);' } },
  ],
};
