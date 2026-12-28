export default {
  id: 'js-iv-own-arrays',
  title: { en: '"Write map yourself": array methods from scratch', hi: '"map khud likho": array methods zero se' },
  blocks: [
    { en: 'The classic of every JavaScript interview: rebuild a built-in method. The interviewer does not want to see whether you know it by heart, but whether you understand callbacks, empty places and return values. **Forbidden: the method itself.**', hi: 'Har JavaScript interview ka classic: built-in method khud banao. Interviewer dekhna chahta hai ki callbacks, khaali jagah aur return values samajhte ho. **Mana hai: wahi method use karna.**' },
    { exercise: { task: { en: `Write the function \`ownMap\`. \`map\` from scratch: \`f\` gets \`(value, index, list)\`; the original stays as it is.

- \`ownMap([1, 2, 3], (x) => x * 2)\` → \`[2, 4, 6]\`
- \`ownMap(['a', 'b'], (x, i) => x + i)\` → \`["a0", "b1"]\``, hi: `Function \`ownMap\` likho. \`map\` zero se: \`f\` ko \`(value, index, list)\`; original waisa hi.

- \`ownMap([1, 2, 3], (x) => x * 2)\` → \`[2, 4, 6]\`
- \`ownMap(['a', 'b'], (x, i) => x + i)\` → \`["a0", "b1"]\`` }, starter: `function ownMap(list, f) {
  
}`, solution: `function ownMap(list, f) {
  const out = [];
  for (let i = 0; i < list.length; i++) out.push(f(list[i], i, list));
  return out;
}`, test: `return jsx({"f":"ownMap","args":["[1, 2, 3], (x) => x * 2","['a', 'b'], (x, i) => x + i","[], (x) => x"],"src":[["!/\\\\.map\\\\(/","Without \`.map(\`","Bina \`.map(\`"]]},["[2, 4, 6]","[\\"a0\\", \\"b1\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`ownFilter\`. \`filter\` from scratch.

- \`ownFilter([1, 2, 3, 4], (x) => x % 2 === 0)\` → \`[2, 4]\`
- \`ownFilter(['a', 'b', 'c'], (x, i) => i > 0)\` → \`["b", "c"]\``, hi: `Function \`ownFilter\` likho. \`filter\` zero se.

- \`ownFilter([1, 2, 3, 4], (x) => x % 2 === 0)\` → \`[2, 4]\`
- \`ownFilter(['a', 'b', 'c'], (x, i) => i > 0)\` → \`["b", "c"]\`` }, starter: `function ownFilter(list, f) {
  
}`, solution: `function ownFilter(list, f) {
  const out = [];
  for (let i = 0; i < list.length; i++)
    if (f(list[i], i, list)) out.push(list[i]);
  return out;
}`, test: `return jsx({"f":"ownFilter","args":["[1, 2, 3, 4], (x) => x % 2 === 0","['a', 'b', 'c'], (x, i) => i > 0"],"src":[["!/\\\\.filter\\\\(/","Without \`.filter(\`","Bina \`.filter(\`"]]},["[2, 4]","[\\"b\\", \\"c\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`ownReduce\`. \`reduce\` from scratch: without a start value the first element is the start; empty list without start: \`TypeError\`. (Tip: \`...rest\` tells whether a start was given.)

- \`ownReduce([1, 2, 3], (a, b) => a + b)\` → \`6\`
- \`ownReduce([1, 2, 3], (a, b) => a + b, 10)\` → \`16\``, hi: `Function \`ownReduce\` likho. \`reduce\` zero se: start na ho toh pehla element start; khaali list bina start: \`TypeError\`. (Tip: \`...rest\` se pata chale start diya ya nahi.)

- \`ownReduce([1, 2, 3], (a, b) => a + b)\` → \`6\`
- \`ownReduce([1, 2, 3], (a, b) => a + b, 10)\` → \`16\`` }, starter: `function ownReduce(list, f, ...rest) {
  
}`, solution: `function ownReduce(list, f, ...rest) {
  let i = 0;
  let sum = rest[0];
  if (!rest.length) {
    if (!list.length) throw new TypeError('empty list without a start');
    sum = list[i++];
  }
  for (; i < list.length; i++) sum = f(sum, list[i], i, list);
  return sum;
}`, test: `return jsx({"f":"ownReduce","args":["[1, 2, 3], (a, b) => a + b","[1, 2, 3], (a, b) => a + b, 10","[], (a, b) => a + b, 5","[], (a, b) => a + b","['a'], (a, b) => a + b, undefined"],"src":[["!/\\\\.reduce\\\\(/","Without \`.reduce(\`","Bina \`.reduce(\`"]]},["6","16","5","throws TypeError","\\"undefineda\\""]);` } },
    { exercise: { task: { en: `Write the function \`ownFlat\`. \`flat(depth)\` from scratch; \`Infinity\` is allowed, 1 is the default.

- \`ownFlat([1, [2, [3, [4]]]])\` → \`[1, 2, [3, [4]]]\`
- \`ownFlat([1, [2, [3, [4]]]], 2)\` → \`[1, 2, 3, [4]]\``, hi: `Function \`ownFlat\` likho. \`flat(depth)\` zero se; \`Infinity\` bhi, default 1.

- \`ownFlat([1, [2, [3, [4]]]])\` → \`[1, 2, [3, [4]]]\`
- \`ownFlat([1, [2, [3, [4]]]], 2)\` → \`[1, 2, 3, [4]]\`` }, starter: `function ownFlat(list, depth = 1) {
  
}`, solution: `function ownFlat(list, depth = 1) {
  const out = [];
  for (const x of list) {
    if (Array.isArray(x) && depth > 0) out.push(...ownFlat(x, depth - 1));
    else out.push(x);
  }
  return out;
}`, test: 'return jsx({"f":"ownFlat","args":["[1, [2, [3, [4]]]]","[1, [2, [3, [4]]]], 2","[[[[5]]]], Infinity"],"src":[["!/\\\\.flat/","Without `.flat`","Bina `.flat`"]]},["[1, 2, [3, [4]]]","[1, 2, 3, [4]]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`ownSome\`. \`some\` and \`every\` in one: \`[some, every]\`, and \`f\` is called as few times as possible. Give also the number of calls.

- \`ownSome([1, 2, 3], (x) => x > 1)\` → \`[true, false, 2]\`
- \`ownSome([], (x) => x)\` → \`[false, true, 0]\``, hi: `Function \`ownSome\` likho. \`some\` aur \`every\` ek saath: \`[some, every]\`, \`f\` kam se kam baar chale. Calls ki ginti bhi do.

- \`ownSome([1, 2, 3], (x) => x > 1)\` → \`[true, false, 2]\`
- \`ownSome([], (x) => x)\` → \`[false, true, 0]\`` }, starter: `function ownSome(list, f) {
  
}`, solution: `function ownSome(list, f) {
  let some = false;
  let every = true;
  let calls = 0;
  for (const x of list) {
    if (some && !every) break;
    calls++;
    if (f(x)) some = true;
    else every = false;
  }
  return [some, every, calls];
}`, test: 'return jsx({"f":"ownSome","args":["[1, 2, 3], (x) => x > 1","[], (x) => x","[2, 2], (x) => x === 2"],"src":[["!/\\\\.some\\\\(|\\\\.every\\\\(/","Without `.some(` and `.every(`","Bina `.some(` aur `.every(`"]]},["[true, false, 2]","[false, true, 0]","[true, true, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`ownIncludes\`. \`includes\` from scratch: \`NaN\` is found, \`0\` equals \`-0\`.

- \`ownIncludes([1, NaN], NaN)\` → \`true\`
- \`ownIncludes([0], -0)\` → \`true\``, hi: `Function \`ownIncludes\` likho. \`includes\` zero se: \`NaN\` mile, \`0\` = \`-0\`.

- \`ownIncludes([1, NaN], NaN)\` → \`true\`
- \`ownIncludes([0], -0)\` → \`true\`` }, starter: `function ownIncludes(list, x) {
  
}`, solution: `function ownIncludes(list, x) {
  for (const y of list) if (y === x || (y !== y && x !== x)) return true;
  return false;
}`, test: `return jsx({"f":"ownIncludes","args":["[1, NaN], NaN","[0], -0","['1'], 1"],"src":[["!/\\\\.includes\\\\(|\\\\.indexOf\\\\(/","Without \`.includes(\` and \`.indexOf(\`","Bina \`.includes(\` aur \`.indexOf(\`"]]},["true","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`ownSplice\`. \`splice(start, count, ...items)\` from scratch **without** changing the list: \`[removed, rest]\`. A negative start counts from the end.

- \`ownSplice([1, 2, 3, 4], 1, 2, 'x')\` → \`[[2, 3], [1, "x", 4]]\`
- \`ownSplice([1, 2, 3], -1, 1)\` → \`[[3], [1, 2]]\``, hi: `Function \`ownSplice\` likho. \`splice(start, count, ...items)\` zero se, list badle **bina**: \`[removed, rest]\`. Negative start ant se.

- \`ownSplice([1, 2, 3, 4], 1, 2, 'x')\` → \`[[2, 3], [1, "x", 4]]\`
- \`ownSplice([1, 2, 3], -1, 1)\` → \`[[3], [1, 2]]\`` }, starter: `function ownSplice(list, start, count, ...items) {
  
}`, solution: `function ownSplice(list, start, count, ...items) {
  const from =
    start < 0
      ? Math.max(0, list.length + start)
      : Math.min(start, list.length);
  return [
    list.slice(from, from + count),
    [...list.slice(0, from), ...items, ...list.slice(from + count)],
  ];
}`, test: `return jsx({"f":"ownSplice","args":["[1, 2, 3, 4], 1, 2, 'x'","[1, 2, 3], -1, 1","[1, 2], 9, 1, 3"]},["[[2, 3], [1, \\"x\\", 4]]","[[3], [1, 2]]","[[], [1, 2, 3]]"]);` } },
    { exercise: { task: { en: `Write the function \`ownSortBy\`. \`sort(compare)\` from scratch, stable (equal elements keep their order), new list: merge sort.

- \`ownSortBy([3, 1, 2], (a, b) => a - b)\` → \`[1, 2, 3]\`
- \`ownSortBy([{ n: 1, k: 'a' }, { n: 0, k: 'b' }, { n: 1, k: 'c' }], (a, b) => a.n - b.n)\` → \`[{ n: 0, k: "b" }, { n: 1, k: "a" }, { n: 1, k: "c" }]\``, hi: `Function \`ownSortBy\` likho. \`sort(compare)\` zero se, stable (barabar apna order rakhein), nayi list: merge sort.

- \`ownSortBy([3, 1, 2], (a, b) => a - b)\` → \`[1, 2, 3]\`
- \`ownSortBy([{ n: 1, k: 'a' }, { n: 0, k: 'b' }, { n: 1, k: 'c' }], (a, b) => a.n - b.n)\` → \`[{ n: 0, k: "b" }, { n: 1, k: "a" }, { n: 1, k: "c" }]\`` }, starter: `function ownSortBy(list, compare) {
  
}`, solution: `function ownSortBy(list, compare) {
  if (list.length < 2) return [...list];
  const middle = list.length >> 1;
  const left = ownSortBy(list.slice(0, middle), compare);
  const right = ownSortBy(list.slice(middle), compare);
  const out = [];
  let i = 0;
  let k = 0;
  while (i < left.length || k < right.length) {
    if (
      k >= right.length ||
      (i < left.length && compare(left[i], right[k]) <= 0)
    )
      out.push(left[i++]);
    else out.push(right[k++]);
  }
  return out;
}`, test: `return jsx({"f":"ownSortBy","args":["[3, 1, 2], (a, b) => a - b","[{ n: 1, k: 'a' }, { n: 0, k: 'b' }, { n: 1, k: 'c' }], (a, b) => a.n - b.n","[], (a, b) => 0"],"src":[["!/\\\\.sort\\\\(|toSorted/","Without \`.sort(\`","Bina \`.sort(\`"]]},["[1, 2, 3]",["[{ n: 0, k: \\"b\\" }, { n: 1, k: \\"a\\" }, { n: 1, k: \\"c\\" }]","[{ k: \\"b\\", n: 0 }, { k: \\"a\\", n: 1 }, { k: \\"c\\", n: 1 }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`ownConcat\`. \`concat\` from scratch: lists are taken apart (one level), everything else is appended.

- \`ownConcat([1], [2, [3]], 4)\` → \`[1, 2, [3], 4]\`
- \`ownConcat([], 'ab')\` → \`["ab"]\``, hi: `Function \`ownConcat\` likho. \`concat\` zero se: lists ek level khulein, baaki sab jude.

- \`ownConcat([1], [2, [3]], 4)\` → \`[1, 2, [3], 4]\`
- \`ownConcat([], 'ab')\` → \`["ab"]\`` }, starter: `function ownConcat(list, ...more) {
  
}`, solution: `function ownConcat(list, ...more) {
  const out = [...list];
  for (const x of more)
    if (Array.isArray(x)) for (const y of x) out.push(y);
    else out.push(x);
  return out;
}`, test: `return jsx({"f":"ownConcat","args":["[1], [2, [3]], 4","[], 'ab'"],"src":[["!/\\\\.concat\\\\(/","Without \`.concat(\`","Bina \`.concat(\`"]]},["[1, 2, [3], 4]","[\\"ab\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`ownFrom\`. \`Array.from\` from scratch: for iterables (\`Set\`, text) and for \`{ length: 3 }\`, with an optional function.

- \`ownFrom('abc')\` → \`["a", "b", "c"]\`
- \`ownFrom({ length: 3 }, (_, i) => i * i)\` → \`[0, 1, 4]\``, hi: `Function \`ownFrom\` likho. \`Array.from\` zero se: iterables (\`Set\`, text) aur \`{ length: 3 }\` ke liye, optional function ke saath.

- \`ownFrom('abc')\` → \`["a", "b", "c"]\`
- \`ownFrom({ length: 3 }, (_, i) => i * i)\` → \`[0, 1, 4]\`` }, starter: `function ownFrom(source, f = (x) => x) {
  
}`, solution: `function ownFrom(source, f = (x) => x) {
  const out = [];
  if (source[Symbol.iterator]) {
    for (const x of source) out.push(f(x, out.length));
  } else {
    for (let i = 0; i < source.length; i++) out.push(f(source[i], i));
  }
  return out;
}`, test: `return jsx({"f":"ownFrom","args":["'abc'","{ length: 3 }, (_, i) => i * i","new Set([1, 1, 2]), (x) => x + 1"],"src":[["!/Array\\\\.from/","Without \`Array.from\`","Bina \`Array.from\`"]]},["[\\"a\\", \\"b\\", \\"c\\"]","[0, 1, 4]","[2, 3]"]);` } },
    { exercise: { task: { en: `Write the function \`ownGroupBy\`. \`Object.groupBy\` from scratch.

- \`ownGroupBy([1, 2, 3], (x) => (x % 2 ? 'odd' : 'even'))\` → \`{ odd: [1, 3], even: [2] }\`
- \`ownGroupBy([], (x) => x)\` → \`{}\``, hi: `Function \`ownGroupBy\` likho. \`Object.groupBy\` zero se.

- \`ownGroupBy([1, 2, 3], (x) => (x % 2 ? 'odd' : 'even'))\` → \`{ odd: [1, 3], even: [2] }\`
- \`ownGroupBy([], (x) => x)\` → \`{}\`` }, starter: `function ownGroupBy(list, f) {
  
}`, solution: `function ownGroupBy(list, f) {
  const out = {};
  list.forEach((x, i) => {
    (out[f(x, i)] ??= []).push(x);
  });
  return out;
}`, test: `return jsx({"f":"ownGroupBy","args":["[1, 2, 3], (x) => (x % 2 ? 'odd' : 'even')","[], (x) => x"],"src":[["!/groupBy\\\\(l|\\\\.groupBy/","Without \`groupBy\`","Bina \`groupBy\`"]]},[["{ odd: [1, 3], even: [2] }","{ even: [2], odd: [1, 3] }"],"{}"]);` } },
  ],
};
