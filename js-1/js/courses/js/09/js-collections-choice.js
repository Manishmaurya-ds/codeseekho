export default {
  id: 'js-collections-choice',
  title: { en: 'Which one when?', hi: 'Kaunsa kab?' },
  blocks: [
    { en: `| You need | Take |
|---|---|
| things in an order, numbered | Array |
| one thing with known properties | Object |
| a table: key → value, growing | Map |
| "have I seen this already?", no doubles | Set |
| extra data about foreign objects | WeakMap |
| many raw numbers, files, pixels | typed array |

Speed as a rule of thumb for n elements: \`list.includes\` and \`find\` look at all (n steps). \`map.get\`, \`set.has\`, \`object[key]\` need about **one** step, however many there are. Whoever searches in a list inside of a loop should think of a Set or Map: from 10,000 × 10,000 = 100 million steps to 20,000.`, hi: `| Chahiye | Lo |
|---|---|
| order mein, numbered cheezein | Array |
| known properties wali ek cheez | Object |
| badhti table: key → value | Map |
| "ye pehle dekha hai?", doubles nahi | Set |
| doosre ke objects ka extra data | WeakMap |
| bahut kachche numbers, files, pixels | typed array |

n elements par speed: \`list.includes\` aur \`find\` sab dekhte hain (n steps). \`map.get\`, \`set.has\`, \`object[key]\` lagbhag **ek** step, kitne bhi hon. Loop ke andar list mein dhoondhne wala Set ya Map soche: 10,000 × 10,000 = 10 crore steps se 20,000.` },
    { exercise: { task: { en: '`inBothFast(a, b)` gives all values of `a` that are also in `b`. It works, but is much too slow for long lists. Make it fast with a Set.', hi: '`inBothFast(a, b)` `a` ki wo values de jo `b` mein bhi hain. Chalta hai par lambi lists par bahut slow. Set se tez karo.' }, starter: `function inBothFast(a, b) {
  return a.filter((x) => b.includes(x));
}`, solution: `function inBothFast(a, b) {
  const known = new Set(b);
  return a.filter((x) => known.has(x));
}`, test: 'return jsx({"do":[["x","inBothFast([1, 2, 3], [2, 3, 4])"],["x","(() => { const n = 20000; const a = Array.from({ length: n }, (_, i) => i), b = a.map((i) => i + n); const t = performance.now(); inBothFast(a, b); return performance.now() - t < 60; })()","Still too slow: use new Set(b) once, outside of the filter","Abhi bhi slow: new Set(b) ek baar, filter ke bahar"]],"src":[["/new Set/","Use a Set","Set use karo"]]},["[2, 3]","true"]);' } },
    { exercise: { task: { en: '`countPairsFast(list, sum)` counts the pairs with this sum in **one** loop.', hi: '`countPairsFast(list, sum)` is jod wale pairs **ek** loop mein gine.' }, starter: '', solution: `function countPairsFast(list, sum) {
  const seen = new Map();
  let count = 0;
  for (const n of list) {
    count += seen.get(sum - n) ?? 0;
    seen.set(n, (seen.get(n) ?? 0) + 1);
  }
  return count;
}`, test: 'return jsx({"do":[["x","countPairsFast([1, 5, 3, 3, 3], 6)"],["x","countPairsFast([], 1)"],["x","(() => { const a = Array.from({ length: 30000 }, (_, i) => i); const t = performance.now(); countPairsFast(a, -5); return performance.now() - t < 150; })()","Too slow: one loop with a Map is enough","Bahut slow: Map ke saath ek loop kaafi"]]},["4","0","true"]);' } },
    { quiz: [{ q: { en: 'A list of 50,000 blocked users is asked for every message. What do you take?', hi: '50,000 blocked users ki list, har message par poochi jaati hai. Kya loge?' }, options: [{ en: 'An array with `includes`', hi: '`includes` wala array' }, { en: 'A Set with `has`', hi: '`has` wala Set' }, { en: 'A sorted array with `find`', hi: '`find` wala sorted array' }], answer: 1, why: { en: 'One step instead of 50,000.', hi: '50,000 ki jagah ek step.' } }] },
  ],
};
