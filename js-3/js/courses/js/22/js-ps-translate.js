export default {
  id: 'js-ps-translate',
  title: { en: 'Translate from Python, line by line', hi: 'Python se translate, line by line' },
  blocks: [
    { en: 'The task shows a Python line. Write a JavaScript function that gives the same. `xs` is a list of numbers, `words` a list of texts, `s` a text, `d` an object.', hi: 'Task mein Python ki line hai. Wahi result dene wala JavaScript function likho. `xs` numbers ki list, `words` texts ki list, `s` text, `d` object.' },
    { exercise: { task: { en: `Write the function \`fromPy1\`. \`[x * x for x in xs if x % 2 == 0]\`

- \`fromPy1([1, 2, 3, 4])\` → \`[4, 16]\`
- \`fromPy1([])\` → \`[]\``, hi: `Function \`fromPy1\` likho. \`[x * x for x in xs if x % 2 == 0]\`

- \`fromPy1([1, 2, 3, 4])\` → \`[4, 16]\`
- \`fromPy1([])\` → \`[]\`` }, starter: `function fromPy1(xs) {
  
}`, solution: `function fromPy1(xs) {
  return xs.filter((x) => x % 2 === 0).map((x) => x * x);
}`, test: 'return jsx({"f":"fromPy1","args":["[1, 2, 3, 4]","[]","[6]"]},["[4, 16]","[]","[36]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy2\`. \`sum(xs) / len(xs) if xs else 0\`

- \`fromPy2([1, 2, 3])\` → \`2\`
- \`fromPy2([])\` → \`0\``, hi: `Function \`fromPy2\` likho. \`sum(xs) / len(xs) if xs else 0\`

- \`fromPy2([1, 2, 3])\` → \`2\`
- \`fromPy2([])\` → \`0\`` }, starter: `function fromPy2(xs) {
  
}`, solution: `function fromPy2(xs) {
  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
}`, test: 'return jsx({"f":"fromPy2","args":["[1, 2, 3]","[]","[10, 20]"]},["2","0","15"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy3\`. \`{w: len(w) for w in words}\`

- \`fromPy3(['tea', 'milk'])\` → \`{ tea: 3, milk: 4 }\`
- \`fromPy3([])\` → \`{}\``, hi: `Function \`fromPy3\` likho. \`{w: len(w) for w in words}\`

- \`fromPy3(['tea', 'milk'])\` → \`{ tea: 3, milk: 4 }\`
- \`fromPy3([])\` → \`{}\`` }, starter: `function fromPy3(words) {
  
}`, solution: `function fromPy3(words) {
  return Object.fromEntries(words.map((w) => [w, w.length]));
}`, test: `return jsx({"f":"fromPy3","args":["['tea', 'milk']","[]"]},[["{ tea: 3, milk: 4 }","{ milk: 4, tea: 3 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy4\`. \`sorted(words, key=lambda w: (-len(w), w))\`

- \`fromPy4(['b', 'aaa', 'cc', 'a'])\` → \`["aaa", "cc", "a", "b"]\`
- \`fromPy4(['x'])\` → \`["x"]\``, hi: `Function \`fromPy4\` likho. \`sorted(words, key=lambda w: (-len(w), w))\`

- \`fromPy4(['b', 'aaa', 'cc', 'a'])\` → \`["aaa", "cc", "a", "b"]\`
- \`fromPy4(['x'])\` → \`["x"]\`` }, starter: `function fromPy4(words) {
  
}`, solution: `function fromPy4(words) {
  return words.toSorted((a, b) => b.length - a.length || (a < b ? -1 : 1));
}`, test: `return jsx({"f":"fromPy4","args":["['b', 'aaa', 'cc', 'a']","['x']"]},["[\\"aaa\\", \\"cc\\", \\"a\\", \\"b\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy5\`. \`s[::-1]\`

- \`fromPy5('abc')\` → \`"cba"\`
- \`fromPy5('')\` → \`""\``, hi: `Function \`fromPy5\` likho. \`s[::-1]\`

- \`fromPy5('abc')\` → \`"cba"\`
- \`fromPy5('')\` → \`""\`` }, starter: `function fromPy5(s) {
  
}`, solution: `function fromPy5(s) {
  return [...s].reverse().join('');
}`, test: `return jsx({"f":"fromPy5","args":["'abc'","''"]},["\\"cba\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromPy6\`. \`list(zip(names, marks))\`

- \`fromPy6(['A', 'B', 'C'], [1, 2])\` → \`[["A", 1], ["B", 2]]\`
- \`fromPy6([], [1])\` → \`[]\``, hi: `Function \`fromPy6\` likho. \`list(zip(names, marks))\`

- \`fromPy6(['A', 'B', 'C'], [1, 2])\` → \`[["A", 1], ["B", 2]]\`
- \`fromPy6([], [1])\` → \`[]\`` }, starter: `function fromPy6(names, marks) {
  
}`, solution: `function fromPy6(names, marks) {
  return names.slice(0, marks.length).map((n, i) => [n, marks[i]]);
}`, test: `return jsx({"f":"fromPy6","args":["['A', 'B', 'C'], [1, 2]","[], [1]"]},["[[\\"A\\", 1], [\\"B\\", 2]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy7\`. \`any(x < 0 for x in xs)\`

- \`fromPy7([1, -1])\` → \`true\`
- \`fromPy7([1, 2])\` → \`false\``, hi: `Function \`fromPy7\` likho. \`any(x < 0 for x in xs)\`

- \`fromPy7([1, -1])\` → \`true\`
- \`fromPy7([1, 2])\` → \`false\`` }, starter: `function fromPy7(xs) {
  
}`, solution: `function fromPy7(xs) {
  return xs.some((x) => x < 0);
}`, test: 'return jsx({"f":"fromPy7","args":["[1, -1]","[1, 2]","[]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy8\`. \`all(w.isupper() for w in words)\` for words made of letters

- \`fromPy8(['AB', 'C'])\` → \`true\`
- \`fromPy8(['Ab'])\` → \`false\``, hi: `Function \`fromPy8\` likho. \`all(w.isupper() for w in words)\`, sirf letters wale words

- \`fromPy8(['AB', 'C'])\` → \`true\`
- \`fromPy8(['Ab'])\` → \`false\`` }, starter: `function fromPy8(words) {
  
}`, solution: `function fromPy8(words) {
  return words.every((w) => w === w.toUpperCase());
}`, test: `return jsx({"f":"fromPy8","args":["['AB', 'C']","['Ab']","[]"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy9\`. \`', '.join(str(x) for x in xs)\`

- \`fromPy9([1, 2, 3])\` → \`"1, 2, 3"\`
- \`fromPy9([])\` → \`""\``, hi: `Function \`fromPy9\` likho. \`', '.join(str(x) for x in xs)\`

- \`fromPy9([1, 2, 3])\` → \`"1, 2, 3"\`
- \`fromPy9([])\` → \`""\`` }, starter: `function fromPy9(xs) {
  
}`, solution: `function fromPy9(xs) {
  return xs.join(', ');
}`, test: 'return jsx({"f":"fromPy9","args":["[1, 2, 3]","[]"]},["\\"1, 2, 3\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`fromPy10\`. \`s.split()\` (any white space, no empty parts)

- \`fromPy10(' a  b c ')\` → \`["a", "b", "c"]\`
- \`fromPy10('')\` → \`[]\``, hi: `Function \`fromPy10\` likho. \`s.split()\` (koi bhi khaali jagah, khaali hisse nahi)

- \`fromPy10(' a  b c ')\` → \`["a", "b", "c"]\`
- \`fromPy10('')\` → \`[]\`` }, starter: `function fromPy10(s) {
  
}`, solution: `function fromPy10(s) {
  return s.match(/\\S+/g) ?? [];
}`, test: `return jsx({"f":"fromPy10","args":["' a  b c '","''"]},["[\\"a\\", \\"b\\", \\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy11\`. \`s.title()\` for words of small letters

- \`fromPy11('new delhi')\` → \`"New Delhi"\`
- \`fromPy11('goa')\` → \`"Goa"\``, hi: `Function \`fromPy11\` likho. \`s.title()\`, chhote akshar wale words

- \`fromPy11('new delhi')\` → \`"New Delhi"\`
- \`fromPy11('goa')\` → \`"Goa"\`` }, starter: `function fromPy11(s) {
  
}`, solution: `function fromPy11(s) {
  return s.replace(/\\b[a-z]/g, (c) => c.toUpperCase());
}`, test: `return jsx({"f":"fromPy11","args":["'new delhi'","'goa'"]},["\\"New Delhi\\"","\\"Goa\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromPy12\`. \`dict(sorted(d.items(), key=lambda p: p[1]))\` as a list of pairs

- \`fromPy12({ a: 3, b: 1, c: 2 })\` → \`[["b", 1], ["c", 2], ["a", 3]]\`
- \`fromPy12({})\` → \`[]\``, hi: `Function \`fromPy12\` likho. \`dict(sorted(d.items(), key=lambda p: p[1]))\`, pairs ki list mein

- \`fromPy12({ a: 3, b: 1, c: 2 })\` → \`[["b", 1], ["c", 2], ["a", 3]]\`
- \`fromPy12({})\` → \`[]\`` }, starter: `function fromPy12(d) {
  
}`, solution: `function fromPy12(d) {
  return Object.entries(d).sort((a, b) => a[1] - b[1]);
}`, test: 'return jsx({"f":"fromPy12","args":["{ a: 3, b: 1, c: 2 }","{}"]},["[[\\"b\\", 1], [\\"c\\", 2], [\\"a\\", 3]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy13\`. \`[row[i] for row in grid]\`

- \`fromPy13([[1, 2], [3, 4]], 1)\` → \`[2, 4]\`
- \`fromPy13([], 0)\` → \`[]\``, hi: `Function \`fromPy13\` likho. \`[row[i] for row in grid]\`

- \`fromPy13([[1, 2], [3, 4]], 1)\` → \`[2, 4]\`
- \`fromPy13([], 0)\` → \`[]\`` }, starter: `function fromPy13(grid, i) {
  
}`, solution: `function fromPy13(grid, i) {
  return grid.map((row) => row[i]);
}`, test: 'return jsx({"f":"fromPy13","args":["[[1, 2], [3, 4]], 1","[], 0"]},["[2, 4]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy14\`. \`[list(r) for r in zip(*grid)]\` (turn rows and columns)

- \`fromPy14([[1, 2, 3], [4, 5, 6]])\` → \`[[1, 4], [2, 5], [3, 6]]\`
- \`fromPy14([[7]])\` → \`[[7]]\``, hi: `Function \`fromPy14\` likho. \`[list(r) for r in zip(*grid)]\` (rows aur columns palto)

- \`fromPy14([[1, 2, 3], [4, 5, 6]])\` → \`[[1, 4], [2, 5], [3, 6]]\`
- \`fromPy14([[7]])\` → \`[[7]]\`` }, starter: `function fromPy14(grid) {
  
}`, solution: `function fromPy14(grid) {
  return grid[0].map((_, i) => grid.map((row) => row[i]));
}`, test: 'return jsx({"f":"fromPy14","args":["[[1, 2, 3], [4, 5, 6]]","[[7]]"]},["[[1, 4], [2, 5], [3, 6]]","[[7]]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy15\`. \`max(words, key=len)\` (the first of the longest)

- \`fromPy15(['a', 'ccc', 'bbb'])\` → \`"ccc"\`
- \`fromPy15(['x'])\` → \`"x"\``, hi: `Function \`fromPy15\` likho. \`max(words, key=len)\` (sabse lambon mein pehla)

- \`fromPy15(['a', 'ccc', 'bbb'])\` → \`"ccc"\`
- \`fromPy15(['x'])\` → \`"x"\`` }, starter: `function fromPy15(words) {
  
}`, solution: `function fromPy15(words) {
  return words.reduce((best, w) => (w.length > best.length ? w : best));
}`, test: `return jsx({"f":"fromPy15","args":["['a', 'ccc', 'bbb']","['x']"]},["\\"ccc\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromPy16\`. \`Counter(s).most_common(2)\` (equal counts: who came first)

- \`fromPy16('banana')\` → \`[["a", 3], ["n", 2]]\`
- \`fromPy16('abab')\` → \`[["a", 2], ["b", 2]]\``, hi: `Function \`fromPy16\` likho. \`Counter(s).most_common(2)\` (barabar ho toh jo pehle aaya)

- \`fromPy16('banana')\` → \`[["a", 3], ["n", 2]]\`
- \`fromPy16('abab')\` → \`[["a", 2], ["b", 2]]\`` }, starter: `function fromPy16(s) {
  
}`, solution: `function fromPy16(s) {
  const m = new Map();
  for (const c of s) m.set(c, (m.get(c) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, 2);
}`, test: `return jsx({"f":"fromPy16","args":["'banana'","'abab'","'z'"]},["[[\\"a\\", 3], [\\"n\\", 2]]","[[\\"a\\", 2], [\\"b\\", 2]]","[[\\"z\\", 1]]"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy17\`. \`s.count(t)\` (without overlap)

- \`fromPy17('banana', 'an')\` → \`2\`
- \`fromPy17('aaaa', 'aa')\` → \`2\``, hi: `Function \`fromPy17\` likho. \`s.count(t)\` (bina overlap)

- \`fromPy17('banana', 'an')\` → \`2\`
- \`fromPy17('aaaa', 'aa')\` → \`2\`` }, starter: `function fromPy17(s, t) {
  
}`, solution: `function fromPy17(s, t) {
  return s.split(t).length - 1;
}`, test: `return jsx({"f":"fromPy17","args":["'banana', 'an'","'aaaa', 'aa'","'abc', 'x'"]},["2","2","0"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy18\`. \`f'{x:.2f}'\`

- \`fromPy18(3.14159)\` → \`"3.14"\`
- \`fromPy18(2)\` → \`"2.00"\``, hi: `Function \`fromPy18\` likho. \`f'{x:.2f}'\`

- \`fromPy18(3.14159)\` → \`"3.14"\`
- \`fromPy18(2)\` → \`"2.00"\`` }, starter: `function fromPy18(x) {
  
}`, solution: `function fromPy18(x) {
  return x.toFixed(2);
}`, test: 'return jsx({"f":"fromPy18","args":["3.14159","2"]},["\\"3.14\\"","\\"2.00\\""]);' } },
    { exercise: { task: { en: `Write the function \`fromPy19\`. \`f'{x:>5}'\`

- \`fromPy19(42)\` → \`"   42"\`
- \`fromPy19(123456)\` → \`"123456"\``, hi: `Function \`fromPy19\` likho. \`f'{x:>5}'\`

- \`fromPy19(42)\` → \`"   42"\`
- \`fromPy19(123456)\` → \`"123456"\`` }, starter: `function fromPy19(x) {
  
}`, solution: `function fromPy19(x) {
  return String(x).padStart(5);
}`, test: 'return jsx({"f":"fromPy19","args":["42","123456"]},["\\"   42\\"","\\"123456\\""]);' } },
    { exercise: { task: { en: `Write the function \`fromPy20\`. \`f'{n:,}'\` (1234567 → 1,234,567)

- \`fromPy20(1234567)\` → \`"1,234,567"\`
- \`fromPy20(12)\` → \`"12"\``, hi: `Function \`fromPy20\` likho. \`f'{n:,}'\` (1234567 → 1,234,567)

- \`fromPy20(1234567)\` → \`"1,234,567"\`
- \`fromPy20(12)\` → \`"12"\`` }, starter: `function fromPy20(n) {
  
}`, solution: `function fromPy20(n) {
  return n.toLocaleString('en-US');
}`, test: 'return jsx({"f":"fromPy20","args":["1234567","12","1000"]},["\\"1,234,567\\"","\\"12\\"","\\"1,000\\""]);' } },
    { exercise: { task: { en: `Write the function \`fromPy21\`. \`divmod(a, b)\` for positive numbers

- \`fromPy21(17, 5)\` → \`[3, 2]\`
- \`fromPy21(4, 9)\` → \`[0, 4]\``, hi: `Function \`fromPy21\` likho. \`divmod(a, b)\`, positive numbers

- \`fromPy21(17, 5)\` → \`[3, 2]\`
- \`fromPy21(4, 9)\` → \`[0, 4]\`` }, starter: `function fromPy21(a, b) {
  
}`, solution: `function fromPy21(a, b) {
  return [Math.floor(a / b), a % b];
}`, test: 'return jsx({"f":"fromPy21","args":["17, 5","4, 9"]},["[3, 2]","[0, 4]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy22\`. \`int(s, 2)\`

- \`fromPy22('1010')\` → \`10\`
- \`fromPy22('0')\` → \`0\``, hi: `Function \`fromPy22\` likho. \`int(s, 2)\`

- \`fromPy22('1010')\` → \`10\`
- \`fromPy22('0')\` → \`0\`` }, starter: `function fromPy22(s) {
  
}`, solution: `function fromPy22(s) {
  return parseInt(s, 2);
}`, test: `return jsx({"f":"fromPy22","args":["'1010'","'0'"]},["10","0"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy23\`. \`[x for sub in lists for x in sub]\`

- \`fromPy23([[1, 2], [], [3]])\` → \`[1, 2, 3]\`
- \`fromPy23([])\` → \`[]\``, hi: `Function \`fromPy23\` likho. \`[x for sub in lists for x in sub]\`

- \`fromPy23([[1, 2], [], [3]])\` → \`[1, 2, 3]\`
- \`fromPy23([])\` → \`[]\`` }, starter: `function fromPy23(lists) {
  
}`, solution: `function fromPy23(lists) {
  return lists.flat();
}`, test: 'return jsx({"f":"fromPy23","args":["[[1, 2], [], [3]]","[]"]},["[1, 2, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy24\`. \`list(dict.fromkeys(xs))\` (no doubles, order stays)

- \`fromPy24([3, 1, 3, 2, 1])\` → \`[3, 1, 2]\`
- \`fromPy24([])\` → \`[]\``, hi: `Function \`fromPy24\` likho. \`list(dict.fromkeys(xs))\` (double nahi, order wahi)

- \`fromPy24([3, 1, 3, 2, 1])\` → \`[3, 1, 2]\`
- \`fromPy24([])\` → \`[]\`` }, starter: `function fromPy24(xs) {
  
}`, solution: `function fromPy24(xs) {
  return [...new Set(xs)];
}`, test: 'return jsx({"f":"fromPy24","args":["[3, 1, 3, 2, 1]","[]"]},["[3, 1, 2]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy25\`. \`{**a, **b}\`

- \`fromPy25({ x: 1, y: 2 }, { y: 5 })\` → \`{ x: 1, y: 5 }\`
- \`fromPy25({}, {})\` → \`{}\``, hi: `Function \`fromPy25\` likho. \`{**a, **b}\`

- \`fromPy25({ x: 1, y: 2 }, { y: 5 })\` → \`{ x: 1, y: 5 }\`
- \`fromPy25({}, {})\` → \`{}\`` }, starter: `function fromPy25(a, b) {
  
}`, solution: `function fromPy25(a, b) {
  return { ...a, ...b };
}`, test: 'return jsx({"f":"fromPy25","args":["{ x: 1, y: 2 }, { y: 5 }","{}, {}"]},["{ x: 1, y: 5 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy26\`. \`[(i, x) for i, x in enumerate(xs, 1)]\`

- \`fromPy26(['a', 'b'])\` → \`[[1, "a"], [2, "b"]]\`
- \`fromPy26([])\` → \`[]\``, hi: `Function \`fromPy26\` likho. \`[(i, x) for i, x in enumerate(xs, 1)]\`

- \`fromPy26(['a', 'b'])\` → \`[[1, "a"], [2, "b"]]\`
- \`fromPy26([])\` → \`[]\`` }, starter: `function fromPy26(xs) {
  
}`, solution: `function fromPy26(xs) {
  return xs.map((x, i) => [i + 1, x]);
}`, test: `return jsx({"f":"fromPy26","args":["['a', 'b']","[]"]},["[[1, \\"a\\"], [2, \\"b\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`fromPy27\`. \`s.strip('.!')\`

- \`fromPy27('..hi!.')\` → \`"hi"\`
- \`fromPy27('a.b')\` → \`"a.b"\``, hi: `Function \`fromPy27\` likho. \`s.strip('.!')\`

- \`fromPy27('..hi!.')\` → \`"hi"\`
- \`fromPy27('a.b')\` → \`"a.b"\`` }, starter: `function fromPy27(s) {
  
}`, solution: `function fromPy27(s) {
  return s.replace(/^[.!]+|[.!]+$/g, '');
}`, test: `return jsx({"f":"fromPy27","args":["'..hi!.'","'a.b'","'!!'"]},["\\"hi\\"","\\"a.b\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromPy28\`. \`math.gcd(a, b)\`

- \`fromPy28(12, 18)\` → \`6\`
- \`fromPy28(7, 5)\` → \`1\``, hi: `Function \`fromPy28\` likho. \`math.gcd(a, b)\`

- \`fromPy28(12, 18)\` → \`6\`
- \`fromPy28(7, 5)\` → \`1\`` }, starter: `function fromPy28(a, b) {
  
}`, solution: `function fromPy28(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}`, test: 'return jsx({"f":"fromPy28","args":["12, 18","7, 5","0, 9"]},["6","1","9"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy29\`. \`list(itertools.accumulate(xs))\`

- \`fromPy29([1, 2, 3])\` → \`[1, 3, 6]\`
- \`fromPy29([])\` → \`[]\``, hi: `Function \`fromPy29\` likho. \`list(itertools.accumulate(xs))\`

- \`fromPy29([1, 2, 3])\` → \`[1, 3, 6]\`
- \`fromPy29([])\` → \`[]\`` }, starter: `function fromPy29(xs) {
  
}`, solution: `function fromPy29(xs) {
  let sum = 0;
  return xs.map((x) => (sum += x));
}`, test: 'return jsx({"f":"fromPy29","args":["[1, 2, 3]","[]","[5, -5]"]},["[1, 3, 6]","[]","[5, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy30\`. \`[xs[i:i + n] for i in range(0, len(xs), n)]\`

- \`fromPy30([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 4], [5]]\`
- \`fromPy30([], 3)\` → \`[]\``, hi: `Function \`fromPy30\` likho. \`[xs[i:i + n] for i in range(0, len(xs), n)]\`

- \`fromPy30([1, 2, 3, 4, 5], 2)\` → \`[[1, 2], [3, 4], [5]]\`
- \`fromPy30([], 3)\` → \`[]\`` }, starter: `function fromPy30(xs, n) {
  
}`, solution: `function fromPy30(xs, n) {
  return Array.from({ length: Math.ceil(xs.length / n) }, (_, i) =>
    xs.slice(i * n, i * n + n),
  );
}`, test: 'return jsx({"f":"fromPy30","args":["[1, 2, 3, 4, 5], 2","[], 3"]},["[[1, 2], [3, 4], [5]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy31\`. \`next((x for x in xs if x > n), None)\`

- \`fromPy31([1, 5, 9], 4)\` → \`5\`
- \`fromPy31([1], 4)\` → \`null\``, hi: `Function \`fromPy31\` likho. \`next((x for x in xs if x > n), None)\`

- \`fromPy31([1, 5, 9], 4)\` → \`5\`
- \`fromPy31([1], 4)\` → \`null\`` }, starter: `function fromPy31(xs, n) {
  
}`, solution: `function fromPy31(xs, n) {
  return xs.find((x) => x > n) ?? null;
}`, test: 'return jsx({"f":"fromPy31","args":["[1, 5, 9], 4","[1], 4"]},["5","null"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy32\`. \`sorted(set(a) & set(b))\` (numbers)

- \`fromPy32([3, 1, 2], [2, 3, 10])\` → \`[2, 3]\`
- \`fromPy32([1], [2])\` → \`[]\``, hi: `Function \`fromPy32\` likho. \`sorted(set(a) & set(b))\` (numbers)

- \`fromPy32([3, 1, 2], [2, 3, 10])\` → \`[2, 3]\`
- \`fromPy32([1], [2])\` → \`[]\`` }, starter: `function fromPy32(a, b) {
  
}`, solution: `function fromPy32(a, b) {
  return [...new Set(a)].filter((x) => b.includes(x)).sort((x, y) => x - y);
}`, test: 'return jsx({"f":"fromPy32","args":["[3, 1, 2], [2, 3, 10]","[1], [2]"]},["[2, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy33\`. \`''.join(c for c in s if c.isdigit())\`

- \`fromPy33('a1b22')\` → \`"122"\`
- \`fromPy33('x')\` → \`""\``, hi: `Function \`fromPy33\` likho. \`''.join(c for c in s if c.isdigit())\`

- \`fromPy33('a1b22')\` → \`"122"\`
- \`fromPy33('x')\` → \`""\`` }, starter: `function fromPy33(s) {
  
}`, solution: `function fromPy33(s) {
  return s.replace(/\\D/g, '');
}`, test: `return jsx({"f":"fromPy33","args":["'a1b22'","'x'"]},["\\"122\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromPy34\`. \`functools.reduce(lambda a, b: a * b, xs, 1)\`

- \`fromPy34([2, 3, 4])\` → \`24\`
- \`fromPy34([])\` → \`1\``, hi: `Function \`fromPy34\` likho. \`functools.reduce(lambda a, b: a * b, xs, 1)\`

- \`fromPy34([2, 3, 4])\` → \`24\`
- \`fromPy34([])\` → \`1\`` }, starter: `function fromPy34(xs) {
  
}`, solution: `function fromPy34(xs) {
  return xs.reduce((a, b) => a * b, 1);
}`, test: 'return jsx({"f":"fromPy34","args":["[2, 3, 4]","[]"]},["24","1"]);' } },
    { exercise: { task: { en: `Write the function \`fromPy35\`. \`min(d, key=d.get)\`

- \`fromPy35({ a: 3, b: 1 })\` → \`"b"\`
- \`fromPy35({ z: 0 })\` → \`"z"\``, hi: `Function \`fromPy35\` likho. \`min(d, key=d.get)\`

- \`fromPy35({ a: 3, b: 1 })\` → \`"b"\`
- \`fromPy35({ z: 0 })\` → \`"z"\`` }, starter: `function fromPy35(d) {
  
}`, solution: `function fromPy35(d) {
  return Object.keys(d).reduce((m, k) => (d[k] < d[m] ? k : m));
}`, test: 'return jsx({"f":"fromPy35","args":["{ a: 3, b: 1 }","{ z: 0 }"]},["\\"b\\"","\\"z\\""]);' } },
    { exercise: { task: { en: `Write the function \`fromPy36\`. \`bin(n)[2:].zfill(8)\`

- \`fromPy36(5)\` → \`"00000101"\`
- \`fromPy36(255)\` → \`"11111111"\``, hi: `Function \`fromPy36\` likho. \`bin(n)[2:].zfill(8)\`

- \`fromPy36(5)\` → \`"00000101"\`
- \`fromPy36(255)\` → \`"11111111"\`` }, starter: `function fromPy36(n) {
  
}`, solution: `function fromPy36(n) {
  return n.toString(2).padStart(8, '0');
}`, test: 'return jsx({"f":"fromPy36","args":["5","255"]},["\\"00000101\\"","\\"11111111\\""]);' } },
  ],
};
