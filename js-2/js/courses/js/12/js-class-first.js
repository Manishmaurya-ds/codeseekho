export default {
  id: 'js-class-first',
  title: { en: 'A class is a building plan', hi: 'Class ek naksha hai' },
  blocks: [
    { en: `If you need many objects of the same kind (100 players, 1000 orders), write a plan once: a **class**. \`new\` builds an object from it, called an **instance**.

- The name begins with a big letter: \`class Player\`.
- \`constructor(…)\` runs at \`new\` and fills the object: \`this.name = name\`.
- Functions in the class are **methods**. All instances share them.
- \`this\` is the instance on which the method was called.`, hi: `Ek hi tarah ke bahut objects chahiye (100 players, 1000 orders) toh naksha ek baar likho: **class**. \`new\` usse object banata hai, jise **instance** kehte hain.

- Naam bade akshar se: \`class Player\`.
- \`constructor(…)\` \`new\` par chalta hai aur object bharta hai: \`this.name = name\`.
- Class ke functions **methods** hain. Saare instances share karte hain.
- \`this\` wo instance jis par method bulaya gaya.` },
    { title: { en: 'Many players, one plan', hi: 'Bahut players, ek naksha' }, code: `class Player {
  constructor(name) {
    this.name = name;
    this.points = 0;
  }
  score(n) {
    this.points += n;
    return this;            // so that calls can be chained
  }
  toString() {
    return \`\${this.name}: \${this.points}\`;
  }
}
const asha = new Player('Asha');
const dev = new Player('Dev');
asha.score(10).score(5);
console.log(\`\${asha}, \${dev}\`);
console.log(asha instanceof Player, typeof Player);
console.log(asha.score === dev.score);     // one shared function` },
    { exercise: { task: { en: 'Write the class `Rectangle` with `width` and `height`, a method `area()` and a method `isSquare()`.', hi: 'Class `Rectangle` likho: `width`, `height`, method `area()` aur `isSquare()`.' }, starter: '', solution: `class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
  isSquare() {
    return this.width === this.height;
  }
}`, test: 'return jsx({"do":[["x","new Rectangle(3, 4).area()"],["x","[new Rectangle(3, 4).isSquare(), new Rectangle(5, 5).isSquare()]"],["x","new Rectangle(1, 2)"]]},["12","[false, true]",["Rectangle { width: 1, height: 2 }","Rectangle { height: 2, width: 1 }"]]);' } },
    { exercise: { task: { en: 'Write the class `Counter`: it starts at 0; `up()` and `down()` change `value`, but never below 0. Both can be chained.', hi: 'Class `Counter`: 0 se shuru; `up()` aur `down()` `value` badlein, 0 se neeche kabhi nahi. Dono chain ho sakein.' }, starter: '', solution: `class Counter {
  constructor() {
    this.value = 0;
  }
  up() {
    this.value++;
    return this;
  }
  down() {
    if (this.value > 0) this.value--;
    return this;
  }
}`, test: 'return jsx({"do":[["x","new Counter().up().up().down().value"],["x","new Counter().down().value"]]},["1","0"]);' } },
    { exercise: { task: { en: 'Write the class `Book(title, pages)` with a method `read(n)`: it goes `n` pages on, but at most to the end, and a method `progress()` in whole percent.', hi: 'Class `Book(title, pages)`: method `read(n)` `n` pages aage, zyada se zyada ant tak; method `progress()` poore percent mein.' }, starter: '', solution: `class Book {
  constructor(title, pages) {
    this.title = title;
    this.pages = pages;
    this.page = 0;
  }
  read(n) {
    this.page = Math.min(this.pages, this.page + n);
  }
  progress() {
    return Math.round((this.page / this.pages) * 100);
  }
}`, test: `return jsx({"do":[["x","(() => { const b = new Book('X', 200); b.read(50); return b.progress(); })()"],["x","(() => { const b = new Book('X', 200); b.read(500); return [b.page, b.progress()]; })()"]]},["25","[200, 100]"]);` } },
    { exercise: { task: { en: 'Write the class `TodoList` with `add(text)`, `done(text)` and `open()` (a list of the texts that are not done).', hi: 'Class `TodoList`: `add(text)`, `done(text)`, `open()` (jo done nahi unke texts ki list).' }, starter: '', solution: `class TodoList {
  constructor() {
    this.items = [];
  }
  add(text) {
    this.items.push({ text, done: false });
  }
  done(text) {
    const item = this.items.find((x) => x.text === text);
    if (item) item.done = true;
  }
  open() {
    return this.items.filter((x) => !x.done).map((x) => x.text);
  }
}`, test: `return jsx({"do":[["x","(() => { const t = new TodoList(); t.add('milk'); t.add('bread'); t.done('milk'); t.done('zzz'); return t.open(); })()"],["x","new TodoList().open()"]]},["[\\"bread\\"]","[]"]);` } },
    { exercise: { task: { en: `The constructor forgets something, so \`new Car('Red').color\` is undefined. Repair it.`, hi: `Constructor kuch bhool gaya, \`new Car('Red').color\` undefined hai. Theek karo.` }, starter: `class Car {
  constructor(color) {
    color = color;
    this.km = 0;
  }
}`, solution: `class Car {
  constructor(color) {
    this.color = color;
    this.km = 0;
  }
}`, test: `return jsx({"do":[["x","new Car('Red')"]]},["Car { color: \\"Red\\", km: 0 }"]);` } },
    { quiz: [{ q: { en: 'What happens when you call a class without `new`?', hi: 'Class ko bina `new` bulao toh?' }, options: ['TypeError', { en: 'It gives undefined', hi: 'undefined deta hai' }, { en: 'It works the same', hi: 'Same chalta hai' }], answer: 0, why: { en: 'Classes insist on `new`. Old constructor functions did not, and that caused nasty bugs.', hi: 'Classes ko `new` chahiye hi. Purane constructor functions ko nahi tha, aur bure bugs hote the.' } }] },
  ],
};
