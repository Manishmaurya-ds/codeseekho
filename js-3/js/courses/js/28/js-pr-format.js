export default {
  id: 'js-pr-format',
  title: { en: 'Make text for people', hi: 'Logon ke liye text banao' },
  blocks: [
    { exercise: { task: { en: `Write the function \`centerText\`. Centre a text in \`width\` signs with \`fill\`; an odd rest goes to the right.

- \`centerText('tea', 9, '*')\` → \`"***tea***"\`
- \`centerText('ab', 5, '-')\` → \`"-ab--"\``, hi: `Function \`centerText\` likho. Text ko \`width\` signs mein \`fill\` se beech mein; bacha hua daayein.

- \`centerText('tea', 9, '*')\` → \`"***tea***"\`
- \`centerText('ab', 5, '-')\` → \`"-ab--"\`` }, starter: `function centerText(t, width, fill) {
  
}`, solution: `function centerText(t, width, fill) {
  return t
    .padStart(
      t.length + Math.floor(Math.max(0, width - t.length) / 2),
      fill,
    )
    .padEnd(width, fill);
}`, test: `return jsx({"f":"centerText","args":["'tea', 9, '*'","'ab', 5, '-'","'long', 2, '.'"]},["\\"***tea***\\"","\\"-ab--\\"","\\"long\\""]);` } },
    { exercise: { task: { en: `Write the function \`boxText\`. Lines of text in a frame of \`+-|\`.

- \`boxText(['Hi', 'there'])\` → \`"+-------+\\n| Hi    |\\n| there |\\n+-------+"\`
- \`boxText(['x'])\` → \`"+---+\\n| x |\\n+---+"\``, hi: `Function \`boxText\` likho. Text ki lines \`+-|\` ke frame mein.

- \`boxText(['Hi', 'there'])\` → \`"+-------+\\n| Hi    |\\n| there |\\n+-------+"\`
- \`boxText(['x'])\` → \`"+---+\\n| x |\\n+---+"\`` }, starter: `function boxText(lines) {
  
}`, solution: `function boxText(lines) {
  const w = Math.max(...lines.map((l) => l.length));
  const edge = \`+\${'-'.repeat(w + 2)}+\`;
  return [edge, ...lines.map((l) => \`| \${l.padEnd(w)} |\`), edge].join('\\n');
}`, test: `return jsx({"f":"boxText","args":["['Hi', 'there']","['x']"]},["\\"+-------+\\\\n| Hi    |\\\\n| there |\\\\n+-------+\\"","\\"+---+\\\\n| x |\\\\n+---+\\""]);` } },
    { exercise: { task: { en: `Write the function \`receipt\`. Lines \`{ name, price }\`: name on the left, price with two digits on the right, \`width\` signs, dots between.

- \`receipt([{ name: 'Tea', price: 20 }, { name: 'Cake', price: 45.5 }], 16)\` → \`"Tea........20.00\\nCake.......45.50"\`
- \`receipt([{ name: 'A', price: 1 }], 8)\` → \`"A...1.00"\``, hi: `Function \`receipt\` likho. Lines \`{ name, price }\`: naam baayein, price do digits daayein, \`width\` signs, beech mein dots.

- \`receipt([{ name: 'Tea', price: 20 }, { name: 'Cake', price: 45.5 }], 16)\` → \`"Tea........20.00\\nCake.......45.50"\`
- \`receipt([{ name: 'A', price: 1 }], 8)\` → \`"A...1.00"\`` }, starter: `function receipt(items, width) {
  
}`, solution: `function receipt(items, width) {
  return items
    .map(({ name, price }) => {
      const p = price.toFixed(2);
      return name + '.'.repeat(width - name.length - p.length) + p;
    })
    .join('\\n');
}`, test: `return jsx({"f":"receipt","args":["[{ name: 'Tea', price: 20 }, { name: 'Cake', price: 45.5 }], 16","[{ name: 'A', price: 1 }], 8"]},["\\"Tea........20.00\\\\nCake.......45.50\\"","\\"A...1.00\\""]);` } },
    { exercise: { task: { en: `Write the function \`barText\`. A bar chart as text: \`'Pune ████ 40'\`; the biggest value has \`max\` blocks, names padded.

- \`barText({ Pune: 40, Goa: 10 }, 4)\` → \`"Pune ████ 40\\nGoa  █ 10"\`
- \`barText({ A: 5 }, 2)\` → \`"A ██ 5"\``, hi: `Function \`barText\` likho. Text mein bar chart: \`'Pune ████ 40'\`; sabse badi value ke \`max\` blocks, naam barabar chaude.

- \`barText({ Pune: 40, Goa: 10 }, 4)\` → \`"Pune ████ 40\\nGoa  █ 10"\`
- \`barText({ A: 5 }, 2)\` → \`"A ██ 5"\`` }, starter: `function barText(data, max) {
  
}`, solution: `function barText(data, max) {
  const w = Math.max(...Object.keys(data).map((k) => k.length));
  const top = Math.max(...Object.values(data));
  return Object.entries(data)
    .map(
      ([k, v]) =>
        \`\${k.padEnd(w)} \${'█'.repeat(Math.round((v / top) * max))} \${v}\`,
    )
    .join('\\n');
}`, test: 'return jsx({"f":"barText","args":["{ Pune: 40, Goa: 10 }, 4","{ A: 5 }, 2"]},["\\"Pune ████ 40\\\\nGoa  █ 10\\"","\\"A ██ 5\\""]);' } },
    { exercise: { task: { en: `Write the function \`sparkline\`. Values as \`▁▂▃▄▅▆▇█\`: smallest the first, biggest the last sign.

- \`sparkline([1, 5, 3, 8])\` → \`"▁▅▃█"\`
- \`sparkline([2, 2])\` → \`"▁▁"\``, hi: `Function \`sparkline\` likho. Values \`▁▂▃▄▅▆▇█\` mein: sabse chhoti pehla, sabse badi aakhri sign.

- \`sparkline([1, 5, 3, 8])\` → \`"▁▅▃█"\`
- \`sparkline([2, 2])\` → \`"▁▁"\`` }, starter: `function sparkline(list) {
  
}`, solution: `function sparkline(list) {
  const a = Math.min(...list);
  const d = Math.max(...list) - a;
  return list
    .map((v) => '▁▂▃▄▅▆▇█'[d ? Math.round(((v - a) / d) * 7) : 0])
    .join('');
}`, test: 'return jsx({"f":"sparkline","args":["[1, 5, 3, 8]","[2, 2]","[0, 7]"]},["\\"▁▅▃█\\"","\\"▁▁\\"","\\"▁█\\""]);' } },
    { exercise: { task: { en: `Write the function \`starRating\`. \`3.5\` → \`'★★★½☆'\` (halves, rounded).

- \`starRating(3.5)\` → \`"★★★½☆"\`
- \`starRating(5)\` → \`"★★★★★"\``, hi: `Function \`starRating\` likho. \`3.5\` → \`'★★★½☆'\` (aadhe, rounded).

- \`starRating(3.5)\` → \`"★★★½☆"\`
- \`starRating(5)\` → \`"★★★★★"\`` }, starter: `function starRating(n) {
  
}`, solution: `function starRating(n) {
  const h = Math.round(n * 2);
  return (
    '★'.repeat(h >> 1) +
    (h % 2 ? '½' : '') +
    '☆'.repeat(5 - Math.ceil(h / 2))
  );
}`, test: 'return jsx({"f":"starRating","args":["3.5","5","0.2","2.3"]},["\\"★★★½☆\\"","\\"★★★★★\\"","\\"☆☆☆☆☆\\"","\\"★★½☆☆\\""]);' } },
    { exercise: { task: { en: `Write the function \`oxfordList\`. \`'A, B, and C'\`, \`'A and B'\`, \`'A'\`.

- \`oxfordList(['A', 'B', 'C'])\` → \`"A, B, and C"\`
- \`oxfordList(['A', 'B'])\` → \`"A and B"\``, hi: `Function \`oxfordList\` likho. \`'A, B, and C'\`, \`'A and B'\`, \`'A'\`.

- \`oxfordList(['A', 'B', 'C'])\` → \`"A, B, and C"\`
- \`oxfordList(['A', 'B'])\` → \`"A and B"\`` }, starter: `function oxfordList(l) {
  
}`, solution: `function oxfordList(l) {
  return l.length < 3
    ? l.join(' and ')
    : \`\${l.slice(0, -1).join(', ')}, and \${l.at(-1)}\`;
}`, test: `return jsx({"f":"oxfordList","args":["['A', 'B', 'C']","['A', 'B']","[]"]},["\\"A, B, and C\\"","\\"A and B\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`likesText\`. \`'Nobody likes this'\`, \`'A likes this'\`, \`'A and B like this'\`, \`'A, B and C like this'\`, \`'A, B and 2 others like this'\`.

- \`likesText([])\` → \`"Nobody likes this"\`
- \`likesText(['A'])\` → \`"A likes this"\``, hi: `Function \`likesText\` likho. \`'Nobody likes this'\`, \`'A likes this'\`, \`'A and B like this'\`, \`'A, B and C like this'\`, \`'A, B and 2 others like this'\`.

- \`likesText([])\` → \`"Nobody likes this"\`
- \`likesText(['A'])\` → \`"A likes this"\`` }, starter: `function likesText(n) {
  
}`, solution: `function likesText(n) {
  if (!n.length) return 'Nobody likes this';
  if (n.length === 1) return \`\${n[0]} likes this\`;
  if (n.length === 2) return \`\${n[0]} and \${n[1]} like this\`;
  return n.length === 3
    ? \`\${n[0]}, \${n[1]} and \${n[2]} like this\`
    : \`\${n[0]}, \${n[1]} and \${n.length - 2} others like this\`;
}`, test: `return jsx({"f":"likesText","args":["[]","['A']","['A', 'B', 'C']","['A', 'B', 'C', 'D']"]},["\\"Nobody likes this\\"","\\"A likes this\\"","\\"A, B and C like this\\"","\\"A, B and 2 others like this\\""]);` } },
    { exercise: { task: { en: `Write the function \`shortNumber\`. 1500 → \`'1.5K'\`, 2300000 → \`'2.3M'\`, below 1000 as it is; \`.0\` is left out.

- \`shortNumber(1500)\` → \`"1.5K"\`
- \`shortNumber(2300000)\` → \`"2.3M"\``, hi: `Function \`shortNumber\` likho. 1500 → \`'1.5K'\`, 2300000 → \`'2.3M'\`, 1000 se kam waisa; \`.0\` nahi.

- \`shortNumber(1500)\` → \`"1.5K"\`
- \`shortNumber(2300000)\` → \`"2.3M"\`` }, starter: `function shortNumber(n) {
  
}`, solution: `function shortNumber(n) {
  for (const [v, s] of [
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ])
    if (n >= v) return \`\${String(Math.floor((n / v) * 10) / 10)}\${s}\`;
  return String(n);
}`, test: 'return jsx({"f":"shortNumber","args":["1500","2300000","999","2000"]},["\\"1.5K\\"","\\"2.3M\\"","\\"999\\"","\\"2K\\""]);' } },
    { exercise: { task: { en: `Write the function \`indianShort\`. 150000 → \`'1.5 L'\`, 23000000 → \`'2.3 Cr'\`, 4500 → \`'4.5 K'\`.

- \`indianShort(150000)\` → \`"1.5 L"\`
- \`indianShort(23000000)\` → \`"2.3 Cr"\``, hi: `Function \`indianShort\` likho. 150000 → \`'1.5 L'\`, 23000000 → \`'2.3 Cr'\`, 4500 → \`'4.5 K'\`.

- \`indianShort(150000)\` → \`"1.5 L"\`
- \`indianShort(23000000)\` → \`"2.3 Cr"\`` }, starter: `function indianShort(n) {
  
}`, solution: `function indianShort(n) {
  for (const [v, s] of [
    [1e7, 'Cr'],
    [1e5, 'L'],
    [1e3, 'K'],
  ])
    if (n >= v) return \`\${Math.floor((n / v) * 10) / 10} \${s}\`;
  return String(n);
}`, test: 'return jsx({"f":"indianShort","args":["150000","23000000","4500","80"]},["\\"1.5 L\\"","\\"2.3 Cr\\"","\\"4.5 K\\"","\\"80\\""]);' } },
    { exercise: { task: { en: `Write the function \`middleCut\`. Long file names: \`'holiday-photo-goa.jpg'\` in 12 signs → \`'holid…oa.jpg'\`: \`…\` in the middle, the front gets one more if odd.

- \`middleCut('holiday-photo-goa.jpg', 12)\` → \`"holida…a.jpg"\`
- \`middleCut('a.txt', 10)\` → \`"a.txt"\``, hi: `Function \`middleCut\` likho. Lambe file naam: 12 signs mein \`'holid…oa.jpg'\` jaisa: beech mein \`…\`, odd ho toh aage ek zyada.

- \`middleCut('holiday-photo-goa.jpg', 12)\` → \`"holida…a.jpg"\`
- \`middleCut('a.txt', 10)\` → \`"a.txt"\`` }, starter: `function middleCut(t, n) {
  
}`, solution: `function middleCut(t, n) {
  if (t.length <= n) return t;
  const front = Math.ceil((n - 1) / 2);
  return \`\${t.slice(0, front)}…\${t.slice(t.length - (n - 1 - front))}\`;
}`, test: `return jsx({"f":"middleCut","args":["'holiday-photo-goa.jpg', 12","'a.txt', 10"]},["\\"holida…a.jpg\\"","\\"a.txt\\""]);` } },
    { exercise: { task: { en: `Write the function \`columnsText\`. Print a list in \`k\` columns, filled row by row, columns as wide as the longest word plus 2 (no spaces at the end).

- \`columnsText(['tea', 'milk', 'rice', 'dal', 'oil'], 3)\` → \`"tea   milk  rice\\ndal   oil"\`
- \`columnsText(['a'], 2)\` → \`"a"\``, hi: `Function \`columnsText\` likho. List \`k\` columns mein, row by row, column sabse lambe word plus 2 (end mein space nahi).

- \`columnsText(['tea', 'milk', 'rice', 'dal', 'oil'], 3)\` → \`"tea   milk  rice\\ndal   oil"\`
- \`columnsText(['a'], 2)\` → \`"a"\`` }, starter: `function columnsText(l, k) {
  
}`, solution: `function columnsText(l, k) {
  const w = Math.max(...l.map((x) => x.length)) + 2;
  const out = [];
  for (let i = 0; i < l.length; i += k)
    out.push(
      l
        .slice(i, i + k)
        .map((x) => x.padEnd(w))
        .join('')
        .trimEnd(),
    );
  return out.join('\\n');
}`, test: `return jsx({"f":"columnsText","args":["['tea', 'milk', 'rice', 'dal', 'oil'], 3","['a'], 2"]},["\\"tea   milk  rice\\\\ndal   oil\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`justify\`. Blocks: fill a line of words up to \`width\` by spreading spaces evenly, more on the left; one word stays.

- \`justify(['This', 'is', 'an'], 16)\` → \`"This    is    an"\`
- \`justify(['tea'], 6)\` → \`"tea"\``, hi: `Function \`justify\` likho. Words ki line \`width\` tak, spaces barabar baanto, zyada baayein; ek word waisa.

- \`justify(['This', 'is', 'an'], 16)\` → \`"This    is    an"\`
- \`justify(['tea'], 6)\` → \`"tea"\`` }, starter: `function justify(words, width) {
  
}`, solution: `function justify(words, width) {
  if (words.length === 1) return words[0];
  const gaps = words.length - 1;
  const free = width - words.join('').length;
  return words
    .map((w, i) =>
      i < gaps
        ? w +
          ' '.repeat(Math.floor(free / gaps) + (i < free % gaps ? 1 : 0))
        : w,
    )
    .join('');
}`, test: `return jsx({"f":"justify","args":["['This', 'is', 'an'], 16","['tea'], 6"]},["\\"This    is    an\\"","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`indentJson\`. Write \`{ a: 1, b: [2] }\` for people: \`a: 1\` lines, nested with two more spaces, lists with \`- \`.

- \`indentJson({ a: 1, b: [2, 3], c: { d: 'x' } })\` → \`"a: 1\\nb:\\n  - 2\\n  - 3\\nc:\\n  d: x"\`
- \`indentJson({ n: null })\` → \`"n: null"\``, hi: `Function \`indentJson\` likho. \`{ a: 1, b: [2] }\` logon ke liye: \`a: 1\` lines, nested do spaces aur, lists \`- \`.

- \`indentJson({ a: 1, b: [2, 3], c: { d: 'x' } })\` → \`"a: 1\\nb:\\n  - 2\\n  - 3\\nc:\\n  d: x"\`
- \`indentJson({ n: null })\` → \`"n: null"\`` }, starter: `function indentJson(o, pad = '') {
  
}`, solution: `function indentJson(o, pad = '') {
  return Object.entries(o)
    .map(([k, v]) => {
      const key = Array.isArray(o) ? '-' : \`\${k}:\`;
      return v !== null && typeof v === 'object'
        ? \`\${pad}\${key}\\n\${indentJson(v, \`\${pad}  \`)}\`
        : \`\${pad}\${key} \${v}\`;
    })
    .join('\\n');
}`, test: `return jsx({"f":"indentJson","args":["{ a: 1, b: [2, 3], c: { d: 'x' } }","{ n: null }"]},["\\"a: 1\\\\nb:\\\\n  - 2\\\\n  - 3\\\\nc:\\\\n  d: x\\"","\\"n: null\\""]);` } },
    { exercise: { task: { en: `Write the function \`pluralRule\`. Words by number in the form \`{ one, other, zero? }\`, \`#\` is the number.

- \`pluralRule(0, { zero: 'no mail', one: '# mail', other: '# mails' })\` → \`"no mail"\`
- \`pluralRule(1, { one: '# mail', other: '# mails' })\` → \`"1 mail"\``, hi: `Function \`pluralRule\` likho. Number ke hisaab se words \`{ one, other, zero? }\`, \`#\` number hai.

- \`pluralRule(0, { zero: 'no mail', one: '# mail', other: '# mails' })\` → \`"no mail"\`
- \`pluralRule(1, { one: '# mail', other: '# mails' })\` → \`"1 mail"\`` }, starter: `function pluralRule(n, f) {
  
}`, solution: `function pluralRule(n, f) {
  return ((n === 0 && f.zero) || (n === 1 ? f.one : f.other)).replace(
    '#',
    n,
  );
}`, test: `return jsx({"f":"pluralRule","args":["0, { zero: 'no mail', one: '# mail', other: '# mails' }","1, { one: '# mail', other: '# mails' }","5, { one: '# mail', other: '# mails' }"]},["\\"no mail\\"","\\"1 mail\\"","\\"5 mails\\""]);` } },
    { exercise: { task: { en: `Write the function \`greetingCard\`. A pattern of \`*\` around a name: three lines, name in the middle with a space on each side.

- \`greetingCard('Asha')\` → \`"********\\n* Asha *\\n********"\`
- \`greetingCard('Om')\` → \`"******\\n* Om *\\n******"\``, hi: `Function \`greetingCard\` likho. Naam ke gird \`*\` ka pattern: teen lines, beech mein naam dono taraf space.

- \`greetingCard('Asha')\` → \`"********\\n* Asha *\\n********"\`
- \`greetingCard('Om')\` → \`"******\\n* Om *\\n******"\`` }, starter: `function greetingCard(name) {
  
}`, solution: `function greetingCard(name) {
  const w = '*'.repeat(name.length + 4);
  return \`\${w}\\n* \${name} *\\n\${w}\`;
}`, test: `return jsx({"f":"greetingCard","args":["'Asha'","'Om'"]},["\\"********\\\\n* Asha *\\\\n********\\"","\\"******\\\\n* Om *\\\\n******\\""]);` } },
    { exercise: { task: { en: `Write the function \`tree\`. A Christmas tree with \`n\` rows of \`*\`, centred with spaces in front only, and a trunk \`|\`.

- \`tree(3)\` → \`"  *\\n ***\\n*****\\n  |"\`
- \`tree(1)\` → \`"*\\n|"\``, hi: `Function \`tree\` likho. \`n\` rows \`*\` ka Christmas tree, aage spaces se beech mein, aur tana \`|\`.

- \`tree(3)\` → \`"  *\\n ***\\n*****\\n  |"\`
- \`tree(1)\` → \`"*\\n|"\`` }, starter: `function tree(n) {
  
}`, solution: `function tree(n) {
  return [
    ...Array.from(
      { length: n },
      (_, i) => ' '.repeat(n - 1 - i) + '*'.repeat(2 * i + 1),
    ),
    \`\${' '.repeat(n - 1)}|\`,
  ].join('\\n');
}`, test: 'return jsx({"f":"tree","args":["3","1"]},["\\"  *\\\\n ***\\\\n*****\\\\n  |\\"","\\"*\\\\n|\\""]);' } },
    { exercise: { task: { en: `Write the function \`bigDigits\`. Digits as 3 × 3 LCD: give the three lines for \`'10'\`-like texts; only \`0\`, \`1\`, \`7\` are needed. 0: \` _ \`, \`| |\`, \`|_|\`; 1: \`   \`, \`  |\`, \`  |\`; 7: \` _ \`, \`  |\`, \`  |\`.

- \`bigDigits('10')\` → \`["    _ ", "  || |", "  ||_|"]\`
- \`bigDigits('7')\` → \`[" _ ", "  |", "  |"]\``, hi: `Function \`bigDigits\` likho. 3 × 3 LCD digits: teen lines do; sirf \`0\`, \`1\`, \`7\`. 0: \` _ \`, \`| |\`, \`|_|\`; 1: \`   \`, \`  |\`, \`  |\`; 7: \` _ \`, \`  |\`, \`  |\`.

- \`bigDigits('10')\` → \`["    _ ", "  || |", "  ||_|"]\`
- \`bigDigits('7')\` → \`[" _ ", "  |", "  |"]\`` }, starter: `function bigDigits(t) {
  
}`, solution: `function bigDigits(t) {
  const d = {
    0: [' _ ', '| |', '|_|'],
    1: ['   ', '  |', '  |'],
    7: [' _ ', '  |', '  |'],
  };
  return [0, 1, 2].map((r) => [...t].map((c) => d[c][r]).join(''));
}`, test: `return jsx({"f":"bigDigits","args":["'10'","'7'"]},["[\\"    _ \\", \\"  || |\\", \\"  ||_|\\"]","[\\" _ \\", \\"  |\\", \\"  |\\"]"]);` } },
  ],
};
