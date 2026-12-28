export default {
  id: 'js-dr-object',
  title: { en: 'Speed drills: objects, maps, sets', hi: 'Speed drills: objects, maps, sets' },
  blocks: [
    { exercise: { task: { en: `Write the function \`howManyKeys\`. \`Object.keys\`: How many properties has the object?

- \`howManyKeys({ a: 1, b: 2 })\` → \`2\`
- \`howManyKeys({})\` → \`0\``, hi: `Function \`howManyKeys\` likho. \`Object.keys\`: Object mein kitni properties?

- \`howManyKeys({ a: 1, b: 2 })\` → \`2\`
- \`howManyKeys({})\` → \`0\`` }, starter: `function howManyKeys(o) {
  
}`, solution: `function howManyKeys(o) {
  return Object.keys(o).length;
}`, test: 'return jsx({"f":"howManyKeys","args":["{ a: 1, b: 2 }","{}"],"src":[["/Object\\\\.keys/","Use `Object.keys` here","Yahan `Object.keys` use karo"]]},["2","0"]);' } },
    { exercise: { task: { en: `Write the function \`highestValue\`. \`Object.values\`: The biggest value of a price list; empty: 0.

- \`highestValue({ a: 5, b: 9 })\` → \`9\`
- \`highestValue({})\` → \`0\``, hi: `Function \`highestValue\` likho. \`Object.values\`: Price list ki sabse badi value; khaali: 0.

- \`highestValue({ a: 5, b: 9 })\` → \`9\`
- \`highestValue({})\` → \`0\`` }, starter: `function highestValue(o) {
  
}`, solution: `function highestValue(o) {
  return Math.max(0, ...Object.values(o));
}`, test: 'return jsx({"f":"highestValue","args":["{ a: 5, b: 9 }","{}"],"src":[["/Object\\\\.values/","Use `Object.values` here","Yahan `Object.values` use karo"]]},["9","0"]);' } },
    { exercise: { task: { en: `Write the function \`asLines\`. \`Object.entries\`: \`{ tea: 20 }\` → \`['tea: 20']\`.

- \`asLines({ tea: 20, cup: 5 })\` → \`["tea: 20", "cup: 5"]\`
- \`asLines({})\` → \`[]\``, hi: `Function \`asLines\` likho. \`Object.entries\`: \`{ tea: 20 }\` → \`['tea: 20']\`.

- \`asLines({ tea: 20, cup: 5 })\` → \`["tea: 20", "cup: 5"]\`
- \`asLines({})\` → \`[]\`` }, starter: `function asLines(o) {
  
}`, solution: `function asLines(o) {
  return Object.entries(o).map(([k, v]) => \`\${k}: \${v}\`);
}`, test: 'return jsx({"f":"asLines","args":["{ tea: 20, cup: 5 }","{}"],"src":[["/Object\\\\.entries/","Use `Object.entries` here","Yahan `Object.entries` use karo"]]},["[\\"tea: 20\\", \\"cup: 5\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`onlyCheap\`. \`Object.fromEntries\`: Only the entries with a value under 100.

- \`onlyCheap({ tea: 20, bike: 5000 })\` → \`{ tea: 20 }\`
- \`onlyCheap({})\` → \`{}\``, hi: `Function \`onlyCheap\` likho. \`Object.fromEntries\`: Sirf 100 se kam value wale entries.

- \`onlyCheap({ tea: 20, bike: 5000 })\` → \`{ tea: 20 }\`
- \`onlyCheap({})\` → \`{}\`` }, starter: `function onlyCheap(o) {
  
}`, solution: `function onlyCheap(o) {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v < 100));
}`, test: 'return jsx({"f":"onlyCheap","args":["{ tea: 20, bike: 5000 }","{}"],"src":[["/Object\\\\.fromEntries/","Use `Object.fromEntries` here","Yahan `Object.fromEntries` use karo"]]},["{ tea: 20 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`defaultsAnd\`. \`Object.assign\`: Defaults, over them the settings; both inputs stay.

- \`defaultsAnd({ a: 1, b: 1 }, { b: 2 })\` → \`{ a: 1, b: 2 }\`
- \`defaultsAnd({}, {})\` → \`{}\``, hi: `Function \`defaultsAnd\` likho. \`Object.assign\`: Defaults, upar settings; dono inputs waise hi.

- \`defaultsAnd({ a: 1, b: 1 }, { b: 2 })\` → \`{ a: 1, b: 2 }\`
- \`defaultsAnd({}, {})\` → \`{}\`` }, starter: `function defaultsAnd(defaults, settings) {
  
}`, solution: `function defaultsAnd(defaults, settings) {
  return Object.assign({}, defaults, settings);
}`, test: 'return jsx({"f":"defaultsAnd","args":["{ a: 1, b: 1 }, { b: 2 }","{}, {}"],"src":[["/Object\\\\.assign/","Use `Object.assign` here","Yahan `Object.assign` use karo"]]},["{ a: 1, b: 2 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`ownKey\`. \`Object.hasOwn\`: Does the object itself have the key (\`toString\` does not count)?

- \`ownKey({ a: undefined }, 'a')\` → \`true\`
- \`ownKey({}, 'toString')\` → \`false\``, hi: `Function \`ownKey\` likho. \`Object.hasOwn\`: Kya object ke paas khud ye key (\`toString\` nahi ginta)?

- \`ownKey({ a: undefined }, 'a')\` → \`true\`
- \`ownKey({}, 'toString')\` → \`false\`` }, starter: `function ownKey(o, k) {
  
}`, solution: `function ownKey(o, k) {
  return Object.hasOwn(o, k);
}`, test: `return jsx({"f":"ownKey","args":["{ a: undefined }, 'a'","{}, 'toString'"],"src":[["/Object\\\\.hasOwn/","Use \`Object.hasOwn\` here","Yahan \`Object.hasOwn\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`frozenTry\`. \`Object.freeze\`: Freeze a copy, try to change it (in strict mode an error), give the value of \`a\`.

- \`frozenTry({ a: 1 })\` → \`1\`
- \`frozenTry({ a: 'x' })\` → \`"x"\``, hi: `Function \`frozenTry\` likho. \`Object.freeze\`: Copy freeze karo, badalne ki koshish (strict mode mein error), \`a\` ki value do.

- \`frozenTry({ a: 1 })\` → \`1\`
- \`frozenTry({ a: 'x' })\` → \`"x"\`` }, starter: `function frozenTry(o) {
  
}`, solution: `function frozenTry(o) {
  const f = Object.freeze({ ...o });
  try {
    f.a = 99;
  } catch {
    /* strict mode */
  }
  return f.a;
}`, test: `return jsx({"f":"frozenTry","args":["{ a: 1 }","{ a: 'x' }"],"src":[["/Object\\\\.freeze/","Use \`Object.freeze\` here","Yahan \`Object.freeze\` use karo"]]},["1","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`isLocked\`. \`Object.isFrozen\`: Can the object no longer be changed?

- \`isLocked(Object.freeze({ a: 1 }))\` → \`true\`
- \`isLocked({ a: 1 })\` → \`false\``, hi: `Function \`isLocked\` likho. \`Object.isFrozen\`: Kya object ab badla nahi ja sakta?

- \`isLocked(Object.freeze({ a: 1 }))\` → \`true\`
- \`isLocked({ a: 1 })\` → \`false\`` }, starter: `function isLocked(o) {
  
}`, solution: `function isLocked(o) {
  return Object.isFrozen(o);
}`, test: 'return jsx({"f":"isLocked","args":["Object.freeze({ a: 1 })","{ a: 1 }"],"src":[["/Object\\\\.isFrozen/","Use `Object.isFrozen` here","Yahan `Object.isFrozen` use karo"]]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`sealedKeys\`. \`Object.seal\`: Seal a copy: values can change, new keys not. Try both and give the object.

- \`sealedKeys({ a: 1 })\` → \`{ a: 2 }\`
- \`sealedKeys({ a: 5, b: 6 })\` → \`{ a: 2, b: 6 }\``, hi: `Function \`sealedKeys\` likho. \`Object.seal\`: Copy seal: values badlein, nayi keys nahi. Dono try, object do.

- \`sealedKeys({ a: 1 })\` → \`{ a: 2 }\`
- \`sealedKeys({ a: 5, b: 6 })\` → \`{ a: 2, b: 6 }\`` }, starter: `function sealedKeys(o) {
  
}`, solution: `function sealedKeys(o) {
  const s = Object.seal({ ...o });
  s.a = 2;
  try {
    s.extra = 1;
  } catch {
    /* strict mode */
  }
  return s;
}`, test: 'return jsx({"f":"sealedKeys","args":["{ a: 1 }","{ a: 5, b: 6 }"],"src":[["/Object\\\\.seal/","Use `Object.seal` here","Yahan `Object.seal` use karo"]]},["{ a: 2 }","{ a: 2, b: 6 }"]);' } },
    { exercise: { task: { en: `Write the function \`wasSealed\`. \`Object.isSealed\`: Is the object sealed?

- \`wasSealed(Object.seal({}))\` → \`true\`
- \`wasSealed({})\` → \`false\``, hi: `Function \`wasSealed\` likho. \`Object.isSealed\`: Kya object sealed?

- \`wasSealed(Object.seal({}))\` → \`true\`
- \`wasSealed({})\` → \`false\`` }, starter: `function wasSealed(o) {
  
}`, solution: `function wasSealed(o) {
  return Object.isSealed(o);
}`, test: 'return jsx({"f":"wasSealed","args":["Object.seal({})","{}","Object.freeze({ a: 1 })"],"src":[["/Object\\\\.isSealed/","Use `Object.isSealed` here","Yahan `Object.isSealed` use karo"]]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`closedDoor\`. \`Object.preventExtensions\`: After \`preventExtensions\`: \`[isExtensible, number of keys after trying to add one]\`.

- \`closedDoor({ a: 1 })\` → \`[false, 1]\`
- \`closedDoor({})\` → \`[false, 0]\``, hi: `Function \`closedDoor\` likho. \`Object.preventExtensions\`: \`preventExtensions\` ke baad: \`[isExtensible, key jodne ki koshish ke baad keys]\`.

- \`closedDoor({ a: 1 })\` → \`[false, 1]\`
- \`closedDoor({})\` → \`[false, 0]\`` }, starter: `function closedDoor(o) {
  
}`, solution: `function closedDoor(o) {
  const c = { ...o };
  Object.preventExtensions(c);
  try {
    c.fresh = 1;
  } catch {
    /* strict mode */
  }
  return [Object.isExtensible(c), Object.keys(c).length];
}`, test: 'return jsx({"f":"closedDoor","args":["{ a: 1 }","{}"],"src":[["/Object\\\\.preventExtensions/","Use `Object.preventExtensions` here","Yahan `Object.preventExtensions` use karo"]]},["[false, 1]","[false, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`childOf\`. \`Object.create\`: An object that inherits from \`parent\` and has its own \`name\`: \`[child.name, child.kind, Object.keys(child)]\`.

- \`childOf({ kind: 'cup', name: 'p' }, 'c')\` → \`["c", "cup", ["name"]]\`
- \`childOf({ kind: 1 }, 'x')\` → \`["x", 1, ["name"]]\``, hi: `Function \`childOf\` likho. \`Object.create\`: \`parent\` se inherit karne wala object, apna \`name\`: \`[child.name, child.kind, Object.keys(child)]\`.

- \`childOf({ kind: 'cup', name: 'p' }, 'c')\` → \`["c", "cup", ["name"]]\`
- \`childOf({ kind: 1 }, 'x')\` → \`["x", 1, ["name"]]\`` }, starter: `function childOf(parent, name) {
  
}`, solution: `function childOf(parent, name) {
  const child = Object.create(parent);
  child.name = name;
  return [child.name, child.kind, Object.keys(child)];
}`, test: `return jsx({"f":"childOf","args":["{ kind: 'cup', name: 'p' }, 'c'","{ kind: 1 }, 'x'"],"src":[["/Object\\\\.create/","Use \`Object.create\` here","Yahan \`Object.create\` use karo"]]},["[\\"c\\", \\"cup\\", [\\"name\\"]]","[\\"x\\", 1, [\\"name\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`classNameOf\`. \`Object.getPrototypeOf\`: The name of the class of an object, through its prototype.

- \`classNameOf([])\` → \`"Array"\`
- \`classNameOf(new Map())\` → \`"Map"\``, hi: `Function \`classNameOf\` likho. \`Object.getPrototypeOf\`: Object ki class ka naam, prototype se.

- \`classNameOf([])\` → \`"Array"\`
- \`classNameOf(new Map())\` → \`"Map"\`` }, starter: `function classNameOf(o) {
  
}`, solution: `function classNameOf(o) {
  return Object.getPrototypeOf(o).constructor.name;
}`, test: 'return jsx({"f":"classNameOf","args":["[]","new Map()","{}"],"src":[["/Object\\\\.getPrototypeOf/","Use `Object.getPrototypeOf` here","Yahan `Object.getPrototypeOf` use karo"]]},["\\"Array\\"","\\"Map\\"","\\"Object\\""]);' } },
    { exercise: { task: { en: `Write the function \`borrowedSkill\`. \`Object.setPrototypeOf\`: Give a copy of the object a new prototype with \`hi()\` = \`'Hi ' + this.name\` and call it.

- \`borrowedSkill({ name: 'Mia' })\` → \`"Hi Mia"\`
- \`borrowedSkill({ name: 'Dev' })\` → \`"Hi Dev"\``, hi: `Function \`borrowedSkill\` likho. \`Object.setPrototypeOf\`: Object ki copy ko naya prototype do, \`hi()\` = \`'Hi ' + this.name\`, bulao.

- \`borrowedSkill({ name: 'Mia' })\` → \`"Hi Mia"\`
- \`borrowedSkill({ name: 'Dev' })\` → \`"Hi Dev"\`` }, starter: `function borrowedSkill(o) {
  
}`, solution: `function borrowedSkill(o) {
  const skill = {
    hi() {
      return \`Hi \${this.name}\`;
    },
  };
  return Object.setPrototypeOf({ ...o }, skill).hi();
}`, test: `return jsx({"f":"borrowedSkill","args":["{ name: 'Mia' }","{ name: 'Dev' }"],"src":[["/Object\\\\.setPrototypeOf/","Use \`Object.setPrototypeOf\` here","Yahan \`Object.setPrototypeOf\` use karo"]]},["\\"Hi Mia\\"","\\"Hi Dev\\""]);` } },
    { exercise: { task: { en: `Write the function \`hiddenId\`. \`Object.defineProperty\`: Add an \`id\` that does not appear in \`Object.keys\`: \`[object.id, keys]\`.

- \`hiddenId({ a: 1 }, 7)\` → \`[7, ["a"]]\`
- \`hiddenId({}, 1)\` → \`[1, []]\``, hi: `Function \`hiddenId\` likho. \`Object.defineProperty\`: \`id\` jodo jo \`Object.keys\` mein na dikhe: \`[object.id, keys]\`.

- \`hiddenId({ a: 1 }, 7)\` → \`[7, ["a"]]\`
- \`hiddenId({}, 1)\` → \`[1, []]\`` }, starter: `function hiddenId(o, id) {
  
}`, solution: `function hiddenId(o, id) {
  const c = { ...o };
  Object.defineProperty(c, 'id', { value: id, enumerable: false });
  return [c.id, Object.keys(c)];
}`, test: 'return jsx({"f":"hiddenId","args":["{ a: 1 }, 7","{}, 1"],"src":[["/Object\\\\.defineProperty/","Use `Object.defineProperty` here","Yahan `Object.defineProperty` use karo"]]},["[7, [\\"a\\"]]","[1, []]"]);' } },
    { exercise: { task: { en: `Write the function \`twoHidden\`. \`Object.defineProperties\`: Two hidden properties \`x\`, \`y\` at once; give \`[o.x + o.y, Object.keys(o).length]\`.

- \`twoHidden(1, 2)\` → \`[3, 0]\`
- \`twoHidden(0, 5)\` → \`[5, 0]\``, hi: `Function \`twoHidden\` likho. \`Object.defineProperties\`: Do chhupi properties \`x\`, \`y\` ek saath; \`[o.x + o.y, Object.keys(o).length]\` do.

- \`twoHidden(1, 2)\` → \`[3, 0]\`
- \`twoHidden(0, 5)\` → \`[5, 0]\`` }, starter: `function twoHidden(x, y) {
  
}`, solution: `function twoHidden(x, y) {
  const o = Object.defineProperties(
    {},
    { x: { value: x }, y: { value: y } },
  );
  return [o.x + o.y, Object.keys(o).length];
}`, test: 'return jsx({"f":"twoHidden","args":["1, 2","0, 5"],"src":[["/Object\\\\.defineProperties/","Use `Object.defineProperties` here","Yahan `Object.defineProperties` use karo"]]},["[3, 0]","[5, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`hiddenToo\`. \`Object.getOwnPropertyNames\`: All own keys, hidden ones included, for an array: \`['0', 'length']\`.

- \`hiddenToo(['a'])\` → \`["0", "length"]\`
- \`hiddenToo([])\` → \`["length"]\``, hi: `Function \`hiddenToo\` likho. \`Object.getOwnPropertyNames\`: Saari apni keys, chhupi bhi, array ke liye: \`['0', 'length']\`.

- \`hiddenToo(['a'])\` → \`["0", "length"]\`
- \`hiddenToo([])\` → \`["length"]\`` }, starter: `function hiddenToo(l) {
  
}`, solution: `function hiddenToo(l) {
  return Object.getOwnPropertyNames(l);
}`, test: `return jsx({"f":"hiddenToo","args":["['a']","[]"],"src":[["/Object\\\\.getOwnPropertyNames/","Use \`Object.getOwnPropertyNames\` here","Yahan \`Object.getOwnPropertyNames\` use karo"]]},["[\\"0\\", \\"length\\"]","[\\"length\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`isWritable\`. \`Object.getOwnPropertyDescriptor\`: May the property \`key\` be changed?

- \`isWritable({ a: 1 }, 'a')\` → \`true\`
- \`isWritable(Object.freeze({ a: 1 }), 'a')\` → \`false\``, hi: `Function \`isWritable\` likho. \`Object.getOwnPropertyDescriptor\`: Kya property \`key\` badli ja sakti hai?

- \`isWritable({ a: 1 }, 'a')\` → \`true\`
- \`isWritable(Object.freeze({ a: 1 }), 'a')\` → \`false\`` }, starter: `function isWritable(o, key) {
  
}`, solution: `function isWritable(o, key) {
  return Object.getOwnPropertyDescriptor(o, key).writable;
}`, test: `return jsx({"f":"isWritable","args":["{ a: 1 }, 'a'","Object.freeze({ a: 1 }), 'a'"],"src":[["/Object\\\\.getOwnPropertyDescriptor/","Use \`Object.getOwnPropertyDescriptor\` here","Yahan \`Object.getOwnPropertyDescriptor\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`symbolCount\`. \`Object.getOwnPropertySymbols\`: How many symbol keys has the object?

- \`symbolCount({ [Symbol('a')]: 1, b: 2 })\` → \`1\`
- \`symbolCount({})\` → \`0\``, hi: `Function \`symbolCount\` likho. \`Object.getOwnPropertySymbols\`: Object mein kitni symbol keys?

- \`symbolCount({ [Symbol('a')]: 1, b: 2 })\` → \`1\`
- \`symbolCount({})\` → \`0\`` }, starter: `function symbolCount(o) {
  
}`, solution: `function symbolCount(o) {
  return Object.getOwnPropertySymbols(o).length;
}`, test: `return jsx({"f":"symbolCount","args":["{ [Symbol('a')]: 1, b: 2 }","{}"],"src":[["/Object\\\\.getOwnPropertySymbols/","Use \`Object.getOwnPropertySymbols\` here","Yahan \`Object.getOwnPropertySymbols\` use karo"]]},["1","0"]);` } },
    { exercise: { task: { en: `Write the function \`byFirstLetter\`. \`Object.groupBy\`: Group names by their first letter.

- \`byFirstLetter(['Mia', 'Dev', 'Max'])\` → \`{ M: ["Mia", "Max"], D: ["Dev"] }\`
- \`byFirstLetter([])\` → \`{}\``, hi: `Function \`byFirstLetter\` likho. \`Object.groupBy\`: Naam pehle letter se group.

- \`byFirstLetter(['Mia', 'Dev', 'Max'])\` → \`{ M: ["Mia", "Max"], D: ["Dev"] }\`
- \`byFirstLetter([])\` → \`{}\`` }, starter: `function byFirstLetter(l) {
  
}`, solution: `function byFirstLetter(l) {
  return { ...Object.groupBy(l, (n) => n[0]) };
}`, test: `return jsx({"f":"byFirstLetter","args":["['Mia', 'Dev', 'Max']","[]"],"src":[["/Object\\\\.groupBy/","Use \`Object.groupBy\` here","Yahan \`Object.groupBy\` use karo"]]},[["{ M: [\\"Mia\\", \\"Max\\"], D: [\\"Dev\\"] }","{ D: [\\"Dev\\"], M: [\\"Mia\\", \\"Max\\"] }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`bySize\`. \`Map.groupBy\`: Group numbers with a \`Map\`: \`'big'\` (≥ 10) and \`'small'\`, as pairs.

- \`bySize([5, 20, 7])\` → \`[["small", [5, 7]], ["big", [20]]]\`
- \`bySize([])\` → \`[]\``, hi: `Function \`bySize\` likho. \`Map.groupBy\`: Numbers \`Map\` se group: \`'big'\` (≥ 10), \`'small'\`, pairs mein.

- \`bySize([5, 20, 7])\` → \`[["small", [5, 7]], ["big", [20]]]\`
- \`bySize([])\` → \`[]\`` }, starter: `function bySize(l) {
  
}`, solution: `function bySize(l) {
  return [...Map.groupBy(l, (x) => (x >= 10 ? 'big' : 'small'))];
}`, test: 'return jsx({"f":"bySize","args":["[5, 20, 7]","[]"],"src":[["/Map\\\\.groupBy/","Use `Map.groupBy` here","Yahan `Map.groupBy` use karo"]]},["[[\\"small\\", [5, 7]], [\\"big\\", [20]]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`pricesLookup\`. \`new Map\`: Pairs into a map; the price of \`name\` or 0.

- \`pricesLookup([['tea', 20]], 'tea')\` → \`20\`
- \`pricesLookup([['tea', 20]], 'cup')\` → \`0\``, hi: `Function \`pricesLookup\` likho. \`new Map\`: Pairs map mein; \`name\` ki price ya 0.

- \`pricesLookup([['tea', 20]], 'tea')\` → \`20\`
- \`pricesLookup([['tea', 20]], 'cup')\` → \`0\`` }, starter: `function pricesLookup(pairs, name) {
  
}`, solution: `function pricesLookup(pairs, name) {
  return new Map(pairs).get(name) ?? 0;
}`, test: `return jsx({"f":"pricesLookup","args":["[['tea', 20]], 'tea'","[['tea', 20]], 'cup'"],"src":[["/new Map/","Use \`new Map\` here","Yahan \`new Map\` use karo"]]},["20","0"]);` } },
    { exercise: { task: { en: `Write the function \`firstTwice\`. \`has\`: Has any name been there twice? (Set, \`has\`)

- \`firstTwice(['a', 'b', 'a'])\` → \`true\`
- \`firstTwice(['a'])\` → \`false\``, hi: `Function \`firstTwice\` likho. \`has\`: Kya koi naam do baar aaya? (Set, \`has\`)

- \`firstTwice(['a', 'b', 'a'])\` → \`true\`
- \`firstTwice(['a'])\` → \`false\`` }, starter: `function firstTwice(l) {
  
}`, solution: `function firstTwice(l) {
  const seen = new Set();
  for (const x of l) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}`, test: `return jsx({"f":"firstTwice","args":["['a', 'b', 'a']","['a']"],"src":[["/\\\\.has\\\\(/","Use \`has\` here","Yahan \`has\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`afterLeaving\`. \`delete\`: A \`Set\` of guests; \`name\` leaves: \`[was there, how many are left]\`.

- \`afterLeaving(['a', 'b'], 'a')\` → \`[true, 1]\`
- \`afterLeaving(['a'], 'x')\` → \`[false, 1]\``, hi: `Function \`afterLeaving\` likho. \`delete\`: Guests ka \`Set\`; \`name\` jaata hai: \`[tha ya nahi, kitne bache]\`.

- \`afterLeaving(['a', 'b'], 'a')\` → \`[true, 1]\`
- \`afterLeaving(['a'], 'x')\` → \`[false, 1]\`` }, starter: `function afterLeaving(l, name) {
  
}`, solution: `function afterLeaving(l, name) {
  const s = new Set(l);
  return [s.delete(name), s.size];
}`, test: `return jsx({"f":"afterLeaving","args":["['a', 'b'], 'a'","['a'], 'x'"],"src":[["/\\\\.delete\\\\(/","Use \`delete\` here","Yahan \`delete\` use karo"]]},["[true, 1]","[false, 1]"]);` } },
    { exercise: { task: { en: `Write the function \`allAvailable\`. \`isSubsetOf\`: Are all needed parts in stock? (Set method)

- \`allAvailable(['a', 'b'], ['a', 'b', 'c'])\` → \`true\`
- \`allAvailable(['x'], [])\` → \`false\``, hi: `Function \`allAvailable\` likho. \`isSubsetOf\`: Kya saare zaroori parts stock mein? (Set method)

- \`allAvailable(['a', 'b'], ['a', 'b', 'c'])\` → \`true\`
- \`allAvailable(['x'], [])\` → \`false\`` }, starter: `function allAvailable(need, stock) {
  
}`, solution: `function allAvailable(need, stock) {
  return new Set(need).isSubsetOf(new Set(stock));
}`, test: `return jsx({"f":"allAvailable","args":["['a', 'b'], ['a', 'b', 'c']","['x'], []"],"src":[["/\\\\.isSubsetOf\\\\(/","Use \`isSubsetOf\` here","Yahan \`isSubsetOf\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`knowsAll\`. \`isSupersetOf\`: Does Mia know everything that Dev knows?

- \`knowsAll(['js', 'css'], ['css'])\` → \`true\`
- \`knowsAll(['js'], ['css'])\` → \`false\``, hi: `Function \`knowsAll\` likho. \`isSupersetOf\`: Kya Mia woh sab jaanti hai jo Dev jaanta hai?

- \`knowsAll(['js', 'css'], ['css'])\` → \`true\`
- \`knowsAll(['js'], ['css'])\` → \`false\`` }, starter: `function knowsAll(mia, dev) {
  
}`, solution: `function knowsAll(mia, dev) {
  return new Set(mia).isSupersetOf(new Set(dev));
}`, test: `return jsx({"f":"knowsAll","args":["['js', 'css'], ['css']","['js'], ['css']"],"src":[["/\\\\.isSupersetOf\\\\(/","Use \`isSupersetOf\` here","Yahan \`isSupersetOf\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`nothingShared\`. \`isDisjointFrom\`: Do the two lists have nothing in common?

- \`nothingShared([1, 2], [3])\` → \`true\`
- \`nothingShared([1], [1])\` → \`false\``, hi: `Function \`nothingShared\` likho. \`isDisjointFrom\`: Kya dono lists mein kuch common nahi?

- \`nothingShared([1, 2], [3])\` → \`true\`
- \`nothingShared([1], [1])\` → \`false\`` }, starter: `function nothingShared(a, b) {
  
}`, solution: `function nothingShared(a, b) {
  return new Set(a).isDisjointFrom(new Set(b));
}`, test: 'return jsx({"f":"nothingShared","args":["[1, 2], [3]","[1], [1]"],"src":[["/\\\\.isDisjointFrom\\\\(/","Use `isDisjointFrom` here","Yahan `isDisjointFrom` use karo"]]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`sharedHobbies\`. \`intersection\`: The common hobbies, as a list.

- \`sharedHobbies(['tea', 'chess'], ['chess', 'run'])\` → \`["chess"]\`
- \`sharedHobbies(['a'], [])\` → \`[]\``, hi: `Function \`sharedHobbies\` likho. \`intersection\`: Common hobbies, list mein.

- \`sharedHobbies(['tea', 'chess'], ['chess', 'run'])\` → \`["chess"]\`
- \`sharedHobbies(['a'], [])\` → \`[]\`` }, starter: `function sharedHobbies(a, b) {
  
}`, solution: `function sharedHobbies(a, b) {
  return [...new Set(a).intersection(new Set(b))];
}`, test: `return jsx({"f":"sharedHobbies","args":["['tea', 'chess'], ['chess', 'run']","['a'], []"],"src":[["/\\\\.intersection\\\\(/","Use \`intersection\` here","Yahan \`intersection\` use karo"]]},["[\\"chess\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`stillMissing\`. \`difference\`: Which steps are still missing? \`all\` minus \`done\`.

- \`stillMissing(['a', 'b', 'c'], ['b'])\` → \`["a", "c"]\`
- \`stillMissing(['a'], ['a'])\` → \`[]\``, hi: `Function \`stillMissing\` likho. \`difference\`: Kaunse steps baaki? \`all\` minus \`done\`.

- \`stillMissing(['a', 'b', 'c'], ['b'])\` → \`["a", "c"]\`
- \`stillMissing(['a'], ['a'])\` → \`[]\`` }, starter: `function stillMissing(all, done) {
  
}`, solution: `function stillMissing(all, done) {
  return [...new Set(all).difference(new Set(done))];
}`, test: `return jsx({"f":"stillMissing","args":["['a', 'b', 'c'], ['b']","['a'], ['a']"],"src":[["/\\\\.difference\\\\(/","Use \`difference\` here","Yahan \`difference\` use karo"]]},["[\\"a\\", \\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`everyone\`. \`union\`: Everybody from both lists, each once.

- \`everyone(['a', 'b'], ['b', 'c'])\` → \`["a", "b", "c"]\`
- \`everyone([], [])\` → \`[]\``, hi: `Function \`everyone\` likho. \`union\`: Dono lists ke sab, ek-ek baar.

- \`everyone(['a', 'b'], ['b', 'c'])\` → \`["a", "b", "c"]\`
- \`everyone([], [])\` → \`[]\`` }, starter: `function everyone(a, b) {
  
}`, solution: `function everyone(a, b) {
  return [...new Set(a).union(new Set(b))];
}`, test: `return jsx({"f":"everyone","args":["['a', 'b'], ['b', 'c']","[], []"],"src":[["/\\\\.union\\\\(/","Use \`union\` here","Yahan \`union\` use karo"]]},["[\\"a\\", \\"b\\", \\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`changedDays\`. \`symmetricDifference\`: Days that are in only one of the two plans.

- \`changedDays(['Mon', 'Tue'], ['Tue', 'Wed'])\` → \`["Mon", "Wed"]\`
- \`changedDays(['Mon'], ['Mon'])\` → \`[]\``, hi: `Function \`changedDays\` likho. \`symmetricDifference\`: Din jo do plans mein se sirf ek mein.

- \`changedDays(['Mon', 'Tue'], ['Tue', 'Wed'])\` → \`["Mon", "Wed"]\`
- \`changedDays(['Mon'], ['Mon'])\` → \`[]\`` }, starter: `function changedDays(a, b) {
  
}`, solution: `function changedDays(a, b) {
  return [...new Set(a).symmetricDifference(new Set(b))];
}`, test: `return jsx({"f":"changedDays","args":["['Mon', 'Tue'], ['Tue', 'Wed']","['Mon'], ['Mon']"],"src":[["/\\\\.symmetricDifference\\\\(/","Use \`symmetricDifference\` here","Yahan \`symmetricDifference\` use karo"]]},["[\\"Mon\\", \\"Wed\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`prettyTwo\`. \`JSON.stringify\`: JSON with an indentation of 2 spaces.

- \`prettyTwo({ a: 1 })\` → \`"{\\n  \\"a\\": 1\\n}"\`
- \`prettyTwo([])\` → \`"[]"\``, hi: `Function \`prettyTwo\` likho. \`JSON.stringify\`: 2 spaces indentation wala JSON.

- \`prettyTwo({ a: 1 })\` → \`"{\\n  \\"a\\": 1\\n}"\`
- \`prettyTwo([])\` → \`"[]"\`` }, starter: `function prettyTwo(x) {
  
}`, solution: `function prettyTwo(x) {
  return JSON.stringify(x, null, 2);
}`, test: 'return jsx({"f":"prettyTwo","args":["{ a: 1 }","[]"],"src":[["/JSON\\\\.stringify/","Use `JSON.stringify` here","Yahan `JSON.stringify` use karo"]]},["\\"{\\\\n  \\\\\\"a\\\\\\": 1\\\\n}\\"","\\"[]\\""]);' } },
    { exercise: { task: { en: `Write the function \`numberOfItems\`. \`JSON.parse\`: How many elements has the JSON list?

- \`numberOfItems('[1,2,3]')\` → \`3\`
- \`numberOfItems('[]')\` → \`0\``, hi: `Function \`numberOfItems\` likho. \`JSON.parse\`: JSON list mein kitne elements?

- \`numberOfItems('[1,2,3]')\` → \`3\`
- \`numberOfItems('[]')\` → \`0\`` }, starter: `function numberOfItems(t) {
  
}`, solution: `function numberOfItems(t) {
  return JSON.parse(t).length;
}`, test: `return jsx({"f":"numberOfItems","args":["'[1,2,3]'","'[]'"],"src":[["/JSON\\\\.parse/","Use \`JSON.parse\` here","Yahan \`JSON.parse\` use karo"]]},["3","0"]);` } },
    { exercise: { task: { en: `Write the function \`separateCopy\`. \`structuredClone\`: Copy completely, change the inner list of the copy; the original's length must stay: \`[original, copy]\`.

- \`separateCopy({ list: [1, 2] })\` → \`[2, 3]\`
- \`separateCopy({ list: [] })\` → \`[0, 1]\``, hi: `Function \`separateCopy\` likho. \`structuredClone\`: Poori copy, copy ki andar wali list badlo; original ki length wahi: \`[original, copy]\`.

- \`separateCopy({ list: [1, 2] })\` → \`[2, 3]\`
- \`separateCopy({ list: [] })\` → \`[0, 1]\`` }, starter: `function separateCopy(o) {
  
}`, solution: `function separateCopy(o) {
  const c = structuredClone(o);
  c.list.push(9);
  return [o.list.length, c.list.length];
}`, test: 'return jsx({"f":"separateCopy","args":["{ list: [1, 2] }","{ list: [] }"],"src":[["/structuredClone/","Use `structuredClone` here","Yahan `structuredClone` use karo"]]},["[2, 3]","[0, 1]"]);' } },
  ],
};
