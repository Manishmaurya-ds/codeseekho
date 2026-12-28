export default {
  id: 'js-class-extends',
  title: { en: 'Inheritance: extends and super', hi: 'Inheritance: extends aur super' },
  blocks: [
    { en: `\`class Dog extends Animal\` takes over everything from \`Animal\` and adds or changes things.

- In the constructor you must call \`super(…)\` **before** you use \`this\`: first the parent builds its part.
- A method with the same name replaces that of the parent (**override**). With \`super.method()\` you still reach the old one.
- \`dog instanceof Animal\` is true: a dog is an animal.
- **Polymorphism**: you call \`shape.area()\` on a list of different shapes, and each one calculates in its own way.

Use inheritance only for "is a" (a dog **is an** animal). For "has a" (a car **has an** engine) put one object into the other: composition. In doubt take composition, it stays flexible.`, hi: `\`class Dog extends Animal\` \`Animal\` ka sab le leta hai aur jodta ya badalta hai.

- Constructor mein \`this\` se **pehle** \`super(…)\` bulana zaroori: pehle parent apna hissa banata hai.
- Same naam ka method parent wale ko badal deta hai (**override**). \`super.method()\` se purana mil sakta hai.
- \`dog instanceof Animal\` true: dog animal hai.
- **Polymorphism**: alag shapes ki list par \`shape.area()\` bulao, har ek apne tareeke se calculate kare.

Inheritance sirf "is a" ke liye (dog animal **hai**). "Has a" (car ke **paas** engine) ke liye ek object ko doosre mein rakho: composition. Shak ho toh composition, lacheela rehta hai.` },
    { title: { en: 'Shapes that know their area', hi: 'Shapes jinhe apna area pata hai' }, code: `class Shape {
  constructor(name) { this.name = name; }
  area() { return 0; }
  info() { return \`\${this.name}: \${this.area().toFixed(1)}\`; }
}
class Circle extends Shape {
  constructor(r) { super('Circle'); this.r = r; }
  area() { return Math.PI * this.r ** 2; }
}
class Square extends Shape {
  constructor(a) { super('Square'); this.a = a; }
  area() { return this.a ** 2; }
  info() { return \`\${super.info()} (side \${this.a})\`; }
}
for (const s of [new Circle(1), new Square(3)]) console.log(s.info());
console.log(new Circle(2) instanceof Shape);` },
    { exercise: { task: { en: `Write \`Animal(name)\` with \`speak()\` giving \`'… makes a sound'\`, and \`Cat extends Animal\`, whose \`speak()\` gives \`'… says meow'\`.`, hi: `\`Animal(name)\`: \`speak()\` \`'… makes a sound'\` de, aur \`Cat extends Animal\` ka \`speak()\` \`'… says meow'\`.` }, starter: '', solution: `class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return \`\${this.name} makes a sound\`;
  }
}
class Cat extends Animal {
  speak() {
    return \`\${this.name} says meow\`;
  }
}`, test: `return jsx({"do":[["x","[new Animal('Rex').speak(), new Cat('Mia').speak()]"],["x","new Cat('x') instanceof Animal"]]},["[\\"Rex makes a sound\\", \\"Mia says meow\\"]","true"]);` } },
    { exercise: { task: { en: 'There is a class `Employee`. Write `Manager extends Employee` with a third value `team` (a number). Its `salary()` is that of an employee plus 1000 for each member of the team.', hi: 'Class `Employee` hai. `Manager extends Employee` likho, teesri value `team` (number). `salary()` = employee ki salary plus team ke har member par 1000.' }, starter: `class Employee {
  constructor(name, base) {
    this.name = name;
    this.base = base;
  }
  salary() {
    return this.base;
  }
}`, solution: `class Employee {
  constructor(name, base) {
    this.name = name;
    this.base = base;
  }
  salary() {
    return this.base;
  }
}
class Manager extends Employee {
  constructor(name, base, team) {
    super(name, base);
    this.team = team;
  }
  salary() {
    return super.salary() + this.team * 1000;
  }
}`, test: `return jsx({"do":[["x","new Manager('Asha', 50000, 4).salary()"],["x","new Manager('Asha', 50000, 4)"]],"src":[["/super\\\\.salary\\\\(\\\\)/","Use super.salary()","super.salary() use karo"]]},["54000",["Manager { name: \\"Asha\\", base: 50000, team: 4 }","Manager { base: 50000, name: \\"Asha\\", team: 4 }"]]);` } },
    { exercise: { task: { en: 'Write `UniqueList extends Array`, whose `push(…)` leaves out values that are in it already.', hi: '`UniqueList extends Array` likho jiska `push(…)` pehle se maujood values chhod de.' }, starter: '', solution: `class UniqueList extends Array {
  push(...values) {
    for (const v of values) {
      if (!this.includes(v)) super.push(v);
    }
    return this.length;
  }
}`, test: `return jsx({"do":[["x","(() => { const l = new UniqueList(); l.push(1, 2, 1); l.push(2, 3); return [...l]; })()"],["x","(() => { const l = new UniqueList(); return l.push('a', 'a'); })()"]]},["[1, 2, 3]","1"]);` } },
    { exercise: { task: { en: 'Vehicles: `Vehicle(wheels)` with `toll()` = wheels × 20. `Bike` (2 wheels) pays nothing, `Truck(load)` (6 wheels) pays the normal toll plus 50 per ton. Write all three.', hi: 'Vehicles: `Vehicle(wheels)`, `toll()` = wheels × 20. `Bike` (2 wheels) kuch nahi, `Truck(load)` (6 wheels) normal toll plus 50 per ton. Teeno likho.' }, starter: '', solution: `class Vehicle {
  constructor(wheels) {
    this.wheels = wheels;
  }
  toll() {
    return this.wheels * 20;
  }
}
class Bike extends Vehicle {
  constructor() {
    super(2);
  }
  toll() {
    return 0;
  }
}
class Truck extends Vehicle {
  constructor(load) {
    super(6);
    this.load = load;
  }
  toll() {
    return super.toll() + this.load * 50;
  }
}`, test: 'return jsx({"do":[["x","[new Vehicle(4), new Bike(), new Truck(10)].map((v) => v.toll())"],["x","[new Bike().wheels, new Truck(1) instanceof Vehicle]"]]},["[80, 0, 620]","[2, true]"]);' } },
    { quiz: [{ q: { en: 'The constructor of a child class uses `this` before `super()`. What happens?', hi: 'Child class ka constructor `super()` se pehle `this` use kare toh?' }, options: ['ReferenceError', { en: '`this` is undefined', hi: '`this` undefined hai' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'The object exists only after the parent has built it.', hi: 'Object parent ke banane ke baad hi hota hai.' } }] },
  ],
};
