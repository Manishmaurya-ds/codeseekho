export default {
  id: 'js-obj-methods',
  title: { en: 'Methods, getters and setters', hi: 'Methods, getters aur setters' },
  blocks: [
    { en: `A function as a property is a **method**. Short form: \`{ hello() { … } }\`.

A **getter** looks like a property, but is calculated when somebody reads it: \`get area() { … }\`, used as \`box.area\` without brackets. A **setter** runs when somebody writes: \`set age(value) { … }\`. It can check the value first.

With getters nothing can get out of step: \`total\` is always right because it is never stored.`, hi: `Property mein function ho toh wo **method**. Chhota roop: \`{ hello() { … } }\`.

**Getter** property jaisa dikhta hai, par padhte waqt calculate hota hai: \`get area() { … }\`, use \`box.area\` bina brackets. **Setter** likhte waqt chalta hai: \`set age(value) { … }\`. Pehle value jaanch sakta hai.

Getters se kuch bemel nahi hota: \`total\` hamesha sahi kyunki store hi nahi hota.` },
    { title: { en: 'A box that knows its area', hi: 'Box jise apna area pata hai' }, code: `const box = {
  width: 3,
  height: 4,
  get area() { return this.width * this.height; },
  set side(n) {
    if (n <= 0) throw new RangeError('A side is above 0');
    this.width = this.height = n;
  },
  scale(k) { this.width *= k; this.height *= k; return this; },
};
console.log(box.area);
box.side = 5;
console.log(box.area, box.scale(2).area);` },
    { exercise: { task: { en: `Make an object \`person\` with \`first: 'Asha'\`, \`last: 'Rao'\` and a **getter** \`fullName\`.`, hi: `Object \`person\`: \`first: 'Asha'\`, \`last: 'Rao'\` aur **getter** \`fullName\`.` }, starter: '', solution: `const person = {
  first: 'Asha',
  last: 'Rao',
  get fullName() {
    return \`\${this.first} \${this.last}\`;
  },
};`, test: `return jsx({"do":[["x","person.fullName"],["x","(() => { person.last = 'Verma'; return person.fullName; })()","fullName has to follow the change","fullName badlaav ke saath badle"]]},["\\"Asha Rao\\"","\\"Asha Verma\\""]);` } },
    { exercise: { task: { en: 'The object `thermo` holds `celsius: 25`. Add a getter and a setter `fahrenheit` (F = C × 9 / 5 + 32).', hi: 'Object `thermo` mein `celsius: 25`. Getter aur setter `fahrenheit` jodo (F = C × 9 / 5 + 32).' }, starter: 'const thermo = { celsius: 25 };', solution: `const thermo = {
  celsius: 25,
  get fahrenheit() {
    return (this.celsius * 9) / 5 + 32;
  },
  set fahrenheit(f) {
    this.celsius = ((f - 32) * 5) / 9;
  },
};`, test: 'return jsx({"do":[["x","thermo.fahrenheit"],["x","(() => { thermo.fahrenheit = 212; return thermo.celsius; })()"]]},["77","100"]);' } },
    { exercise: { task: { en: 'An object `cart` with `items: []`, a method `add(name, price)` and getters `count` and `total`. `add` gives the cart back, so that calls can be chained.', hi: 'Object `cart`: `items: []`, method `add(name, price)`, getters `count` aur `total`. `add` cart wapas de taaki chain ho.' }, starter: '', solution: `const cart = {
  items: [],
  add(name, price) {
    this.items.push({ name, price });
    return this;
  },
  get count() {
    return this.items.length;
  },
  get total() {
    return this.items.reduce((sum, x) => sum + x.price, 0);
  },
};`, test: `return jsx({"do":[["x","[cart.count, cart.total]"],["x","cart.add('Pen', 10).add('Bag', 500).total"],["x","cart.count"]]},["[0, 0]","510","2"]);` } },
    { exercise: { task: { en: 'The setter `volume` of `player` keeps the value between 0 and 100. The real value lives in `_volume` (start 50).', hi: '`player` ka setter `volume` value ko 0 aur 100 ke beech rakhe. Asli value `_volume` mein (shuru 50).' }, starter: '', solution: `const player = {
  _volume: 50,
  get volume() {
    return this._volume;
  },
  set volume(n) {
    this._volume = Math.min(100, Math.max(0, n));
  },
};`, test: 'return jsx({"do":[["x","player.volume"],["x","(() => { player.volume = 500; const a = player.volume; player.volume = -5; return [a, player.volume]; })()"]]},["50","[100, 0]"]);' } },
    { quiz: [{ q: { en: 'How do you read a getter `get size()` of `box`?', hi: '`box` ka getter `get size()` kaise padhoge?' }, options: ['`box.size()`', '`box.size`', '`box.get(size)`'], answer: 1, why: { en: 'It looks like a normal property. With brackets you would call its value: TypeError.', hi: 'Normal property jaisa. Brackets lagane se value call hoti: TypeError.' } }] },
  ],
};
