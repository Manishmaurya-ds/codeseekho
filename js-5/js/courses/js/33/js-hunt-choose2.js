export default {
  id: 'js-hunt-choose2',
  title: { en: 'Bug hunt: the wrong tool (2)', hi: 'Bug hunt: Galat tool (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`bestProfit\`: Prices per day: buy once, sell once later. The biggest profit, or 0.

\`bestProfit([7, 1, 5, 3, 6, 4])\` gives \`0\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestProfit\`: Har din ki price: ek baar kharido, baad mein ek baar becho. Sabse bada profit, ya 0.

\`bestProfit([7, 1, 5, 3, 6, 4])\` \`0\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestProfit(prices) {
  let min = Infinity;
  let best = 0;
  for (const p of prices) {
    min = Math.max(min, p);
    best = Math.max(best, p - min);
  }
  return best;
}`, solution: `function bestProfit(prices) {
  let min = Infinity;
  let best = 0;
  for (const p of prices) {
    min = Math.min(min, p);
    best = Math.max(best, p - min);
  }
  return best;
}`, test: 'return jsx({"f":"bestProfit","args":["[7, 1, 5, 3, 6, 4]","[5, 4, 3]","[1]"]},["5","0","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`rectOverlap\`: The common area of two rectangles \`[x, y, w, h]\`.

\`rectOverlap([0, 0, 4, 4], [2, 2, 4, 4])\` gives \`8\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`rectOverlap\`: Do rectangles \`[x, y, w, h]\` ka common area.

\`rectOverlap([0, 0, 4, 4], [2, 2, 4, 4])\` \`8\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function rectOverlap([a, b, w, h], [c, d, v, k]) {
  return (
    Math.max(0, Math.min(a + w, c + v) - Math.min(a, c)) *
    Math.max(0, Math.min(b + h, d + k) - Math.max(b, d))
  );
}`, solution: `function rectOverlap([a, b, w, h], [c, d, v, k]) {
  return (
    Math.max(0, Math.min(a + w, c + v) - Math.max(a, c)) *
    Math.max(0, Math.min(b + h, d + k) - Math.max(b, d))
  );
}`, test: 'return jsx({"f":"rectOverlap","args":["[0, 0, 4, 4], [2, 2, 4, 4]","[0, 0, 1, 1], [5, 5, 1, 1]"]},["4","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`between\`: It gives what stands between the first \`open\` and the next \`close\` sign, or an empty text.

\`between('say (hello) now', '(', ')')\` gives \`""\`. It should give \`"hello"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`between\`: Pehle \`open\` aur agle \`close\` sign ke beech ka hissa, ya khaali text.

\`between('say (hello) now', '(', ')')\` \`""\` deta hai. Hona chahiye \`"hello"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function between(text, open, close) {
  const a = text.indexOf(open);
  if (a === -1) return '';
  const b = text.lastIndexOf(close, a + 1);
  return b === -1 ? '' : text.slice(a + 1, b);
}`, solution: `function between(text, open, close) {
  const a = text.indexOf(open);
  if (a === -1) return '';
  const b = text.indexOf(close, a + 1);
  return b === -1 ? '' : text.slice(a + 1, b);
}`, test: `return jsx({"f":"between","args":["'say (hello) now', '(', ')'","'<b>', '<', '>'","'none', '[', ']'"]},["\\"hello\\"","\\"b\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`premium\`: Base 3000, each year of age over 30 adds 2 %, smokers +50 %, each year without damage −5 % (at most 50 %). Rounded.

\`premium(40, false, 2)\` gives \`2700\`. It should give \`3240\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`premium\`: Base 3000, 30 ke upar har saal 2 %, smoker +50 %, bina damage har saal −5 % (zyada se zyada 50 %). Rounded.

\`premium(40, false, 2)\` \`2700\` deta hai. Hona chahiye \`3240\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function premium(age, smoker, clean) {
  return Math.round(
    3000 *
      (1 + Math.min(0, age - 30) * 0.02) *
      (smoker ? 1.5 : 1) *
      (1 - Math.min(0.5, clean * 0.05)),
  );
}`, solution: `function premium(age, smoker, clean) {
  return Math.round(
    3000 *
      (1 + Math.max(0, age - 30) * 0.02) *
      (smoker ? 1.5 : 1) *
      (1 - Math.min(0.5, clean * 0.05)),
  );
}`, test: 'return jsx({"f":"premium","args":["40, false, 2","25, true, 0","30, false, 20"]},["3240","4500","1500"]);' } },
    { exercise: { task: { en: `**Bug report.** \`interleaveAll\`: Several lists alternately: first all first ones, then all second ones …

\`interleaveAll([[1, 2, 3], ['a', 'b'], [true]])\` gives \`[1, "a", true]\`. It should give \`[1, "a", true, 2, "b", 3]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`interleaveAll\`: Kai lists baari baari: pehle saari pehli, phir saari doosri …

\`interleaveAll([[1, 2, 3], ['a', 'b'], [true]])\` \`[1, "a", true]\` deta hai. Hona chahiye \`[1, "a", true, 2, "b", 3]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function interleaveAll(lists) {
  return Array.from(
    { length: Math.min(...lists.map((l) => l.length)) },
    (_, i) => lists.filter((l) => i < l.length).map((l) => l[i]),
  ).flat();
}`, solution: `function interleaveAll(lists) {
  return Array.from(
    { length: Math.max(...lists.map((l) => l.length)) },
    (_, i) => lists.filter((l) => i < l.length).map((l) => l[i]),
  ).flat();
}`, test: `return jsx({"f":"interleaveAll","args":["[[1, 2, 3], ['a', 'b'], [true]]","[[]]"]},["[1, \\"a\\", true, 2, \\"b\\", 3]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sparkline\`: Values as \`▁▂▃▄▅▆▇█\`: smallest the first, biggest the last sign.

\`sparkline([1, 5, 3, 8])\` gives \`"▁▁▁▁"\`. It should give \`"▁▅▃█"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sparkline\`: Values \`▁▂▃▄▅▆▇█\` mein: sabse chhoti pehla, sabse badi aakhri sign.

\`sparkline([1, 5, 3, 8])\` \`"▁▁▁▁"\` deta hai. Hona chahiye \`"▁▅▃█"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sparkline(list) {
  const a = Math.max(...list);
  const d = Math.max(...list) - a;
  return list
    .map((v) => '▁▂▃▄▅▆▇█'[d ? Math.round(((v - a) / d) * 7) : 0])
    .join('');
}`, solution: `function sparkline(list) {
  const a = Math.min(...list);
  const d = Math.max(...list) - a;
  return list
    .map((v) => '▁▂▃▄▅▆▇█'[d ? Math.round(((v - a) / d) * 7) : 0])
    .join('');
}`, test: 'return jsx({"f":"sparkline","args":["[1, 5, 3, 8]","[2, 2]","[0, 7]"]},["\\"▁▅▃█\\"","\\"▁▁\\"","\\"▁█\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`roomAreas\`: Rooms \`{ name: [w, l] }\` in feet: area of each and the total.

\`roomAreas({ hall: [12, 15], bed: [10, 10] })\` gives \`{ hall: 180, bed: 100, total: "0hallbed" }\`. It should give \`{ hall: 180, bed: 100, total: 280 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`roomAreas\`: Rooms \`{ name: [w, l] }\` feet mein: har ek ka area aur total.

\`roomAreas({ hall: [12, 15], bed: [10, 10] })\` \`{ hall: 180, bed: 100, total: "0hallbed" }\` deta hai. Hona chahiye \`{ hall: 180, bed: 100, total: 280 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function roomAreas(r) {
  const out = Object.fromEntries(
    Object.entries(r).map(([k, [a, b]]) => [k, a * b]),
  );
  return { ...out, total: Object.keys(out).reduce((a, b) => a + b, 0) };
}`, solution: `function roomAreas(r) {
  const out = Object.fromEntries(
    Object.entries(r).map(([k, [a, b]]) => [k, a * b]),
  );
  return { ...out, total: Object.values(out).reduce((a, b) => a + b, 0) };
}`, test: 'return jsx({"f":"roomAreas","args":["{ hall: [12, 15], bed: [10, 10] }","{}"]},[["{ hall: 180, bed: 100, total: 280 }","{ bed: 100, hall: 180, total: 280 }"],"{ total: 0 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cropRotation\`: In no field may the same crop family stand two years in a row: list of the errors \`'field A: year 2'\` for \`{ A: ['rice', 'rice'] }\` with families \`{ rice: 'grass' }\`.

\`cropRotation({ A: ['rice', 'wheat', 'pea'], B: ['pea', 'rice'] }, { rice: 'grass', wheat: 'grass', pea: 'legume' })\` gives \`[[], ["field A: year 2"], [], [], []]\`. It should give \`["field A: year 2"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cropRotation\`: Kisi field mein do saal lagataar same family nahi: \`{ A: ['rice', 'rice'] }\` aur families \`{ rice: 'grass' }\` ke liye errors \`'field A: year 2'\`.

\`cropRotation({ A: ['rice', 'wheat', 'pea'], B: ['pea', 'rice'] }, { rice: 'grass', wheat: 'grass', pea: 'legume' })\` \`[[], ["field A: year 2"], [], [], []]\` deta hai. Hona chahiye \`["field A: year 2"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cropRotation(fields, fam) {
  return Object.entries(fields).flatMap(([f, y]) =>
    y.map((c, i) =>
      i && fam[c] === fam[y[i - 1]] ? [\`field \${f}: year \${i + 1}\`] : [],
    ),
  );
}`, solution: `function cropRotation(fields, fam) {
  return Object.entries(fields).flatMap(([f, y]) =>
    y.flatMap((c, i) =>
      i && fam[c] === fam[y[i - 1]] ? [\`field \${f}: year \${i + 1}\`] : [],
    ),
  );
}`, test: `return jsx({"f":"cropRotation","args":["{ A: ['rice', 'wheat', 'pea'], B: ['pea', 'rice'] }, { rice: 'grass', wheat: 'grass', pea: 'legume' }","{}, {}"]},["[\\"field A: year 2\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`saddlePoints\`: All fields that are the smallest of their row and the biggest of their column, as \`[row, column]\`.

\`saddlePoints([[9, 8, 7], [5, 3, 2], [6, 6, 7]])\` gives \`[[1, 2]]\`. It should give \`[[0, 2]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`saddlePoints\`: Saare fields jo apni row mein sabse chhote aur column mein sabse bade, \`[row, column]\`.

\`saddlePoints([[9, 8, 7], [5, 3, 2], [6, 6, 7]])\` \`[[1, 2]]\` deta hai. Hona chahiye \`[[0, 2]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function saddlePoints(g) {
  return g.flatMap((row, y) =>
    row.flatMap((v, x) =>
      v === Math.min(...row) && v === Math.min(...g.map((r) => r[x]))
        ? [[y, x]]
        : [],
    ),
  );
}`, solution: `function saddlePoints(g) {
  return g.flatMap((row, y) =>
    row.flatMap((v, x) =>
      v === Math.min(...row) && v === Math.max(...g.map((r) => r[x]))
        ? [[y, x]]
        : [],
    ),
  );
}`, test: 'return jsx({"f":"saddlePoints","args":["[[9, 8, 7], [5, 3, 2], [6, 6, 7]]","[[1, 2], [3, 4]]","[[5]]"]},["[[0, 2]]","[[1, 0]]","[[0, 0]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`tripStats\`: GPS points \`[seconds, metres so far]\`: average km/h and the highest between two points, rounded.

\`tripStats([[0, 0], [60, 500], [120, 1500]])\` gives \`[45, 30]\`. It should give \`[45, 60]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tripStats\`: GPS points \`[seconds, ab tak metres]\`: average km/h aur do points ke beech sabse zyada, rounded.

\`tripStats([[0, 0], [60, 500], [120, 1500]])\` \`[45, 30]\` deta hai. Hona chahiye \`[45, 60]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tripStats(p) {
  const v = ([t, m], [u, n]) => ((n - m) / (u - t)) * 3.6;
  return [
    Math.round(v(p[0], p.at(-1))),
    Math.round(Math.min(...p.slice(1).map((x, i) => v(p[i], x)))),
  ];
}`, solution: `function tripStats(p) {
  const v = ([t, m], [u, n]) => ((n - m) / (u - t)) * 3.6;
  return [
    Math.round(v(p[0], p.at(-1))),
    Math.round(Math.max(...p.slice(1).map((x, i) => v(p[i], x)))),
  ];
}`, test: 'return jsx({"f":"tripStats","args":["[[0, 0], [60, 500], [120, 1500]]","[[0, 0], [10, 100]]"]},["[45, 60]","[36, 36]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`maxDrawdown\`: The biggest fall from a high in percent, one digit.

\`maxDrawdown([100, 120, 90, 130, 104])\` gives \`0\`. It should give \`25\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`maxDrawdown\`: High se sabse badi giravat percent, ek digit.

\`maxDrawdown([100, 120, 90, 130, 104])\` \`0\` deta hai. Hona chahiye \`25\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function maxDrawdown(p) {
  let top = p[0];
  let worst = 0;
  for (const x of p) {
    top = Math.min(top, x);
    worst = Math.max(worst, (top - x) / top);
  }
  return Math.round(worst * 1000) / 10;
}`, solution: `function maxDrawdown(p) {
  let top = p[0];
  let worst = 0;
  for (const x of p) {
    top = Math.max(top, x);
    worst = Math.max(worst, (top - x) / top);
  }
  return Math.round(worst * 1000) / 10;
}`, test: 'return jsx({"f":"maxDrawdown","args":["[100, 120, 90, 130, 104]","[1, 2, 3]"]},["25","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pokerPairs\`: How many pairs, and is there a three or four of a kind? \`{ pairs, best }\` with the biggest number of equal ranks.

\`pokerPairs(['K', 'K', '3', '3', '9'])\` gives \`{ pairs: 2, best: 1 }\`. It should give \`{ pairs: 2, best: 2 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pokerPairs\`: Kitne pairs, aur sabse zyada same rank? \`{ pairs, best }\`.

\`pokerPairs(['K', 'K', '3', '3', '9'])\` \`{ pairs: 2, best: 1 }\` deta hai. Hona chahiye \`{ pairs: 2, best: 2 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pokerPairs(ranks) {
  const n = Object.values(
    ranks.reduce((o, r) => ({ ...o, [r]: (o[r] ?? 0) + 1 }), {}),
  );
  return { pairs: n.filter((x) => x === 2).length, best: Math.min(...n) };
}`, solution: `function pokerPairs(ranks) {
  const n = Object.values(
    ranks.reduce((o, r) => ({ ...o, [r]: (o[r] ?? 0) + 1 }), {}),
  );
  return { pairs: n.filter((x) => x === 2).length, best: Math.max(...n) };
}`, test: `return jsx({"f":"pokerPairs","args":["['K', 'K', '3', '3', '9']","['A', 'A', 'A', 'A', '2']","['1', '2', '3']"]},[["{ pairs: 2, best: 2 }","{ best: 2, pairs: 2 }"],["{ pairs: 0, best: 4 }","{ best: 4, pairs: 0 }"],["{ pairs: 0, best: 1 }","{ best: 1, pairs: 0 }"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`slabTax\`: Income tax in slabs \`[[upTo, percent], …]\` (last \`Infinity\`): each part is taxed with its own rate.

\`slabTax(750000, [[300000, 0], [700000, 5], [Infinity, 10]])\` gives \`Infinity\`. It should give \`25000\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`slabTax\`: Slabs \`[[upTo, percent], …]\` (aakhri \`Infinity\`) wala income tax: har hisse ka apna rate.

\`slabTax(750000, [[300000, 0], [700000, 5], [Infinity, 10]])\` \`Infinity\` deta hai. Hona chahiye \`25000\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function slabTax(income, slabs) {
  let tax = 0;
  let from = 0;
  for (const [to, p] of slabs) {
    if (income > from) tax += ((Math.max(income, to) - from) * p) / 100;
    from = to;
  }
  return tax;
}`, solution: `function slabTax(income, slabs) {
  let tax = 0;
  let from = 0;
  for (const [to, p] of slabs) {
    if (income > from) tax += ((Math.min(income, to) - from) * p) / 100;
    from = to;
  }
  return tax;
}`, test: 'return jsx({"f":"slabTax","args":["750000, [[300000, 0], [700000, 5], [Infinity, 10]]","200000, [[300000, 0], [Infinity, 5]]","500000, [[300000, 0], [Infinity, 5]]"]},["25000","0","10000"]);' } },
    { exercise: { task: { en: `**Bug report.** \`addToCart\`: Cart \`[{ id, count }]\`: add one of this product (new list; at most 10 of each).

\`addToCart([{ id: 1, count: 2 }], 1)\` gives \`[{ id: 1, count: 10 }]\`. It should give \`[{ id: 1, count: 3 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`addToCart\`: Cart \`[{ id, count }]\`: is product ka ek jodo (nayi list; har ek zyada se zyada 10).

\`addToCart([{ id: 1, count: 2 }], 1)\` \`[{ id: 1, count: 10 }]\` deta hai. Hona chahiye \`[{ id: 1, count: 3 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function addToCart(cart, id) {
  return cart.some((c) => c.id === id)
    ? cart.map((c) =>
        c.id === id ? { ...c, count: Math.max(10, c.count + 1) } : c,
      )
    : [...cart, { id, count: 1 }];
}`, solution: `function addToCart(cart, id) {
  return cart.some((c) => c.id === id)
    ? cart.map((c) =>
        c.id === id ? { ...c, count: Math.min(10, c.count + 1) } : c,
      )
    : [...cart, { id, count: 1 }];
}`, test: 'return jsx({"f":"addToCart","args":["[{ id: 1, count: 2 }], 1","[{ id: 1, count: 10 }], 1","[], 5"]},[["[{ id: 1, count: 3 }]","[{ count: 3, id: 1 }]"],["[{ id: 1, count: 10 }]","[{ count: 10, id: 1 }]"],["[{ id: 5, count: 1 }]","[{ count: 1, id: 5 }]"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`bestPerGroup\`: For each group the entry with the highest \`score\`: list in the order of the groups.

\`bestPerGroup([{ g: 'a', score: 1 }, { g: 'b', score: 5 }, { g: 'a', score: 9 }])\` gives \`["a", "b"]\`. It should give \`[{ g: "a", score: 9 }, { g: "b", score: 5 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestPerGroup\`: Har group ki sabse zyada \`score\` wali entry: groups ke order mein list.

\`bestPerGroup([{ g: 'a', score: 1 }, { g: 'b', score: 5 }, { g: 'a', score: 9 }])\` \`["a", "b"]\` deta hai. Hona chahiye \`[{ g: "a", score: 9 }, { g: "b", score: 5 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestPerGroup(list) {
  return [
    ...list
      .reduce(
        (m, x) =>
          m.has(x.g) && m.get(x.g).score >= x.score ? m : m.set(x.g, x),
        new Map(),
      )
      .keys(),
  ];
}`, solution: `function bestPerGroup(list) {
  return [
    ...list
      .reduce(
        (m, x) =>
          m.has(x.g) && m.get(x.g).score >= x.score ? m : m.set(x.g, x),
        new Map(),
      )
      .values(),
  ];
}`, test: `return jsx({"f":"bestPerGroup","args":["[{ g: 'a', score: 1 }, { g: 'b', score: 5 }, { g: 'a', score: 9 }]","[]"]},["[{ g: \\"a\\", score: 9 }, { g: \\"b\\", score: 5 }]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`freeSlots\`: Day from \`start\` to \`end\` (hours), sorted meetings \`[a, b]\`: the free sections.

\`freeSlots(9, 17, [[10, 11], [13, 14]])\` gives \`[[9, 10], [9, 13], [9, 17]]\`. It should give \`[[9, 10], [11, 13], [14, 17]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`freeSlots\`: Din \`start\` se \`end\` (ghante), sorted meetings \`[a, b]\`: khaali hisse.

\`freeSlots(9, 17, [[10, 11], [13, 14]])\` \`[[9, 10], [9, 13], [9, 17]]\` deta hai. Hona chahiye \`[[9, 10], [11, 13], [14, 17]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function freeSlots(start, end, meetings) {
  const out = [];
  let at = start;
  for (const [a, b] of meetings) {
    if (a > at) out.push([at, a]);
    at = Math.min(at, b);
  }
  if (at < end) out.push([at, end]);
  return out;
}`, solution: `function freeSlots(start, end, meetings) {
  const out = [];
  let at = start;
  for (const [a, b] of meetings) {
    if (a > at) out.push([at, a]);
    at = Math.max(at, b);
  }
  if (at < end) out.push([at, end]);
  return out;
}`, test: 'return jsx({"f":"freeSlots","args":["9, 17, [[10, 11], [13, 14]]","9, 12, []","9, 12, [[9, 12]]"]},["[[9, 10], [11, 13], [14, 17]]","[[9, 12]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`diameter\`: The longest way between two leaves, counted in edges.

\`diameter({ value: 1, left: { value: 2, left: { value: 4 }, right: { value: 5 } }, right: { value: 3 } })\` gives \`0\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diameter\`: Do patton ke beech sabse lamba raasta, edges mein.

\`diameter({ value: 1, left: { value: 2, left: { value: 4 }, right: { value: 5 } }, right: { value: 3 } })\` \`0\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diameter(t) {
  let best = 0;
  const go = (n) => {
    if (!n) return 0;
    const a = go(n.left);
    const b = go(n.right);
    best = Math.min(best, a + b);
    return 1 + Math.max(a, b);
  };
  go(t);
  return best;
}`, solution: `function diameter(t) {
  let best = 0;
  const go = (n) => {
    if (!n) return 0;
    const a = go(n.left);
    const b = go(n.right);
    best = Math.max(best, a + b);
    return 1 + Math.max(a, b);
  };
  go(t);
  return best;
}`, test: 'return jsx({"f":"diameter","args":["{ value: 1, left: { value: 2, left: { value: 4 }, right: { value: 5 } }, right: { value: 3 } }","{ value: 1 }"]},["3","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`chargeTime\`: Electric car: battery kWh, from % to %, power kW; above 80 % only half the power. Minutes, rounded.

\`chargeTime(50, 60, 100, 25)\` gives \`24\`. It should give \`72\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`chargeTime\`: Electric car: battery kWh, % se %, power kW; 80 % ke upar aadhi power. Minutes, rounded.

\`chargeTime(50, 60, 100, 25)\` \`24\` deta hai. Hona chahiye \`72\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function chargeTime(kwh, from, to, kw) {
  const low = Math.max(0, Math.min(to, 80) - from);
  const high = Math.min(0, to - Math.max(from, 80));
  return Math.round(
    (((low / 100) * kwh) / kw + ((high / 100) * kwh) / (kw / 2)) * 60,
  );
}`, solution: `function chargeTime(kwh, from, to, kw) {
  const low = Math.max(0, Math.min(to, 80) - from);
  const high = Math.max(0, to - Math.max(from, 80));
  return Math.round(
    (((low / 100) * kwh) / kw + ((high / 100) * kwh) / (kw / 2)) * 60,
  );
}`, test: 'return jsx({"f":"chargeTime","args":["50, 20, 80, 50","50, 60, 100, 25"]},["36","72"]);' } },
    { exercise: { task: { en: `**Bug report.** \`knapsack\`: Things \`{ weight, value }\` and a bag for at most \`limit\` kilos: the highest total value. Each thing at most once.

\`knapsack([{ weight: 1, value: 1 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }], 7)\` gives \`0\`. It should give \`9\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`knapsack\`: Cheezein \`{ weight, value }\` aur \`limit\` kilo ka bag: sabse zyada kul value. Har cheez zyada se zyada ek baar.

\`knapsack([{ weight: 1, value: 1 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }], 7)\` \`0\` deta hai. Hona chahiye \`9\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function knapsack(things, limit) {
  const best = new Array(limit + 1).fill(0);
  for (const { weight, value } of things) {
    for (let w = limit; w >= weight; w--)
      best[w] = Math.min(best[w], best[w - weight] + value);
  }
  return best[limit];
}`, solution: `function knapsack(things, limit) {
  const best = new Array(limit + 1).fill(0);
  for (const { weight, value } of things) {
    for (let w = limit; w >= weight; w--)
      best[w] = Math.max(best[w], best[w - weight] + value);
  }
  return best[limit];
}`, test: 'return jsx({"f":"knapsack","args":["[{ weight: 1, value: 1 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }], 7","[{ weight: 9, value: 9 }], 5"]},["9","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`schedule\`: Tasks \`{ id, time, needs: [...] }\`, any number at the same time: when is everything finished at the earliest?

\`schedule([{ id: 'a', time: 3, needs: [] }, { id: 'b', time: 2, needs: ['a'] }, { id: 'c', time: 4, needs: [] }])\` gives \`0\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`schedule\`: Tasks \`{ id, time, needs: [...] }\`, kitne bhi saath: sab jaldi se jaldi kab poora?

\`schedule([{ id: 'a', time: 3, needs: [] }, { id: 'b', time: 2, needs: ['a'] }, { id: 'c', time: 4, needs: [] }])\` \`0\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function schedule(tasks) {
  const by = Object.fromEntries(tasks.map((t) => [t.id, t]));
  const done = {};
  const end = (id) =>
    (done[id] ??= by[id].time + Math.max(0, ...by[id].needs.map(end)));
  return Math.min(0, ...tasks.map((t) => end(t.id)));
}`, solution: `function schedule(tasks) {
  const by = Object.fromEntries(tasks.map((t) => [t.id, t]));
  const done = {};
  const end = (id) =>
    (done[id] ??= by[id].time + Math.max(0, ...by[id].needs.map(end)));
  return Math.max(0, ...tasks.map((t) => end(t.id)));
}`, test: `return jsx({"f":"schedule","args":["[{ id: 'a', time: 3, needs: [] }, { id: 'b', time: 2, needs: ['a'] }, { id: 'c', time: 4, needs: [] }]","[]"]},["5","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`courseProgress\`: Course \`{ section: [lesson ids] }\`, done ids: percent per section and \`all\`.

\`courseProgress({ A: [1, 2], B: [3, 4, 5, 6] }, [1, 2, 3])\` gives \`{ A: 100, B: 25, all: 0 }\`. It should give \`{ A: 100, B: 25, all: 50 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`courseProgress\`: Course \`{ section: [lesson ids] }\`, ho chuke ids: har section ka percent aur \`all\`.

\`courseProgress({ A: [1, 2], B: [3, 4, 5, 6] }, [1, 2, 3])\` \`{ A: 100, B: 25, all: 0 }\` deta hai. Hona chahiye \`{ A: 100, B: 25, all: 50 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function courseProgress(c, done) {
  const p = (l) =>
    Math.round((l.filter((x) => done.includes(x)).length / l.length) * 100);
  return {
    ...Object.fromEntries(Object.entries(c).map(([k, l]) => [k, p(l)])),
    all: p(Object.values(c)),
  };
}`, solution: `function courseProgress(c, done) {
  const p = (l) =>
    Math.round((l.filter((x) => done.includes(x)).length / l.length) * 100);
  return {
    ...Object.fromEntries(Object.entries(c).map(([k, l]) => [k, p(l)])),
    all: p(Object.values(c).flat()),
  };
}`, test: 'return jsx({"f":"courseProgress","args":["{ A: [1, 2], B: [3, 4, 5, 6] }, [1, 2, 3]","{ X: [1] }, []"]},["{ A: 100, B: 25, all: 50 }","{ X: 0, all: 0 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bracketsOk\`: Are all brackets \`()[]{}\` closed in the right order? Other signs don't matter.

\`bracketsOk('a(b[c]{d})')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bracketsOk\`: Kya saare brackets \`()[]{}\` sahi order mein band? Baaki signs se fark nahi.

\`bracketsOk('a(b[c]{d})')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bracketsOk(text) {
  const open = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const c of text) {
    if ('([{'.startsWith(c)) stack.push(c);
    else if (open[c] && stack.pop() !== open[c]) return false;
  }
  return stack.length === 0;
}`, solution: `function bracketsOk(text) {
  const open = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const c of text) {
    if ('([{'.includes(c)) stack.push(c);
    else if (open[c] && stack.pop() !== open[c]) return false;
  }
  return stack.length === 0;
}`, test: `return jsx({"f":"bracketsOk","args":["'a(b[c]{d})'","'(]'","'(('","''"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`doubleClaims\`: Claims \`{ id, person, day, amount }\`: same person and amount within 7 days: pairs of ids.

\`doubleClaims([{ id: 1, person: 'A', day: 1, amount: 500 }, { id: 2, person: 'A', day: 5, amount: 500 }, { id: 3, person: 'A', day: 20, amount: 500 }])\` gives \`[[[1, 2]], [], []]\`. It should give \`[[1, 2]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`doubleClaims\`: Claims \`{ id, person, day, amount }\`: 7 din mein same person aur amount: ids ke pairs.

\`doubleClaims([{ id: 1, person: 'A', day: 1, amount: 500 }, { id: 2, person: 'A', day: 5, amount: 500 }, { id: 3, person: 'A', day: 20, amount: 500 }])\` \`[[[1, 2]], [], []]\` deta hai. Hona chahiye \`[[1, 2]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function doubleClaims(l) {
  return l.map((a, i) =>
    l
      .slice(i + 1)
      .filter(
        (b) =>
          a.person === b.person &&
          a.amount === b.amount &&
          Math.abs(a.day - b.day) <= 7,
      )
      .map((b) => [a.id, b.id]),
  );
}`, solution: `function doubleClaims(l) {
  return l.flatMap((a, i) =>
    l
      .slice(i + 1)
      .filter(
        (b) =>
          a.person === b.person &&
          a.amount === b.amount &&
          Math.abs(a.day - b.day) <= 7,
      )
      .map((b) => [a.id, b.id]),
  );
}`, test: `return jsx({"f":"doubleClaims","args":["[{ id: 1, person: 'A', day: 1, amount: 500 }, { id: 2, person: 'A', day: 5, amount: 500 }, { id: 3, person: 'A', day: 20, amount: 500 }]","[]"]},["[[1, 2]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`alignAll\`: Align objects \`{ x, w }\`: \`'left'\` to the smallest x, \`'right'\` to the greatest right edge, \`'middle'\` to the middle of both. Give the new x values.

\`alignAll([{ x: 10, w: 40 }, { x: 30, w: 100 }], 'right')\` gives \`[10, -50]\`. It should give \`[90, 30]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`alignAll\`: Objects \`{ x, w }\` align: \`'left'\` sabse chhote x par, \`'right'\` sabse bade daayein kinare par, \`'middle'\` dono ke beech par. Naye x do.

\`alignAll([{ x: 10, w: 40 }, { x: 30, w: 100 }], 'right')\` \`[10, -50]\` deta hai. Hona chahiye \`[90, 30]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function alignAll(list, how) {
  const left = Math.min(...list.map((o) => o.x));
  const right = Math.min(...list.map((o) => o.x + o.w));
  return list.map((o) =>
    how === 'left'
      ? left
      : how === 'right'
        ? right - o.w
        : (left + right) / 2 - o.w / 2,
  );
}`, solution: `function alignAll(list, how) {
  const left = Math.min(...list.map((o) => o.x));
  const right = Math.max(...list.map((o) => o.x + o.w));
  return list.map((o) =>
    how === 'left'
      ? left
      : how === 'right'
        ? right - o.w
        : (left + right) / 2 - o.w / 2,
  );
}`, test: `return jsx({"f":"alignAll","args":["[{ x: 10, w: 40 }, { x: 30, w: 100 }], 'left'","[{ x: 10, w: 40 }, { x: 30, w: 100 }], 'right'","[{ x: 10, w: 40 }, { x: 30, w: 100 }], 'middle'"]},["[10, 10]","[90, 30]","[50, 20]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`candles\`: Prices \`[minute, price]\` → candles of \`size\` minutes: \`[start, open, high, low, close]\`.

\`candles([[0, 10], [2, 14], [4, 9], [5, 11], [7, 12]], 5)\` gives \`[[0, 10, 9, 9, 9], [5, 11, 11, 11, 12]]\`. It should give \`[[0, 10, 14, 9, 9], [5, 11, 12, 11, 12]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`candles\`: Prices \`[minute, price]\` → \`size\` minutes ki candles: \`[start, open, high, low, close]\`.

\`candles([[0, 10], [2, 14], [4, 9], [5, 11], [7, 12]], 5)\` \`[[0, 10, 9, 9, 9], [5, 11, 11, 11, 12]]\` deta hai. Hona chahiye \`[[0, 10, 14, 9, 9], [5, 11, 12, 11, 12]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function candles(l, size) {
  const m = new Map();
  for (const [t, p] of l) {
    const k = Math.floor(t / size) * size;
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(p);
  }
  return [...m].map(([k, p]) => [
    k,
    p[0],
    Math.min(...p),
    Math.min(...p),
    p.at(-1),
  ]);
}`, solution: `function candles(l, size) {
  const m = new Map();
  for (const [t, p] of l) {
    const k = Math.floor(t / size) * size;
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(p);
  }
  return [...m].map(([k, p]) => [
    k,
    p[0],
    Math.max(...p),
    Math.min(...p),
    p.at(-1),
  ]);
}`, test: 'return jsx({"f":"candles","args":["[[0, 10], [2, 14], [4, 9], [5, 11], [7, 12]], 5","[[3, 5]], 1"]},["[[0, 10, 14, 9, 9], [5, 11, 12, 11, 12]]","[[3, 5, 5, 5, 5]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`toPalindrome\`: The fewest signs that must be deleted so that the text reads the same backwards.

\`toPalindrome('abca')\` gives \`2\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`toPalindrome\`: Kam se kam kitne signs hatane se text ulta bhi same?

\`toPalindrome('abca')\` \`2\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function toPalindrome(s) {
  let row = Array(s.length + 1).fill(0);
  for (const c of s) {
    const next = [0];
    [...s]
      .reverse()
      .forEach((d, j) =>
        next.push(c === d ? row[j] + 1 : Math.min(row[j + 1], next[j])),
      );
    row = next;
  }
  return s.length - row.at(-1);
}`, solution: `function toPalindrome(s) {
  let row = Array(s.length + 1).fill(0);
  for (const c of s) {
    const next = [0];
    [...s]
      .reverse()
      .forEach((d, j) =>
        next.push(c === d ? row[j] + 1 : Math.max(row[j + 1], next[j])),
      );
    row = next;
  }
  return s.length - row.at(-1);
}`, test: `return jsx({"f":"toPalindrome","args":["'abca'","'racecar'","'abcd'"]},["1","0","3"]);` } },
    { exercise: { task: { en: `**Bug report.** \`classReport\`: Marks per student \`{ name: marks }\`: \`{ average, best: [names], below: [names under the average] }\`, average one digit.

\`classReport({ Asha: 90, Dev: 60, Mia: 90 })\` gives \`{ average: 80, best: ["Dev"], below: ["Dev"] }\`. It should give \`{ average: 80, best: ["Asha", "Mia"], below: ["Dev"] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`classReport\`: Har student ke marks \`{ name: marks }\`: \`{ average, best: [names], below: [average se neeche] }\`, average ek digit.

\`classReport({ Asha: 90, Dev: 60, Mia: 90 })\` \`{ average: 80, best: ["Dev"], below: ["Dev"] }\` deta hai. Hona chahiye \`{ average: 80, best: ["Asha", "Mia"], below: ["Dev"] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function classReport(m) {
  const v = Object.values(m);
  const average =
    Math.round((v.reduce((a, b) => a + b) / v.length) * 10) / 10;
  const names = (f) => Object.keys(m).filter((k) => f(m[k]));
  return {
    average,
    best: names((x) => x === Math.min(...v)),
    below: names((x) => x < average),
  };
}`, solution: `function classReport(m) {
  const v = Object.values(m);
  const average =
    Math.round((v.reduce((a, b) => a + b) / v.length) * 10) / 10;
  const names = (f) => Object.keys(m).filter((k) => f(m[k]));
  return {
    average,
    best: names((x) => x === Math.max(...v)),
    below: names((x) => x < average),
  };
}`, test: 'return jsx({"f":"classReport","args":["{ Asha: 90, Dev: 60, Mia: 90 }","{ X: 5 }"]},[["{ average: 80, best: [\\"Asha\\", \\"Mia\\"], below: [\\"Dev\\"] }","{ average: 80, below: [\\"Dev\\"], best: [\\"Asha\\", \\"Mia\\"] }"],["{ average: 5, best: [\\"X\\"], below: [] }","{ average: 5, below: [], best: [\\"X\\"] }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`formResult\`: The summary of a survey question: \`answers\` list of texts → \`[['Tea', 3, '60%'], …]\`, most first, equal: alphabetically; empty answers do not count.

\`formResult(['Tea', 'Milk', 'Tea', '', 'Tea', 'Milk'])\` gives \`[["Tea", 3, "NaN%"], ["Milk", 2, "NaN%"]]\`. It should give \`[["Tea", 3, "60%"], ["Milk", 2, "40%"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`formResult\`: Survey sawaal ka summary: \`answers\` texts ki list → \`[['Tea', 3, '60%'], …]\`, zyada pehle, barabar: alphabetically; khaali jawab nahi ginte.

\`formResult(['Tea', 'Milk', 'Tea', '', 'Tea', 'Milk'])\` \`[["Tea", 3, "NaN%"], ["Milk", 2, "NaN%"]]\` deta hai. Hona chahiye \`[["Tea", 3, "60%"], ["Milk", 2, "40%"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function formResult(answers) {
  const n = new Map();
  for (const a of answers) if (a) n.set(a, (n.get(a) ?? 0) + 1);
  const all = [...n.keys()].reduce((s, x) => s + x, 0);
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([a, k]) => [a, k, \`\${Math.round((k / all) * 100)}%\`]);
}`, solution: `function formResult(answers) {
  const n = new Map();
  for (const a of answers) if (a) n.set(a, (n.get(a) ?? 0) + 1);
  const all = [...n.values()].reduce((s, x) => s + x, 0);
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([a, k]) => [a, k, \`\${Math.round((k / all) * 100)}%\`]);
}`, test: `return jsx({"f":"formResult","args":["['Tea', 'Milk', 'Tea', '', 'Tea', 'Milk']","['']"]},["[[\\"Tea\\", 3, \\"60%\\"], [\\"Milk\\", 2, \\"40%\\"]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`verdict\`: \`results\` = \`[{ ok, ms, error }]\`, \`limit\` in ms. The first problem counts: \`Error in test 2: …\`, \`Too slow in test 3\`, \`Wrong answer in test 1\`; all fine: \`Accepted (12 ms)\` (the slowest).

\`verdict([{ ok: true, ms: 5 }, { ok: true, ms: 12 }], 100)\` gives \`"Accepted (5 ms)"\`. It should give \`"Accepted (12 ms)"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`verdict\`: \`results\` = \`[{ ok, ms, error }]\`, \`limit\` ms mein. Pehli problem ginti: \`Error in test 2: …\`, \`Too slow in test 3\`, \`Wrong answer in test 1\`; sab theek: \`Accepted (12 ms)\` (sabse slow).

\`verdict([{ ok: true, ms: 5 }, { ok: true, ms: 12 }], 100)\` \`"Accepted (5 ms)"\` deta hai. Hona chahiye \`"Accepted (12 ms)"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function verdict(results, limit) {
  for (const [i, r] of results.entries()) {
    if (r.error) return \`Error in test \${i + 1}: \${r.error}\`;
    if (r.ms > limit) return \`Too slow in test \${i + 1}\`;
    if (!r.ok) return \`Wrong answer in test \${i + 1}\`;
  }
  return \`Accepted (\${Math.min(...results.map((r) => r.ms))} ms)\`;
}`, solution: `function verdict(results, limit) {
  for (const [i, r] of results.entries()) {
    if (r.error) return \`Error in test \${i + 1}: \${r.error}\`;
    if (r.ms > limit) return \`Too slow in test \${i + 1}\`;
    if (!r.ok) return \`Wrong answer in test \${i + 1}\`;
  }
  return \`Accepted (\${Math.max(...results.map((r) => r.ms))} ms)\`;
}`, test: `return jsx({"f":"verdict","args":["[{ ok: true, ms: 5 }, { ok: true, ms: 12 }], 100","[{ ok: true, ms: 5 }, { ok: true, ms: 200 }, { ok: false, ms: 1 }], 100","[{ ok: false, ms: 1, error: 'x is not defined' }], 100","[{ ok: false, ms: 1 }], 100"]},["\\"Accepted (12 ms)\\"","\\"Too slow in test 2\\"","\\"Error in test 1: x is not defined\\"","\\"Wrong answer in test 1\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`spamScore\`: Points: more than 3 links +3, more than 50 % big letters +2, a sign repeated 5 times +1, words of the list +2 each.

\`spamScore('BUY NOW!!!!! free', ['free', 'win'])\` gives \`3\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`spamScore\`: Points: 3 se zyada links +3, 50 % se zyada bade letters +2, ek sign 5 baar +1, list ka har word +2.

\`spamScore('BUY NOW!!!!! free', ['free', 'win'])\` \`3\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function spamScore(t, words) {
  const letters = t.replace(/[^a-z]/gi, '');
  return (
    ((t.match(/https?:/g) ?? []).length > 3 ? 3 : 0) +
    (letters && letters.replace(/[^A-Z]/g, '').length / letters.length > 0.5
      ? 2
      : 0) +
    (/(.)\\1{4}/.test(t) ? 1 : 0) +
    words.filter((w) => t.toLowerCase().startsWith(w)).length * 2
  );
}`, solution: `function spamScore(t, words) {
  const letters = t.replace(/[^a-z]/gi, '');
  return (
    ((t.match(/https?:/g) ?? []).length > 3 ? 3 : 0) +
    (letters && letters.replace(/[^A-Z]/g, '').length / letters.length > 0.5
      ? 2
      : 0) +
    (/(.)\\1{4}/.test(t) ? 1 : 0) +
    words.filter((w) => t.toLowerCase().includes(w)).length * 2
  );
}`, test: `return jsx({"f":"spamScore","args":["'BUY NOW!!!!! free', ['free', 'win']","'Hello there', ['free']"]},["5","0"]);` } },
  ],
};
