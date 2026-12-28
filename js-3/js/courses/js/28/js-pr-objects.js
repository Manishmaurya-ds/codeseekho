export default {
  id: 'js-pr-objects',
  title: { en: 'Objects and nested data', hi: 'Objects aur nested data' },
  blocks: [
    { exercise: { task: { en: `Write the function \`fieldCount\`. How many fields of the object have a value (not \`null\`, \`undefined\` or \`''\`)?

- \`fieldCount({ a: 1, b: '', c: null, d: 0 })\` → \`2\`
- \`fieldCount({})\` → \`0\``, hi: `Function \`fieldCount\` likho. Object ke kitne fields mein value (\`null\`, \`undefined\`, \`''\` nahi)?

- \`fieldCount({ a: 1, b: '', c: null, d: 0 })\` → \`2\`
- \`fieldCount({})\` → \`0\`` }, starter: `function fieldCount(o) {
  
}`, solution: `function fieldCount(o) {
  return Object.values(o).filter((v) => v != null && v !== '').length;
}`, test: `return jsx({"f":"fieldCount","args":["{ a: 1, b: '', c: null, d: 0 }","{}"]},["2","0"]);` } },
    { exercise: { task: { en: `Write the function \`withoutNulls\`. Copy without fields that are \`null\` or \`undefined\`.

- \`withoutNulls({ a: 1, b: null, c: undefined, d: 0 })\` → \`{ a: 1, d: 0 }\`
- \`withoutNulls({ x: null })\` → \`{}\``, hi: `Function \`withoutNulls\` likho. \`null\` ya \`undefined\` fields ke bina copy.

- \`withoutNulls({ a: 1, b: null, c: undefined, d: 0 })\` → \`{ a: 1, d: 0 }\`
- \`withoutNulls({ x: null })\` → \`{}\`` }, starter: `function withoutNulls(o) {
  
}`, solution: `function withoutNulls(o) {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v != null));
}`, test: 'return jsx({"f":"withoutNulls","args":["{ a: 1, b: null, c: undefined, d: 0 }","{ x: null }"]},["{ a: 1, d: 0 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`keysSorted\`. Copy with the keys in alphabetical order.

- \`keysSorted({ b: 1, a: 2 })\` → \`{ a: 2, b: 1 }\`
- \`keysSorted({})\` → \`{}\``, hi: `Function \`keysSorted\` likho. Keys alphabetical order mein, copy.

- \`keysSorted({ b: 1, a: 2 })\` → \`{ a: 2, b: 1 }\`
- \`keysSorted({})\` → \`{}\`` }, starter: `function keysSorted(o) {
  
}`, solution: `function keysSorted(o) {
  return Object.fromEntries(
    Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)),
  );
}`, test: 'return jsx({"f":"keysSorted","args":["{ b: 1, a: 2 }","{}"]},["{ a: 2, b: 1 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`doubleValues\`. Double all numbers of an object, leave other values.

- \`doubleValues({ a: 2, b: 'x', c: 5 })\` → \`{ a: 4, b: "x", c: 10 }\`
- \`doubleValues({})\` → \`{}\``, hi: `Function \`doubleValues\` likho. Object ke saare numbers double, baaki waise.

- \`doubleValues({ a: 2, b: 'x', c: 5 })\` → \`{ a: 4, b: "x", c: 10 }\`
- \`doubleValues({})\` → \`{}\`` }, starter: `function doubleValues(o) {
  
}`, solution: `function doubleValues(o) {
  return Object.fromEntries(
    Object.entries(o).map(([k, v]) => [
      k,
      typeof v === 'number' ? v * 2 : v,
    ]),
  );
}`, test: `return jsx({"f":"doubleValues","args":["{ a: 2, b: 'x', c: 5 }","{}"]},["{ a: 4, b: \\"x\\", c: 10 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`addObjects\`. Add two objects of numbers field by field.

- \`addObjects({ a: 1, b: 2 }, { b: 3, c: 4 })\` → \`{ a: 1, b: 5, c: 4 }\`
- \`addObjects({}, { x: 1 })\` → \`{ x: 1 }\``, hi: `Function \`addObjects\` likho. Numbers ke do objects field by field jodo.

- \`addObjects({ a: 1, b: 2 }, { b: 3, c: 4 })\` → \`{ a: 1, b: 5, c: 4 }\`
- \`addObjects({}, { x: 1 })\` → \`{ x: 1 }\`` }, starter: `function addObjects(a, b) {
  
}`, solution: `function addObjects(a, b) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = (out[k] ?? 0) + v;
  return out;
}`, test: 'return jsx({"f":"addObjects","args":["{ a: 1, b: 2 }, { b: 3, c: 4 }","{}, { x: 1 }"]},["{ a: 1, b: 5, c: 4 }","{ x: 1 }"]);' } },
    { exercise: { task: { en: `Write the function \`keyWithLongest\`. The key whose list is the longest.

- \`keyWithLongest({ a: [1], b: [1, 2, 3], c: [] })\` → \`"b"\`
- \`keyWithLongest({ x: [] })\` → \`"x"\``, hi: `Function \`keyWithLongest\` likho. Kis key ki list sabse lambi?

- \`keyWithLongest({ a: [1], b: [1, 2, 3], c: [] })\` → \`"b"\`
- \`keyWithLongest({ x: [] })\` → \`"x"\`` }, starter: `function keyWithLongest(o) {
  
}`, solution: `function keyWithLongest(o) {
  return Object.entries(o).reduce((a, b) =>
    b[1].length > a[1].length ? b : a,
  )[0];
}`, test: 'return jsx({"f":"keyWithLongest","args":["{ a: [1], b: [1, 2, 3], c: [] }","{ x: [] }"]},["\\"b\\"","\\"x\\""]);' } },
    { exercise: { task: { en: `Write the function \`swapKeys\`. Keys and values swapped; if a value appears several times, a list of the keys.

- \`swapKeys({ a: 'x', b: 'y', c: 'x' })\` → \`{ x: ["a", "c"], y: "b" }\`
- \`swapKeys({})\` → \`{}\``, hi: `Function \`swapKeys\` likho. Keys aur values ulte; value kai baar ho toh keys ki list.

- \`swapKeys({ a: 'x', b: 'y', c: 'x' })\` → \`{ x: ["a", "c"], y: "b" }\`
- \`swapKeys({})\` → \`{}\`` }, starter: `function swapKeys(o) {
  
}`, solution: `function swapKeys(o) {
  const out = {};
  for (const [k, v] of Object.entries(o))
    out[v] = v in out ? [].concat(out[v], k) : k;
  return out;
}`, test: `return jsx({"f":"swapKeys","args":["{ a: 'x', b: 'y', c: 'x' }","{}"]},["{ x: [\\"a\\", \\"c\\"], y: \\"b\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`countValues\`. Count how often each value appears in an object.

- \`countValues({ a: 'yes', b: 'no', c: 'yes' })\` → \`{ yes: 2, no: 1 }\`
- \`countValues({})\` → \`{}\``, hi: `Function \`countValues\` likho. Object mein har value kitni baar.

- \`countValues({ a: 'yes', b: 'no', c: 'yes' })\` → \`{ yes: 2, no: 1 }\`
- \`countValues({})\` → \`{}\`` }, starter: `function countValues(o) {
  
}`, solution: `function countValues(o) {
  return Object.values(o).reduce(
    (m, v) => ({ ...m, [v]: (m[v] ?? 0) + 1 }),
    {},
  );
}`, test: `return jsx({"f":"countValues","args":["{ a: 'yes', b: 'no', c: 'yes' }","{}"]},[["{ yes: 2, no: 1 }","{ no: 1, yes: 2 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`sameShape\`. Do two objects have exactly the same keys (order doesn't matter)?

- \`sameShape({ a: 1, b: 2 }, { b: 5, a: 0 })\` → \`true\`
- \`sameShape({ a: 1 }, { a: 1, b: 2 })\` → \`false\``, hi: `Function \`sameShape\` likho. Kya do objects ki keys theek same (order nahi)?

- \`sameShape({ a: 1, b: 2 }, { b: 5, a: 0 })\` → \`true\`
- \`sameShape({ a: 1 }, { a: 1, b: 2 })\` → \`false\`` }, starter: `function sameShape(a, b) {
  
}`, solution: `function sameShape(a, b) {
  return Object.keys(a).sort().join() === Object.keys(b).sort().join();
}`, test: 'return jsx({"f":"sameShape","args":["{ a: 1, b: 2 }, { b: 5, a: 0 }","{ a: 1 }, { a: 1, b: 2 }"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`getDeep\`. Read \`'user.address.city'\`; if something is missing on the way, the fallback.

- \`getDeep({ user: { address: { city: 'Goa' } } }, 'user.address.city', '?')\` → \`"Goa"\`
- \`getDeep({ user: {} }, 'user.address.city', '?')\` → \`"?"\``, hi: `Function \`getDeep\` likho. \`'user.address.city'\` padho; beech mein kuch na ho toh fallback.

- \`getDeep({ user: { address: { city: 'Goa' } } }, 'user.address.city', '?')\` → \`"Goa"\`
- \`getDeep({ user: {} }, 'user.address.city', '?')\` → \`"?"\`` }, starter: `function getDeep(o, path, fallback) {
  
}`, solution: `function getDeep(o, path, fallback) {
  return path.split('.').reduce((v, k) => v?.[k], o) ?? fallback;
}`, test: `return jsx({"f":"getDeep","args":["{ user: { address: { city: 'Goa' } } }, 'user.address.city', '?'","{ user: {} }, 'user.address.city', '?'","{ a: 0 }, 'a', 5"]},["\\"Goa\\"","\\"?\\"","0"]);` } },
    { exercise: { task: { en: `Write the function \`countNested\`. How many simple values (no objects or lists) are in it altogether?

- \`countNested({ a: 1, b: { c: 2, d: [3, 4] } })\` → \`4\`
- \`countNested([])\` → \`0\``, hi: `Function \`countNested\` likho. Kul kitni simple values (objects ya lists nahi)?

- \`countNested({ a: 1, b: { c: 2, d: [3, 4] } })\` → \`4\`
- \`countNested([])\` → \`0\`` }, starter: `function countNested(x) {
  
}`, solution: `function countNested(x) {
  return x !== null && typeof x === 'object'
    ? Object.values(x).reduce((s, v) => s + countNested(v), 0)
    : 1;
}`, test: 'return jsx({"f":"countNested","args":["{ a: 1, b: { c: 2, d: [3, 4] } }","[]","5"]},["4","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`nestedMax\`. The biggest number anywhere in nested lists.

- \`nestedMax([1, [5, [9, 2]], 3])\` → \`9\`
- \`nestedMax([[-4]])\` → \`-4\``, hi: `Function \`nestedMax\` likho. Nested lists mein kahin bhi sabse bada number.

- \`nestedMax([1, [5, [9, 2]], 3])\` → \`9\`
- \`nestedMax([[-4]])\` → \`-4\`` }, starter: `function nestedMax(list) {
  
}`, solution: `function nestedMax(list) {
  return Math.max(...list.flat(Infinity));
}`, test: 'return jsx({"f":"nestedMax","args":["[1, [5, [9, 2]], 3]","[[-4]]"]},["9","-4"]);' } },
    { exercise: { task: { en: `Write the function \`mapDeep\`. Use \`fn\` on each number in nested lists; the form stays.

- \`mapDeep([1, [2, [3]]], (x) => x * 10)\` → \`[10, [20, [30]]]\`
- \`mapDeep([], (x) => x)\` → \`[]\``, hi: `Function \`mapDeep\` likho. Nested lists ke har number par \`fn\`; form wahi.

- \`mapDeep([1, [2, [3]]], (x) => x * 10)\` → \`[10, [20, [30]]]\`
- \`mapDeep([], (x) => x)\` → \`[]\`` }, starter: `function mapDeep(list, fn) {
  
}`, solution: `function mapDeep(list, fn) {
  return list.map((x) => (Array.isArray(x) ? mapDeep(x, fn) : fn(x)));
}`, test: 'return jsx({"f":"mapDeep","args":["[1, [2, [3]]], (x) => x * 10","[], (x) => x"]},["[10, [20, [30]]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`findDeep\`. Find the object with this \`id\` in a tree with \`children\`; give its \`name\` or null.

- \`findDeep([{ id: 1, name: 'A', children: [{ id: 2, name: 'B' }] }], 2)\` → \`"B"\`
- \`findDeep([], 1)\` → \`null\``, hi: `Function \`findDeep\` likho. \`children\` wale tree mein is \`id\` ka object; \`name\` ya null.

- \`findDeep([{ id: 1, name: 'A', children: [{ id: 2, name: 'B' }] }], 2)\` → \`"B"\`
- \`findDeep([], 1)\` → \`null\`` }, starter: `function findDeep(nodes, id) {
  
}`, solution: `function findDeep(nodes, id) {
  for (const n of nodes) {
    if (n.id === id) return n.name;
    const hit = findDeep(n.children ?? [], id);
    if (hit !== null) return hit;
  }
  return null;
}`, test: `return jsx({"f":"findDeep","args":["[{ id: 1, name: 'A', children: [{ id: 2, name: 'B' }] }], 2","[], 1"]},["\\"B\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`folderSize\`. Files \`{ name, size }\` and folders \`{ name, items }\`: the total size.

- \`folderSize({ name: 'x', items: [{ name: 'a', size: 5 }, { name: 'y', items: [{ name: 'b', size: 7 }] }] })\` → \`12\`
- \`folderSize({ name: 'f', size: 3 })\` → \`3\``, hi: `Function \`folderSize\` likho. Files \`{ name, size }\` aur folders \`{ name, items }\`: kul size.

- \`folderSize({ name: 'x', items: [{ name: 'a', size: 5 }, { name: 'y', items: [{ name: 'b', size: 7 }] }] })\` → \`12\`
- \`folderSize({ name: 'f', size: 3 })\` → \`3\`` }, starter: `function folderSize(node) {
  
}`, solution: `function folderSize(node) {
  return node.size ?? node.items.reduce((s, n) => s + folderSize(n), 0);
}`, test: `return jsx({"f":"folderSize","args":["{ name: 'x', items: [{ name: 'a', size: 5 }, { name: 'y', items: [{ name: 'b', size: 7 }] }] }","{ name: 'f', size: 3 }"]},["12","3"]);` } },
    { exercise: { task: { en: `Write the function \`commentsCount\`. Comments have \`replies\` with comments: how many altogether?

- \`commentsCount([{ replies: [{ replies: [] }, { replies: [{ replies: [] }] }] }])\` → \`4\`
- \`commentsCount([])\` → \`0\``, hi: `Function \`commentsCount\` likho. Comments mein \`replies\` aur unme comments: kul kitne?

- \`commentsCount([{ replies: [{ replies: [] }, { replies: [{ replies: [] }] }] }])\` → \`4\`
- \`commentsCount([])\` → \`0\`` }, starter: `function commentsCount(list) {
  
}`, solution: `function commentsCount(list) {
  return list.reduce((n, c) => n + 1 + commentsCount(c.replies), 0);
}`, test: 'return jsx({"f":"commentsCount","args":["[{ replies: [{ replies: [] }, { replies: [{ replies: [] }] }] }]","[]"]},["4","0"]);' } },
    { exercise: { task: { en: `Write the function \`pathsOf\`. All paths to the simple values: \`['a.b', 'a.c.0']\`.

- \`pathsOf({ a: { b: 1, c: [5] }, d: 2 })\` → \`["a.b", "a.c.0", "d"]\`
- \`pathsOf({})\` → \`[]\``, hi: `Function \`pathsOf\` likho. Simple values ke saare paths: \`['a.b', 'a.c.0']\`.

- \`pathsOf({ a: { b: 1, c: [5] }, d: 2 })\` → \`["a.b", "a.c.0", "d"]\`
- \`pathsOf({})\` → \`[]\`` }, starter: `function pathsOf(o, pre = '') {
  
}`, solution: `function pathsOf(o, pre = '') {
  return Object.entries(o).flatMap(([k, v]) =>
    v !== null && typeof v === 'object'
      ? pathsOf(v, \`\${pre}\${k}.\`)
      : [pre + k],
  );
}`, test: 'return jsx({"f":"pathsOf","args":["{ a: { b: 1, c: [5] }, d: 2 }","{}"]},["[\\"a.b\\", \\"a.c.0\\", \\"d\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`objectDiff\`. Which fields differ? \`{ field: [old, new] }\` (missing: undefined becomes null).

- \`objectDiff({ a: 1, b: 2 }, { a: 1, b: 3, c: 4 })\` → \`{ b: [2, 3], c: [null, 4] }\`
- \`objectDiff({}, {})\` → \`{}\``, hi: `Function \`objectDiff\` likho. Kaunse fields alag? \`{ field: [old, new] }\` (na ho: null).

- \`objectDiff({ a: 1, b: 2 }, { a: 1, b: 3, c: 4 })\` → \`{ b: [2, 3], c: [null, 4] }\`
- \`objectDiff({}, {})\` → \`{}\`` }, starter: `function objectDiff(a, b) {
  
}`, solution: `function objectDiff(a, b) {
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)]))
    if (a[k] !== b[k]) out[k] = [a[k] ?? null, b[k] ?? null];
  return out;
}`, test: 'return jsx({"f":"objectDiff","args":["{ a: 1, b: 2 }, { a: 1, b: 3, c: 4 }","{}, {}"]},["{ b: [2, 3], c: [null, 4] }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`lookupList\`. Replace ids by names: \`[3, 1]\` with \`[{ id, name }]\`; unknown ones \`'?'\`.

- \`lookupList([3, 1, 9], [{ id: 1, name: 'A' }, { id: 3, name: 'C' }])\` → \`["C", "A", "?"]\`
- \`lookupList([], [])\` → \`[]\``, hi: `Function \`lookupList\` likho. Ids ko names se: \`[3, 1]\`, \`[{ id, name }]\`; anjaan \`'?'\`.

- \`lookupList([3, 1, 9], [{ id: 1, name: 'A' }, { id: 3, name: 'C' }])\` → \`["C", "A", "?"]\`
- \`lookupList([], [])\` → \`[]\`` }, starter: `function lookupList(ids, rows) {
  
}`, solution: `function lookupList(ids, rows) {
  const m = new Map(rows.map((r) => [r.id, r.name]));
  return ids.map((i) => m.get(i) ?? '?');
}`, test: `return jsx({"f":"lookupList","args":["[3, 1, 9], [{ id: 1, name: 'A' }, { id: 3, name: 'C' }]","[], []"]},["[\\"C\\", \\"A\\", \\"?\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`indexBy\`. A list becomes an object with \`id\` as key (without a loop).

- \`indexBy([{ id: 'a', n: 1 }, { id: 'b', n: 2 }])\` → \`{ a: { id: "a", n: 1 }, b: { id: "b", n: 2 } }\`
- \`indexBy([])\` → \`{}\``, hi: `Function \`indexBy\` likho. List se object, key \`id\` (bina loop).

- \`indexBy([{ id: 'a', n: 1 }, { id: 'b', n: 2 }])\` → \`{ a: { id: "a", n: 1 }, b: { id: "b", n: 2 } }\`
- \`indexBy([])\` → \`{}\`` }, starter: `function indexBy(list) {
  
}`, solution: `function indexBy(list) {
  return Object.fromEntries(list.map((x) => [x.id, x]));
}`, test: `return jsx({"f":"indexBy","args":["[{ id: 'a', n: 1 }, { id: 'b', n: 2 }]","[]"]},["{ a: { id: \\"a\\", n: 1 }, b: { id: \\"b\\", n: 2 } }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`tableToObject\`. First row is the head: \`[['id', 'n'], [1, 'a']]\` → \`[{ id: 1, n: 'a' }]\`.

- \`tableToObject([['id', 'n'], [1, 'a'], [2, 'b']])\` → \`[{ id: 1, n: "a" }, { id: 2, n: "b" }]\`
- \`tableToObject([['x']])\` → \`[]\``, hi: `Function \`tableToObject\` likho. Pehli row head: \`[['id', 'n'], [1, 'a']]\` → \`[{ id: 1, n: 'a' }]\`.

- \`tableToObject([['id', 'n'], [1, 'a'], [2, 'b']])\` → \`[{ id: 1, n: "a" }, { id: 2, n: "b" }]\`
- \`tableToObject([['x']])\` → \`[]\`` }, starter: `function tableToObject([head, ...rows]) {
  
}`, solution: `function tableToObject([head, ...rows]) {
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}`, test: `return jsx({"f":"tableToObject","args":["[['id', 'n'], [1, 'a'], [2, 'b']]","[['x']]"]},["[{ id: 1, n: \\"a\\" }, { id: 2, n: \\"b\\" }]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`fillDefaults\`. Fields that are missing are taken from \`defaults\`, also inside of nested objects.

- \`fillDefaults({ a: 1, s: { x: 5 } }, { a: 0, b: 2, s: { x: 0, y: 9 } })\` → \`{ a: 1, s: { x: 5, y: 9 }, b: 2 }\`
- \`fillDefaults({}, { a: { b: 1 } })\` → \`{ a: { b: 1 } }\``, hi: `Function \`fillDefaults\` likho. Na hone wale fields \`defaults\` se, nested objects ke andar bhi.

- \`fillDefaults({ a: 1, s: { x: 5 } }, { a: 0, b: 2, s: { x: 0, y: 9 } })\` → \`{ a: 1, s: { x: 5, y: 9 }, b: 2 }\`
- \`fillDefaults({}, { a: { b: 1 } })\` → \`{ a: { b: 1 } }\`` }, starter: `function fillDefaults(o, defaults) {
  
}`, solution: `function fillDefaults(o, defaults) {
  const out = { ...o };
  for (const [k, v] of Object.entries(defaults)) {
    if (!(k in out)) out[k] = v;
    else if (v && typeof v === 'object' && !Array.isArray(v))
      out[k] = fillDefaults(out[k], v);
  }
  return out;
}`, test: 'return jsx({"f":"fillDefaults","args":["{ a: 1, s: { x: 5 } }, { a: 0, b: 2, s: { x: 0, y: 9 } }","{}, { a: { b: 1 } }"]},[["{ a: 1, s: { x: 5, y: 9 }, b: 2 }","{ a: 1, b: 2, s: { x: 5, y: 9 } }"],"{ a: { b: 1 } }"]);' } },
  ],
};
