export default {
  id: 'js-rare-old',
  title: { en: 'Old JavaScript: read it, do not write it', hi: 'Purana JavaScript: padho, likho mat' },
  blocks: [
    { en: `Millions of pages from 2005 are still running, and somebody has to look after them. Here you learn to read old code and to replace it by today's.

| Old | Today |
| --- | --- |
| \`var x\` | \`let\` / \`const\` |
| \`arguments\` | \`...args\` |
| \`text.substr(2, 3)\` | \`text.slice(2, 5)\` |
| \`escape\`, \`unescape\` | \`encodeURIComponent\` … |
| \`date.getYear()\` | \`date.getFullYear()\` |
| \`obj.__proto__\` | \`Object.getPrototypeOf(obj)\` |
| \`obj.__defineGetter__\` | \`get name() { }\` |
| \`f.apply(null, list)\` | \`f(...list)\` |
| \`text.trimLeft()\` | \`text.trimStart()\` |
| \`text.bold()\`, \`text.blink()\` | CSS |`, hi: `2005 ke lakhon pages abhi bhi chal rahe hain, aur kisi ko unhe sambhalna hai. Yahan purana code padhna aur aaj ke code se badalna seekho.

| Purana | Aaj |
| --- | --- |
| \`var x\` | \`let\` / \`const\` |
| \`arguments\` | \`...args\` |
| \`text.substr(2, 3)\` | \`text.slice(2, 5)\` |
| \`escape\`, \`unescape\` | \`encodeURIComponent\` … |
| \`date.getYear()\` | \`date.getFullYear()\` |
| \`obj.__proto__\` | \`Object.getPrototypeOf(obj)\` |
| \`obj.__defineGetter__\` | \`get name() { }\` |
| \`f.apply(null, list)\` | \`f(...list)\` |
| \`text.trimLeft()\` | \`text.trimStart()\` |
| \`text.bold()\`, \`text.blink()\` | CSS |` },
    { exercise: { task: { en: `Write the function \`newSubstr\`. Write \`substr(start, length)\` with \`slice\`; a negative start counts from the end.

- \`newSubstr('JavaScript', 4, 3)\` → \`"Scr"\`
- \`newSubstr('JavaScript', -6, 3)\` → \`"Scr"\``, hi: `Function \`newSubstr\` likho. \`substr(start, length)\` ko \`slice\` se likho; negative start ant se.

- \`newSubstr('JavaScript', 4, 3)\` → \`"Scr"\`
- \`newSubstr('JavaScript', -6, 3)\` → \`"Scr"\`` }, starter: `function newSubstr(text, start, length) {
  
}`, solution: `function newSubstr(text, start, length) {
  const from = start < 0 ? Math.max(0, text.length + start) : start;
  return text.slice(from, from + length);
}`, test: `return jsx({"f":"newSubstr","args":["'JavaScript', 4, 3","'JavaScript', -6, 3","'tea', 1, 99"]},["\\"Scr\\"","\\"Scr\\"","\\"ea\\""]);` } },
    { exercise: { task: { en: `Write the function \`oldUnescape\`. Old pages save \`%u0939\` (4 digits) and \`%20\` (2 digits). Turn such a text back without \`unescape\`.

- \`oldUnescape('a%20b')\` → \`"a b"\`
- \`oldUnescape('%u0939%u0940')\` → \`"ही"\``, hi: `Function \`oldUnescape\` likho. Purane pages \`%u0939\` (4 digits) aur \`%20\` (2 digits) save karte hain. \`unescape\` ke bina wapas badlo.

- \`oldUnescape('a%20b')\` → \`"a b"\`
- \`oldUnescape('%u0939%u0940')\` → \`"ही"\`` }, starter: `function oldUnescape(text) {
  
}`, solution: `function oldUnescape(text) {
  return text.replace(/%u([\\da-f]{4})|%([\\da-f]{2})/gi, (_, a, b) =>
    String.fromCharCode(parseInt(a ?? b, 16)),
  );
}`, test: `return jsx({"f":"oldUnescape","args":["'a%20b'","'%u0939%u0940'","'tea'"]},["\\"a b\\"","\\"ही\\"","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`varLeak\`. \`var\` in a block is visible outside, \`let\` is not. Give \`[typeof a, typeof b]\` after a block with \`var a = x; let b = x;\`.

- \`varLeak(1)\` → \`["number", "undefined"]\`
- \`varLeak('tea')\` → \`["string", "undefined"]\``, hi: `Function \`varLeak\` likho. Block mein \`var\` bahar dikhta hai, \`let\` nahi. \`var a = x; let b = x;\` wale block ke baad \`[typeof a, typeof b]\` do.

- \`varLeak(1)\` → \`["number", "undefined"]\`
- \`varLeak('tea')\` → \`["string", "undefined"]\`` }, starter: `function varLeak(x) {
  
}`, solution: `function varLeak(x) {
  if (true) {
    var a = x;
    let b = x;
  }
  return [typeof a, typeof b];
}`, test: `return jsx({"f":"varLeak","args":["1","'tea'"]},["[\\"number\\", \\"undefined\\"]","[\\"string\\", \\"undefined\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`loopClosures\`. The most famous trap: functions made in a loop with \`var\` all see the same last value. Give the results with \`var\` and with \`let\` for \`n\` rounds.

- \`loopClosures(3)\` → \`[[3, 3, 3], [0, 1, 2]]\`
- \`loopClosures(1)\` → \`[[1], [0]]\``, hi: `Function \`loopClosures\` likho. Sabse mashhoor jaal: \`var\` wale loop mein bane functions sab aakhri value dekhte hain. \`n\` rounds ke liye \`var\` aur \`let\` ke results.

- \`loopClosures(3)\` → \`[[3, 3, 3], [0, 1, 2]]\`
- \`loopClosures(1)\` → \`[[1], [0]]\`` }, starter: `function loopClosures(n) {
  
}`, solution: `function loopClosures(n) {
  const withVar = [];
  const withLet = [];
  for (var i = 0; i < n; i++) withVar.push(() => i);
  for (let k = 0; k < n; k++) withLet.push(() => k);
  return [withVar.map((f) => f()), withLet.map((f) => f())];
}`, test: 'return jsx({"f":"loopClosures","args":["3","1"]},["[[3, 3, 3], [0, 1, 2]]","[[1], [0]]"]);' } },
    { exercise: { task: { en: `Write the function \`argumentsToRest\`. Old: \`arguments\` (looks like a list, but has no \`map\`). Give the average of any number of arguments with \`...numbers\`; none: 0.

- \`argumentsToRest(2, 4, 9)\` → \`5\`
- \`argumentsToRest(7, 8)\` → \`7.5\``, hi: `Function \`argumentsToRest\` likho. Purana: \`arguments\` (list jaisa, par \`map\` nahi). \`...numbers\` se kitne bhi arguments ka average; koi nahi: 0.

- \`argumentsToRest(2, 4, 9)\` → \`5\`
- \`argumentsToRest(7, 8)\` → \`7.5\`` }, starter: `function argumentsToRest(...numbers) {
  
}`, solution: `function argumentsToRest(...numbers) {
  return numbers.length
    ? numbers.reduce((a, b) => a + b, 0) / numbers.length
    : 0;
}`, test: 'return jsx({"f":"argumentsToRest","args":["2, 4, 9","7, 8","1"]},["5","7.5","1"]);' } },
    { exercise: { task: { en: `Write the function \`borrowedMethod\`. \`Array.prototype.map.call('tea', f)\`: borrow a method for something that is not a list. Put a dot behind each sign and join.

- \`borrowedMethod('tea')\` → \`"t.e.a."\`
- \`borrowedMethod('')\` → \`""\``, hi: `Function \`borrowedMethod\` likho. \`Array.prototype.map.call('tea', f)\`: method udhaar lo us cheez ke liye jo list nahi. Har sign ke peeche dot, phir jodo.

- \`borrowedMethod('tea')\` → \`"t.e.a."\`
- \`borrowedMethod('')\` → \`""\`` }, starter: `function borrowedMethod(text) {
  
}`, solution: `function borrowedMethod(text) {
  return Array.prototype.map.call(text, (c) => \`\${c}.\`).join('');
}`, test: `return jsx({"f":"borrowedMethod","args":["'tea'","''"]},["\\"t.e.a.\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`prototypeClass\`. Before \`class\`: a function plus \`prototype\`. Build \`Dog(name)\` with \`Dog.prototype.speak\` = \`'Rex says woof'\` and call it.

- \`prototypeClass('Rex')\` → \`"Rex says woof"\`
- \`prototypeClass('Tommy')\` → \`"Tommy says woof"\``, hi: `Function \`prototypeClass\` likho. \`class\` se pehle: function plus \`prototype\`. \`Dog(name)\` aur \`Dog.prototype.speak\` = \`'Rex says woof'\`, bulao.

- \`prototypeClass('Rex')\` → \`"Rex says woof"\`
- \`prototypeClass('Tommy')\` → \`"Tommy says woof"\`` }, starter: `function prototypeClass(name) {
  
}`, solution: `function prototypeClass(name) {
  function Dog(n) {
    this.name = n;
  }
  Dog.prototype.speak = function () {
    return \`\${this.name} says woof\`;
  };
  return new Dog(name).speak();
}`, test: `return jsx({"f":"prototypeClass","args":["'Rex'","'Tommy'"]},["\\"Rex says woof\\"","\\"Tommy says woof\\""]);` } },
    { exercise: { task: { en: `Write the function \`oldInherit\`. Inheritance as it used to be: \`Object.create(Animal.prototype)\` and \`Animal.call(this, name)\`. A \`Cat\` that is also an \`Animal\`: \`[cat.name, cat.legs(), cat instanceof Animal]\`.

- \`oldInherit('Mitu')\` → \`["Mitu", 4, true]\`
- \`oldInherit('Billi')\` → \`["Billi", 4, true]\``, hi: `Function \`oldInherit\` likho. Purani inheritance: \`Object.create(Animal.prototype)\` aur \`Animal.call(this, name)\`. \`Cat\` jo \`Animal\` bhi: \`[cat.name, cat.legs(), cat instanceof Animal]\`.

- \`oldInherit('Mitu')\` → \`["Mitu", 4, true]\`
- \`oldInherit('Billi')\` → \`["Billi", 4, true]\`` }, starter: `function oldInherit(name) {
  
}`, solution: `function oldInherit(name) {
  function Animal(n) {
    this.name = n;
  }
  Animal.prototype.legs = () => 4;
  function Cat(n) {
    Animal.call(this, n);
  }
  Cat.prototype = Object.create(Animal.prototype);
  Cat.prototype.constructor = Cat;
  const cat = new Cat(name);
  return [cat.name, cat.legs(), cat instanceof Animal];
}`, test: `return jsx({"f":"oldInherit","args":["'Mitu'","'Billi'"]},["[\\"Mitu\\", 4, true]","[\\"Billi\\", 4, true]"]);` } },
    { exercise: { task: { en: `Write the function \`moduleBefore\`. Before modules: the *IIFE*, a function that runs at once and hides its variables. A counter \`up()\` and \`value()\` in this form; call \`up\` \`n\` times.

- \`moduleBefore(3)\` → \`3\`
- \`moduleBefore(0)\` → \`0\``, hi: `Function \`moduleBefore\` likho. Modules se pehle: *IIFE*, function jo turant chale aur apne variables chhupaye. Counter \`up()\`, \`value()\` is form mein; \`up\` \`n\` baar.

- \`moduleBefore(3)\` → \`3\`
- \`moduleBefore(0)\` → \`0\`` }, starter: `function moduleBefore(n) {
  
}`, solution: `function moduleBefore(n) {
  const counter = (function () {
    let value = 0;
    return { up: () => value++, value: () => value };
  })();
  for (let i = 0; i < n; i++) counter.up();
  return counter.value();
}`, test: 'return jsx({"f":"moduleBefore","args":["3","0"]},["3","0"]);' } },
    { exercise: { task: { en: `Write the function \`sloppyThis\`. In a method that is taken out of its object, \`this\` is lost. Repair it in two ways: \`bind\` and an arrow function around it. Both results for \`{ name }\` with \`hello()\` = \`'Hi Mia'\`.

- \`sloppyThis('Mia')\` → \`["Hi Mia", "Hi Mia"]\`
- \`sloppyThis('Dev')\` → \`["Hi Dev", "Hi Dev"]\``, hi: `Function \`sloppyThis\` likho. Object se nikale method mein \`this\` kho jaata hai. Do tarah theek: \`bind\` aur arrow function. \`{ name }\`, \`hello()\` = \`'Hi Mia'\` ke dono results.

- \`sloppyThis('Mia')\` → \`["Hi Mia", "Hi Mia"]\`
- \`sloppyThis('Dev')\` → \`["Hi Dev", "Hi Dev"]\`` }, starter: `function sloppyThis(name) {
  
}`, solution: `function sloppyThis(name) {
  const user = {
    name,
    hello() {
      return \`Hi \${this.name}\`;
    },
  };
  const bound = user.hello.bind(user);
  const wrapped = () => user.hello();
  return [bound(), wrapped()];
}`, test: `return jsx({"f":"sloppyThis","args":["'Mia'","'Dev'"]},["[\\"Hi Mia\\", \\"Hi Mia\\"]","[\\"Hi Dev\\", \\"Hi Dev\\"]"]);` } },
  ],
};
