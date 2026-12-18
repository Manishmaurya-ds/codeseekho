// JavaScript, part 2: objects and classes, built-in data tools, errors, and asynchronous code. Original lessons.
// Code is written with String.raw. Inside it, ‹ stands for a backtick and ¤{ for ${.
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`').replaceAll('¤{', '${');

export const coreB = {
  title: { en: 'Objects, classes and built-in tools', hi: 'Objects, classes aur built-in tools' },
  lessons: [
    {
      id: 'objects-deep',
      title: { en: 'Objects in depth: keys, entries, getters, freezing', hi: 'Objects gehraai se: keys, entries, getters, freeze' },
      blocks: [
        { en: `Handy object syntax:
- **Shorthand**: \`{ name, age }\` instead of \`{ name: name, age: age }\`; methods as \`greet() { … }\`.
- **Computed keys**: \`{ [field]: value }\` uses a variable as the key.
- Read with \`obj.key\` or \`obj["key with space"]\` / \`obj[variable]\`. Add by assigning, remove with \`delete obj.key\`.
- Check a key: \`"key" in obj\` (includes inherited ones) or \`Object.hasOwn(obj, "key")\`.

**Looping and transforming**
- \`Object.keys(obj)\`, \`Object.values(obj)\`, \`Object.entries(obj)\` (pairs \`[key, value]\`).
- \`Object.fromEntries(pairs)\` turns pairs back into an object, so "entries → map/filter → fromEntries" transforms objects.
- \`Object.assign(target, …sources)\` or spread \`{ ...a, ...b }\` merges.

Objects are compared **by reference**: two separate objects with the same contents are not \`===\`.`,
          hi: `Object ka kaam ka syntax:
- **Shorthand**: \`{ name: name, age: age }\` ki jagah \`{ name, age }\`; methods \`greet() { … }\` ki tarah.
- **Computed keys**: \`{ [field]: value }\` variable ko key bana deta hai.
- \`obj.key\` ya \`obj["key with space"]\` / \`obj[variable]\` se padho. Assign karke jodo, \`delete obj.key\` se hatao.
- Key check: \`"key" in obj\` (inherited bhi) ya \`Object.hasOwn(obj, "key")\`.

**Loop aur transform**
- \`Object.keys(obj)\`, \`Object.values(obj)\`, \`Object.entries(obj)\` (\`[key, value]\` jode).
- \`Object.fromEntries(pairs)\` jodon ko wapas object banata hai, isliye "entries → map/filter → fromEntries" se objects badalte hain.
- \`Object.assign(target, …sources)\` ya spread \`{ ...a, ...b }\` jodta hai.

Objects **reference se** compare hote hain: same content wale do alag objects \`===\` nahi hote.` },
        { code: c`const field = "favouriteLang";
const name = "Vihaan", age = 21;
const student = { name, age, [field]: "Python", "home town": "Pune", greet() { return "Hi, I'm " + this.name; } };
console.log(student.greet(), "|", student["home town"], "|", student[field]);

student.email = "vihaan@example.com";
delete student.age;
console.log(Object.keys(student));
console.log("email" in student, Object.hasOwn(student, "age"));

const prices = { tea: 20, coffee: 45, juice: 60 };
const withGst = Object.fromEntries(Object.entries(prices).map(([item, p]) => [item, Math.round(p * 1.05)]));
const cheap = Object.fromEntries(Object.entries(prices).filter(([, p]) => p < 50));
console.log(withGst, cheap);
for (const [item, p] of Object.entries(prices)) console.log(‹¤{item.padEnd(7)} ₹¤{p}‹);

console.log({ a: 1 } === { a: 1 }, JSON.stringify({ a: 1 }) === JSON.stringify({ a: 1 }));` },
        { en: `**Getters and setters** look like properties but run code: \`get fullName() { … }\`, \`set fullName(v) { … }\`. Use them for computed values and validation.

**Locking objects**
- \`Object.freeze(obj)\`: no adding, removing or changing (shallow: nested objects are not frozen).
- \`Object.seal(obj)\`: can change existing values, can't add or remove.
- \`Object.defineProperty(obj, "id", { value: 7, writable: false, enumerable: false })\` controls one property.

A frozen object of constants is JavaScript's usual stand-in for an **enum**: \`const Status = Object.freeze({ ACTIVE: "active", BLOCKED: "blocked" })\`.

**Method chaining**: methods that \`return this\` can be called one after another, like \`cart.add("pen").add("book").total()\`.`,
          hi: `**Getters aur setters** properties jaise dikhte hain lekin code chalate hain: \`get fullName() { … }\`, \`set fullName(v) { … }\`. Computed values aur validation ke liye use karo.

**Objects ko lock karna**
- \`Object.freeze(obj)\`: na jodna, na hatana, na badalna (shallow: andar ke objects freeze nahi hote).
- \`Object.seal(obj)\`: maujooda values badal sakte ho, jod ya hata nahi sakte.
- \`Object.defineProperty(obj, "id", { value: 7, writable: false, enumerable: false })\` ek property ko control karta hai.

Constants ka frozen object JavaScript mein **enum** ka aam vikalp hai: \`const Status = Object.freeze({ ACTIVE: "active", BLOCKED: "blocked" })\`.

**Method chaining**: jo methods \`return this\` karte hain unhe ek ke baad ek call kar sakte ho, jaise \`cart.add("pen").add("book").total()\`.` },
        { code: c`"use strict";
const person = {
  first: "Ishita", last: "Das",
  get fullName() { return ‹¤{this.first} ¤{this.last}‹; },
  set fullName(v) { [this.first, this.last] = v.split(" "); },
};
console.log(person.fullName);
person.fullName = "Saanvi Gupta";
console.log(person.first, person.last);

const Status = Object.freeze({ ACTIVE: "active", BLOCKED: "blocked" });
try { Status.ACTIVE = "x"; } catch (e) { console.log("frozen:", e.constructor.name); }

const box = { id: 1 };
Object.defineProperty(box, "secret", { value: 42, enumerable: false });
console.log(Object.keys(box), box.secret);

const cart = {
  items: [],
  add(item, price) { this.items.push({ item, price }); return this; },
  discount(pct) { this.items.forEach((i) => (i.price *= 1 - pct / 100)); return this; },
  total() { return this.items.reduce((s, i) => s + i.price, 0); },
};
console.log(cart.add("pen", 20).add("book", 180).discount(10).total());` },
        {
          exercise: {
            task: { en: 'Write `invert(obj)` that swaps keys and values: `invert({ a: "x", b: "y" })` returns `{ x: "a", y: "b" }`. Use `Object.entries` and `Object.fromEntries`.', hi: '`invert(obj)` likho jo keys aur values ki adla-badli kare: `invert({ a: "x", b: "y" })` → `{ x: "a", y: "b" }`. `Object.entries` aur `Object.fromEntries` use karo.' },
            starter: 'function invert(obj) {\n\n}\nconsole.log(invert({ a: "x", b: "y" }));\n',
            test: "const r = invert({ a: 'x', b: 'y', c: 'z' }); return JSON.stringify(r) === JSON.stringify({ x: 'a', y: 'b', z: 'c' }) && JSON.stringify(invert({})) === '{}';",
            solution: 'function invert(obj) {\n  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k]));\n}\nconsole.log(invert({ a: "x", b: "y" }));',
          },
        },
      ],
    },
    {
      id: 'classes-inheritance',
      title: { en: 'Classes, private fields and inheritance', hi: 'Classes, private fields aur inheritance' },
      blocks: [
        { en: `A **class** is a blueprint for objects:

- \`constructor(…)\` runs on \`new\` and sets up the object.
- **Fields** can be declared at the top: \`count = 0;\`. **Private** ones start with \`#\` (\`#balance\`) and can't be touched from outside, not even read.
- Methods, \`get\`/\`set\` accessors, and **static** members that belong to the class itself (\`Account.bankName\`, \`Account.fromJSON(...)\`).
- \`obj instanceof ClassName\` checks the type.

**Inheritance**: \`class Savings extends Account\` gets everything from \`Account\`. Its constructor must call \`super(...)\` before using \`this\`. A method with the same name **overrides** the parent's; call the parent version with \`super.method()\`. Different subclasses answering the same method call in their own way is **polymorphism**.`,
          hi: `**Class** objects ka blueprint hai:

- \`constructor(…)\` \`new\` par chalta hai aur object taiyaar karta hai.
- **Fields** upar declare ho sakte hain: \`count = 0;\`. **Private** wale \`#\` se shuru hote hain (\`#balance\`) aur bahar se chhoo nahi sakte, padh bhi nahi sakte.
- Methods, \`get\`/\`set\` accessors, aur **static** members jo class ke khud ke hote hain (\`Account.bankName\`, \`Account.fromJSON(...)\`).
- \`obj instanceof ClassName\` type check karta hai.

**Inheritance**: \`class Savings extends Account\` ko \`Account\` ka sab milta hai. Iske constructor ko \`this\` use karne se pehle \`super(...)\` call karna zaroori hai. Same naam ka method parent wale ko **override** karta hai; parent wala \`super.method()\` se call karo. Alag subclasses ka ek hi method call ka apne tareeke se jawab dena **polymorphism** hai.` },
        { code: c`class Account {
  static bankName = "CodeSeekho Bank";
  static #count = 0;
  #balance = 0;                               // private

  constructor(owner, opening = 0) {
    this.owner = owner;
    this.#balance = opening;
    Account.#count++;
  }
  deposit(amount) {
    if (amount <= 0) throw new RangeError("Deposit must be positive");
    this.#balance += amount;
    return this;
  }
  get balance() { return this.#balance; }
  static get count() { return Account.#count; }
  toString() { return ‹¤{this.owner}: ₹¤{this.#balance}‹; }
}

class Savings extends Account {
  constructor(owner, opening, rate) {
    super(owner, opening);                     // must come first
    this.rate = rate;
  }
  addInterest() { return this.deposit(this.balance * this.rate / 100); }
  toString() { return super.toString() + ‹ (savings @ ¤{this.rate}%)‹; }
}

const a = new Account("Rohan", 500).deposit(250);
const s = new Savings("Meera", 1000, 5).addInterest();
console.log(String(a), "|", String(s));
console.log(Account.bankName, Account.count, s instanceof Account, a instanceof Savings);
console.log("private from outside:", a.balance, a["#balance"]);` },
        { code: c`class Shape {
  area() { return 0; }
  describe() { return ‹¤{this.constructor.name} with area ¤{this.area().toFixed(1)}‹; }
}
class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  area() { return Math.PI * this.r ** 2; }
}
class Rect extends Shape {
  constructor(w, h) { super(); this.w = w; this.h = h; }
  area() { return this.w * this.h; }
}
for (const shape of [new Circle(2), new Rect(3, 4), new Shape()]) console.log(shape.describe());` },
        {
          exercise: {
            task: { en: 'Write `class Rectangle` with `width` and `height`, an `area()` method, and a getter `perimeter`. Then `class Square extends Rectangle` whose constructor takes one `side`.', hi: '`width` aur `height` wali `class Rectangle` likho, `area()` method aur `perimeter` getter ke saath. Phir `class Square extends Rectangle` jiska constructor ek `side` le.' },
            starter: 'class Rectangle {\n\n}\n\nclass Square extends Rectangle {\n\n}\n',
            test: "const r = new Rectangle(3, 4); const s = new Square(5); return r.area() === 12 && r.perimeter === 14 && s.area() === 25 && s.perimeter === 20 && s instanceof Rectangle && typeof Object.getOwnPropertyDescriptor(Rectangle.prototype, 'perimeter').get === 'function';",
            solution: 'class Rectangle {\n  constructor(width, height) {\n    this.width = width;\n    this.height = height;\n  }\n  area() {\n    return this.width * this.height;\n  }\n  get perimeter() {\n    return 2 * (this.width + this.height);\n  }\n}\n\nclass Square extends Rectangle {\n  constructor(side) {\n    super(side, side);\n  }\n}',
          },
        },
      ],
    },
    {
      id: 'prototypes',
      title: { en: 'Prototypes and constructor functions', hi: 'Prototypes aur constructor functions' },
      blocks: [
        { en: `Under the hood, JavaScript objects inherit from other objects. Every object has a hidden link to its **prototype**. When you read \`obj.x\` and \`obj\` has no \`x\`, JavaScript looks in the prototype, then the prototype's prototype, and so on: the **prototype chain**. It ends at \`Object.prototype\`, which is why every object has \`toString\` and \`hasOwnProperty\`.

Before \`class\` existed (and still under it), objects were made with **constructor functions**:

1. \`function Person(name) { this.name = name; }\`
2. Shared methods go on \`Person.prototype.greet = function () { … }\`, so all people share **one** copy.
3. \`new Person("Asha")\` creates an object linked to \`Person.prototype\`.

\`class\` is a cleaner way to write exactly this. \`Object.create(proto)\` makes an object with a chosen prototype, and \`Object.getPrototypeOf(obj)\` shows it. Don't add methods to built-in prototypes like \`Array.prototype\`: it can clash with other code and future JavaScript.`,
          hi: `Andar se JavaScript objects doosre objects se inherit karte hain. Har object ka apne **prototype** se ek chhupa link hota hai. Jab aap \`obj.x\` padhte ho aur \`obj\` mein \`x\` nahi hota, JavaScript prototype mein dekhti hai, phir prototype ke prototype mein, aur aage: yahi **prototype chain** hai. Ye \`Object.prototype\` par khatam hoti hai, isiliye har object ke paas \`toString\` aur \`hasOwnProperty\` hote hain.

\`class\` se pehle (aur ab bhi uske neeche) objects **constructor functions** se bante the:

1. \`function Person(name) { this.name = name; }\`
2. Shared methods \`Person.prototype.greet = function () { … }\` par jaate hain, taaki saare log **ek hi** copy share karein.
3. \`new Person("Asha")\` \`Person.prototype\` se juda object banata hai.

\`class\` bilkul yahi likhne ka saaf tareeka hai. \`Object.create(proto)\` chune hue prototype wala object banata hai, aur \`Object.getPrototypeOf(obj)\` use dikhata hai. \`Array.prototype\` jaise built-in prototypes mein methods mat jodo: doosre code aur aane wali JavaScript se takra sakte hain.` },
        { code: c`function Person(name, city) {
  this.name = name;                              // own properties
  this.city = city;
}
Person.prototype.greet = function () {           // one shared method
  return ‹Namaste, I'm ¤{this.name} from ¤{this.city}‹;
};

const p1 = new Person("Asha", "Delhi");
const p2 = new Person("Ravi", "Pune");
console.log(p1.greet(), "|", p2.greet());
console.log("shared method:", p1.greet === p2.greet);
console.log("own name?", Object.hasOwn(p1, "name"), "| own greet?", Object.hasOwn(p1, "greet"));
console.log(Object.getPrototypeOf(p1) === Person.prototype, p1 instanceof Person);

// Walk the chain
let proto = p1, chain = [];
while ((proto = Object.getPrototypeOf(proto))) chain.push(proto.constructor.name);
console.log("chain:", chain.join(" → "));

// Object.create: inherit straight from an object
const animal = { speak() { return ‹¤{this.sound}!‹; } };
const cat = Object.create(animal);
cat.sound = "Meow";
console.log(cat.speak(), Object.getPrototypeOf(cat) === animal);

class Dog { bark() { return "Woof"; } }
console.log(typeof Dog, typeof Dog.prototype.bark);   // a class is a function with a prototype` },
        {
          exercise: {
            task: { en: 'Write a constructor function `Dog(name)` and put a `bark` method on `Dog.prototype` that returns `"<name> says woof"`. `bark` must not be an own property of each dog.', hi: 'Constructor function `Dog(name)` likho aur `Dog.prototype` par `bark` method lagao jo `"<name> says woof"` lautaye. `bark` har dog ki apni property nahi honi chahiye.' },
            starter: 'function Dog(name) {\n\n}\n',
            test: "const d = new Dog('Tommy'); return d.bark() === 'Tommy says woof' && !Object.hasOwn(d, 'bark') && new Dog('A').bark === d.bark;",
            solution: 'function Dog(name) {\n  this.name = name;\n}\nDog.prototype.bark = function () {\n  return this.name + " says woof";\n};',
          },
        },
      ],
    },
    {
      id: 'map-set-weak',
      title: { en: 'Map, Set, WeakMap and WeakSet', hi: 'Map, Set, WeakMap aur WeakSet' },
      blocks: [
        { en: `**Map** is a key-value store like an object, but better for data:
- Keys can be **anything**: objects, numbers, functions, not just strings.
- It remembers insertion order and knows its \`.size\`.
- \`set(k, v)\`, \`get(k)\`, \`has(k)\`, \`delete(k)\`, \`clear()\`; loop with \`for (const [k, v] of map)\`.

**Set** holds **unique** values: \`add\`, \`has\`, \`delete\`, \`size\`. The quickest de-duplication: \`[...new Set(list)]\`. Set maths: union \`new Set([...a, ...b])\`, intersection \`[...a].filter((x) => b.has(x))\` (newer browsers also have \`a.union(b)\`, \`a.intersection(b)\`).

**WeakMap** and **WeakSet** only accept objects as keys and hold them **weakly**: if nothing else uses the object, it can be garbage collected and the entry disappears. They can't be looped over. Use them to attach extra data to objects (like DOM elements) without causing memory leaks.`,
          hi: `**Map** object jaisa key-value store hai, lekin data ke liye behtar:
- Keys **kuch bhi** ho sakti hain: objects, numbers, functions, sirf strings nahi.
- Daalne ka order yaad rakhta hai aur apna \`.size\` jaanta hai.
- \`set(k, v)\`, \`get(k)\`, \`has(k)\`, \`delete(k)\`, \`clear()\`; \`for (const [k, v] of map)\` se loop.

**Set** **unique** values rakhta hai: \`add\`, \`has\`, \`delete\`, \`size\`. Sabse tez duplicate hatana: \`[...new Set(list)]\`. Set ka ganit: union \`new Set([...a, ...b])\`, intersection \`[...a].filter((x) => b.has(x))\` (naye browsers mein \`a.union(b)\`, \`a.intersection(b)\` bhi).

**WeakMap** aur **WeakSet** sirf objects ko key maante hain aur unhe **weakly** pakadte hain: agar object ko aur koi use nahi kar raha to wo garbage collect ho sakta hai aur entry gayab. Inpar loop nahi hota. Objects (jaise DOM elements) ke saath extra data jodne ke liye use karo, memory leak ke bina.` },
        { code: c`const visits = new Map();
const home = { path: "/" }, about = { path: "/about" };   // objects as keys
visits.set(home, 3).set(about, 1).set("total", 4);
console.log(visits.get(home), visits.has(about), visits.size);
for (const [page, n] of visits) console.log(typeof page === "string" ? page : page.path, n);
console.log(new Map(Object.entries({ a: 1, b: 2 })), Object.fromEntries(new Map([["x", 9]])));

const tags = new Set(["js", "css", "js", "html", "css"]);
console.log(tags, tags.size, tags.has("css"));
console.log([...new Set([3, 1, 3, 2, 1])]);
const a = new Set([1, 2, 3, 4]), b = new Set([3, 4, 5]);
console.log("union", [...new Set([...a, ...b])], "| both", [...a].filter((x) => b.has(x)), "| only a", [...a].filter((x) => !b.has(x)));

const clicks = new WeakMap();
const btn = document.createElement("button");
clicks.set(btn, 0);
clicks.set(btn, clicks.get(btn) + 1);
console.log("clicks on this button:", clicks.get(btn));
const seen = new WeakSet([btn]);
console.log("seen?", seen.has(btn));` },
        {
          exercise: {
            task: { en: 'Write `wordCount(text)` that returns a **Map** from each lowercase word to how many times it appears. Split on spaces.', hi: '`wordCount(text)` likho jo har lowercase word se uski ginti tak ka **Map** lautaye. Spaces par todo.' },
            starter: 'function wordCount(text) {\n  const counts = new Map();\n\n  return counts;\n}\nconsole.log(wordCount("the cat and The hat"));\n',
            test: "const m = wordCount('the cat and The hat the'); return m instanceof Map && m.get('the') === 3 && m.get('cat') === 1 && m.size === 4 && [...m.keys()][0] === 'the';",
            solution: 'function wordCount(text) {\n  const counts = new Map();\n  for (const word of text.toLowerCase().split(/\\s+/).filter(Boolean)) {\n    counts.set(word, (counts.get(word) ?? 0) + 1);\n  }\n  return counts;\n}\nconsole.log(wordCount("the cat and The hat"));',
          },
        },
      ],
    },
    {
      id: 'iterators-generators',
      title: { en: 'Symbols, iterators and generators', hi: 'Symbols, iterators aur generators' },
      blocks: [
        { en: `A **Symbol** is a unique value, mostly used as an object key that can never clash with another: \`const id = Symbol("id")\`. \`Symbol("id") === Symbol("id")\` is false. Symbol keys are skipped by \`Object.keys\` and \`JSON.stringify\`.

Some built-in "well-known" symbols let your objects plug into the language. The most useful is **\`Symbol.iterator\`**: an object is **iterable** if it has a \`[Symbol.iterator]()\` method returning an **iterator**, an object with \`next()\` that returns \`{ value, done }\`. Every iterable works with \`for…of\`, spread \`[...x]\`, destructuring and \`Array.from\`.`,
          hi: `**Symbol** ek unique value hai, zyaadatar object key ki tarah jo kabhi kisi aur se nahi takrati: \`const id = Symbol("id")\`. \`Symbol("id") === Symbol("id")\` false hai. \`Object.keys\` aur \`JSON.stringify\` Symbol keys ko chhod dete hain.

Kuch built-in "well-known" symbols aapke objects ko language se jodte hain. Sabse kaam ka hai **\`Symbol.iterator\`**: object **iterable** hai agar uske paas \`[Symbol.iterator]()\` method ho jo **iterator** lautaye, yaani \`next()\` wala object jo \`{ value, done }\` deta hai. Har iterable \`for…of\`, spread \`[...x]\`, destructuring aur \`Array.from\` ke saath chalta hai.` },
        { code: c`const id = Symbol("id");
const user = { name: "Om", [id]: 101 };
console.log(user[id], Object.keys(user), JSON.stringify(user), id.description);

// Make our own iterable: a countdown
const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let n = this.from;
    return { next: () => (n > 0 ? { value: n--, done: false } : { value: undefined, done: true }) };
  },
};
console.log([...countdown]);
for (const n of countdown) console.log("T-minus", n);

// Iterators by hand
const it = ["a", "b"][Symbol.iterator]();
console.log(it.next(), it.next(), it.next());` },
        { en: `Writing iterators by hand is fiddly. A **generator function** (\`function*\`) makes it easy: each \`yield\` hands out one value and **pauses** the function until the next value is asked for. Generators are lazy, so they can even be infinite: take only what you need.

- \`gen.next()\` gets the next value; \`for…of\` and spread read until it finishes.
- \`yield* other\` hands over to another iterable.
- \`return\` ends it early.`,
          hi: `Iterators haath se likhna jhanjhat hai. **Generator function** (\`function*\`) ise aasaan banata hai: har \`yield\` ek value deta hai aur function ko agli value maange jaane tak **rok** deta hai. Generators lazy hote hain, isliye anant bhi ho sakte hain: jitna chahiye utna lo.

- \`gen.next()\` agli value deta hai; \`for…of\` aur spread khatam hone tak padhte hain.
- \`yield* other\` doosre iterable ko kaam saunp deta hai.
- \`return\` jaldi khatam kar deta hai.` },
        { code: c`function* idMaker(prefix) {
  let n = 1;
  while (true) yield ‹¤{prefix}-¤{String(n++).padStart(3, "0")}‹;   // infinite, but lazy
}
const ids = idMaker("STU");
console.log(ids.next().value, ids.next().value, ids.next().value);

function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) { yield a; [a, b] = [b, a + b]; }
}
function* take(n, iterable) {
  for (const x of iterable) { if (n-- <= 0) return; yield x; }
}
console.log([...take(10, fibonacci())]);

function* letters() { yield "a"; yield* ["b", "c"]; yield "d"; }
console.log([...letters()]);` },
        {
          exercise: {
            task: { en: 'Write a generator `range(start, end, step = 1)` that yields numbers from `start` up to **but not including** `end`.', hi: 'Generator `range(start, end, step = 1)` likho jo `start` se `end` tak (**`end` shaamil nahi**) numbers yield kare.' },
            starter: 'function* range(start, end, step = 1) {\n\n}\nconsole.log([...range(0, 5)]);\n',
            test: "return JSON.stringify([...range(0, 5)]) === '[0,1,2,3,4]' && JSON.stringify([...range(1, 10, 3)]) === '[1,4,7]' && [...range(5, 5)].length === 0 && range.constructor.name === 'GeneratorFunction';",
            solution: 'function* range(start, end, step = 1) {\n  for (let n = start; n < end; n += step) yield n;\n}\nconsole.log([...range(0, 5)]);',
          },
        },
      ],
    },
    {
      id: 'json',
      title: { en: 'JSON: saving and sending data', hi: 'JSON: data save aur bhejna' },
      blocks: [
        { en: `**JSON** (JavaScript Object Notation) is the text format almost every web API uses. It looks like JavaScript objects with strict rules: keys and strings in **double quotes**, no trailing commas, no comments, no functions or \`undefined\`. Allowed values: strings, numbers, \`true\`/\`false\`, \`null\`, arrays and objects.

- \`JSON.stringify(value)\` → text. Add \`null, 2\` for pretty indentation. A second argument (array of keys or a function) chooses what to include.
- \`JSON.parse(text)\` → value. It **throws** on invalid JSON, so wrap untrusted text in \`try/catch\`. A **reviver** function can convert values back, like date strings into \`Date\` objects.
- \`undefined\`, functions and symbols are left out; \`Date\` becomes an ISO string; an object's \`toJSON()\` method decides how it is saved.`,
          hi: `**JSON** (JavaScript Object Notation) wo text format hai jo lagbhag har web API use karti hai. Ye JavaScript objects jaisa dikhta hai lekin sakht niyamon ke saath: keys aur strings **double quotes** mein, aakhir mein comma nahi, comments nahi, functions ya \`undefined\` nahi. Chalne wali values: strings, numbers, \`true\`/\`false\`, \`null\`, arrays aur objects.

- \`JSON.stringify(value)\` → text. Sundar indentation ke liye \`null, 2\` jodo. Doosra argument (keys ka array ya function) chunta hai kya shaamil ho.
- \`JSON.parse(text)\` → value. Galat JSON par **error** deta hai, isliye anjaan text ko \`try/catch\` mein lapeto. **Reviver** function values wapas badal sakta hai, jaise date strings ko \`Date\` objects mein.
- \`undefined\`, functions aur symbols chhoot jaate hain; \`Date\` ISO string ban jaata hai; object ka \`toJSON()\` method tay karta hai ki wo kaise save ho.` },
        { code: c`const order = {
  id: 501, customer: "Diya", items: [{ sku: "PEN", qty: 2 }], paid: true,
  note: undefined, total() { return 40; }, placedOn: new Date(Date.UTC(2026, 11, 10)),
};
console.log(JSON.stringify(order));
console.log(JSON.stringify(order, ["id", "customer"]));                    // only these keys
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));                  // pretty

const text = '{"id": 501, "placedOn": "2026-12-10T00:00:00.000Z"}';
const back = JSON.parse(text, (key, value) => (key === "placedOn" ? new Date(value) : value));
console.log(back.placedOn instanceof Date, back.placedOn.getUTCFullYear());

try { JSON.parse("{name: 'oops'}"); } catch (e) { console.log("Invalid JSON:", e.name); }

class Money {
  constructor(paise) { this.paise = paise; }
  toJSON() { return ‹₹¤{(this.paise / 100).toFixed(2)}‹; }
}
console.log(JSON.stringify({ price: new Money(12950) }));` },
        {
          exercise: {
            task: { en: 'Parse the JSON text and print the **name of the most expensive** product.', hi: 'JSON text ko parse karo aur **sabse mehenge** product ka **naam** print karo.' },
            starter: 'const text = \'[{"name":"Pen","price":20},{"name":"Bag","price":899},{"name":"Book","price":250}]\';\n// parse, find the max price, print its name\n',
            expect: 'Bag',
            solution: 'const text = \'[{"name":"Pen","price":20},{"name":"Bag","price":899},{"name":"Book","price":250}]\';\nconst products = JSON.parse(text);\nconst best = products.reduce((a, b) => (b.price > a.price ? b : a));\nconsole.log(best.name);',
          },
        },
      ],
    },
    {
      id: 'regex-js',
      title: { en: 'Regular expressions in JavaScript', hi: 'JavaScript mein regular expressions' },
      blocks: [
        { en: `A **regular expression** describes a text pattern. Write it between slashes with optional flags: \`/colou?r/gi\`, or build one from a string with \`new RegExp("colou?r", "gi")\`.

| Piece | Matches |
|---|---|
| \`.\` | any character except a new line |
| \`\\d\` \`\\w\` \`\\s\` | digit, word character (letter, digit, _), whitespace; capitals \`\\D \\W \\S\` mean "not" |
| \`[aeiou]\` \`[^0-9]\` \`[a-z]\` | one of these, none of these, a range |
| \`*\` \`+\` \`?\` \`{3}\` \`{2,5}\` | 0+, 1+, 0 or 1, exactly 3, 2 to 5 times. Add \`?\` to make them lazy: \`.*?\` |
| \`^\` \`$\` \`\\b\` | start, end, word boundary |
| \`(…)\` \`(?<year>…)\` \`a\\|b\` | group, named group, either/or |
| \`(?=…)\` \`(?!…)\` | followed by / not followed by (lookahead) |

Flags: \`g\` all matches, \`i\` ignore case, \`m\` ^ and $ per line, \`s\` dot matches new lines, \`u\` full Unicode.`,
          hi: `**Regular expression** text ka ek pattern batata hai. Ise slashes ke beech flags ke saath likho: \`/colou?r/gi\`, ya string se banao \`new RegExp("colou?r", "gi")\`.

| Tukda | Kya match karta hai |
|---|---|
| \`.\` | nayi line ke alawa koi bhi character |
| \`\\d\` \`\\w\` \`\\s\` | digit, word character (letter, digit, _), whitespace; capital \`\\D \\W \\S\` ka matlab "nahi" |
| \`[aeiou]\` \`[^0-9]\` \`[a-z]\` | inme se ek, inme se koi nahi, ek range |
| \`*\` \`+\` \`?\` \`{3}\` \`{2,5}\` | 0+, 1+, 0 ya 1, bilkul 3, 2 se 5 baar. Lazy banane ke liye \`?\` jodo: \`.*?\` |
| \`^\` \`$\` \`\\b\` | shuru, ant, word ki seema |
| \`(…)\` \`(?<year>…)\` \`a\\|b\` | group, named group, ya-to/ya |
| \`(?=…)\` \`(?!…)\` | iske baad aaye / na aaye (lookahead) |

Flags: \`g\` saare matches, \`i\` case ignore, \`m\` har line par ^ aur $, \`s\` dot nayi line bhi, \`u\` poora Unicode.` },
        { code: c`const text = "Call 98765 43210 or 91234-56789. Office: 020-2567 1234. PIN 411001.";

console.log(/\d{6}/.test(text));                            // is there a 6-digit number?
console.log(text.match(/\d+/));                             // first match (with details)
console.log(text.match(/\d+/g));                            // all matches
console.log("PIN:", text.match(/PIN (\d{6})/)[1]);          // a captured group
console.log(text.search(/Office/), "Hello World".replace(/o/g, "0"));
console.log("a1b22c333".split(/\d+/));

const date = "Exam on 2026-03-15";
const m = date.match(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/);
console.log(m.groups.day, m.groups.month, m.groups.year);
console.log(date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1"));   // reorder with $1 $2 $3

for (const match of "x=1, y=22, z=333".matchAll(/(\w)=(\d+)/g)) {
  console.log(match[1], "→", Number(match[2]));
}
console.log("<b>bold</b><b>again</b>".match(/<b>.*<\/b>/)[0], "| lazy:", "<b>bold</b><b>again</b>".match(/<b>.*?<\/b>/)[0]);
console.log("price: 1500".replace(/\d+/, (n) => (n * 1.18).toFixed(0)));    // replace with a function
const special = "1+1=2?";
console.log(new RegExp(special.replace(/[.*+?^¤{}()|[\]\\]/g, "\\$&")).test("is 1+1=2?"));   // escape user text` },
        {
          exercise: {
            task: { en: 'Write `isValidMobile(s)` for Indian mobile numbers: 10 digits starting with 6, 7, 8 or 9, optionally preceded by `+91` with or without a space. Nothing else allowed.', hi: 'Indian mobile numbers ke liye `isValidMobile(s)` likho: 6, 7, 8 ya 9 se shuru hone wale 10 digits, chahein to pehle `+91` (space ke saath ya bina). Aur kuch nahi.' },
            starter: 'function isValidMobile(s) {\n  return /\\d{10}/.test(s);\n}\n',
            test: "const ok = ['9876543210', '+919876543210', '+91 7012345678', '6000000000']; const bad = ['1234567890', '98765', '98765432101', '+92 9876543210', 'abc9876543210', '+91  9876543210']; return ok.every(isValidMobile) && !bad.some(isValidMobile);",
            solution: 'function isValidMobile(s) {\n  return /^(\\+91 ?)?[6-9]\\d{9}$/.test(s);\n}',
          },
        },
      ],
    },
    {
      id: 'dates-intl',
      title: { en: 'Dates, times, timestamps and localisation', hi: 'Dates, time, timestamps aur localisation' },
      blocks: [
        { en: `**Making dates**
- \`new Date()\`: right now.
- \`new Date(2026, 0, 26, 9, 30)\`: year, **month from 0** (January = 0), day, hours, minutes. This catches everyone at least once.
- \`new Date("2026-01-26")\`: an ISO date string (read as UTC midnight); \`new Date("2026-01-26T09:30:00+05:30")\` with a time zone.
- \`Date.now()\` and \`date.getTime()\` give a **timestamp**: milliseconds since 1 Jan 1970 UTC. Timestamps make comparing and subtracting easy.

**Reading and changing**: \`getFullYear()\`, \`getMonth()\`, \`getDate()\` (day of month), \`getDay()\` (weekday, 0 = Sunday), \`getHours()\`… and the matching \`set\` methods. \`setDate(getDate() + 30)\` adds 30 days and rolls over months correctly. The \`getUTC…\` versions ignore the local time zone.

**Comparing**: \`a < b\` works, but for equality compare \`a.getTime() === b.getTime()\`. The number of days between two dates is the difference in milliseconds divided by \`1000 * 60 * 60 * 24\`.`,
          hi: `**Dates banana**
- \`new Date()\`: abhi.
- \`new Date(2026, 0, 26, 9, 30)\`: saal, **mahina 0 se** (January = 0), din, ghante, minute. Ye sabko ek baar zaroor phansata hai.
- \`new Date("2026-01-26")\`: ISO date string (UTC aadhi raat maani jaati hai); time zone ke saath \`new Date("2026-01-26T09:30:00+05:30")\`.
- \`Date.now()\` aur \`date.getTime()\` **timestamp** dete hain: 1 Jan 1970 UTC se milliseconds. Timestamps se compare aur ghatana aasaan hai.

**Padhna aur badalna**: \`getFullYear()\`, \`getMonth()\`, \`getDate()\` (mahine ka din), \`getDay()\` (hafte ka din, 0 = Sunday), \`getHours()\`… aur unke \`set\` methods. \`setDate(getDate() + 30)\` 30 din jodta hai aur mahine sahi badalta hai. \`getUTC…\` wale local time zone ko ignore karte hain.

**Compare**: \`a < b\` chalta hai, lekin barabari ke liye \`a.getTime() === b.getTime()\` compare karo. Do dates ke beech din = milliseconds ka antar / \`1000 * 60 * 60 * 24\`.` },
        { code: c`const republic = new Date(2026, 0, 26, 9, 30);        // month 0 = January
console.log(republic.getFullYear(), republic.getMonth(), republic.getDate(), "weekday", republic.getDay());

const exam = new Date("2026-03-15T09:00:00+05:30");
const due = new Date(exam);
due.setDate(due.getDate() + 30);                         // 30 days later, month rolls over
console.log(due.toDateString());

const DAY = 24 * 60 * 60 * 1000;
console.log("days from Republic Day to exam:", Math.round((exam - republic) / DAY));
console.log(exam > republic, exam.getTime() === new Date(exam).getTime());
console.log("timestamp now:", Date.now(), "| ISO:", exam.toISOString());

const start = performance.now();
for (let i = 0; i < 1e5; i++);
console.log("loop took", (performance.now() - start).toFixed(2), "ms");` },
        { en: `**Formatting for people** uses the built-in **Intl** API, which knows the conventions of every language and country:

- \`date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })\` → 26 January 2026; try \`"hi-IN"\` for Hindi.
- \`Intl.DateTimeFormat\` with \`timeZone: "Asia/Kolkata"\` shows a moment in any time zone.
- \`Intl.RelativeTimeFormat\` → "2 days ago", "in 3 hours".
- \`Intl.NumberFormat\` (money, percentages, compact "1.2 lakh"), \`Intl.PluralRules\` ("1 item" vs "2 items"), \`Intl.ListFormat\` ("tea, coffee and juice"), \`Intl.Collator\` for sorting text correctly.`,
          hi: `**Logon ke liye formatting** built-in **Intl** API se hoti hai, jo har bhasha aur desh ke tareeke jaanti hai:

- \`date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })\` → 26 January 2026; Hindi ke liye \`"hi-IN"\` try karo.
- \`timeZone: "Asia/Kolkata"\` ke saath \`Intl.DateTimeFormat\` kisi bhi time zone mein samay dikhata hai.
- \`Intl.RelativeTimeFormat\` → "2 days ago", "in 3 hours".
- \`Intl.NumberFormat\` (paisa, percentage, chhota "1.2 lakh"), \`Intl.PluralRules\` ("1 item" vs "2 items"), \`Intl.ListFormat\` ("tea, coffee and juice"), text ko sahi sort karne ke liye \`Intl.Collator\`.` },
        { code: c`const d = new Date("2026-01-26T09:30:00+05:30");
console.log(d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }));
console.log(d.toLocaleDateString("hi-IN", { weekday: "long", day: "numeric", month: "long" }));
const fmt = (tz) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", timeZoneName: "short" }).format(d);
console.log("Kolkata", fmt("Asia/Kolkata"), "| London", fmt("Europe/London"), "| New York", fmt("America/New_York"));

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(rtf.format(-1, "day"), "|", rtf.format(-2, "day"), "|", rtf.format(3, "hour"));
console.log(new Intl.NumberFormat("en-IN", { notation: "compact" }).format(125000), new Intl.NumberFormat("en", { style: "percent" }).format(0.256));
const plural = new Intl.PluralRules("en");
for (const n of [1, 2]) console.log(n, plural.select(n) === "one" ? "item" : "items");
console.log(new Intl.ListFormat("en", { type: "conjunction" }).format(["tea", "coffee", "juice"]));` },
        {
          exercise: {
            task: { en: 'Write `daysBetween(a, b)` for two `"YYYY-MM-DD"` strings that returns the number of whole days between them (always positive).', hi: 'Do `"YYYY-MM-DD"` strings ke liye `daysBetween(a, b)` likho jo unke beech poore din lautaye (hamesha positive).' },
            starter: 'function daysBetween(a, b) {\n\n}\nconsole.log(daysBetween("2026-01-01", "2026-03-01"));\n',
            test: "return daysBetween('2026-01-01', '2026-03-01') === 59 && daysBetween('2026-12-25', '2026-12-20') === 5 && daysBetween('2024-02-28', '2024-03-01') === 2 && daysBetween('2026-05-05', '2026-05-05') === 0;",
            solution: 'function daysBetween(a, b) {\n  const DAY = 24 * 60 * 60 * 1000;\n  return Math.round(Math.abs(new Date(b) - new Date(a)) / DAY);\n}\nconsole.log(daysBetween("2026-01-01", "2026-03-01"));',
          },
        },
      ],
    },
    {
      id: 'errors-debugging',
      title: { en: 'Errors, custom errors and debugging', hi: 'Errors, custom errors aur debugging' },
      blocks: [
        { en: `**Handling errors**
\`\`\`js
try {
  riskyThing();
} catch (err) {      // runs only if something threw
  console.log(err.name, err.message);
} finally {          // always runs: close, clean up, hide spinners
  done();
}
\`\`\`
- \`throw new Error("message")\` stops the current function and jumps to the nearest \`catch\`.
- Built-in types: \`ReferenceError\` (unknown variable), \`TypeError\` (wrong type, like calling \`undefined()\`), \`RangeError\` (number out of range), \`SyntaxError\` (bad code or bad JSON).
- Make your own by extending \`Error\`; check with \`err instanceof MyError\`. \`new Error("msg", { cause: original })\` keeps the original error attached.
- Catch only what you can handle; otherwise let it travel up, or rethrow with \`throw err\`.
- Errors that nobody catches can be logged for the whole page with \`window.addEventListener("error", …)\` and, for promises, \`"unhandledrejection"\`.`,
          hi: `**Errors sambhalna**
\`\`\`js
try {
  riskyThing();
} catch (err) {      // tabhi chalta hai jab kuch throw hua
  console.log(err.name, err.message);
} finally {          // hamesha chalta hai: band karo, saaf karo, spinner chhupao
  done();
}
\`\`\`
- \`throw new Error("message")\` current function rok kar sabse paas ke \`catch\` par koodta hai.
- Built-in types: \`ReferenceError\` (anjaan variable), \`TypeError\` (galat type, jaise \`undefined()\` call karna), \`RangeError\` (number seema se bahar), \`SyntaxError\` (galat code ya galat JSON).
- \`Error\` ko extend karke apne banao; \`err instanceof MyError\` se check karo. \`new Error("msg", { cause: original })\` asli error ko saath rakhta hai.
- Sirf wahi pakdo jo sambhal sakte ho; baaki ko upar jaane do, ya \`throw err\` se dobara phenko.
- Jo errors koi nahi pakadta unhe poore page ke liye \`window.addEventListener("error", …)\` se aur promises ke liye \`"unhandledrejection"\` se log kar sakte ho.` },
        { code: c`class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
function register({ email, age }) {
  if (!email?.includes("@")) throw new ValidationError("email", "Email looks wrong");
  if (age < 13) throw new ValidationError("age", "Too young to register");
  return "Registered " + email;
}
for (const form of [{ email: "a@b.in", age: 20 }, { email: "nope", age: 20 }, { email: "c@d.in", age: 9 }]) {
  try {
    console.log(register(form));
  } catch (err) {
    if (err instanceof ValidationError) console.log(‹Fix "¤{err.field}": ¤{err.message}‹);
    else throw err;
  } finally {
    console.log("  checked", form.email);
  }
}
for (const bad of [() => missingVar, () => null.length, () => new Array(-1), () => JSON.parse("{")]) {
  try { bad(); } catch (e) { console.log(e.name); }
}
try {
  try { JSON.parse("oops"); } catch (e) { throw new Error("Could not load settings", { cause: e }); }
} catch (e) { console.log(e.message, "← caused by", e.cause.name); }` },
        { en: `**Debugging tools**: the console has more than \`log\`:

- \`console.table(rows)\`, \`console.group("label")\` / \`groupEnd()\`, \`console.count("x")\`, \`console.time("t")\` / \`timeEnd("t")\`, \`console.assert(cond, "msg")\`, \`console.warn\`, \`console.error\`, \`console.trace()\`.
- Writing \`debugger;\` in your code pauses there when the browser's DevTools are open (F12 on a laptop). Then step line by line, hover variables to see values, and add **breakpoints** by clicking a line number in the Sources panel.
- Read the error message and **line number** first; most bugs are a typo, a wrong variable, or a value you didn't expect. Logging the value just before the failing line usually finds it.`,
          hi: `**Debugging tools**: console mein \`log\` se zyada hai:

- \`console.table(rows)\`, \`console.group("label")\` / \`groupEnd()\`, \`console.count("x")\`, \`console.time("t")\` / \`timeEnd("t")\`, \`console.assert(cond, "msg")\`, \`console.warn\`, \`console.error\`, \`console.trace()\`.
- Code mein \`debugger;\` likhne se browser ke DevTools khule hon (laptop par F12) to wahan ruk jaata hai. Phir line-by-line chalo, values dekhne ke liye variables par hover karo, aur Sources panel mein line number par click karke **breakpoints** lagao.
- Pehle error message aur **line number** padho; zyaadatar bugs typo, galat variable, ya anokhi value hote hain. Fail hone wali line se theek pehle value log karna aksar bug pakad leta hai.` },
        { code: c`console.group("Order 501");
console.log("customer: Diya");
console.count("item"); console.count("item"); console.count("item");
console.groupEnd();

console.time("sort");
const big = Array.from({ length: 20000 }, () => Math.random()).sort((a, b) => a - b);
console.timeEnd("sort");

console.assert(big.length === 20000, "length is wrong");      // silent when true
console.assert(big[0] > 1, "assert failed: smallest is not > 1");
console.warn("This is a warning");
console.table([{ name: "Asha", marks: 91 }, { name: "Ravi", marks: 85 }]);` },
        {
          exercise: {
            task: { en: 'Write `parseAge(text)`: return the age as a whole number. Throw a `TypeError` if the text isn\'t a whole number, and a `RangeError` if it\'s outside 0–150.', hi: '`parseAge(text)` likho: umar poore number ki tarah lautao. Text poora number na ho to `TypeError` throw karo, aur 0–150 ke bahar ho to `RangeError`.' },
            starter: 'function parseAge(text) {\n  return Number(text);\n}\n',
            test: "const err = (t) => { try { parseAge(t); return 'none'; } catch (e) { return e.constructor.name; } }; return parseAge('21') === 21 && parseAge(' 7 ') === 7 && err('abc') === 'TypeError' && err('12.5') === 'TypeError' && err('') === 'TypeError' && err('200') === 'RangeError' && err('-1') === 'RangeError';",
            solution: 'function parseAge(text) {\n  const n = Number(text);\n  if (text.trim() === "" || !Number.isInteger(n)) throw new TypeError("Age must be a whole number");\n  if (n < 0 || n > 150) throw new RangeError("Age must be between 0 and 150");\n  return n;\n}',
          },
        },
      ],
    },
  ],
};

export const asyncJs = {
  title: { en: 'Asynchronous JavaScript', hi: 'Asynchronous JavaScript' },
  lessons: [
    {
      id: 'timers-callbacks',
      title: { en: 'Timers, callbacks and the event loop', hi: 'Timers, callbacks aur event loop' },
      blocks: [
        { en: `JavaScript runs **one thing at a time** on a single thread. Slow jobs (timers, network, user clicks) are handed to the browser, and their **callbacks** are queued to run later, when the current code has finished. The **event loop** keeps checking: is the call stack empty? Then run the next queued job.

- \`setTimeout(fn, ms)\` runs \`fn\` once after **at least** \`ms\` milliseconds. It returns an id; \`clearTimeout(id)\` cancels it.
- \`setInterval(fn, ms)\` repeats every \`ms\` until \`clearInterval(id)\`.
- Order matters: plain code first, then **microtasks** (promise callbacks), then **tasks** like timers. So \`setTimeout(fn, 0)\` still waits for everything else.

A **callback** is just a function you pass to be called later. Nesting many of them ("callback hell") gets hard to read, which is why promises and \`async/await\` exist.`,
          hi: `JavaScript ek thread par **ek samay par ek kaam** chalati hai. Dheere kaam (timers, network, user ke clicks) browser ko saunp diye jaate hain, aur unke **callbacks** baad mein chalne ke liye line mein lagte hain, jab abhi ka code khatam ho jaaye. **Event loop** baar-baar dekhta hai: call stack khaali hai? To line ka agla kaam chalao.

- \`setTimeout(fn, ms)\` \`fn\` ko **kam se kam** \`ms\` milliseconds baad ek baar chalata hai. Ek id lautata hai; \`clearTimeout(id)\` use cancel karta hai.
- \`setInterval(fn, ms)\` har \`ms\` par dohrata hai jab tak \`clearInterval(id)\` na ho.
- Order zaroori hai: pehle seedha code, phir **microtasks** (promise callbacks), phir timers jaise **tasks**. Isliye \`setTimeout(fn, 0)\` bhi baaki sab ka intezaar karta hai.

**Callback** bas ek function hai jo baad mein call hone ke liye diya jaata hai. Bahut saare andar-andar ("callback hell") padhna mushkil ho jaata hai, isiliye promises aur \`async/await\` bane.` },
        { code: c`console.log("1. start");
setTimeout(() => console.log("4. timeout (a task)"), 0);
Promise.resolve().then(() => console.log("3. promise (a microtask)"));
console.log("2. end of the script");

const id = setTimeout(() => console.log("never shown"), 50);
clearTimeout(id);

let n = 3;
const timer = setInterval(() => {
  console.log("tick", n);
  if (--n === 0) {
    clearInterval(timer);
    console.log("interval stopped");
  }
}, 150);` },
        { code: c`// Callback style: each step waits for the previous one by nesting
function step(name, ms, next) {
  setTimeout(() => { console.log("done:", name); next(); }, ms);
}
step("download", 100, () => {
  step("unzip", 80, () => {
    step("install", 60, () => {
      console.log("all finished (and the code drifted to the right!)");
    });
  });
});` },
        {
          exercise: {
            task: { en: 'Use `setInterval` to print `3`, `2`, `1` (one every 100 ms), then `Go!`, and stop the interval with `clearInterval`.', hi: '`setInterval` se `3`, `2`, `1` print karo (har 100 ms par ek), phir `Go!`, aur `clearInterval` se interval rok do.' },
            starter: 'let count = 3;\n// setInterval here\n',
            expect: '3\n2\n1\nGo!',
            solution: 'let count = 3;\nconst timer = setInterval(() => {\n  if (count > 0) {\n    console.log(count);\n    count--;\n  } else {\n    console.log("Go!");\n    clearInterval(timer);\n  }\n}, 100);',
          },
        },
      ],
    },
    {
      id: 'promises',
      title: { en: 'Promises', hi: 'Promises' },
      blocks: [
        { en: `A **Promise** is an object standing in for a value that will arrive later. It is **pending**, then either **fulfilled** with a value or **rejected** with an error, and then it never changes.

- Create one: \`new Promise((resolve, reject) => { … resolve(value) … or reject(error) })\`.
- Use it: \`.then(value => …)\`, \`.catch(error => …)\`, \`.finally(() => …)\`.
- Each \`.then\` returns a **new** promise, so you can chain steps in a flat line instead of nesting. Return a value to pass it on; return a promise to wait for it; \`throw\` to jump to the next \`.catch\`.
- \`Promise.resolve(x)\` and \`Promise.reject(err)\` make already-settled promises.

Wrapping a callback API in a promise ("promisifying") is a common job, for example a \`delay(ms)\` built on \`setTimeout\`.`,
          hi: `**Promise** ek object hai jo baad mein aane wali value ki jagah khada hai. Ye **pending** hota hai, phir ya to kisi value ke saath **fulfilled** ya error ke saath **rejected**, aur phir kabhi nahi badalta.

- Banao: \`new Promise((resolve, reject) => { … resolve(value) … ya reject(error) })\`.
- Use karo: \`.then(value => …)\`, \`.catch(error => …)\`, \`.finally(() => …)\`.
- Har \`.then\` ek **naya** promise lautata hai, isliye steps ko andar-andar ki jagah ek seedhi line mein chain kar sakte ho. Value lautao to aage jaati hai; promise lautao to uska intezaar hota hai; \`throw\` karo to agle \`.catch\` par koodta hai.
- \`Promise.resolve(x)\` aur \`Promise.reject(err)\` pehle se settled promises banate hain.

Callback API ko promise mein lapetna ("promisify") aam kaam hai, jaise \`setTimeout\` par bana \`delay(ms)\`.` },
        { code: c`const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

function download(file) {
  return new Promise((resolve, reject) => {
    setTimeout(() => (file.endsWith(".zip") ? resolve(file + " (2 MB)") : reject(new Error("Not a zip: " + file))), 100);
  });
}

download("lessons.zip")
  .then((info) => { console.log("downloaded", info); return delay(80, "unzipped"); })
  .then((msg) => { console.log(msg); return "installed"; })
  .then((msg) => console.log(msg))
  .catch((err) => console.log("failed:", err.message))
  .finally(() => console.log("first chain settled"));

download("photo.png")
  .then(() => console.log("not reached"))
  .catch((err) => console.log("caught:", err.message));` },
        { en: `Running several promises together:

| Method | Resolves when | Rejects when |
|---|---|---|
| \`Promise.all([...])\` | **all** succeed → array of results in the same order | **any** fails (first error) |
| \`Promise.allSettled([...])\` | all finish, success or not → \`{ status, value/reason }\` list | never |
| \`Promise.race([...])\` | the **first** to settle succeeds | the first to settle fails |
| \`Promise.any([...])\` | the first **success** | all fail |

\`Promise.race\` with a delay is the classic way to add a **timeout**.`,
          hi: `Kai promises ek saath chalana:

| Method | Kab resolve | Kab reject |
|---|---|---|
| \`Promise.all([...])\` | **saare** safal → usi order mein results ka array | **koi bhi** fail (pehla error) |
| \`Promise.allSettled([...])\` | sab khatam, safal ho ya nahi → \`{ status, value/reason }\` list | kabhi nahi |
| \`Promise.race([...])\` | **pehla** settle hone wala safal | pehla settle hone wala fail |
| \`Promise.any([...])\` | pehli **safalta** | saare fail |

Delay ke saath \`Promise.race\` **timeout** jodne ka classic tareeka hai.` },
        { code: c`const wait = (ms, v, fail = false) => new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error(v)) : res(v)), ms));

Promise.all([wait(120, "maths"), wait(40, "hindi"), wait(80, "english")])
  .then((r) => console.log("all:", r));                        // order kept, not finish order

Promise.allSettled([wait(30, "ok"), wait(50, "server down", true)])
  .then((r) => console.log("allSettled:", r.map((x) => x.status + ":" + (x.value ?? x.reason.message))));

Promise.race([wait(200, "slow data"), wait(60, "timeout!", true)])
  .then((v) => console.log("race:", v))
  .catch((e) => console.log("race lost to:", e.message));

Promise.any([wait(90, "mirror A"), wait(20, "broken", true), wait(50, "mirror B")])
  .then((v) => console.log("any: fastest working =", v));` },
        {
          exercise: {
            task: { en: 'Finish `delay(ms, value)` so it returns a promise that resolves to `value` after `ms` milliseconds. The code below should then print `a b` once both are ready.', hi: '`delay(ms, value)` poora karo taaki wo ek promise lautaye jo `ms` milliseconds baad `value` par resolve ho. Phir neeche ka code dono taiyaar hone par `a b` print karega.' },
            starter: 'function delay(ms, value) {\n\n}\nPromise.all([delay(60, "a"), delay(20, "b")]).then((r) => console.log(r.join(" ")));\n',
            expect: 'a b',
            solution: 'function delay(ms, value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), ms));\n}\nPromise.all([delay(60, "a"), delay(20, "b")]).then((r) => console.log(r.join(" ")));',
          },
        },
      ],
    },
    {
      id: 'async-await',
      title: { en: 'async and await', hi: 'async aur await' },
      blocks: [
        { en: `\`async\`/\`await\` lets you write promise code that reads top to bottom like normal code:

- An \`async function\` always returns a promise.
- Inside it, \`await somePromise\` pauses **that function** (not the whole page) until the promise settles, then gives you its value.
- Use ordinary \`try/catch/finally\` for errors.
- At the top level of a module you can use \`await\` directly. (In this editor, a line that starts with \`await\` turns that on automatically.)

**Sequential vs parallel**: \`await a(); await b();\` waits for \`a\` before even starting \`b\`. If they don't depend on each other, start both and wait together: \`const [x, y] = await Promise.all([a(), b()]);\`, often twice as fast.`,
          hi: `\`async\`/\`await\` promise wala code aise likhne deta hai jo aam code ki tarah upar se neeche padha jaaye:

- \`async function\` hamesha promise lautata hai.
- Uske andar \`await somePromise\` **us function** ko (poore page ko nahi) promise settle hone tak rokta hai, phir uski value deta hai.
- Errors ke liye aam \`try/catch/finally\` use karo.
- Module ke top level par seedha \`await\` likh sakte ho. (Is editor mein \`await\` se shuru hone wali line ye apne aap chalu kar deti hai.)

**Ek-ek karke vs saath mein**: \`await a(); await b();\` \`b\` shuru karne se pehle \`a\` ka intezaar karta hai. Agar ek doosre par nirbhar nahi, to dono shuru karo aur saath mein intezaar karo: \`const [x, y] = await Promise.all([a(), b()]);\`, aksar do guna tez.` },
        { code: c`const wait = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const getUser = (id) => wait(100, { id, name: ["Asha", "Ravi", "Zoya"][id - 1] });
const getMarks = (id) => wait(100, [70 + id * 5, 80 + id]);

async function report(id) {
  try {
    const user = await getUser(id);
    const marks = await getMarks(id);
    return ‹¤{user.name}: ¤{marks.join(", ")}‹;
  } catch (err) {
    return "error: " + err.message;
  }
}

async function main() {
  let t = performance.now();
  console.log(await report(1), await report(2));                         // one after another
  console.log("sequential:", Math.round(performance.now() - t), "ms");

  t = performance.now();
  console.log(...(await Promise.all([report(1), report(2), report(3)])));  // together
  console.log("parallel:", Math.round(performance.now() - t), "ms");
}
main();` },
        { en: `Two traps and one superpower:

1. **Forgetting \`await\`** gives you a pending promise instead of the value: you'll see \`[object Promise]\` or \`{}\`.
2. **\`forEach\` doesn't wait** for async callbacks. Use \`for…of\` with \`await\` inside (one by one) or \`Promise.all(items.map(async …))\` (together).
3. **Async iteration**: \`for await (const x of source)\` reads from async generators (\`async function*\`) and streams, waiting for each value. Great for paging through an API.`,
          hi: `Do jaal aur ek superpower:

1. **\`await\` bhoolna** value ki jagah pending promise deta hai: \`[object Promise]\` ya \`{}\` dikhega.
2. **\`forEach\` intezaar nahi karta** async callbacks ka. Andar \`await\` ke saath \`for…of\` (ek-ek karke) ya \`Promise.all(items.map(async …))\` (saath mein) use karo.
3. **Async iteration**: \`for await (const x of source)\` async generators (\`async function*\`) aur streams se padhta hai, har value ka intezaar karke. API ke pages ek-ek karke padhne ke liye badhiya.` },
        { code: c`const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function* pages() {                       // pretend API with 3 pages
  for (let page = 1; page <= 3; page++) {
    await wait(60);
    yield [‹item ¤{page * 2 - 1}‹, ‹item ¤{page * 2}‹];
  }
}

for await (const items of pages()) {
  console.log("got page:", items.join(", "));
}

const ids = [1, 2, 3];
ids.forEach(async (id) => { await wait(10); });
console.log("forEach returned immediately (it did not wait)");

for (const id of ids) {
  await wait(10);
  console.log("for…of waited for", id);
}
const missing = wait(10).then(() => "value");
console.log("without await:", String(missing), "| with await:", await missing);` },
        {
          exercise: {
            task: { en: '`fetchUser(id)` is given. Write `async function loadAll(ids)` that loads all users **in parallel** and returns their names in the same order. The last line prints them.', hi: '`fetchUser(id)` diya hua hai. `async function loadAll(ids)` likho jo saare users **saath mein** load kare aur unke naam usi order mein lautaye. Aakhri line unhe print karti hai.' },
            starter: 'const fetchUser = (id) => new Promise((r) => setTimeout(() => r({ id, name: "User" + id }), 100 - id * 10));\n\nasync function loadAll(ids) {\n\n}\n\nloadAll([1, 2, 3]).then((names) => console.log(names.join(", ")));\n',
            expect: 'User1, User2, User3',
            solution: 'const fetchUser = (id) => new Promise((r) => setTimeout(() => r({ id, name: "User" + id }), 100 - id * 10));\n\nasync function loadAll(ids) {\n  const users = await Promise.all(ids.map((id) => fetchUser(id)));\n  return users.map((u) => u.name);\n}\n\nloadAll([1, 2, 3]).then((names) => console.log(names.join(", ")));',
          },
        },
      ],
    },
    {
      id: 'fetch-ajax',
      title: { en: 'fetch: talking to servers (AJAX)', hi: 'fetch: servers se baat (AJAX)' },
      blocks: [
        { en: `Loading data without reloading the page used to be called **AJAX**. Today it's done with \`fetch(url, options)\`, which returns a promise of a **Response**:

1. \`const res = await fetch(url)\`
2. Check \`res.ok\` (true for status 200–299) or \`res.status\` (404 not found, 500 server error). \`fetch\` only **rejects** on network failure, not on HTTP errors, so always check \`ok\`.
3. Read the body once: \`await res.json()\`, \`res.text()\`, or \`res.blob()\` for files.

**Sending data** (POST): \`fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })\`. For forms and file uploads pass a \`FormData\` as the body.

**Cancel or time out** with an \`AbortController\`: pass \`signal: controller.signal\` and call \`controller.abort()\`, or use \`AbortSignal.timeout(5000)\`.

A page may only read responses from **other** websites if that server allows it with CORS headers. The older \`XMLHttpRequest\` object does the same job with events instead of promises.`,
          hi: `Page reload kiye bina data laana pehle **AJAX** kehlata tha. Aaj ye \`fetch(url, options)\` se hota hai, jo **Response** ka promise lautata hai:

1. \`const res = await fetch(url)\`
2. \`res.ok\` (status 200–299 ke liye true) ya \`res.status\` (404 nahi mila, 500 server error) check karo. \`fetch\` sirf network fail hone par **reject** hota hai, HTTP errors par nahi, isliye \`ok\` hamesha check karo.
3. Body ek baar padho: \`await res.json()\`, \`res.text()\`, ya files ke liye \`res.blob()\`.

**Data bhejna** (POST): \`fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })\`. Forms aur file uploads ke liye body mein \`FormData\` do.

\`AbortController\` se **cancel ya time out**: \`signal: controller.signal\` do aur \`controller.abort()\` call karo, ya \`AbortSignal.timeout(5000)\` use karo.

Page **doosri** websites ke responses tabhi padh sakta hai jab wo server CORS headers se ijaazat de. Purana \`XMLHttpRequest\` object yahi kaam promises ki jagah events se karta hai.` },
        { en: `The practice editor has no internet server of its own, so these examples fetch a **data URL** (the JSON is inside the address itself) and a pretend server built with \`new Response(...)\`. The code is exactly what you would write for a real API.`,
          hi: `Practice editor ka apna koi internet server nahi hai, isliye ye examples **data URL** (JSON address ke andar hi hai) aur \`new Response(...)\` se bane nakli server ko fetch karte hain. Code bilkul wahi hai jo asli API ke liye likhoge.` },
        { code: c`const url = 'data:application/json,{"students":[{"name":"Ananya","marks":95},{"name":"Diya","marks":92}]}';

const res = await fetch(url);
console.log("status", res.status, "ok?", res.ok, "type:", res.headers.get("content-type"));
const data = await res.json();
for (const s of data.students) console.log(s.name, s.marks);

// A pretend server so we can see error handling
async function fakeFetch(path) {
  await new Promise((r) => setTimeout(r, 50));
  if (path === "/api/me") return new Response(JSON.stringify({ name: "Priya" }), { status: 200 });
  return new Response("Not found", { status: 404, statusText: "Not Found" });
}
async function getJSON(path) {
  const r = await fakeFetch(path);
  if (!r.ok) throw new Error(‹HTTP ¤{r.status} ¤{r.statusText}‹);
  return r.json();
}
console.log(await getJSON("/api/me"));
try { await getJSON("/api/nothing"); } catch (e) { console.log("error:", e.message); }

const controller = new AbortController();
const slow = fetch(url, { signal: controller.signal });
controller.abort();
try { await slow; } catch (e) { console.log("cancelled:", e.name); }` },
        { en: `On a real site with a real API it looks like this (this one needs the internet, so it has no Run button):`,
          hi: `Asli site par asli API ke saath aisa dikhta hai (isko internet chahiye, isliye Run button nahi hai):` },
        { run: false, code: c`async function createPost(title, body) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, userId: 1 }),
    signal: AbortSignal.timeout(5000),          // give up after 5 seconds
  });
  if (!res.ok) throw new Error(‹Server said ¤{res.status}‹);
  return res.json();                            // { id: 101, title, body, userId }
}

createPost("Hello", "My first POST request")
  .then((post) => console.log("Created post", post.id))
  .catch((err) => console.error("Could not save:", err.message));

// The same GET with the older XMLHttpRequest:
const xhr = new XMLHttpRequest();
xhr.open("GET", "https://jsonplaceholder.typicode.com/users/1");
xhr.onload = () => console.log(JSON.parse(xhr.responseText).name);
xhr.send();` },
        {
          exercise: {
            task: { en: 'Fetch the data URL, read it as JSON, and print the `name` field. Use `await`.', hi: 'Data URL ko fetch karo, JSON ki tarah padho, aur `name` field print karo. `await` use karo.' },
            starter: 'const url = \'data:application/json,{"name":"Ananya","city":"Chennai"}\';\n// fetch it, read JSON, print the name\n',
            expect: 'Ananya',
            solution: 'const url = \'data:application/json,{"name":"Ananya","city":"Chennai"}\';\nconst res = await fetch(url);\nconst data = await res.json();\nconsole.log(data.name);',
          },
        },
      ],
    },
  ],
};
