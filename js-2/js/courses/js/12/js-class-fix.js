export default {
  id: 'js-class-fix',
  title: { en: 'Read and repair: classes with a mistake', hi: 'Padho aur theek karo: galti wali classes' },
  blocks: [
    { en: 'These programs run, but wrongly. Read first, say what will happen, then repair as little as possible.', hi: 'Ye programs chalte hain, par galat. Pehle padho, bolo kya hoga, phir kam se kam theek karo.' },
    { exercise: { task: { en: 'Both baskets share **one** list. Each basket needs its own.', hi: 'Dono baskets ki **ek** hi list. Har basket ko apni chahiye.' }, starter: `class Basket {}
Basket.prototype.items = [];
Basket.prototype.add = function (x) {
  this.items.push(x);
};`, solution: `class Basket {
  items = [];
  add(x) {
    this.items.push(x);
  }
}`, test: `return jsx({"do":[["x","(() => { const a = new Basket(); const b = new Basket(); a.add('tea'); return [a.items, b.items]; })()"]]},["[[\\"tea\\"], []]"]);` } },
    { exercise: { task: { en: `\`later()\` should give \`'Hi Mia'\` after 5 ms, but \`this\` is lost in the inner function.`, hi: `\`later()\` 5 ms baad \`'Hi Mia'\` de, par andar ke function mein \`this\` kho jaata hai.` }, starter: `class Greeter {
  constructor(name) {
    this.name = name;
  }
  later() {
    return new Promise((resolve) => {
      setTimeout(function () {
        resolve(\`Hi \${this?.name}\`);
      }, 5);
    });
  }
}`, solution: `class Greeter {
  constructor(name) {
    this.name = name;
  }
  later() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(\`Hi \${this.name}\`);
      }, 5);
    });
  }
}`, test: `return jsx({"do":[["x","new Greeter('Mia').later()"]]},["\\"Hi Mia\\""]);` } },
    { exercise: { task: { en: 'The child class crashes with "Must call super constructor". Repair it; the point gets a `z`.', hi: 'Child class "Must call super constructor" se crash. Theek karo; point ko `z` mile.' }, starter: `class Point2 {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}
class Point3 extends Point2 {
  constructor(x, y, z) {
    this.z = z;
  }
}`, solution: `class Point2 {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}
class Point3 extends Point2 {
  constructor(x, y, z) {
    super(x, y);
    this.z = z;
  }
}`, test: 'return jsx({"do":[["x","(() => { const p = new Point3(1, 2, 3); return [p.x, p.y, p.z, p instanceof Point2]; })()"]]},["[1, 2, 3, true]"]);' } },
    { exercise: { task: { en: 'The setter calls itself for ever ("Maximum call stack"). Repair it: `age` may never be negative.', hi: 'Setter khud ko hamesha bulata hai ("Maximum call stack"). Theek karo: `age` kabhi negative nahi.' }, starter: `class Person2 {
  set age(n) {
    this.age = Math.max(0, n);
  }
  get age() {
    return this.age;
  }
}`, solution: `class Person2 {
  #age = 0;
  set age(n) {
    this.#age = Math.max(0, n);
  }
  get age() {
    return this.#age;
  }
}`, test: 'return jsx({"do":[["x","(() => { const p = new Person2(); p.age = -5; const a = p.age; p.age = 30; return [a, p.age]; })()"]]},["[0, 30]"]);' } },
    { exercise: { task: { en: '`list` gives the private list itself, so anybody can change it from outside. Give a copy.', hi: '`list` private list khud deta hai, toh koi bhi bahar se badal sakta hai. Copy do.' }, starter: `class Team {
  #names = ['Mia'];
  get list() {
    return this.#names;
  }
}`, solution: `class Team {
  #names = ['Mia'];
  get list() {
    return [...this.#names];
  }
}`, test: `return jsx({"do":[["x","(() => { const t = new Team(); t.list.push('Thief'); return t.list; })()"]]},["[\\"Mia\\"]"]);` } },
    { exercise: { task: { en: '`sort` changes the scores of the player as soon as somebody asks for the best. Repair `best()`, so that `scores` keeps its order.', hi: '`best()` poochhte hi `sort` player ke scores badal deta hai. `best()` theek karo, `scores` ka order bache.' }, starter: `class Player {
  scores = [3, 9, 5];
  best() {
    return this.scores.sort((a, b) => b - a)[0];
  }
}`, solution: `class Player {
  scores = [3, 9, 5];
  best() {
    return Math.max(...this.scores);
  }
}`, test: 'return jsx({"do":[["x","(() => { const p = new Player(); return [p.best(), p.scores]; })()"]]},["[9, [3, 9, 5]]"]);' } },
  ],
};
