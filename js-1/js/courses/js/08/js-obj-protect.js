export default {
  id: 'js-obj-protect',
  title: { en: 'Protect objects: freeze, seal, defineProperty', hi: 'Objects bachao: freeze, seal, defineProperty' },
  blocks: [
    { en: `Every property has three hidden switches: **writable** (may it change?), **enumerable** (does it appear in loops?), **configurable** (may it be deleted?). Normally all are on. \`Object.defineProperty\` can set them.

For whole objects there are three locks:

| | change values | add | delete |
|---|---|---|---|
| \`preventExtensions\` | yes | no | yes |
| \`seal\` | yes | no | no |
| \`freeze\` | no | no | no |

Outside of strict mode a forbidden change is silently ignored, in strict mode it is a TypeError. And: \`freeze\` is shallow, objects inside stay open.`, hi: `Har property ke teen chhupe switch: **writable** (badal sakti hai?), **enumerable** (loops mein dikhti hai?), **configurable** (delete ho sakti hai?). Normally sab on. \`Object.defineProperty\` se set hote hain.

Poore object ke teen taale:

| | values badlo | jodo | hatao |
|---|---|---|---|
| \`preventExtensions\` | haan | nahi | haan |
| \`seal\` | haan | nahi | nahi |
| \`freeze\` | nahi | nahi | nahi |

Strict mode ke bahar mana kiya badlaav chup-chaap chhod diya jaata hai, strict mode mein TypeError. Aur \`freeze\` shallow hai, andar ke objects khule.` },
    { en: `| You write | What it does |
|---|---|
| \`Object.freeze(o)\` | nothing can be changed any more |
| \`Object.isFrozen(o)\` | is it frozen? |
| \`Object.seal(o)\` | values may change, but no new or deleted properties |
| \`Object.isSealed(o)\` | is it sealed? |
| \`Object.preventExtensions(o)\` | no new properties |
| \`Object.isExtensible(o)\` | may properties be added? |
| \`Object.defineProperty(o, key, …)\` | makes a property with exact switches |
| \`Object.defineProperties(o, …)\` | several at once |
| \`Object.getOwnPropertyDescriptor(o, key)\` | shows the switches of a property |
| \`Object.getOwnPropertyDescriptors(o)\` | the switches of all properties |
| \`Object.getOwnPropertyNames(o)\` | all names, also the hidden ones |
| \`o.propertyIsEnumerable(key)\` | does it appear in loops? |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Object.freeze(o)\` | ab kuch nahi badal sakta |
| \`Object.isFrozen(o)\` | frozen hai? |
| \`Object.seal(o)\` | values badal sakti hain, par nayi ya delete nahi |
| \`Object.isSealed(o)\` | sealed hai? |
| \`Object.preventExtensions(o)\` | nayi properties nahi |
| \`Object.isExtensible(o)\` | properties jod sakte hain? |
| \`Object.defineProperty(o, key, …)\` | theek switches wali property banaye |
| \`Object.defineProperties(o, …)\` | kai ek saath |
| \`Object.getOwnPropertyDescriptor(o, key)\` | property ke switches dikhaye |
| \`Object.getOwnPropertyDescriptors(o)\` | saari properties ke switches |
| \`Object.getOwnPropertyNames(o)\` | saare naam, chhupe bhi |
| \`o.propertyIsEnumerable(key)\` | loops mein dikhti hai? |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const o = { a: 1 };

const f = Object.freeze({ a: 1 });
f.a = 9;
console.log(f.a);
console.log(Object.isFrozen(f));
console.log(Object.isFrozen(o));
const s = Object.seal({ a: 1 });
s.a = 5;
s.b = 1;
console.log(s);
console.log(Object.isSealed(s));
console.log(Object.isExtensible(Object.preventExtensions({ a: 1 })));
console.log(Object.isExtensible(o));
console.log(
  Object.defineProperty(o, 'id', { value: 7, enumerable: false }).id,
);
console.log(Object.keys(o));
console.log(
  Object.defineProperties({}, { x: { value: 1 }, y: { value: 2 } }).y,
);
console.log(Object.getOwnPropertyDescriptor(o, 'a'));
console.log(Object.getOwnPropertyDescriptors(o).id.writable);
console.log(Object.getOwnPropertyNames(o));
console.log(o.propertyIsEnumerable('id'));` },
    { quiz: [{ q: { en: 'Which one do you need? The switches of all properties.', hi: 'Kaunsa chahiye? Saari properties ke switches.' }, options: ['`Object.freeze(o)`', '`Object.getOwnPropertyDescriptors(o)`', '`Object.getOwnPropertyNames(o)`', '`o.propertyIsEnumerable(key)`'], answer: 1, why: { en: '`Object.getOwnPropertyDescriptors(o)`: the switches of all properties.', hi: '`Object.getOwnPropertyDescriptors(o)`: saari properties ke switches.' } }] },
    { exercise: { task: { en: 'Make a constant `LIMITS` with `min: 1` and `max: 99` that nobody can change.', hi: 'Constant `LIMITS` banao: `min: 1`, `max: 99`, jise koi na badal sake.' }, starter: '', solution: 'const LIMITS = Object.freeze({ min: 1, max: 99 });', test: 'return jsx({"do":[["x","(() => { try { LIMITS.max = 5; } catch (e) { /* strict mode */ } return LIMITS.max; })()","max must stay 99","max 99 rahe"],["x","Object.isFrozen(LIMITS)"]]},["99","true"]);' } },
    { exercise: { task: { en: `Write the function \`addHiddenId\`. It adds a property \`id\` that is not shown in \`Object.keys\` and cannot be changed, and gives the object.

- \`addHiddenId({ a: 1 }, 5)\` → \`{ a: 1 }\`
- \`addHiddenId({}, 'x')\` → \`{}\``, hi: `Function \`addHiddenId\` likho. \`id\` property jode jo \`Object.keys\` mein na dikhe aur na badle, phir object de.

- \`addHiddenId({ a: 1 }, 5)\` → \`{ a: 1 }\`
- \`addHiddenId({}, 'x')\` → \`{}\`` }, starter: `function addHiddenId(object, id) {
  
}`, solution: `function addHiddenId(object, id) {
  return Object.defineProperty(object, 'id', { value: id });
}`, test: `return jsx({"f":"addHiddenId","args":["{ a: 1 }, 5","{}, 'x'"],"do":[["x","addHiddenId({}, 5).id"],["x","(() => { const o = addHiddenId({}, 5); try { o.id = 6; } catch (e) { /* strict */ } return o.id; })()"]]},["{ a: 1 }","{}","5","5"]);` } },
    { exercise: { task: { en: `Write the function \`deepFreeze\`. Freezes an object and everything inside, and gives it back.

- \`deepFreeze({ a: { b: 1 } })\` → \`{ a: { b: 1 } }\`
- \`deepFreeze({})\` → \`{}\``, hi: `Function \`deepFreeze\` likho. Object aur andar ka sab freeze kare aur wapas de.

- \`deepFreeze({ a: { b: 1 } })\` → \`{ a: { b: 1 } }\`
- \`deepFreeze({})\` → \`{}\`` }, starter: `function deepFreeze(o) {
  
}`, solution: `function deepFreeze(o) {
  for (const v of Object.values(o)) {
    if (v && typeof v === 'object') deepFreeze(v);
  }
  return Object.freeze(o);
}`, test: 'return jsx({"f":"deepFreeze","args":["{ a: { b: 1 } }","{}"],"do":[["x","(() => { const o = deepFreeze({ a: { b: [1] } }); return [Object.isFrozen(o), Object.isFrozen(o.a), Object.isFrozen(o.a.b)]; })()"]]},["{ a: { b: 1 } }","{}","[true, true, true]"]);' } },
    { quiz: [{ q: { en: 'What does `const o = Object.freeze({ list: [] }); o.list.push(1)` do?', hi: '`const o = Object.freeze({ list: [] }); o.list.push(1)` kya karta hai?' }, options: [{ en: 'It works: the list inside is not frozen', hi: 'Chalta hai: andar ki list frozen nahi' }, 'TypeError', { en: 'Nothing happens', hi: 'Kuch nahi hota' }], answer: 0, why: { en: 'freeze only locks the first level.', hi: 'freeze sirf pehla level lock karta hai.' } }] },
  ],
};
