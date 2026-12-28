export default {
  id: 'js-hunt-order2',
  title: { en: 'Bug hunt: wrong way round (2)', hi: 'Bug hunt: Ulta order (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`divisorsOf\`: All divisors of \`n\`, ascending, only searching up to the root.

\`divisorsOf(12)\` gives \`[3, 2, 1, 4, 6, 12]\`. It should give \`[1, 2, 3, 4, 6, 12]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`divisorsOf\`: \`n\` ke saare divisors, badhte, sirf root tak dhoondho.

\`divisorsOf(12)\` \`[3, 2, 1, 4, 6, 12]\` deta hai. Hona chahiye \`[1, 2, 3, 4, 6, 12]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function divisorsOf(n) {
  const a = [];
  const b = [];
  for (let i = 1; i * i <= n; i++)
    if (n % i === 0) {
      a.unshift(i);
      if (i !== n / i) b.unshift(n / i);
    }
  return [...a, ...b];
}`, solution: `function divisorsOf(n) {
  const a = [];
  const b = [];
  for (let i = 1; i * i <= n; i++)
    if (n % i === 0) {
      a.push(i);
      if (i !== n / i) b.unshift(n / i);
    }
  return [...a, ...b];
}`, test: 'return jsx({"f":"divisorsOf","args":["12","7","36"]},["[1, 2, 3, 4, 6, 12]","[1, 7]","[1, 2, 3, 4, 6, 9, 12, 18, 36]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`allSubsets\`: All subsets of a list, beginning with the empty one: \`[1, 2]\` gives \`[[], [1], [2], [1, 2]]\`. (For the rest take the subsets without the last element, then the same ones with it.)

\`allSubsets([1, 2])\` gives \`[[], [1], [1], [1, 1]]\`. It should give \`[[], [1], [2], [1, 2]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`allSubsets\`: List ke saare subsets, khaali se shuru: \`[1, 2]\` se \`[[], [1], [2], [1, 2]]\`. (Aakhri element ke bina wale, phir wahi uske saath.)

\`allSubsets([1, 2])\` \`[[], [1], [1], [1, 1]]\` deta hai. Hona chahiye \`[[], [1], [2], [1, 2]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function allSubsets(list) {
  if (list.length === 0) return [[]];
  const last = list[0];
  const without = allSubsets(list.slice(0, -1));
  return [...without, ...without.map((s) => [...s, last])];
}`, solution: `function allSubsets(list) {
  if (list.length === 0) return [[]];
  const last = list.at(-1);
  const without = allSubsets(list.slice(0, -1));
  return [...without, ...without.map((s) => [...s, last])];
}`, test: `return jsx({"f":"allSubsets","args":["[1, 2]","[]","['a', 'b', 'c']"]},["[[], [1], [2], [1, 2]]","[[]]","[[], [\\"a\\"], [\\"b\\"], [\\"a\\", \\"b\\"], [\\"c\\"], [\\"a\\", \\"c\\"], [\\"b\\", \\"c\\"], [\\"a\\", \\"b\\", \\"c\\"]]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`busyTowers\`: Towers \`{ id, users, max }\`: over 90 % full \`'red'\`, over 70 % \`'yellow'\`; only these, fullest first.

\`busyTowers([{ id: 'T1', users: 95, max: 100 }, { id: 'T2', users: 10, max: 100 }, { id: 'T3', users: 80, max: 100 }])\` gives \`[["T3", "yellow"], ["T1", "red"]]\`. It should give \`[["T1", "red"], ["T3", "yellow"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`busyTowers\`: Towers \`{ id, users, max }\`: 90 % se zyada \`'red'\`, 70 % se \`'yellow'\`; sirf ye, sabse bhara pehle.

\`busyTowers([{ id: 'T1', users: 95, max: 100 }, { id: 'T2', users: 10, max: 100 }, { id: 'T3', users: 80, max: 100 }])\` \`[["T3", "yellow"], ["T1", "red"]]\` deta hai. Hona chahiye \`[["T1", "red"], ["T3", "yellow"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function busyTowers(l) {
  return l
    .map((t) => ({ id: t.id, p: t.users / t.max }))
    .filter((t) => t.p > 0.7)
    .sort((a, b) => a.p - b.p)
    .map((t) => [t.id, t.p > 0.9 ? 'red' : 'yellow']);
}`, solution: `function busyTowers(l) {
  return l
    .map((t) => ({ id: t.id, p: t.users / t.max }))
    .filter((t) => t.p > 0.7)
    .sort((a, b) => b.p - a.p)
    .map((t) => [t.id, t.p > 0.9 ? 'red' : 'yellow']);
}`, test: `return jsx({"f":"busyTowers","args":["[{ id: 'T1', users: 95, max: 100 }, { id: 'T2', users: 10, max: 100 }, { id: 'T3', users: 80, max: 100 }]","[]"]},["[[\\"T1\\", \\"red\\"], [\\"T3\\", \\"yellow\\"]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`chunkText\`: Long texts for an AI: pieces of \`size\` words that overlap by \`over\` words.

\`chunkText('a b c d e f g', 4, 1)\` gives \`["d e f g", "a b c d"]\`. It should give \`["a b c d", "d e f g"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`chunkText\`: AI ke liye lambe text: \`size\` words ke tukde, \`over\` words overlap.

\`chunkText('a b c d e f g', 4, 1)\` \`["d e f g", "a b c d"]\` deta hai. Hona chahiye \`["a b c d", "d e f g"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function chunkText(t, size, over) {
  const w = t.split(' ');
  const out = [];
  for (let i = 0; ; i += size - over) {
    out.unshift(w.slice(i, i + size).join(' '));
    if (i + size >= w.length) return out;
  }
}`, solution: `function chunkText(t, size, over) {
  const w = t.split(' ');
  const out = [];
  for (let i = 0; ; i += size - over) {
    out.push(w.slice(i, i + size).join(' '));
    if (i + size >= w.length) return out;
  }
}`, test: `return jsx({"f":"chunkText","args":["'a b c d e f g', 4, 1","'one two', 5, 2"]},["[\\"a b c d\\", \\"d e f g\\"]","[\\"one two\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`bundleOrder\`: \`files\` is name → list of imported names. The order in which they are packed, beginning from \`entry\`; files that nobody imports are left out.

\`bundleOrder({ main: ['a', 'b'], a: ['b'], b: [], unused: [] }, 'main')\` gives \`["main", "a", "b"]\`. It should give \`["b", "a", "main"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bundleOrder\`: \`files\` naam → import kiye naamon ki list. \`entry\` se shuru, kis order mein pack; jo koi import nahi karta wo chhodo.

\`bundleOrder({ main: ['a', 'b'], a: ['b'], b: [], unused: [] }, 'main')\` \`["main", "a", "b"]\` deta hai. Hona chahiye \`["b", "a", "main"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bundleOrder(files, entry) {
  const order = [];
  const visit = (n) => {
    if (order.includes(n)) return;
    for (const d of files[n]) visit(d);
    order.unshift(n);
  };
  visit(entry);
  return order;
}`, solution: `function bundleOrder(files, entry) {
  const order = [];
  const visit = (n) => {
    if (order.includes(n)) return;
    for (const d of files[n]) visit(d);
    order.push(n);
  };
  visit(entry);
  return order;
}`, test: `return jsx({"f":"bundleOrder","args":["{ main: ['a', 'b'], a: ['b'], b: [], unused: [] }, 'main'","{ x: [] }, 'x'"]},["[\\"b\\", \\"a\\", \\"main\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`dueCards\`: Cards \`{ id, last, days }\` (ISO, interval): what must be repeated by \`today\`, most overdue first.

\`dueCards([{ id: 1, last: '2026-01-01', days: 3 }, { id: 2, last: '2026-01-01', days: 30 }, { id: 3, last: '2025-12-01', days: 5 }], '2026-01-05')\` gives \`[1, 3]\`. It should give \`[3, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dueCards\`: Cards \`{ id, last, days }\` (ISO, interval): \`today\` tak kya dohrana, sabse late pehle.

\`dueCards([{ id: 1, last: '2026-01-01', days: 3 }, { id: 2, last: '2026-01-01', days: 30 }, { id: 3, last: '2025-12-01', days: 5 }], '2026-01-05')\` \`[1, 3]\` deta hai. Hona chahiye \`[3, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dueCards(l, today) {
  return l
    .map((c) => [
      c.id,
      (Date.parse(today) - Date.parse(c.last)) / 864e5 - c.days,
    ])
    .filter(([, d]) => d >= 0)
    .sort((a, b) => a[1] - b[1])
    .map(([id]) => id);
}`, solution: `function dueCards(l, today) {
  return l
    .map((c) => [
      c.id,
      (Date.parse(today) - Date.parse(c.last)) / 864e5 - c.days,
    ])
    .filter(([, d]) => d >= 0)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
}`, test: `return jsx({"f":"dueCards","args":["[{ id: 1, last: '2026-01-01', days: 3 }, { id: 2, last: '2026-01-01', days: 30 }, { id: 3, last: '2025-12-01', days: 5 }], '2026-01-05'","[], '2026-01-01'"]},["[3, 1]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sqlRank\`: \`SELECT name, RANK() OVER (ORDER BY marks DESC) AS place FROM students ORDER BY place, name\`

\`sqlRank([{ name: 'A', marks: 90 }, { name: 'C', marks: 80 }, { name: 'B', marks: 90 }])\` gives \`[{ name: "C", place: 3 }, { name: "A", place: 1 }, { name: "B", place: 1 }]\`. It should give \`[{ name: "A", place: 1 }, { name: "B", place: 1 }, { name: "C", place: 3 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sqlRank\`: \`SELECT name, RANK() OVER (ORDER BY marks DESC) AS place FROM students ORDER BY place, name\`

\`sqlRank([{ name: 'A', marks: 90 }, { name: 'C', marks: 80 }, { name: 'B', marks: 90 }])\` \`[{ name: "C", place: 3 }, { name: "A", place: 1 }, { name: "B", place: 1 }]\` deta hai. Hona chahiye \`[{ name: "A", place: 1 }, { name: "B", place: 1 }, { name: "C", place: 3 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sqlRank(students) {
  return students
    .map((s) => ({
      name: s.name,
      place: 1 + students.filter((x) => x.marks > s.marks).length,
    }))
    .sort((a, b) => b.place - a.place || a.name.localeCompare(b.name));
}`, solution: `function sqlRank(students) {
  return students
    .map((s) => ({
      name: s.name,
      place: 1 + students.filter((x) => x.marks > s.marks).length,
    }))
    .sort((a, b) => a.place - b.place || a.name.localeCompare(b.name));
}`, test: `return jsx({"f":"sqlRank","args":["[{ name: 'A', marks: 90 }, { name: 'C', marks: 80 }, { name: 'B', marks: 90 }]","[{ name: 'Z', marks: 1 }]"]},["[{ name: \\"A\\", place: 1 }, { name: \\"B\\", place: 1 }, { name: \\"C\\", place: 3 }]","[{ name: \\"Z\\", place: 1 }]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`cutPlan\`: Cut rods of \`length\` from these pieces with little waste: longest first, each into the first rod with room. The rods as lists.

\`cutPlan(100, [60, 50, 40, 30, 20])\` gives \`[[20, 30, 40], [50], [60]]\`. It should give \`[[60, 40], [50, 30, 20]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cutPlan\`: \`length\` lambi rods se ye pieces kam waste mein: lambe pehle, har ek pehli rod mein jisme jagah. Rods lists mein.

\`cutPlan(100, [60, 50, 40, 30, 20])\` \`[[20, 30, 40], [50], [60]]\` deta hai. Hona chahiye \`[[60, 40], [50, 30, 20]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cutPlan(length, pieces) {
  const rods = [];
  for (const p of pieces.toSorted((a, b) => a - b)) {
    const r = rods.find((x) => x.reduce((a, b) => a + b, 0) + p <= length);
    if (r) r.push(p);
    else rods.push([p]);
  }
  return rods;
}`, solution: `function cutPlan(length, pieces) {
  const rods = [];
  for (const p of pieces.toSorted((a, b) => b - a)) {
    const r = rods.find((x) => x.reduce((a, b) => a + b, 0) + p <= length);
    if (r) r.push(p);
    else rods.push([p]);
  }
  return rods;
}`, test: 'return jsx({"f":"cutPlan","args":["100, [60, 50, 40, 30, 20]","10, []"]},["[[60, 40], [50, 30, 20]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`autoBid\`: \`limits\` is a list \`{ who, max }\` in the order in which they came, \`start\` the first price. The highest limit wins (equal: who came first) and pays the second highest limit plus 10, but never more than the own limit; alone: \`start\`. Limits below \`start\` do not count. Nobody: \`null\`. Give \`{ who, price }\`.

\`autoBid([{ who: 'A', max: 300 }, { who: 'B', max: 500 }, { who: 'C', max: 400 }], 100)\` gives \`{ who: "A", price: 300 }\`. It should give \`{ who: "B", price: 410 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`autoBid\`: \`limits\` list \`{ who, max }\` aane ke order mein, \`start\` pehli price. Sabse badi limit jeete (barabar: jo pehle aaya), doosri badi limit plus 10 de, par apni limit se zyada nahi; akela: \`start\`. \`start\` se kam limits nahi ginte. Koi nahi: \`null\`. \`{ who, price }\` do.

\`autoBid([{ who: 'A', max: 300 }, { who: 'B', max: 500 }, { who: 'C', max: 400 }], 100)\` \`{ who: "A", price: 300 }\` deta hai. Hona chahiye \`{ who: "B", price: 410 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function autoBid(limits, start) {
  const ok = limits
    .filter((l) => l.max >= start)
    .sort((a, b) => a.max - b.max);
  if (!ok.length) return null;
  return {
    who: ok[0].who,
    price: ok[1] ? Math.min(ok[0].max, ok[1].max + 10) : start,
  };
}`, solution: `function autoBid(limits, start) {
  const ok = limits
    .filter((l) => l.max >= start)
    .sort((a, b) => b.max - a.max);
  if (!ok.length) return null;
  return {
    who: ok[0].who,
    price: ok[1] ? Math.min(ok[0].max, ok[1].max + 10) : start,
  };
}`, test: `return jsx({"f":"autoBid","args":["[{ who: 'A', max: 300 }, { who: 'B', max: 500 }, { who: 'C', max: 400 }], 100","[{ who: 'A', max: 300 }, { who: 'B', max: 300 }], 100","[{ who: 'A', max: 150 }], 100","[{ who: 'A', max: 50 }], 100"]},[["{ who: \\"B\\", price: 410 }","{ price: 410, who: \\"B\\" }"],["{ who: \\"A\\", price: 300 }","{ price: 300, who: \\"A\\" }"],["{ who: \\"A\\", price: 100 }","{ price: 100, who: \\"A\\" }"],"null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`geofence\`: Events when a vehicle enters or leaves a circle (centre, radius): \`[['in', index], ['out', index]]\`.

\`geofence([[9, 0], [2, 0], [1, 1], [8, 8]], [0, 0], 3)\` gives \`[["out", 3], ["in", 1]]\`. It should give \`[["in", 1], ["out", 3]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`geofence\`: Gaadi circle (center, radius) mein aaye ya jaaye: \`[['in', index], ['out', index]]\`.

\`geofence([[9, 0], [2, 0], [1, 1], [8, 8]], [0, 0], 3)\` \`[["out", 3], ["in", 1]]\` deta hai. Hona chahiye \`[["in", 1], ["out", 3]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function geofence(path, [cx, cy], r) {
  let inside = false;
  const out = [];
  path.forEach(([x, y], i) => {
    const now = Math.hypot(x - cx, y - cy) <= r;
    if (now !== inside) out.unshift([now ? 'in' : 'out', i]);
    inside = now;
  });
  return out;
}`, solution: `function geofence(path, [cx, cy], r) {
  let inside = false;
  const out = [];
  path.forEach(([x, y], i) => {
    const now = Math.hypot(x - cx, y - cy) <= r;
    if (now !== inside) out.push([now ? 'in' : 'out', i]);
    inside = now;
  });
  return out;
}`, test: 'return jsx({"f":"geofence","args":["[[9, 0], [2, 0], [1, 1], [8, 8]], [0, 0], 3","[[0, 0]], [0, 0], 1"]},["[[\\"in\\", 1], [\\"out\\", 3]]","[[\\"in\\", 0]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`nest\`: Comments come from the database as a flat list \`{ id, parent, text }\` (\`parent: null\` = top). Make a tree \`{ text, replies: […] }\`. The order stays.

\`nest([{ id: 1, parent: null, text: 'a' }, { id: 2, parent: 1, text: 'b' }, { id: 3, parent: 2, text: 'c' }, { id: 4, parent: null, text: 'd' }])\` gives \`[{ text: "d", replies: [] }, { text: "a", replies: [{ text: "b", replies: [{ text: "c", replies: [] }] }] }]\`. It should give \`[{ text: "a", replies: [{ text: "b", replies: [{ text: "c", replies: [] }] }] }, { text: "d", replies: [] }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nest\`: Comments database se seedhi list \`{ id, parent, text }\` (\`parent: null\` = upar). Tree \`{ text, replies: […] }\` banao. Order wahi.

\`nest([{ id: 1, parent: null, text: 'a' }, { id: 2, parent: 1, text: 'b' }, { id: 3, parent: 2, text: 'c' }, { id: 4, parent: null, text: 'd' }])\` \`[{ text: "d", replies: [] }, { text: "a", replies: [{ text: "b", replies: [{ text: "c", replies: [] }] }] }]\` deta hai. Hona chahiye \`[{ text: "a", replies: [{ text: "b", replies: [{ text: "c", replies: [] }] }] }, { text: "d", replies: [] }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nest(rows) {
  const all = new Map(
    rows.map((r) => [r.id, { text: r.text, replies: [] }]),
  );
  const top = [];
  for (const r of rows)
    (r.parent === null ? top : all.get(r.parent).replies).unshift(
      all.get(r.id),
    );
  return top;
}`, solution: `function nest(rows) {
  const all = new Map(
    rows.map((r) => [r.id, { text: r.text, replies: [] }]),
  );
  const top = [];
  for (const r of rows)
    (r.parent === null ? top : all.get(r.parent).replies).push(
      all.get(r.id),
    );
  return top;
}`, test: `return jsx({"f":"nest","args":["[{ id: 1, parent: null, text: 'a' }, { id: 2, parent: 1, text: 'b' }, { id: 3, parent: 2, text: 'c' }, { id: 4, parent: null, text: 'd' }]","[]"]},[["[{ text: \\"a\\", replies: [{ text: \\"b\\", replies: [{ text: \\"c\\", replies: [] }] }] }, { text: \\"d\\", replies: [] }]","[{ replies: [{ replies: [{ replies: [], text: \\"c\\" }], text: \\"b\\" }], text: \\"a\\" }, { replies: [], text: \\"d\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`relatedArticles\`: The \`n\` articles with the most common tags with the first one (0 common: none), titles.

\`relatedArticles([{ title: 'A', tags: ['rain', 'goa'] }, { title: 'B', tags: ['goa'] }, { title: 'C', tags: ['goa', 'rain'] }, { title: 'D', tags: ['art'] }], 2)\` gives \`["B", "C"]\`. It should give \`["C", "B"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`relatedArticles\`: Pehle article ke saath sabse zyada common tags wale \`n\` articles (0 common: nahi), titles.

\`relatedArticles([{ title: 'A', tags: ['rain', 'goa'] }, { title: 'B', tags: ['goa'] }, { title: 'C', tags: ['goa', 'rain'] }, { title: 'D', tags: ['art'] }], 2)\` \`["B", "C"]\` deta hai. Hona chahiye \`["C", "B"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function relatedArticles([first, ...rest], n) {
  return rest
    .map((a) => [
      a.title,
      a.tags.filter((t) => first.tags.includes(t)).length,
    ])
    .filter(([, k]) => k)
    .sort((a, b) => a[1] - b[1])
    .slice(0, n)
    .map(([t]) => t);
}`, solution: `function relatedArticles([first, ...rest], n) {
  return rest
    .map((a) => [
      a.title,
      a.tags.filter((t) => first.tags.includes(t)).length,
    ])
    .filter(([, k]) => k)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([t]) => t);
}`, test: `return jsx({"f":"relatedArticles","args":["[{ title: 'A', tags: ['rain', 'goa'] }, { title: 'B', tags: ['goa'] }, { title: 'C', tags: ['goa', 'rain'] }, { title: 'D', tags: ['art'] }], 2","[{ title: 'A', tags: [] }], 1"]},["[\\"C\\", \\"B\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`toRange\`: The opposite: \`[1, 2, 3, 7]\` → \`'1-3,7'\` (sorted input).

\`toRange([1, 2, 3, 7, 9, 10])\` gives \`"10,9,7,1-3"\`. It should give \`"1-3,7,9-10"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`toRange\`: Ulta: \`[1, 2, 3, 7]\` → \`'1-3,7'\` (sorted input).

\`toRange([1, 2, 3, 7, 9, 10])\` \`"10,9,7,1-3"\` deta hai. Hona chahiye \`"1-3,7,9-10"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function toRange(list) {
  const parts = [];
  for (const n of list) {
    const last = parts.at(-1);
    if (last && last[1] === n - 1) last[1] = n;
    else parts.unshift([n, n]);
  }
  return parts.map(([a, b]) => (a === b ? \`\${a}\` : \`\${a}-\${b}\`)).join(',');
}`, solution: `function toRange(list) {
  const parts = [];
  for (const n of list) {
    const last = parts.at(-1);
    if (last && last[1] === n - 1) last[1] = n;
    else parts.push([n, n]);
  }
  return parts.map(([a, b]) => (a === b ? \`\${a}\` : \`\${a}-\${b}\`)).join(',');
}`, test: 'return jsx({"f":"toRange","args":["[1, 2, 3, 7, 9, 10]","[5]","[]"]},["\\"1-3,7,9-10\\"","\\"5\\"","\\"\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`sqlJoin\`: \`SELECT s.name, o.amount FROM orders o JOIN students s ON s.id = o.student_id ORDER BY o.id\`

\`sqlJoin([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ id: 2, student_id: 1, amount: 50 }, { id: 1, student_id: 2, amount: 70 }, { id: 3, student_id: 9, amount: 5 }])\` gives \`[{ name: "A", amount: 50 }, { name: "B", amount: 70 }]\`. It should give \`[{ name: "B", amount: 70 }, { name: "A", amount: 50 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sqlJoin\`: \`SELECT s.name, o.amount FROM orders o JOIN students s ON s.id = o.student_id ORDER BY o.id\`

\`sqlJoin([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ id: 2, student_id: 1, amount: 50 }, { id: 1, student_id: 2, amount: 70 }, { id: 3, student_id: 9, amount: 5 }])\` \`[{ name: "A", amount: 50 }, { name: "B", amount: 70 }]\` deta hai. Hona chahiye \`[{ name: "B", amount: 70 }, { name: "A", amount: 50 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sqlJoin(students, orders) {
  const byId = new Map(students.map((s) => [s.id, s]));
  return orders
    .filter((o) => byId.has(o.student_id))
    .sort((a, b) => b.id - a.id)
    .map((o) => ({ name: byId.get(o.student_id).name, amount: o.amount }));
}`, solution: `function sqlJoin(students, orders) {
  const byId = new Map(students.map((s) => [s.id, s]));
  return orders
    .filter((o) => byId.has(o.student_id))
    .sort((a, b) => a.id - b.id)
    .map((o) => ({ name: byId.get(o.student_id).name, amount: o.amount }));
}`, test: `return jsx({"f":"sqlJoin","args":["[{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ id: 2, student_id: 1, amount: 50 }, { id: 1, student_id: 2, amount: 70 }, { id: 3, student_id: 9, amount: 5 }]","[], []"]},[["[{ name: \\"B\\", amount: 70 }, { name: \\"A\\", amount: 50 }]","[{ amount: 70, name: \\"B\\" }, { amount: 50, name: \\"A\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mergeRanges\`: Meetings as \`[start, end]\`: overlapping ones become one. Result sorted.

\`mergeRanges([[1, 3], [2, 6], [8, 10]])\` gives \`[[8, 10], [1, 6]]\`. It should give \`[[1, 6], [8, 10]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mergeRanges\`: Meetings \`[start, end]\`: overlap wali ek bane. Result sorted.

\`mergeRanges([[1, 3], [2, 6], [8, 10]])\` \`[[8, 10], [1, 6]]\` deta hai. Hona chahiye \`[[1, 6], [8, 10]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mergeRanges(ranges) {
  const result = [];
  for (const [s, e] of ranges.toSorted((a, b) => a[0] - b[0])) {
    const last = result.at(-1);
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else result.unshift([s, e]);
  }
  return result;
}`, solution: `function mergeRanges(ranges) {
  const result = [];
  for (const [s, e] of ranges.toSorted((a, b) => a[0] - b[0])) {
    const last = result.at(-1);
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else result.push([s, e]);
  }
  return result;
}`, test: 'return jsx({"f":"mergeRanges","args":["[[1, 3], [2, 6], [8, 10]]","[[1, 4], [4, 5]]","[]"]},["[[1, 6], [8, 10]]","[[1, 5]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bracketsMatch\`: Are all brackets \`()[]{}\` closed in the right order?

\`bracketsMatch('([]{})')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bracketsMatch\`: Kya saare brackets \`()[]{}\` sahi order mein band hain?

\`bracketsMatch('([]{})')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bracketsMatch(text) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const c of text) {
    if ('([{'.includes(c)) stack.unshift(c);
    else if (c in pairs && stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}`, solution: `function bracketsMatch(text) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const c of text) {
    if ('([{'.includes(c)) stack.push(c);
    else if (c in pairs && stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}`, test: `return jsx({"f":"bracketsMatch","args":["'([]{})'","'(]'","'(('","''"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sqlLeft\`: \`SELECT s.name, COALESCE(SUM(o.amount), 0) AS total FROM students s LEFT JOIN orders o ON o.student_id = s.id GROUP BY s.id ORDER BY s.id\`

\`sqlLeft([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1, amount: 50 }, { student_id: 1, amount: 20 }])\` gives \`[{ name: "B", total: 0 }, { name: "A", total: 70 }]\`. It should give \`[{ name: "A", total: 70 }, { name: "B", total: 0 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sqlLeft\`: \`SELECT s.name, COALESCE(SUM(o.amount), 0) AS total FROM students s LEFT JOIN orders o ON o.student_id = s.id GROUP BY s.id ORDER BY s.id\`

\`sqlLeft([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1, amount: 50 }, { student_id: 1, amount: 20 }])\` \`[{ name: "B", total: 0 }, { name: "A", total: 70 }]\` deta hai. Hona chahiye \`[{ name: "A", total: 70 }, { name: "B", total: 0 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sqlLeft(students, orders) {
  const sums = new Map();
  for (const o of orders)
    sums.set(o.student_id, (sums.get(o.student_id) ?? 0) + o.amount);
  return students
    .toSorted((a, b) => b.id - a.id)
    .map((s) => ({ name: s.name, total: sums.get(s.id) ?? 0 }));
}`, solution: `function sqlLeft(students, orders) {
  const sums = new Map();
  for (const o of orders)
    sums.set(o.student_id, (sums.get(o.student_id) ?? 0) + o.amount);
  return students
    .toSorted((a, b) => a.id - b.id)
    .map((s) => ({ name: s.name, total: sums.get(s.id) ?? 0 }));
}`, test: `return jsx({"f":"sqlLeft","args":["[{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1, amount: 50 }, { student_id: 1, amount: 20 }]","[], [{ student_id: 1, amount: 5 }]"]},["[{ name: \\"A\\", total: 70 }, { name: \\"B\\", total: 0 }]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`bracketWays\`: All correct arrangements of \`n\` pairs of round brackets, \`(\` before \`)\` in the order.

\`bracketWays(3)\` gives \`["()()()", "()(())", "(())()", "(()())", "((()))"]\`. It should give \`["((()))", "(()())", "(())()", "()(())", "()()()"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bracketWays\`: \`n\` pairs round brackets ke saare sahi arrangements, order mein \`(\` pehle.

\`bracketWays(3)\` \`["()()()", "()(())", "(())()", "(()())", "((()))"]\` deta hai. Hona chahiye \`["((()))", "(()())", "(())()", "()(())", "()()()"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bracketWays(n) {
  const out = [];
  const go = (s, open, close) => {
    if (s.length === 2 * n) {
      out.unshift(s);
      return;
    }
    if (open < n) go(\`\${s}(\`, open + 1, close);
    if (close < open) go(\`\${s})\`, open, close + 1);
  };
  go('', 0, 0);
  return out;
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
    { exercise: { task: { en: `**Bug report.** \`dayGaps\`: \`busy\` = \`[[from, to], …]\` in minutes, the day goes from \`start\` to \`end\`. Give the free times of at least \`need\` minutes as \`[from, to]\`. The list may be unsorted and overlap.

\`dayGaps([[600, 660], [540, 570], [630, 700]], 540, 1020, 30)\` gives \`[[700, 1020], [570, 600]]\`. It should give \`[[570, 600], [700, 1020]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dayGaps\`: \`busy\` = \`[[from, to], …]\` minutes mein, din \`start\` se \`end\`. Kam se kam \`need\` minute ki khaali jagah \`[from, to]\` do. List bina sorting aur overlap ho sakti hai.

\`dayGaps([[600, 660], [540, 570], [630, 700]], 540, 1020, 30)\` \`[[700, 1020], [570, 600]]\` deta hai. Hona chahiye \`[[570, 600], [700, 1020]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dayGaps(busy, start, end, need) {
  const out = [];
  let at = start;
  for (const [a, b] of busy.toSorted((x, y) => x[0] - y[0])) {
    if (a - at >= need) out.push([at, Math.min(a, end)]);
    at = Math.max(at, b);
  }
  if (end - at >= need) out.unshift([at, end]);
  return out;
}`, solution: `function dayGaps(busy, start, end, need) {
  const out = [];
  let at = start;
  for (const [a, b] of busy.toSorted((x, y) => x[0] - y[0])) {
    if (a - at >= need) out.push([at, Math.min(a, end)]);
    at = Math.max(at, b);
  }
  if (end - at >= need) out.push([at, end]);
  return out;
}`, test: 'return jsx({"f":"dayGaps","args":["[[600, 660], [540, 570], [630, 700]], 540, 1020, 30","[], 540, 600, 60","[[500, 1100]], 540, 1020, 10"]},["[[570, 600], [700, 1020]]","[[540, 600]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`stepsBetween\`: The smallest number of steps from \`a\` to \`b\` in a graph \`{ A: ['B'] }\`; −1 if there is no way.

\`stepsBetween({ A: ['B'], B: ['C'], C: [] }, 'A', 'C')\` gives \`-1\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stepsBetween\`: Graph \`{ A: ['B'] }\` mein \`a\` se \`b\` tak kam se kam steps; raasta nahi toh −1.

\`stepsBetween({ A: ['B'], B: ['C'], C: [] }, 'A', 'C')\` \`-1\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stepsBetween(graph, a, b) {
  const steps = new Map([[a, 0]]);
  const q = [a];
  for (const x of q) {
    if (x === b) return steps.get(x);
    for (const y of graph[x])
      if (!steps.has(y)) {
        steps.set(y, steps.get(x) + 1);
        q.unshift(y);
      }
  }
  return -1;
}`, solution: `function stepsBetween(graph, a, b) {
  const steps = new Map([[a, 0]]);
  const q = [a];
  for (const x of q) {
    if (x === b) return steps.get(x);
    for (const y of graph[x])
      if (!steps.has(y)) {
        steps.set(y, steps.get(x) + 1);
        q.push(y);
      }
  }
  return -1;
}`, test: `return jsx({"f":"stepsBetween","args":["{ A: ['B'], B: ['C'], C: [] }, 'A', 'C'","{ A: [], B: [] }, 'A', 'B'","{ A: [] }, 'A', 'A'"]},["2","-1","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`wrapText\`: It breaks a text into lines of at most \`width\` signs, only between words. It gives a list.

\`wrapText('a b c', 1)\` gives \`["b", "a", "c"]\`. It should give \`["a", "b", "c"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wrapText\`: Text ko zyada se zyada \`width\` signs ki lines mein, sirf words ke beech. List de.

\`wrapText('a b c', 1)\` \`["b", "a", "c"]\` deta hai. Hona chahiye \`["a", "b", "c"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wrapText(text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      lines.unshift(line);
      line = word;
    } else line = line ? \`\${line} \${word}\` : word;
  }
  if (line) lines.push(line);
  return lines;
}`, solution: `function wrapText(text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      lines.push(line);
      line = word;
    } else line = line ? \`\${line} \${word}\` : word;
  }
  if (line) lines.push(line);
  return lines;
}`, test: `return jsx({"f":"wrapText","args":["'the quick brown fox', 10","'a b c', 1"]},["[\\"the quick\\", \\"brown fox\\"]","[\\"a\\", \\"b\\", \\"c\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countByDepth\`: How many properties are on each level of a nested object? \`{ a: 1, b: { c: 1 } }\` gives \`[2, 1]\`.

\`countByDepth({ a: 1, b: { c: 1 } })\` gives \`[1, 2]\`. It should give \`[2, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countByDepth\`: Nested object ke har level par kitni properties? \`{ a: 1, b: { c: 1 } }\` se \`[2, 1]\`.

\`countByDepth({ a: 1, b: { c: 1 } })\` \`[1, 2]\` deta hai. Hona chahiye \`[2, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countByDepth(o) {
  const levels = [];
  let now = [o];
  while (now.length) {
    const n = now.reduce((s, x) => s + Object.keys(x).length, 0);
    if (!n) break;
    levels.unshift(n);
    now = now
      .flatMap((x) => Object.values(x))
      .filter((v) => v && typeof v === 'object');
  }
  return levels;
}`, solution: `function countByDepth(o) {
  const levels = [];
  let now = [o];
  while (now.length) {
    const n = now.reduce((s, x) => s + Object.keys(x).length, 0);
    if (!n) break;
    levels.push(n);
    now = now
      .flatMap((x) => Object.values(x))
      .filter((v) => v && typeof v === 'object');
  }
  return levels;
}`, test: 'return jsx({"f":"countByDepth","args":["{ a: 1, b: { c: 1 } }","{}","{ x: { y: { z: 1 } } }"]},["[2, 1]","[]","[1, 1, 1]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fitContext\`: A model can only read \`max\` tokens. Keep the system message (the first one) and as many of the **last** messages as fit. \`messages\` = \`[{ role, text }]\`; tokens = \`ceil(text.length / 4)\`. Give the texts.

\`fitContext([{ role: 'system', text: 'Be nice.' }, { role: 'user', text: 'a'.repeat(40) }, { role: 'assistant', text: 'ok ok' }, { role: 'user', text: 'Tea?' }], 6)\` gives \`["Be nice."]\`. It should give \`["Be nice.", "ok ok", "Tea?"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fitContext\`: Model sirf \`max\` tokens padh sakta hai. System message (pehla) aur jitne **aakhri** messages fit hon rakho. \`messages\` = \`[{ role, text }]\`; tokens = \`ceil(text.length / 4)\`. Texts do.

\`fitContext([{ role: 'system', text: 'Be nice.' }, { role: 'user', text: 'a'.repeat(40) }, { role: 'assistant', text: 'ok ok' }, { role: 'user', text: 'Tea?' }], 6)\` \`["Be nice."]\` deta hai. Hona chahiye \`["Be nice.", "ok ok", "Tea?"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fitContext(messages, max) {
  const size = (m) => Math.ceil(m.text.length / 4);
  let left = max - size(messages[0]);
  const keep = [];
  for (const m of messages.slice(1)) {
    if (size(m) > left) break;
    left -= size(m);
    keep.unshift(m);
  }
  return [messages[0], ...keep].map((m) => m.text);
}`, solution: `function fitContext(messages, max) {
  const size = (m) => Math.ceil(m.text.length / 4);
  let left = max - size(messages[0]);
  const keep = [];
  for (const m of messages.slice(1).reverse()) {
    if (size(m) > left) break;
    left -= size(m);
    keep.unshift(m);
  }
  return [messages[0], ...keep].map((m) => m.text);
}`, test: `return jsx({"f":"fitContext","args":["[{ role: 'system', text: 'Be nice.' }, { role: 'user', text: 'a'.repeat(40) }, { role: 'assistant', text: 'ok ok' }, { role: 'user', text: 'Tea?' }], 6","[{ role: 'system', text: 'Hi' }], 1"]},["[\\"Be nice.\\", \\"ok ok\\", \\"Tea?\\"]","[\\"Hi\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`cropGrid\`: Cut empty (\`'.'\`) rows and columns away at the edges.

\`cropGrid(['....', '.x..', '.xx.', '....'])\` gives \`["x."]\`. It should give \`["x.", "xx"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cropGrid\`: Kinare ki khaali (\`'.'\`) rows aur columns kaato.

\`cropGrid(['....', '.x..', '.xx.', '....'])\` \`["x."]\` deta hai. Hona chahiye \`["x.", "xx"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cropGrid(g) {
  const rows = g
    .map((r, y) => (/[^.]/.test(r) ? y : -1))
    .filter((y) => y >= 0);
  const cols = [...g[0]]
    .map((_, x) => (g.some((r) => r[x] !== '.') ? x : -1))
    .filter((x) => x >= 0);
  return g
    .slice(rows[0], rows[0] + 1)
    .map((r) => r.slice(cols[0], cols.at(-1) + 1));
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
    { exercise: { task: { en: `**Bug report.** \`pickup\`: Which driver comes? \`drivers\` = \`[{ name, x, y, free, stars }]\`, streets like a chess board (distance \`|dx| + |dy|\`). The nearest free one; up to 1 difference the one with more stars. Nobody: \`'nobody'\`.

\`pickup([{ name: 'A', x: 0, y: 3, free: true, stars: 4.2 }, { name: 'B', x: 2, y: 2, free: true, stars: 4.9 }, { name: 'C', x: 0, y: 1, free: false, stars: 5 }], { x: 0, y: 0 })\` gives \`"A"\`. It should give \`"B"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pickup\`: Kaunsa driver aaye? \`drivers\` = \`[{ name, x, y, free, stars }]\`, sadkein chess board jaisi (doori \`|dx| + |dy|\`). Sabse paas ka free; 1 tak ke farq mein zyada stars wala. Koi nahi: \`'nobody'\`.

\`pickup([{ name: 'A', x: 0, y: 3, free: true, stars: 4.2 }, { name: 'B', x: 2, y: 2, free: true, stars: 4.9 }, { name: 'C', x: 0, y: 1, free: false, stars: 5 }], { x: 0, y: 0 })\` \`"A"\` deta hai. Hona chahiye \`"B"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pickup(drivers, me) {
  const far = (d) => Math.abs(d.x - me.x) + Math.abs(d.y - me.y);
  const free = drivers.filter((d) => d.free);
  if (!free.length) return 'nobody';
  const least = Math.min(...free.map(far));
  return free
    .filter((d) => far(d) <= least + 1)
    .sort((a, b) => a.stars - b.stars)[0].name;
}`, solution: `function pickup(drivers, me) {
  const far = (d) => Math.abs(d.x - me.x) + Math.abs(d.y - me.y);
  const free = drivers.filter((d) => d.free);
  if (!free.length) return 'nobody';
  const least = Math.min(...free.map(far));
  return free
    .filter((d) => far(d) <= least + 1)
    .sort((a, b) => b.stars - a.stars)[0].name;
}`, test: `return jsx({"f":"pickup","args":["[{ name: 'A', x: 0, y: 3, free: true, stars: 4.2 }, { name: 'B', x: 2, y: 2, free: true, stars: 4.9 }, { name: 'C', x: 0, y: 1, free: false, stars: 5 }], { x: 0, y: 0 }","[], { x: 0, y: 0 }"]},["\\"B\\"","\\"nobody\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`settleDebts\`: Balances (positive: gets money, sum 0). Who pays whom? Always let the first who owes pay the first who gets: list of \`'A->B:50'\`.

\`settleDebts({ A: -50, B: 30, C: 20 })\` gives \`["A->C:20", "A->B:30"]\`. It should give \`["A->B:30", "A->C:20"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`settleDebts\`: Balances (positive: paisa milega, jod 0). Kaun kise de? Hamesha pehla dene wala pehle lene wale ko: \`'A->B:50'\` ki list.

\`settleDebts({ A: -50, B: 30, C: 20 })\` \`["A->C:20", "A->B:30"]\` deta hai. Hona chahiye \`["A->B:30", "A->C:20"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function settleDebts(balance) {
  const b = { ...balance };
  const out = [];
  for (;;) {
    const from = Object.keys(b).find((k) => b[k] < 0);
    const to = Object.keys(b).find((k) => b[k] > 0);
    if (!from) return out;
    const x = Math.min(-b[from], b[to]);
    b[from] += x;
    b[to] -= x;
    out.unshift(\`\${from}->\${to}:\${x}\`);
  }
}`, solution: `function settleDebts(balance) {
  const b = { ...balance };
  const out = [];
  for (;;) {
    const from = Object.keys(b).find((k) => b[k] < 0);
    const to = Object.keys(b).find((k) => b[k] > 0);
    if (!from) return out;
    const x = Math.min(-b[from], b[to]);
    b[from] += x;
    b[to] -= x;
    out.push(\`\${from}->\${to}:\${x}\`);
  }
}`, test: 'return jsx({"f":"settleDebts","args":["{ A: -50, B: 30, C: 20 }","{ A: 0 }","{ A: -10, B: -20, C: 30 }"]},["[\\"A->B:30\\", \\"A->C:20\\"]","[]","[\\"A->C:10\\", \\"B->C:20\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`knightTargets\`: All fields that a knight reaches from here, sorted.

\`knightTargets('d4')\` gives \`["e6", "f5", "c6", "b5", "e2", "f3", "c2", "b3"]\`. It should give \`["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`knightTargets\`: Knight yahan se jin fields tak, sorted.

\`knightTargets('d4')\` \`["e6", "f5", "c6", "b5", "e2", "f3", "c2", "b3"]\` deta hai. Hona chahiye \`["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function knightTargets(f) {
  const x = f.charCodeAt(0) - 97;
  const y = f[1] - 1;
  return [
    [1, 2],
    [2, 1],
    [-1, 2],
    [-2, 1],
    [1, -2],
    [2, -1],
    [-1, -2],
    [-2, -1],
  ]
    .map(([a, b]) => [x + a, y + b])
    .filter((p) => p.every((v) => v >= 0 && v < 8))
    .map(([a, b]) => String.fromCharCode(97 + a) + (b + 1));
}`, solution: `function knightTargets(f) {
  const x = f.charCodeAt(0) - 97;
  const y = f[1] - 1;
  return [
    [1, 2],
    [2, 1],
    [-1, 2],
    [-2, 1],
    [1, -2],
    [2, -1],
    [-1, -2],
    [-2, -1],
  ]
    .map(([a, b]) => [x + a, y + b])
    .filter((p) => p.every((v) => v >= 0 && v < 8))
    .map(([a, b]) => String.fromCharCode(97 + a) + (b + 1))
    .sort();
}`, test: `return jsx({"f":"knightTargets","args":["'a1'","'d4'"]},["[\\"b3\\", \\"c2\\"]","[\\"b3\\", \\"b5\\", \\"c2\\", \\"c6\\", \\"e2\\", \\"e6\\", \\"f3\\", \\"f5\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`toPostfix\`: Turn a normal term into postfix form (numbers, \`+ - * /\`, brackets), parts separated by a space.

\`toPostfix('(3+4)*2')\` gives \`"3 4 2 * ("\`. It should give \`"3 4 + 2 *"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`toPostfix\`: Normal term ko postfix mein (numbers, \`+ - * /\`, brackets), beech mein space.

\`toPostfix('(3+4)*2')\` \`"3 4 2 * ("\` deta hai. Hona chahiye \`"3 4 + 2 *"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function toPostfix(text) {
  const p = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const out = [];
  const s = [];
  for (const t of text.match(/\\d+|[-+*/()]/g)) {
    if (/\\d/.test(t)) out.push(t);
    else if (t === '(') s.push(t);
    else if (t === ')') {
      while (s[0] !== '(') out.push(s.pop());
      s.pop();
    } else {
      while (s.length && p[s.at(-1)] >= p[t]) out.push(s.pop());
      s.push(t);
    }
  }
  return [...out, ...s.reverse()].join(' ');
}`, solution: `function toPostfix(text) {
  const p = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const out = [];
  const s = [];
  for (const t of text.match(/\\d+|[-+*/()]/g)) {
    if (/\\d/.test(t)) out.push(t);
    else if (t === '(') s.push(t);
    else if (t === ')') {
      while (s.at(-1) !== '(') out.push(s.pop());
      s.pop();
    } else {
      while (s.length && p[s.at(-1)] >= p[t]) out.push(s.pop());
      s.push(t);
    }
  }
  return [...out, ...s.reverse()].join(' ');
}`, test: `return jsx({"f":"toPostfix","args":["'3+4*2'","'(3+4)*2'","'10-2-3'"]},["\\"3 4 2 * +\\"","\\"3 4 + 2 *\\"","\\"10 2 - 3 -\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`verhoeffOk\`: Is the check digit of a long number right? Verhoeff's method with the given tables \`d\` (10 × 10) and \`p\` (8 × 10): from the right, \`c = d[c][p[i % 8][digit]]\`, in the end 0.

\`verhoeffOk('2363')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`verhoeffOk\`: Lambe number ka check digit sahi? Verhoeff, diye tables \`d\` (10 × 10) aur \`p\` (8 × 10): daayein se \`c = d[c][p[i % 8][digit]]\`, ant mein 0.

\`verhoeffOk('2363')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function verhoeffOk(no) {
  const d = [
    '0123456789',
    '1234067895',
    '2340178956',
    '3401289567',
    '4012395678',
    '5987604321',
    '6598710432',
    '7659821043',
    '8765932104',
    '9876543210',
  ];
  const p = [
    '0123456789',
    '1576283094',
    '5803796142',
    '8916043527',
    '9453126870',
    '4286573901',
    '2793806415',
    '7046913258',
  ];
  return [...no].reduce((c, x, i) => Number(d[c][p[i % 8][x]]), 0) === 0;
}`, solution: `function verhoeffOk(no) {
  const d = [
    '0123456789',
    '1234067895',
    '2340178956',
    '3401289567',
    '4012395678',
    '5987604321',
    '6598710432',
    '7659821043',
    '8765932104',
    '9876543210',
  ];
  const p = [
    '0123456789',
    '1576283094',
    '5803796142',
    '8916043527',
    '9453126870',
    '4286573901',
    '2793806415',
    '7046913258',
  ];
  return (
    [...no].reverse().reduce((c, x, i) => Number(d[c][p[i % 8][x]]), 0) ===
    0
  );
}`, test: `return jsx({"f":"verhoeffOk","args":["'2363'","'2364'"]},["true","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`textDiff\`: The shortest way from old to new, sign by sign: list of \`[' ', '-', '+']\` + sign (longest common part stays; deletions before insertions).

\`textDiff('abc', 'axc')\` gives \`["-b", " a", "+x", " c"]\`. It should give \`[" a", "-b", "+x", " c"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`textDiff\`: Purane se naye tak sabse chhota raasta, sign by sign: \`' '\`, \`'-'\`, \`'+'\` + sign ki list (sabse lamba common rahe; hatana pehle, jodna baad).

\`textDiff('abc', 'axc')\` \`["-b", " a", "+x", " c"]\` deta hai. Hona chahiye \`[" a", "-b", "+x", " c"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function textDiff(a, b) {
  const n = a.length;
  const m = b.length;
  const L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] =
        a[i] === b[j]
          ? L[i + 1][j + 1] + 1
          : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      out.push(\` \${a[i]}\`);
      i++;
      j++;
    } else if (i < n && (j === m || L[i + 1][j] >= L[i][j + 1]))
      out.unshift(\`-\${a[i++]}\`);
    else out.push(\`+\${b[j++]}\`);
  }
  return out;
}`, solution: `function textDiff(a, b) {
  const n = a.length;
  const m = b.length;
  const L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] =
        a[i] === b[j]
          ? L[i + 1][j + 1] + 1
          : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      out.push(\` \${a[i]}\`);
      i++;
      j++;
    } else if (i < n && (j === m || L[i + 1][j] >= L[i][j + 1]))
      out.push(\`-\${a[i++]}\`);
    else out.push(\`+\${b[j++]}\`);
  }
  return out;
}`, test: `return jsx({"f":"textDiff","args":["'tea', 'team'","'abc', 'axc'"]},["[\\" t\\", \\" e\\", \\" a\\", \\"+m\\"]","[\\" a\\", \\"-b\\", \\"+x\\", \\" c\\"]"]);` } },
  ],
};
