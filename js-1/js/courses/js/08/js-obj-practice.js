export default {
  id: 'js-obj-practice',
  title: { en: 'Practice: objects and data', hi: 'Practice: objects aur data' },
  blocks: [
    { en: 'Here you work with data as it comes from real programs.', hi: 'Yahan asli programs jaisa data.' },
    { exercise: { task: { en: `Write the function \`inventoryValue\`. Stock \`{ pen: { price: 10, count: 5 }, … }\`: the value of everything together.

- \`inventoryValue({ pen: { price: 10, count: 5 }, bag: { price: 500, count: 2 } })\` → \`1050\`
- \`inventoryValue({})\` → \`0\``, hi: `Function \`inventoryValue\` likho. Stock \`{ pen: { price: 10, count: 5 }, … }\`: sabki kul value.

- \`inventoryValue({ pen: { price: 10, count: 5 }, bag: { price: 500, count: 2 } })\` → \`1050\`
- \`inventoryValue({})\` → \`0\`` }, starter: `function inventoryValue(stock) {
  
}`, solution: `function inventoryValue(stock) {
  return Object.values(stock).reduce((s, x) => s + x.price * x.count, 0);
}`, test: 'return jsx({"f":"inventoryValue","args":["{ pen: { price: 10, count: 5 }, bag: { price: 500, count: 2 } }","{}"]},["1050","0"]);' } },
    { exercise: { task: { en: `Write the function \`joinTables\`. People have a \`cityId\`, cities are \`{ id, name }\`. Each person as \`'Asha (Pune)'\`; unknown city \`'?'\`.

- \`joinTables([{ name: 'Asha', cityId: 1 }, { name: 'Dev', cityId: 9 }], [{ id: 1, name: 'Pune' }])\` → \`["Asha (Pune)", "Dev (?)"]\`
- \`joinTables([], [])\` → \`[]\``, hi: `Function \`joinTables\` likho. Logon ka \`cityId\`, cities \`{ id, name }\`. Har ek \`'Asha (Pune)'\`; anjaan city \`'?'\`.

- \`joinTables([{ name: 'Asha', cityId: 1 }, { name: 'Dev', cityId: 9 }], [{ id: 1, name: 'Pune' }])\` → \`["Asha (Pune)", "Dev (?)"]\`
- \`joinTables([], [])\` → \`[]\`` }, starter: `function joinTables(people, cities) {
  
}`, solution: `function joinTables(people, cities) {
  const byId = Object.fromEntries(cities.map((c) => [c.id, c.name]));
  return people.map((p) => \`\${p.name} (\${byId[p.cityId] ?? '?'})\`);
}`, test: `return jsx({"f":"joinTables","args":["[{ name: 'Asha', cityId: 1 }, { name: 'Dev', cityId: 9 }], [{ id: 1, name: 'Pune' }]","[], []"]},["[\\"Asha (Pune)\\", \\"Dev (?)\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`salesPerMonth\`. Sales \`{ date: '2026-01-15', amount }\`: the sum for each month \`'2026-01'\`.

- \`salesPerMonth([{ date: '2026-01-15', amount: 5 }, { date: '2026-01-20', amount: 7 }, { date: '2026-02-01', amount: 1 }])\` → \`{ "2026-01": 12, "2026-02": 1 }\`
- \`salesPerMonth([])\` → \`{}\``, hi: `Function \`salesPerMonth\` likho. Sales \`{ date: '2026-01-15', amount }\`: har month \`'2026-01'\` ka jod.

- \`salesPerMonth([{ date: '2026-01-15', amount: 5 }, { date: '2026-01-20', amount: 7 }, { date: '2026-02-01', amount: 1 }])\` → \`{ "2026-01": 12, "2026-02": 1 }\`
- \`salesPerMonth([])\` → \`{}\`` }, starter: `function salesPerMonth(sales) {
  
}`, solution: `function salesPerMonth(sales) {
  const r = {};
  for (const { date, amount } of sales) {
    const m = date.slice(0, 7);
    r[m] = (r[m] ?? 0) + amount;
  }
  return r;
}`, test: `return jsx({"f":"salesPerMonth","args":["[{ date: '2026-01-15', amount: 5 }, { date: '2026-01-20', amount: 7 }, { date: '2026-02-01', amount: 1 }]","[]"]},["{ \\"2026-01\\": 12, \\"2026-02\\": 1 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`buildTree\`. A flat list \`{ id, parent }\` (parent null = root) becomes a tree: each node \`{ id, children: [ … ] }\`. It gives the list of roots.

- \`buildTree([{ id: 1, parent: null }, { id: 2, parent: 1 }, { id: 3, parent: 2 }])\` → \`[{ id: 1, children: [{ id: 2, children: [{ id: 3, children: [] }] }] }]\`
- \`buildTree([])\` → \`[]\``, hi: `Function \`buildTree\` likho. Flat list \`{ id, parent }\` (parent null = root) se tree: har node \`{ id, children: [ … ] }\`. Roots ki list.

- \`buildTree([{ id: 1, parent: null }, { id: 2, parent: 1 }, { id: 3, parent: 2 }])\` → \`[{ id: 1, children: [{ id: 2, children: [{ id: 3, children: [] }] }] }]\`
- \`buildTree([])\` → \`[]\`` }, starter: `function buildTree(list) {
  
}`, solution: `function buildTree(list) {
  const nodes = new Map(list.map(({ id }) => [id, { id, children: [] }]));
  const roots = [];
  for (const { id, parent } of list)
    (parent === null ? roots : nodes.get(parent).children).push(
      nodes.get(id),
    );
  return roots;
}`, test: 'return jsx({"f":"buildTree","args":["[{ id: 1, parent: null }, { id: 2, parent: 1 }, { id: 3, parent: 2 }]","[]"]},[["[{ id: 1, children: [{ id: 2, children: [{ id: 3, children: [] }] }] }]","[{ children: [{ children: [{ children: [], id: 3 }], id: 2 }], id: 1 }]"],"[]"]);' } },
    { exercise: { task: { en: `Write the function \`flattenObject\`. \`{ a: { b: 1 }, c: 2 }\` becomes \`{ 'a.b': 1, c: 2 }\`.

- \`flattenObject({ a: { b: 1, d: { e: 5 } }, c: 2 })\` → \`{ "a.b": 1, "a.d.e": 5, c: 2 }\`
- \`flattenObject({})\` → \`{}\``, hi: `Function \`flattenObject\` likho. \`{ a: { b: 1 }, c: 2 }\` se \`{ 'a.b': 1, c: 2 }\`.

- \`flattenObject({ a: { b: 1, d: { e: 5 } }, c: 2 })\` → \`{ "a.b": 1, "a.d.e": 5, c: 2 }\`
- \`flattenObject({})\` → \`{}\`` }, starter: `function flattenObject(o, prefix = '') {
  
}`, solution: `function flattenObject(o, prefix = '') {
  return Object.entries(o).reduce(
    (r, [k, v]) =>
      v && typeof v === 'object' && !Array.isArray(v)
        ? { ...r, ...flattenObject(v, \`\${prefix}\${k}.\`) }
        : { ...r, [prefix + k]: v },
    {},
  );
}`, test: 'return jsx({"f":"flattenObject","args":["{ a: { b: 1, d: { e: 5 } }, c: 2 }","{}"]},["{ \\"a.b\\": 1, \\"a.d.e\\": 5, c: 2 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`unflattenObject\`. And back: \`{ 'a.b': 1 }\` becomes \`{ a: { b: 1 } }\`.

- \`unflattenObject({ 'a.b': 1, 'a.c.d': 2, x: 3 })\` → \`{ a: { b: 1, c: { d: 2 } }, x: 3 }\`
- \`unflattenObject({})\` → \`{}\``, hi: `Function \`unflattenObject\` likho. Aur wapas: \`{ 'a.b': 1 }\` se \`{ a: { b: 1 } }\`.

- \`unflattenObject({ 'a.b': 1, 'a.c.d': 2, x: 3 })\` → \`{ a: { b: 1, c: { d: 2 } }, x: 3 }\`
- \`unflattenObject({})\` → \`{}\`` }, starter: `function unflattenObject(flat) {
  
}`, solution: `function unflattenObject(flat) {
  const r = {};
  for (const [path, v] of Object.entries(flat)) {
    const keys = path.split('.');
    let o = r;
    keys.slice(0, -1).forEach((k) => {
      o = o[k] ??= {};
    });
    o[keys.at(-1)] = v;
  }
  return r;
}`, test: `return jsx({"f":"unflattenObject","args":["{ 'a.b': 1, 'a.c.d': 2, x: 3 }","{}"]},["{ a: { b: 1, c: { d: 2 } }, x: 3 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`electionWinner\`. Votes as a list of names. The winner, or \`'tie'\` when several have the most.

- \`electionWinner(['A', 'B', 'A'])\` → \`"A"\`
- \`electionWinner(['A', 'B'])\` → \`"tie"\``, hi: `Function \`electionWinner\` likho. Votes naamon ki list. Winner, ya kai barabar hon toh \`'tie'\`.

- \`electionWinner(['A', 'B', 'A'])\` → \`"A"\`
- \`electionWinner(['A', 'B'])\` → \`"tie"\`` }, starter: `function electionWinner(votes) {
  
}`, solution: `function electionWinner(votes) {
  const c = {};
  for (const v of votes) c[v] = (c[v] ?? 0) + 1;
  const max = Math.max(...Object.values(c));
  const best = Object.keys(c).filter((k) => c[k] === max);
  return best.length === 1 ? best[0] : 'tie';
}`, test: `return jsx({"f":"electionWinner","args":["['A', 'B', 'A']","['A', 'B']","['X']"]},["\\"A\\"","\\"tie\\"","\\"X\\""]);` } },
    { exercise: { task: { en: `Write the function \`gradeBook\`. \`[['Asha', 80], ['Dev', 60], ['Asha', 90]]\` becomes \`{ Asha: 85, Dev: 60 }\` (averages).

- \`gradeBook([['Asha', 80], ['Dev', 60], ['Asha', 90]])\` → \`{ Asha: 85, Dev: 60 }\`
- \`gradeBook([])\` → \`{}\``, hi: `Function \`gradeBook\` likho. \`[['Asha', 80], ['Dev', 60], ['Asha', 90]]\` se \`{ Asha: 85, Dev: 60 }\` (average).

- \`gradeBook([['Asha', 80], ['Dev', 60], ['Asha', 90]])\` → \`{ Asha: 85, Dev: 60 }\`
- \`gradeBook([])\` → \`{}\`` }, starter: `function gradeBook(list) {
  
}`, solution: `function gradeBook(list) {
  const g = Object.groupBy(list, ([n]) => n);
  return Object.fromEntries(
    Object.entries(g).map(([n, l]) => [
      n,
      l.reduce((s, [, m]) => s + m, 0) / l.length,
    ]),
  );
}`, test: `return jsx({"f":"gradeBook","args":["[['Asha', 80], ['Dev', 60], ['Asha', 90]]","[]"]},["{ Asha: 85, Dev: 60 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`shippingLabel\`. From \`{ name, address: { street, city, pin } }\` three lines joined with \`\\n\`; missing parts are left out.

- \`shippingLabel({ name: 'Asha', address: { street: 'Lake Road 5', city: 'Pune', pin: '411001' } })\` → \`"Asha\\nLake Road 5\\n411001 Pune"\`
- \`shippingLabel({ name: 'Dev' })\` → \`"Dev"\``, hi: `Function \`shippingLabel\` likho. \`{ name, address: { street, city, pin } }\` se \`\\n\` se judi lines; jo na ho wo chhodo.

- \`shippingLabel({ name: 'Asha', address: { street: 'Lake Road 5', city: 'Pune', pin: '411001' } })\` → \`"Asha\\nLake Road 5\\n411001 Pune"\`
- \`shippingLabel({ name: 'Dev' })\` → \`"Dev"\`` }, starter: `function shippingLabel({ name, address: { street, city, pin } = {} }) {
  
}`, solution: `function shippingLabel({ name, address: { street, city, pin } = {} }) {
  return [name, street, [pin, city].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join('\\n');
}`, test: `return jsx({"f":"shippingLabel","args":["{ name: 'Asha', address: { street: 'Lake Road 5', city: 'Pune', pin: '411001' } }","{ name: 'Dev' }","{ name: 'Mia', address: { city: 'Goa' } }"]},["\\"Asha\\\\nLake Road 5\\\\n411001 Pune\\"","\\"Dev\\"","\\"Mia\\\\nGoa\\""]);` } },
    { exercise: { task: { en: `Write the function \`applyPatch\`. A list of changes \`['set', 'a', 5]\` or \`['delete', 'b']\` is applied to a copy of the object.

- \`applyPatch({ a: 1, b: 2 }, [['set', 'a', 5], ['delete', 'b']])\` → \`{ a: 5 }\`
- \`applyPatch({}, [])\` → \`{}\``, hi: `Function \`applyPatch\` likho. Badlaav ki list \`['set', 'a', 5]\` ya \`['delete', 'b']\` object ki copy par.

- \`applyPatch({ a: 1, b: 2 }, [['set', 'a', 5], ['delete', 'b']])\` → \`{ a: 5 }\`
- \`applyPatch({}, [])\` → \`{}\`` }, starter: `function applyPatch(object, changes) {
  
}`, solution: `function applyPatch(object, changes) {
  const copy = { ...object };
  for (const [what, key, value] of changes) {
    if (what === 'set') copy[key] = value;
    else delete copy[key];
  }
  return copy;
}`, test: `return jsx({"f":"applyPatch","args":["{ a: 1, b: 2 }, [['set', 'a', 5], ['delete', 'b']]","{}, []"]},["{ a: 5 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`findPathTo\`. In a nested object, the path to the first property with the value \`wanted\`, or null: \`'a.b'\`.

- \`findPathTo({ a: { b: 5 }, c: 6 }, 5)\` → \`"a.b"\`
- \`findPathTo({ x: 1 }, 9)\` → \`null\``, hi: `Function \`findPathTo\` likho. Nested object mein \`wanted\` value wali pehli property ka path, ya null: \`'a.b'\`.

- \`findPathTo({ a: { b: 5 }, c: 6 }, 5)\` → \`"a.b"\`
- \`findPathTo({ x: 1 }, 9)\` → \`null\`` }, starter: `function findPathTo(o, wanted) {
  
}`, solution: `function findPathTo(o, wanted) {
  for (const [k, v] of Object.entries(o)) {
    if (v === wanted) return k;
    if (v && typeof v === 'object') {
      const rest = findPathTo(v, wanted);
      if (rest) return \`\${k}.\${rest}\`;
    }
  }
  return null;
}`, test: 'return jsx({"f":"findPathTo","args":["{ a: { b: 5 }, c: 6 }, 5","{ x: 1 }, 9","{ p: 3 }, 3"]},["\\"a.b\\"","null","\\"p\\""]);' } },
    { exercise: { task: { en: `Write the function \`countByDepth\`. How many properties are on each level of a nested object? \`{ a: 1, b: { c: 1 } }\` gives \`[2, 1]\`.

- \`countByDepth({ a: 1, b: { c: 1 } })\` → \`[2, 1]\`
- \`countByDepth({})\` → \`[]\``, hi: `Function \`countByDepth\` likho. Nested object ke har level par kitni properties? \`{ a: 1, b: { c: 1 } }\` se \`[2, 1]\`.

- \`countByDepth({ a: 1, b: { c: 1 } })\` → \`[2, 1]\`
- \`countByDepth({})\` → \`[]\`` }, starter: `function countByDepth(o) {
  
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
    { exercise: { task: { en: `Write the function \`validateUser\`. It gives an object with an error message for each wrong field: \`name\` needs 2 signs, \`age\` must be a number from 1 to 120, \`mail\` needs an \`@\`. All fine: \`{}\`. Messages: \`'too short'\`, \`'not valid'\`, \`'no @'\`.

- \`validateUser({ name: 'A', age: 200, mail: 'x' })\` → \`{ name: "too short", age: "not valid", mail: "no @" }\`
- \`validateUser({ name: 'Asha', age: 30, mail: 'a@b' })\` → \`{}\``, hi: `Function \`validateUser\` likho. Har galat field ka error message object mein: \`name\` 2 signs, \`age\` 1 se 120 number, \`mail\` mein \`@\`. Sab theek: \`{}\`. Messages: \`'too short'\`, \`'not valid'\`, \`'no @'\`.

- \`validateUser({ name: 'A', age: 200, mail: 'x' })\` → \`{ name: "too short", age: "not valid", mail: "no @" }\`
- \`validateUser({ name: 'Asha', age: 30, mail: 'a@b' })\` → \`{}\`` }, starter: `function validateUser({ name = '', age, mail = '' }) {
  
}`, solution: `function validateUser({ name = '', age, mail = '' }) {
  const e = {};
  if (name.length < 2) e.name = 'too short';
  if (typeof age !== 'number' || age < 1 || age > 120) e.age = 'not valid';
  if (!mail.includes('@')) e.mail = 'no @';
  return e;
}`, test: `return jsx({"f":"validateUser","args":["{ name: 'A', age: 200, mail: 'x' }","{ name: 'Asha', age: 30, mail: 'a@b' }","{ name: 'Om', age: '5', mail: 'o@m' }"]},[["{ name: \\"too short\\", age: \\"not valid\\", mail: \\"no @\\" }","{ age: \\"not valid\\", mail: \\"no @\\", name: \\"too short\\" }"],"{}","{ age: \\"not valid\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`csvToObjects\`. A CSV text, the first line has the names: \`'n,a\\nAsha,5'\` gives \`[{ n: 'Asha', a: '5' }]\`.

- \`csvToObjects('n,a\\nAsha,5\\nDev,7')\` → \`[{ n: "Asha", a: "5" }, { n: "Dev", a: "7" }]\`
- \`csvToObjects('x')\` → \`[]\``, hi: `Function \`csvToObjects\` likho. CSV text, pehli line mein naam: \`'n,a\\nAsha,5'\` se \`[{ n: 'Asha', a: '5' }]\`.

- \`csvToObjects('n,a\\nAsha,5\\nDev,7')\` → \`[{ n: "Asha", a: "5" }, { n: "Dev", a: "7" }]\`
- \`csvToObjects('x')\` → \`[]\`` }, starter: `function csvToObjects(csv) {
  
}`, solution: `function csvToObjects(csv) {
  const [head, ...rows] = csv.split('\\n').map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}`, test: `return jsx({"f":"csvToObjects","args":["'n,a\\\\nAsha,5\\\\nDev,7'","'x'"]},[["[{ n: \\"Asha\\", a: \\"5\\" }, { n: \\"Dev\\", a: \\"7\\" }]","[{ a: \\"5\\", n: \\"Asha\\" }, { a: \\"7\\", n: \\"Dev\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`objectsToCsv\`. And back: a list of objects with the same keys becomes a CSV text.

- \`objectsToCsv([{ n: 'Asha', a: 5 }, { n: 'Dev', a: 7 }])\` → \`"n,a\\nAsha,5\\nDev,7"\`
- \`objectsToCsv([{ x: 1 }])\` → \`"x\\n1"\``, hi: `Function \`objectsToCsv\` likho. Aur wapas: same keys wale objects ki list se CSV text.

- \`objectsToCsv([{ n: 'Asha', a: 5 }, { n: 'Dev', a: 7 }])\` → \`"n,a\\nAsha,5\\nDev,7"\`
- \`objectsToCsv([{ x: 1 }])\` → \`"x\\n1"\`` }, starter: `function objectsToCsv(list) {
  
}`, solution: `function objectsToCsv(list) {
  return [Object.keys(list[0]), ...list.map((o) => Object.values(o))]
    .map((r) => r.join(','))
    .join('\\n');
}`, test: `return jsx({"f":"objectsToCsv","args":["[{ n: 'Asha', a: 5 }, { n: 'Dev', a: 7 }]","[{ x: 1 }]"]},["\\"n,a\\\\nAsha,5\\\\nDev,7\\"","\\"x\\\\n1\\""]);` } },
    { exercise: { task: { en: `Write the function \`pivot\`. Rows \`{ city, year, value }\` become a table \`{ Pune: { 2025: 5, 2026: 7 } }\`.

- \`pivot([])\` → \`{}\``, hi: `Function \`pivot\` likho. Rows \`{ city, year, value }\` se table \`{ Pune: { 2025: 5, 2026: 7 } }\`.

- \`pivot([])\` → \`{}\`` }, starter: `function pivot(rows) {
  
}`, solution: `function pivot(rows) {
  return rows.reduce((t, { city, year, value }) => {
    (t[city] ??= {})[year] = value;
    return t;
  }, {});
}`, test: `return jsx({"f":"pivot","args":["[{ city: 'Pune', year: 2025, value: 5 }, { city: 'Pune', year: 2026, value: 7 }, { city: 'Goa', year: 2025, value: 1 }]","[]"]},[["{ Pune: { 2025: 5, 2026: 7 }, Goa: { 2025: 1 } }","{ Goa: { 2025: 1 }, Pune: { 2025: 5, 2026: 7 } }"],"{}"]);` } },
  ],
};
