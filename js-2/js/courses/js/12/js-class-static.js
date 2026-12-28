export default {
  id: 'js-class-static',
  title: { en: 'static: what belongs to the class itself', hi: 'static: jo class ka khud ka hai' },
  blocks: [
    { en: `Some things do not belong to a single instance but to the plan: a counter of all instances, helper functions, other ways to build an object. Write \`static\` before them and call them on the class: \`Point.fromText('3,4')\`, like \`Number.isInteger\` or \`Array.from\`.

A \`static { … }\` block runs once, when the class is made.`, hi: `Kuch cheezein kisi ek instance ki nahi, naksha ki hain: saare instances ki ginti, helper functions, object banane ke aur tareeke. Aage \`static\` likho aur class par bulao: \`Point.fromText('3,4')\`, jaise \`Number.isInteger\` ya \`Array.from\`.

\`static { … }\` block ek baar chalta hai, jab class banti hai.` },
    { title: { en: 'Factories and counters', hi: 'Factories aur counters' }, code: `class Point {
  static made = 0;
  static ORIGIN;
  static { Point.ORIGIN = new Point(0, 0); }

  constructor(x, y) { this.x = x; this.y = y; Point.made++; }

  static fromText(text) {
    const [x, y] = text.split(',').map(Number);
    return new Point(x, y);
  }
  static distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
}
const p = Point.fromText('3,4');
console.log(Point.distance(p, Point.ORIGIN), Point.made);
console.log(p.made);` },
    { exercise: { task: { en: 'Write the class `Ticket`: each new ticket gets a `number`, counted from 1 by a private static field.', hi: 'Class `Ticket`: har naye ticket ko `number`, private static field se 1 se ginti.' }, starter: '', solution: `class Ticket {
  static #last = 0;
  constructor() {
    Ticket.#last++;
    this.number = Ticket.#last;
  }
}`, test: 'return jsx({"do":[["x","[new Ticket().number, new Ticket().number, new Ticket().number]"]],"src":[["/static/","Use static","static use karo"]]},["[1, 2, 3]"]);' } },
    { exercise: { task: { en: `Write the class \`Color(r, g, b)\` with \`toHex()\` and the static method \`Color.fromHex('#ff8800')\`.`, hi: `Class \`Color(r, g, b)\`: \`toHex()\` aur static method \`Color.fromHex('#ff8800')\`.` }, starter: '', solution: `class Color {
  constructor(r, g, b) {
    this.r = r;
    this.g = g;
    this.b = b;
  }
  toHex() {
    return (
      '#' +
      [this.r, this.g, this.b]
        .map((n) => n.toString(16).padStart(2, '0'))
        .join('')
    );
  }
  static fromHex(hex) {
    const [r, g, b] = [1, 3, 5].map((i) =>
      parseInt(hex.slice(i, i + 2), 16),
    );
    return new Color(r, g, b);
  }
}`, test: `return jsx({"do":[["x","Color.fromHex('#ff8800')"],["x","new Color(0, 10, 255).toHex()"],["x","Color.fromHex('#102030') instanceof Color"]]},[["Color { r: 255, g: 136, b: 0 }","Color { b: 0, g: 136, r: 255 }"],"\\"#000aff\\"","true"]);` } },
    { exercise: { task: { en: `Write the class \`Money\` that keeps paise as a whole number: \`Money.rupees(12.5)\`, \`a.plus(b)\` gives a new Money, \`toString()\` gives \`'₹12.50'\`.`, hi: `Class \`Money\` jo paise poore number mein rakhe: \`Money.rupees(12.5)\`, \`a.plus(b)\` naya Money, \`toString()\` \`'₹12.50'\`.` }, starter: '', solution: `class Money {
  constructor(paise) {
    this.paise = paise;
  }
  static rupees(n) {
    return new Money(Math.round(n * 100));
  }
  plus(other) {
    return new Money(this.paise + other.paise);
  }
  toString() {
    return \`₹\${(this.paise / 100).toFixed(2)}\`;
  }
}`, test: 'return jsx({"do":[["x","String(Money.rupees(0.1).plus(Money.rupees(0.2)))"],["x","(() => { const a = Money.rupees(5); a.plus(a); return `${a}`; })()"]]},["\\"₹0.30\\"","\\"₹5.00\\""]);' } },
    { quiz: [{ q: { en: 'How do you call `static create()` of the class `User`?', hi: 'Class `User` ka `static create()` kaise bulaoge?' }, options: ['`User.create()`', '`new User().create()`', '`create(User)`'], answer: 0, why: { en: `static belongs to the class, instances don't have it.`, hi: 'static class ka hai, instances ke paas nahi.' } }] },
  ],
};
