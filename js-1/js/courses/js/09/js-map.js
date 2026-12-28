export default {
  id: 'js-map',
  title: { en: 'Map: a table with any keys', hi: 'Map: kisi bhi key wali table' },
  blocks: [
    { en: `A **Map** is a table: key → value. Why not simply an object?

- Any value may be a key: numbers stay numbers, even objects and functions are allowed.
- \`map.size\` is there at once, and the order is always the order of adding.
- No inherited names in the way: an object "has" \`toString\` from the beginning.
- Faster when things are added and removed very often.

Use objects for a thing with known properties (\`user.name\`), and a Map for a table that grows (\`visits.get(page)\`).`, hi: `**Map** ek table hai: key → value. Seedha object kyun nahi?

- Koi bhi value key: numbers number rehte hain, objects aur functions bhi.
- \`map.size\` turant, order hamesha jodne ka order.
- Virasat ke naam raaste mein nahi: object mein shuru se \`toString\` "hota" hai.
- Baar-baar jodne-hatane par tez.

Known properties wali cheez ke liye object (\`user.name\`), badhne wali table ke liye Map (\`visits.get(page)\`).` },
    { en: `| You write | What it does |
|---|---|
| \`m.set(key, value)\` | writes an entry; gives the map, so it can be chained |
| \`m.get(key)\` | the value, or undefined |
| \`m.has(key)\` | is the key there? |
| \`m.delete(key)\` | removes; tells whether it was there |
| \`m.size\` | the number of entries |
| \`m.keys()\` | all keys |
| \`m.values()\` | all values |
| \`m.entries()\` | all pairs (also \`[...m]\`) |
| \`m.forEach((value, key) => …)\` | goes through all; mind the order of the parameters |
| \`m.clear()\` | removes everything |
| \`Map.groupBy(list, fn)\` | groups a list; the keys may be anything |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`m.set(key, value)\` | entry likhe; map wapas, chain ho sakta hai |
| \`m.get(key)\` | value, ya undefined |
| \`m.has(key)\` | key hai? |
| \`m.delete(key)\` | hataye; bataye tha ya nahi |
| \`m.size\` | entries ki ginti |
| \`m.keys()\` | saari keys |
| \`m.values()\` | saari values |
| \`m.entries()\` | saare pairs (\`[...m]\` bhi) |
| \`m.forEach((value, key) => …)\` | sab mein ghoome; parameters ka order dhyaan |
| \`m.clear()\` | sab hataye |
| \`Map.groupBy(list, fn)\` | list group kare; keys kuch bhi |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const m = new Map([
  ['tea', 15],
  ['bun', 20],
]);

console.log(m.set('milk', 30).set('tea', 18).size);
console.log(m.get('tea'));
console.log(m.get('rice'));
console.log(m.has('bun'));
console.log(m.delete('bun'));
console.log(m.delete('bun'));
console.log(m.size);
console.log([...m.keys()]);
console.log([...m.values()]);
console.log([...m.entries()]);
m.forEach((value, key) => console.log(key, value));
const n = new Map(m);
n.clear();
console.log(n.size);
console.log(Map.groupBy([1, 2, 3], (x) => x % 2 === 0).get(true));` },
    { quiz: [{ q: { en: 'Which one do you need? The number of entries.', hi: 'Kaunsa chahiye? Entries ki ginti.' }, options: ['`m.entries()`', '`m.size`', '`m.keys()`', '`m.values()`'], answer: 1, why: { en: '`m.size`: the number of entries.', hi: '`m.size`: entries ki ginti.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const m = new Map([
  ['tea', 15],
  ['bun', 20],
]);
console.log([...m.entries()]);`, out: true, answer: '[["tea", 15], ["bun", 20]]', why: { en: '`m.entries()`: all pairs (also `[...m]`).', hi: '`m.entries()`: saare pairs (`[...m]` bhi).' } }] },
    { exercise: { task: { en: `Write the function \`wordTable\`. A Map with the number of each word.

- \`wordTable(['a', 'b', 'a'])\` → \`Map {"a" => 2, "b" => 1}\`
- \`wordTable([])\` → \`Map {}\``, hi: `Function \`wordTable\` likho. Har word ki ginti ka Map.

- \`wordTable(['a', 'b', 'a'])\` → \`Map {"a" => 2, "b" => 1}\`
- \`wordTable([])\` → \`Map {}\`` }, starter: `function wordTable(words) {
  
}`, solution: `function wordTable(words) {
  const m = new Map();
  for (const w of words) m.set(w, (m.get(w) ?? 0) + 1);
  return m;
}`, test: `return jsx({"f":"wordTable","args":["['a', 'b', 'a']","[]"]},["Map {\\"a\\" => 2, \\"b\\" => 1}","Map {}"]);` } },
    { exercise: { task: { en: `Write the function \`mapToObject\`. A Map with texts as keys becomes an object.

- \`mapToObject(new Map([['a', 1], ['b', 2]]))\` → \`{ a: 1, b: 2 }\`
- \`mapToObject(new Map())\` → \`{}\``, hi: `Function \`mapToObject\` likho. Text keys wala Map object bane.

- \`mapToObject(new Map([['a', 1], ['b', 2]]))\` → \`{ a: 1, b: 2 }\`
- \`mapToObject(new Map())\` → \`{}\`` }, starter: `function mapToObject(map) {
  
}`, solution: `function mapToObject(map) {
  return Object.fromEntries(map);
}`, test: `return jsx({"f":"mapToObject","args":["new Map([['a', 1], ['b', 2]])","new Map()"]},["{ a: 1, b: 2 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`objectToMap\`. And the other way round.

- \`objectToMap({ a: 1, b: 2 })\` → \`Map {"a" => 1, "b" => 2}\`
- \`objectToMap({})\` → \`Map {}\``, hi: `Function \`objectToMap\` likho. Aur ulta.

- \`objectToMap({ a: 1, b: 2 })\` → \`Map {"a" => 1, "b" => 2}\`
- \`objectToMap({})\` → \`Map {}\`` }, starter: `function objectToMap(o) {
  
}`, solution: `function objectToMap(o) {
  return new Map(Object.entries(o));
}`, test: 'return jsx({"f":"objectToMap","args":["{ a: 1, b: 2 }","{}"]},["Map {\\"a\\" => 1, \\"b\\" => 2}","Map {}"]);' } },
    { exercise: { task: { en: `Write the function \`sortMap\`. A new Map, sorted by value, the biggest first.

- \`sortMap(new Map([['a', 1], ['b', 9], ['c', 5]]))\` → \`Map {"b" => 9, "c" => 5, "a" => 1}\`
- \`sortMap(new Map())\` → \`Map {}\``, hi: `Function \`sortMap\` likho. Naya Map, value se sorted, bada pehle.

- \`sortMap(new Map([['a', 1], ['b', 9], ['c', 5]]))\` → \`Map {"b" => 9, "c" => 5, "a" => 1}\`
- \`sortMap(new Map())\` → \`Map {}\`` }, starter: `function sortMap(map) {
  
}`, solution: `function sortMap(map) {
  return new Map([...map].sort((a, b) => b[1] - a[1]));
}`, test: `return jsx({"f":"sortMap","args":["new Map([['a', 1], ['b', 9], ['c', 5]])","new Map()"]},["Map {\\"b\\" => 9, \\"c\\" => 5, \\"a\\" => 1}","Map {}"]);` } },
    { exercise: { task: { en: `Write the function \`firstRepeated\`. The first number that comes a second time, or null. Look only once at each number.

- \`firstRepeated([3, 1, 4, 1, 3])\` → \`1\`
- \`firstRepeated([1, 2])\` → \`null\``, hi: `Function \`firstRepeated\` likho. Pehla number jo doosri baar aaye, ya null. Har number ek hi baar dekho.

- \`firstRepeated([3, 1, 4, 1, 3])\` → \`1\`
- \`firstRepeated([1, 2])\` → \`null\`` }, starter: `function firstRepeated(list) {
  
}`, solution: `function firstRepeated(list) {
  const seen = new Set();
  for (const n of list) {
    if (seen.has(n)) return n;
    seen.add(n);
  }
  return null;
}`, test: 'return jsx({"f":"firstRepeated","args":["[3, 1, 4, 1, 3]","[1, 2]"]},["1","null"]);' } },
    { exercise: { task: { en: `Write the function \`twoSum\`. The positions \`[i, j]\` of two numbers with the sum \`target\`, or null. A Map remembers number → position, so one loop is enough.

- \`twoSum([2, 7, 11, 15], 9)\` → \`[0, 1]\`
- \`twoSum([3, 3], 6)\` → \`[0, 1]\``, hi: `Function \`twoSum\` likho. Do numbers ki positions \`[i, j]\` jinka jod \`target\`, ya null. Map number → position yaad rakhe, ek loop kaafi.

- \`twoSum([2, 7, 11, 15], 9)\` → \`[0, 1]\`
- \`twoSum([3, 3], 6)\` → \`[0, 1]\`` }, starter: `function twoSum(list, target) {
  
}`, solution: `function twoSum(list, target) {
  const seen = new Map();
  for (let i = 0; i < list.length; i++) {
    const need = target - list[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(list[i], i);
  }
  return null;
}`, test: 'return jsx({"f":"twoSum","args":["[2, 7, 11, 15], 9","[3, 3], 6","[1], 5"]},["[0, 1]","[0, 1]","null"]);' } },
    { exercise: { task: { en: 'Write `makeCache(max)`: `get(key)` and `set(key, value)`. When there are more than `max` entries, the one that was **not used for the longest time** goes. (A Map keeps its order: delete and set again moves an entry to the end.)', hi: '`makeCache(max)` likho: `get(key)`, `set(key, value)`. `max` se zyada entries hon toh jo **sabse lambe samay se use nahi hui** wo jaaye. (Map order rakhta hai: delete karke phir set = ant mein.)' }, starter: '', solution: `function makeCache(max) {
  const map = new Map();
  return {
    get(key) {
      if (!map.has(key)) return undefined;
      const value = map.get(key);
      map.delete(key);
      map.set(key, value);
      return value;
    },
    set(key, value) {
      map.delete(key);
      map.set(key, value);
      if (map.size > max) map.delete(map.keys().next().value);
    },
  };
}`, test: `return jsx({"do":[["x","(() => { const c = makeCache(2); c.set('a', 1); c.set('b', 2); c.get('a'); c.set('c', 3); return [c.get('a') ?? '-', c.get('b') ?? '-', c.get('c') ?? '-']; })()"],["x","(() => { const c = makeCache(1); c.set('a', 1); c.set('a', 2); return c.get('a'); })()"]]},["[1, \\"-\\", 3]","2"]);` } },
    { quiz: [{ q: { en: `What does \`map['tea']\` give for \`new Map([['tea', 15]])\`?`, hi: `\`new Map([['tea', 15]])\` par \`map['tea']\` kya deta hai?` }, options: ['15', 'undefined'], answer: 1, why: { en: 'Entries of a Map are read with `get`. The brackets look for a normal property.', hi: 'Map ki entries `get` se. Brackets normal property dhoondhte hain.' } }] },
  ],
};
