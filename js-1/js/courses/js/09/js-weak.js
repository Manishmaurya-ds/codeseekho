export default {
  id: 'js-weak',
  title: { en: 'WeakMap, WeakSet, WeakRef', hi: 'WeakMap, WeakSet, WeakRef' },
  blocks: [
    { en: `JavaScript cleans its memory by itself: an object that nobody can reach any more is removed (**garbage collection**). A normal Map keeps its keys alive for ever, which can fill the memory slowly.

A **WeakMap** holds its keys "loosely": if the object is not used anywhere else, the entry disappears by itself. That is perfect for **extra information about objects** that belong to somebody else: data for a page element, private data, a cache.

The price: you cannot count or go through it. Keys must be objects (or symbols). \`WeakRef\` and \`FinalizationRegistry\` are for experts: they let you hold a single object loosely and hear when it was removed.`, hi: `JavaScript memory khud saaf karta hai: jis object tak koi nahi pahunch sakta wo hata diya jaata hai (**garbage collection**). Normal Map apni keys ko hamesha zinda rakhta hai, memory dheere-dheere bhar sakti hai.

**WeakMap** keys ko "dheela" pakadta hai: object kahin aur use na ho toh entry khud gayab. **Doosre ke objects ki extra jaankari** ke liye perfect: page element ka data, private data, cache.

Keemat: ginna ya ghoomna nahi ho sakta. Keys objects (ya symbols) hi. \`WeakRef\` aur \`FinalizationRegistry\` experts ke liye: ek object ko dheela pakadna aur hatne ki khabar.` },
    { en: `| You write | What it does |
|---|---|
| \`w.set(object, value)\` | remembers something about an object |
| \`w.get(object)\` | reads it |
| \`w.delete(object)\` | forgets it |
| \`s.add(object)\` | WeakSet: marks an object |
| \`new WeakRef(object).deref()\` | the object, or undefined when it was removed |
| \`new FinalizationRegistry(fn)\` | calls fn some time after an object was removed |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`w.set(object, value)\` | object ke baare mein kuch yaad rakhe |
| \`w.get(object)\` | padhe |
| \`w.delete(object)\` | bhool jaaye |
| \`s.add(object)\` | WeakSet: object par nishaan |
| \`new WeakRef(object).deref()\` | object, ya hata diya gaya ho toh undefined |
| \`new FinalizationRegistry(fn)\` | object hatne ke kuch der baad fn bulaye |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const user = { name: 'Asha' },
  w = new WeakMap(),
  s = new WeakSet();

console.log(w.set(user, 'seen yesterday').has(user));
console.log(w.get(user));
console.log(w.delete(user));
console.log(w.has(user));
console.log(s.add(user).has(user));
console.log(new WeakRef(user).deref().name);
console.log(typeof new FinalizationRegistry(() => {}).register);` },
    { quiz: [{ q: { en: 'Which one do you need? Reads it.', hi: 'Kaunsa chahiye? Padhe.' }, options: ['`s.add(object)`', '`new WeakRef(object).deref()`', '`w.get(object)`', '`w.delete(object)`'], answer: 2, why: { en: '`w.get(object)`: reads it.', hi: '`w.get(object)`: padhe.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const user = { name: 'Asha' },
  w = new WeakMap(),
  s = new WeakSet();
console.log(typeof new FinalizationRegistry(() => {}).register);`, out: true, answer: 'function', why: { en: '`new FinalizationRegistry(fn)`: calls fn some time after an object was removed.', hi: '`new FinalizationRegistry(fn)`: object hatne ke kuch der baad fn bulaye.' } }] },
    { exercise: { task: { en: 'Write `countVisits(object)` that says how often it was called with this object. Keep the numbers in a WeakMap, **not** in the object.', hi: '`countVisits(object)` likho: is object ke saath kitni baar bulaya gaya. Numbers WeakMap mein, object mein **nahi**.' }, starter: '', solution: `const visits = new WeakMap();
function countVisits(object) {
  const n = (visits.get(object) ?? 0) + 1;
  visits.set(object, n);
  return n;
}`, test: 'return jsx({"do":[["x","(() => { const a = {}, b = {}; countVisits(a); countVisits(a); return [countVisits(a), countVisits(b), Object.keys(a).length]; })()"]],"src":[["/WeakMap/","Use a WeakMap","WeakMap use karo"]]},["[3, 1, 0]"]);' } },
    { exercise: { task: { en: 'Write `processOnce(object)`: true at the first time, false when this object was processed already (WeakSet).', hi: '`processOnce(object)` likho: pehli baar true, ye object ho chuka ho toh false (WeakSet).' }, starter: '', solution: `const done = new WeakSet();
function processOnce(object) {
  if (done.has(object)) return false;
  done.add(object);
  return true;
}`, test: 'return jsx({"do":[["x","(() => { const a = {}; return [processOnce(a), processOnce(a), processOnce({})]; })()"]],"src":[["/WeakSet/","Use a WeakSet","WeakSet use karo"]]},["[true, false, true]"]);' } },
    { quiz: [{ q: { en: 'Why has a WeakMap no `size`?', hi: 'WeakMap mein `size` kyun nahi?' }, options: [{ en: 'Entries can disappear at any time, whenever the memory is cleaned', hi: 'Memory saaf hone par entries kabhi bhi gayab ho sakti hain' }, { en: 'It was forgotten', hi: 'Bhool gaye' }, { en: 'It is always empty', hi: 'Hamesha khaali' }], answer: 0, why: { en: 'The answer would depend on chance.', hi: 'Jawab kismat par hota.' } }] },
  ],
};
