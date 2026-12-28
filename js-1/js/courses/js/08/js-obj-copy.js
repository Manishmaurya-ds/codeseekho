export default {
  id: 'js-obj-copy',
  title: { en: 'Copy, merge, compare', hi: 'Copy, merge, compare' },
  blocks: [
    { en: `Two objects are only equal when they are **the same thing**: \`{ a: 1 } === { a: 1 }\` is false. And \`b = a\` makes no copy.

- copy: \`{ ...a }\`. Merge: \`{ ...defaults, ...settings }\`: what comes later wins.
- change without touching the old one: \`{ ...user, age: 32 }\`
- remove without touching: \`const { password, ...rest } = user\`
- The copy is **shallow**: objects inside are shared. Complete: \`structuredClone(a)\`.

Frameworks like React rely on this way of working: new state = new object.`, hi: `Do objects tabhi barabar jab **wahi ek cheez** hon: \`{ a: 1 } === { a: 1 }\` false. Aur \`b = a\` copy nahi.

- copy: \`{ ...a }\`. Merge: \`{ ...defaults, ...settings }\`: baad wala jeetta hai.
- purana chhede bina badlo: \`{ ...user, age: 32 }\`
- chhede bina hatao: \`const { password, ...rest } = user\`
- Copy **shallow** hai: andar ke objects shared. Poori: \`structuredClone(a)\`.

React jaise frameworks isi par chalte hain: nayi state = naya object.` },
    { en: `| You write | What it does |
|---|---|
| \`{ ...a, y: 2 }\` | a copy with something new |
| \`Object.assign(target, a, b)\` | copies everything into target (and changes it) |
| \`structuredClone(a)\` | a complete copy, also of Dates, Maps and Sets |
| \`Object.is(a, b)\` | like ===, but NaN equals NaN, and 0 is not -0 |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`{ ...a, y: 2 }\` | kuch naye ke saath copy |
| \`Object.assign(target, a, b)\` | sab target mein copy (use badalta hai) |
| \`structuredClone(a)\` | poori copy, Dates, Maps, Sets bhi |
| \`Object.is(a, b)\` | === jaisa, par NaN NaN barabar, 0 aur -0 alag |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const a = { x: 1, deep: { n: 1 } };

console.log({ ...a, y: 2 });
console.log(Object.assign({}, a, { x: 9 }));
const c = structuredClone(a);
c.deep.n = 5;
console.log(a.deep.n);
console.log(Object.is(NaN, NaN));
console.log(Object.is(0, -0));` },
    { quiz: [{ q: { en: 'Which one do you need? Copies everything into target (and changes it).', hi: 'Kaunsa chahiye? Sab target mein copy (use badalta hai).' }, options: ['`structuredClone(a)`', '`Object.is(a, b)`', '`{ ...a, y: 2 }`', '`Object.assign(target, a, b)`'], answer: 3, why: { en: '`Object.assign(target, a, b)`: copies everything into target (and changes it).', hi: '`Object.assign(target, a, b)`: sab target mein copy (use badalta hai).' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = { x: 1, deep: { n: 1 } };
console.log(Object.is(NaN, NaN));`, out: true, answer: 'true', why: { en: '`Object.is(a, b)`: like ===, but NaN equals NaN, and 0 is not -0.', hi: '`Object.is(a, b)`: === jaisa, par NaN NaN barabar, 0 aur -0 alag.' } }] },
    { exercise: { task: { en: `Write the function \`withAge\`. A copy of the person with a new age; the old object stays.

- \`withAge({ name: 'A', age: 1 }, 5)\` → \`{ name: "A", age: 5 }\`
- \`withAge({}, 3)\` → \`{ age: 3 }\``, hi: `Function \`withAge\` likho. Nayi age ke saath person ki copy; purana waisa.

- \`withAge({ name: 'A', age: 1 }, 5)\` → \`{ name: "A", age: 5 }\`
- \`withAge({}, 3)\` → \`{ age: 3 }\`` }, starter: `function withAge(person, age) {
  
}`, solution: `function withAge(person, age) {
  return { ...person, age };
}`, test: `return jsx({"f":"withAge","args":["{ name: 'A', age: 1 }, 5","{}, 3"]},[["{ name: \\"A\\", age: 5 }","{ age: 5, name: \\"A\\" }"],"{ age: 3 }"]);` } },
    { exercise: { task: { en: `Write the function \`withDefaults\`. The settings, but missing ones come from \`{ theme: 'light', size: 16 }\`.

- \`withDefaults({ theme: 'dark' })\` → \`{ theme: "dark", size: 16 }\`
- \`withDefaults({})\` → \`{ theme: "light", size: 16 }\``, hi: `Function \`withDefaults\` likho. Settings, par jo missing hon wo \`{ theme: 'light', size: 16 }\` se.

- \`withDefaults({ theme: 'dark' })\` → \`{ theme: "dark", size: 16 }\`
- \`withDefaults({})\` → \`{ theme: "light", size: 16 }\`` }, starter: `function withDefaults(settings) {
  
}`, solution: `function withDefaults(settings) {
  return { theme: 'light', size: 16, ...settings };
}`, test: `return jsx({"f":"withDefaults","args":["{ theme: 'dark' }","{}","{ size: 20, x: 1 }"]},[["{ theme: \\"dark\\", size: 16 }","{ size: 16, theme: \\"dark\\" }"],["{ theme: \\"light\\", size: 16 }","{ size: 16, theme: \\"light\\" }"],["{ theme: \\"light\\", size: 20, x: 1 }","{ size: 20, theme: \\"light\\", x: 1 }"]]);` } },
    { exercise: { task: { en: `Write the function \`withoutPassword\`. A copy of the user without \`password\`.

- \`withoutPassword({ name: 'A', password: 'x' })\` → \`{ name: "A" }\`
- \`withoutPassword({ name: 'B' })\` → \`{ name: "B" }\``, hi: `Function \`withoutPassword\` likho. \`password\` ke bina user ki copy.

- \`withoutPassword({ name: 'A', password: 'x' })\` → \`{ name: "A" }\`
- \`withoutPassword({ name: 'B' })\` → \`{ name: "B" }\`` }, starter: `function withoutPassword({ password, ...rest }) {
  
}`, solution: `function withoutPassword({ password, ...rest }) {
  return rest;
}`, test: `return jsx({"f":"withoutPassword","args":["{ name: 'A', password: 'x' }","{ name: 'B' }"]},["{ name: \\"A\\" }","{ name: \\"B\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`pick\`. Only the named properties, as far as they exist.

- \`pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])\` → \`{ a: 1, c: 3 }\`
- \`pick({ a: 1 }, ['z'])\` → \`{}\``, hi: `Function \`pick\` likho. Sirf diye naam ki properties, jo hon.

- \`pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])\` → \`{ a: 1, c: 3 }\`
- \`pick({ a: 1 }, ['z'])\` → \`{}\`` }, starter: `function pick(o, keys) {
  
}`, solution: `function pick(o, keys) {
  return Object.fromEntries(
    keys.filter((k) => k in o).map((k) => [k, o[k]]),
  );
}`, test: `return jsx({"f":"pick","args":["{ a: 1, b: 2, c: 3 }, ['a', 'c']","{ a: 1 }, ['z']"]},["{ a: 1, c: 3 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`omit\`. Everything except the named properties.

- \`omit({ a: 1, b: 2, c: 3 }, ['b'])\` → \`{ a: 1, c: 3 }\`
- \`omit({ a: 1 }, [])\` → \`{ a: 1 }\``, hi: `Function \`omit\` likho. Diye naam chhodkar sab.

- \`omit({ a: 1, b: 2, c: 3 }, ['b'])\` → \`{ a: 1, c: 3 }\`
- \`omit({ a: 1 }, [])\` → \`{ a: 1 }\`` }, starter: `function omit(o, keys) {
  
}`, solution: `function omit(o, keys) {
  return Object.fromEntries(
    Object.entries(o).filter(([k]) => !keys.includes(k)),
  );
}`, test: `return jsx({"f":"omit","args":["{ a: 1, b: 2, c: 3 }, ['b']","{ a: 1 }, []"]},["{ a: 1, c: 3 }","{ a: 1 }"]);` } },
    { exercise: { task: { en: `Write the function \`sameFlat\`. Do two flat objects have the same keys with the same values?

- \`sameFlat({ a: 1, b: 2 }, { b: 2, a: 1 })\` → \`true\`
- \`sameFlat({ a: 1 }, { a: 1, b: 2 })\` → \`false\``, hi: `Function \`sameFlat\` likho. Kya do flat objects ki keys aur values same hain?

- \`sameFlat({ a: 1, b: 2 }, { b: 2, a: 1 })\` → \`true\`
- \`sameFlat({ a: 1 }, { a: 1, b: 2 })\` → \`false\`` }, starter: `function sameFlat(a, b) {
  
}`, solution: `function sameFlat(a, b) {
  const k = Object.keys(a);
  return (
    k.length === Object.keys(b).length &&
    k.every((x) => Object.hasOwn(b, x) && a[x] === b[x])
  );
}`, test: 'return jsx({"f":"sameFlat","args":["{ a: 1, b: 2 }, { b: 2, a: 1 }","{ a: 1 }, { a: 1, b: 2 }","{}, {}"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`deepEqual\`. The same, but down to the bottom: objects in objects and lists.

- \`deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })\` → \`true\`
- \`deepEqual({ a: [1] }, { a: [2] })\` → \`false\``, hi: `Function \`deepEqual\` likho. Same, par neeche tak: object mein object aur lists.

- \`deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })\` → \`true\`
- \`deepEqual({ a: [1] }, { a: [2] })\` → \`false\`` }, starter: `function deepEqual(a, b) {
  
}`, solution: `function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    !a ||
    !b ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  const k = Object.keys(a);
  return (
    k.length === Object.keys(b).length &&
    k.every((x) => Object.hasOwn(b, x) && deepEqual(a[x], b[x]))
  );
}`, test: 'return jsx({"f":"deepEqual","args":["{ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }","{ a: [1] }, { a: [2] }","[1, 2], [1, 2, 3]","5, 5","null, {}"]},["true","false","false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`deepCopy\`. Copy everything (objects and lists) without \`structuredClone\` and JSON.

- \`deepCopy({ a: [1, { b: 2 }] })\` → \`{ a: [1, { b: 2 }] }\`
- \`deepCopy([[1]])\` → \`[[1]]\``, hi: `Function \`deepCopy\` likho. Sab copy karo (objects aur lists) bina \`structuredClone\` aur JSON.

- \`deepCopy({ a: [1, { b: 2 }] })\` → \`{ a: [1, { b: 2 }] }\`
- \`deepCopy([[1]])\` → \`[[1]]\`` }, starter: `function deepCopy(x) {
  
}`, solution: `function deepCopy(x) {
  if (Array.isArray(x)) return x.map(deepCopy);
  if (x && typeof x === 'object')
    return Object.fromEntries(
      Object.entries(x).map(([k, v]) => [k, deepCopy(v)]),
    );
  return x;
}`, test: 'return jsx({"f":"deepCopy","args":["{ a: [1, { b: 2 }] }","[[1]]","5"],"do":[["x","(() => { const a = { l: [1] }; const b = deepCopy(a); b.l.push(2); return a.l; })()","The copy must not share the inner lists","Copy andar ki lists share na kare"]],"src":[["!/structuredClone|JSON/","Without structuredClone and JSON","Bina structuredClone aur JSON"]]},["{ a: [1, { b: 2 }] }","[[1]]","5","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`mergeDeep\`. Merge two objects; if both have an object under the same key, these are merged too.

- \`mergeDeep({ a: { x: 1 }, b: 1 }, { a: { y: 2 }, b: 2 })\` → \`{ a: { x: 1, y: 2 }, b: 2 }\`
- \`mergeDeep({}, { z: 1 })\` → \`{ z: 1 }\``, hi: `Function \`mergeDeep\` likho. Do objects merge; same key par dono object hon toh wo bhi merge.

- \`mergeDeep({ a: { x: 1 }, b: 1 }, { a: { y: 2 }, b: 2 })\` → \`{ a: { x: 1, y: 2 }, b: 2 }\`
- \`mergeDeep({}, { z: 1 })\` → \`{ z: 1 }\`` }, starter: `function mergeDeep(a, b) {
  
}`, solution: `function mergeDeep(a, b) {
  const r = { ...a };
  for (const [k, v] of Object.entries(b)) {
    const both =
      v &&
      r[k] &&
      typeof v === 'object' &&
      typeof r[k] === 'object' &&
      !Array.isArray(v);
    r[k] = both ? mergeDeep(r[k], v) : v;
  }
  return r;
}`, test: 'return jsx({"f":"mergeDeep","args":["{ a: { x: 1 }, b: 1 }, { a: { y: 2 }, b: 2 }","{}, { z: 1 }"]},["{ a: { x: 1, y: 2 }, b: 2 }","{ z: 1 }"]);' } },
    { exercise: { task: { en: `Write the function \`changesOf\`. Which keys differ between old and new? A sorted list, also of added and removed ones.

- \`changesOf({ a: 1, b: 2 }, { a: 1, b: 3, c: 4 })\` → \`["b", "c"]\`
- \`changesOf({ a: 1 }, {})\` → \`["a"]\``, hi: `Function \`changesOf\` likho. Purane aur naye mein kaunsi keys alag? Sorted list, jodi aur hatayi bhi.

- \`changesOf({ a: 1, b: 2 }, { a: 1, b: 3, c: 4 })\` → \`["b", "c"]\`
- \`changesOf({ a: 1 }, {})\` → \`["a"]\`` }, starter: `function changesOf(before, after) {
  
}`, solution: `function changesOf(before, after) {
  return [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .filter((k) => before[k] !== after[k])
    .sort();
}`, test: 'return jsx({"f":"changesOf","args":["{ a: 1, b: 2 }, { a: 1, b: 3, c: 4 }","{ a: 1 }, {}","{}, {}"]},["[\\"b\\", \\"c\\"]","[\\"a\\"]","[]"]);' } },
    { quiz: [{ q: { en: `\`const b = { ...a }; b.address.city = 'Goa';\` What about \`a.address.city\`?`, hi: `\`const b = { ...a }; b.address.city = 'Goa';\` \`a.address.city\` ka kya?` }, options: [{ en: `It is \`'Goa'\` too`, hi: `Wo bhi \`'Goa'\`` }, { en: 'It stays as it was', hi: 'Waisa hi' }], answer: 0, why: { en: `Only the first level was copied. Write \`{ ...a, address: { ...a.address, city: 'Goa' } }\`.`, hi: `Sirf pehla level copy hua. \`{ ...a, address: { ...a.address, city: 'Goa' } }\` likho.` } }] },
  ],
};
