export default {
  id: 'js-az-2',
  title: { en: 'A to Z: Objects, maps, functions', hi: 'A se Z: Objects, maps, functions' },
  blocks: [
    { h: { en: 'Object: functions', hi: 'Object: functions' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Object.assign\` | copies properties over | [Copy, merge, compare](#/c/js/js-obj-copy) |
| \`Object.create\` | new object with a chosen prototype | [Prototypes: what is behind classes](#/c/js/js-prototypes-deep) |
| \`Object.defineProperty\` \`defineProperties\` | property with rules | [Protect objects: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.entries\` \`keys\` \`values\` | lists of pairs, keys, values | [Go through objects: keys, values, entries](#/c/js/js-obj-loop) |
| \`Object.fromEntries\` | pairs back to an object | [Go through objects: keys, values, entries](#/c/js/js-obj-loop) |
| \`Object.freeze\` \`isFrozen\` | no change at all | [Protect objects: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.seal\` \`isSealed\` | no new and no deleted keys | [Protect objects: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.preventExtensions\` \`isExtensible\` | no new keys | [Protect objects: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.getOwnPropertyDescriptor\` \`getOwnPropertyDescriptors\` | the rules of a property | [Protect objects: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.getOwnPropertyNames\` \`getOwnPropertySymbols\` | hidden and symbol keys, too | [Protect objects: freeze, seal, defineProperty](#/c/js/js-obj-protect), [Symbols: names that are never the same](#/c/js/js-symbols) |
| \`Object.getPrototypeOf\` \`setPrototypeOf\` | read / change the prototype | [Prototypes: what is behind classes](#/c/js/js-prototypes-deep), [Speed drills: objects, maps, sets](#/c/js/js-dr-object) |
| \`Object.groupBy\` | groups into an object | [Go through objects: keys, values, entries](#/c/js/js-obj-loop) |
| \`Object.hasOwn\` | own key? | [Make an object, read and change it](#/c/js/js-obj-basics) |
| \`Object.is\` | exact equality (NaN, −0) | [Copy, merge, compare](#/c/js/js-obj-copy) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Object.assign\` | properties copy | [Copy, merge, compare](#/c/js/js-obj-copy) |
| \`Object.create\` | chuna hua prototype wala naya object | [Prototypes: classes ke peeche kya hai](#/c/js/js-prototypes-deep) |
| \`Object.defineProperty\` \`defineProperties\` | rules wali property | [Objects bachao: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.entries\` \`keys\` \`values\` | pairs, keys, values ki lists | [Objects mein ghoomna: keys, values, entries](#/c/js/js-obj-loop) |
| \`Object.fromEntries\` | pairs se object | [Objects mein ghoomna: keys, values, entries](#/c/js/js-obj-loop) |
| \`Object.freeze\` \`isFrozen\` | koi badlaav nahi | [Objects bachao: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.seal\` \`isSealed\` | na nayi, na delete keys | [Objects bachao: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.preventExtensions\` \`isExtensible\` | nayi keys nahi | [Objects bachao: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.getOwnPropertyDescriptor\` \`getOwnPropertyDescriptors\` | property ke rules | [Objects bachao: freeze, seal, defineProperty](#/c/js/js-obj-protect) |
| \`Object.getOwnPropertyNames\` \`getOwnPropertySymbols\` | chhupi aur symbol keys bhi | [Objects bachao: freeze, seal, defineProperty](#/c/js/js-obj-protect), [Symbols: naam jo kabhi same nahi](#/c/js/js-symbols) |
| \`Object.getPrototypeOf\` \`setPrototypeOf\` | prototype padho / badlo | [Prototypes: classes ke peeche kya hai](#/c/js/js-prototypes-deep), [Speed drills: objects, maps, sets](#/c/js/js-dr-object) |
| \`Object.groupBy\` | object mein groups | [Objects mein ghoomna: keys, values, entries](#/c/js/js-obj-loop) |
| \`Object.hasOwn\` | apni key? | [Object banao, padho, badlo](#/c/js/js-obj-basics) |
| \`Object.is\` | exact barabar (NaN, −0) | [Copy, merge, compare](#/c/js/js-obj-copy) |` },
    { h: { en: 'Object: inherited by everybody', hi: 'Object: sabko milte hain' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`hasOwnProperty\` \`isPrototypeOf\` \`propertyIsEnumerable\` | old tests | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Prototypes: what is behind classes](#/c/js/js-prototypes-deep) |
| \`toString\` \`toLocaleString\` \`valueOf\` | as text / as a value | [Number: limits, tests and other number systems](#/c/js/js-num-object), [Numbers for people: 12,34,567.00](#/c/js/js-num-format) |
| \`constructor\` | the class it was made by | [A promise from scratch](#/c/js/js-ms-promise) |
| \`__proto__\` \`__defineGetter__\` \`__defineSetter__\` \`__lookupGetter__\` \`__lookupSetter__\` | old, do not use | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Old JavaScript: read it, do not write it](#/c/js/js-rare-old) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`hasOwnProperty\` \`isPrototypeOf\` \`propertyIsEnumerable\` | purane tests | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Prototypes: classes ke peeche kya hai](#/c/js/js-prototypes-deep) |
| \`toString\` \`toLocaleString\` \`valueOf\` | text / value mein | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object), [Logon ke liye numbers: 12,34,567.00](#/c/js/js-num-format) |
| \`constructor\` | jis class ne banaya | [Promise zero se](#/c/js/js-ms-promise) |
| \`__proto__\` \`__defineGetter__\` \`__defineSetter__\` \`__lookupGetter__\` \`__lookupSetter__\` | purane, use mat karo | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Purana JavaScript: padho, likho mat](#/c/js/js-rare-old) |` },
    { h: { en: 'Map, Set, WeakMap, WeakSet, WeakRef', hi: 'Map, Set, WeakMap, WeakSet, WeakRef' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`get\` \`set\` \`has\` \`delete\` \`clear\` \`size\` | the basic tools | [Map: a table with any keys](#/c/js/js-map), [Set: each value only once](#/c/js/js-set) |
| \`forEach\` \`entries\` \`keys\` \`values\` | go through all | [Map: a table with any keys](#/c/js/js-map) |
| \`getOrInsert\` \`getOrInsertComputed\` | get, or put in a start value | [Map, WeakMap, iterators: the newest helpers](#/c/js/js-rare-collections) |
| \`add\` | new element of a set | [WeakMap, WeakSet, WeakRef](#/c/js/js-weak) |
| \`union\` \`intersection\` \`difference\` \`symmetricDifference\` | sets calculated together | [Set: each value only once](#/c/js/js-set) |
| \`isSubsetOf\` \`isSupersetOf\` \`isDisjointFrom\` | sets compared | [Set: each value only once](#/c/js/js-set) |
| \`deref\` | the object of a WeakRef, if it still exists | [WeakMap, WeakSet, WeakRef](#/c/js/js-weak) |
| \`register\` \`unregister\` | FinalizationRegistry: note when objects vanish | [WeakMap, WeakSet, WeakRef](#/c/js/js-weak), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`get\` \`set\` \`has\` \`delete\` \`clear\` \`size\` | basic tools | [Map: kisi bhi key wali table](#/c/js/js-map), [Set: har value sirf ek baar](#/c/js/js-set) |
| \`forEach\` \`entries\` \`keys\` \`values\` | sab par chalo | [Map: kisi bhi key wali table](#/c/js/js-map) |
| \`getOrInsert\` \`getOrInsertComputed\` | lo, ya start value daalo | [Map, WeakMap, iterators: sabse naye helpers](#/c/js/js-rare-collections) |
| \`add\` | set mein naya element | [WeakMap, WeakSet, WeakRef](#/c/js/js-weak) |
| \`union\` \`intersection\` \`difference\` \`symmetricDifference\` | sets ka hisaab | [Set: har value sirf ek baar](#/c/js/js-set) |
| \`isSubsetOf\` \`isSupersetOf\` \`isDisjointFrom\` | sets ki tulna | [Set: har value sirf ek baar](#/c/js/js-set) |
| \`deref\` | WeakRef ka object, agar hai | [WeakMap, WeakSet, WeakRef](#/c/js/js-weak) |
| \`register\` \`unregister\` | FinalizationRegistry: object gayab hone par khabar | [WeakMap, WeakSet, WeakRef](#/c/js/js-weak), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |` },
    { h: { en: 'Function', hi: 'Function' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`call\` \`apply\` \`bind\` | choose \`this\`: single arguments / list / for later | [call, apply, bind and other powers of functions](#/c/js/js-call-apply-bind) |
| \`name\` \`length\` \`toString\` | its name, number of parameters, its code | [this: who is speaking?](#/c/js/js-this), [Practice: functions](#/c/js/js-fn-practice) |
| \`arguments\` \`caller\` | old, use \`...args\` | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`call\` \`apply\` \`bind\` | \`this\` chuno: alag / list / baad ke liye | [call, apply, bind aur functions ki aur shaktiyan](#/c/js/js-call-apply-bind) |
| \`name\` \`length\` \`toString\` | naam, parameters, code | [this: kaun bol raha hai?](#/c/js/js-this), [Practice: functions](#/c/js/js-fn-practice) |
| \`arguments\` \`caller\` | purane, \`...args\` use karo | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |` },
  ],
};
