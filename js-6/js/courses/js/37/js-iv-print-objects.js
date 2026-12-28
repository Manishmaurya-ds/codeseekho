export default {
  id: 'js-iv-print-objects',
  title: { en: 'What does it print? Objects, classes, copies', hi: 'Kya print hoga? Objects, classes, copies' },
  blocks: [
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = { n: 1 };
const b = a;
b.n = 2;
console.log(a.n, a === b);`, out: true, answer: '2 true', why: { en: 'Both names point to the same object.', hi: 'Dono naam ek hi object ko point karte hain.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = { n: 1, in: { m: 1 } };
const b = { ...a };
b.n = 2;
b.in.m = 2;
console.log(a.n, a.in.m);`, out: true, answer: '1 2', why: { en: '`{ ...a }` copies only one level; the inner object is shared.', hi: '`{ ...a }` sirf ek level copy; andar ka object shared.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(Object.keys({ b: 1, 2: 1, a: 1, 1: 1 }).join());', out: true, answer: '1,2,b,a', why: { en: 'Keys that look like whole numbers come first, in ascending order.', hi: 'Poore number jaisi keys pehle, badhte order mein.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const o = {};
o[1] = 'a';
o['1'] = 'b';
o[{ x: 1 }] = 'c';
o[{ y: 2 }] = 'd';
console.log(o[1], o[{}]);`, out: true, answer: 'b d', why: { en: `All keys are texts: \`1\` and \`'1'\` are the same place, two objects as keys also.`, hi: `Saari keys texts: \`1\` aur \`'1'\` ek hi jagah, do objects bhi.` } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = Object.freeze({ list: [1] });
a.list.push(2);
console.log(a.list.length);`, out: true, answer: '2', why: { en: '`freeze` protects only the top level.', hi: '`freeze` sirf upar ka level bachata hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = [1];
a.push(2);
console.log(a.length);`, out: true, answer: '2', why: { en: '`const` forbids a new assignment, not the change of the object.', hi: '`const` naya assignment rokta hai, object ka badlaav nahi.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let n = 0;
const o = {
  get x() {
    return ++n;
  },
};
console.log(o.x + o.x);`, out: true, answer: '3', why: { en: 'The getter is calculated anew with every reading.', hi: 'Getter har baar padhne par chalta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `class A {
  constructor() {
    this.name = this.kind();
  }
  kind() {
    return 'A';
  }
}
class B extends A {
  kind() {
    return 'B';
  }
}
console.log(new B().name);`, out: true, answer: 'B', why: { en: `\`super()\` runs the parent's constructor, which already calls the child's method.`, hi: '`super()` parent ka constructor chalata hai, jo pehle hi child ka method bulata hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function Box() {}
Box.prototype.items = [];
const a = new Box();
const b = new Box();
a.items.push(1);
console.log(b.items.length);`, out: true, answer: '1', why: { en: 'The list in the prototype is shared by all, a field in the class is not.', hi: 'Prototype ki list sab share karte hain, class ka field nahi.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const o = JSON.parse(JSON.stringify({ a: undefined, d: new Date(0) }));
console.log('a' in o, typeof o.d);`, out: true, answer: 'false string', why: { en: '`JSON` loses `undefined` and turns dates into texts.', hi: '`JSON` `undefined` khota hai aur dates ko text banata hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `class A {
  get x() {
    return 'proto';
  }
}
const a = new A();
Object.defineProperty(a, 'x', { value: 'own', configurable: true });
const before = a.x;
delete a.x;
console.log(before, a.x);`, out: true, answer: 'own proto', why: { en: '`delete` removes only the own property; then the one of the prototype shows.', hi: '`delete` sirf apni property hatata hai; phir prototype wali dikhti hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const { a = 1, b = 2 } = { a: null };
console.log(a, b);`, out: true, answer: 'null 2', why: { en: 'A default in destructuring counts only for `undefined`, not for `null`.', hi: 'Destructuring ka default sirf `undefined` par, `null` par nahi.' } }] },
  ],
};
