export default {
  id: 'js-class-mixins',
  title: { en: 'Composition and mixins', hi: 'Composition aur mixins' },
  blocks: [
    { en: `A class can extend only one other. If something should be able to swim **and** fly, inheritance gets stuck. Two ways out:

- **Composition**: the object *has* helpers. \`this.engine = new Engine()\` and hands work on to it.
- **Mixin**: a function that takes a class and gives an extended one: \`const Flying = (Base) => class extends Base { fly() { … } }\`. Then \`class Duck extends Flying(Swimming(Animal)) {}\`.`, hi: `Class sirf ek ko extend kar sakti hai. Kuch tair **aur** ud sake toh inheritance atak jaata hai. Do raaste:

- **Composition**: object ke *paas* helpers hain. \`this.engine = new Engine()\` aur kaam use de deta hai.
- **Mixin**: function jo class le aur badhi hui class de: \`const Flying = (Base) => class extends Base { fly() { … } }\`. Phir \`class Duck extends Flying(Swimming(Animal)) {}\`.` },
    { title: { en: 'A duck that can do everything', hi: 'Batakh jo sab kar sake' }, code: `const Swimming = (Base) => class extends Base { swim() { return \`\${this.name} swims\`; } };
const Flying = (Base) => class extends Base { fly() { return \`\${this.name} flies\`; } };

class Animal { constructor(name) { this.name = name; } }
class Duck extends Flying(Swimming(Animal)) {}
const d = new Duck('Donna');
console.log(d.swim(), '/', d.fly(), d instanceof Animal);

class Engine { constructor(kw) { this.kw = kw; } start() { return \`\${this.kw} kW running\`; } }
class Car { engine = new Engine(80); start() { return this.engine.start(); } }
console.log(new Car().start());` },
    { exercise: { task: { en: `Write the mixin \`Named\` that gives any class a method \`label()\` with the result \`'[name]'\`.`, hi: `Mixin \`Named\` likho jo kisi bhi class ko \`label()\` method de, result \`'[name]'\`.` }, starter: '', solution: `const Named = (Base) =>
  class extends Base {
    label() {
      return \`[\${this.name}]\`;
    }
  };`, test: `return jsx({"do":[["x","(() => { class A { name = 'box'; } class B extends Named(A) {} return new B().label(); })()"],["x","(() => { class A { x = 1; name = 'q'; } return new (Named(A))().x; })()"]]},["\\"[box]\\"","1"]);` } },
    { exercise: { task: { en: `Composition: write \`Logger\` with \`lines\` (a list) and \`write(text)\`, and \`Shop\` that has a \`logger\` and in \`sell(item)\` writes \`'sold …'\` into it.`, hi: `Composition: \`Logger\` likho: \`lines\` (list) aur \`write(text)\`; aur \`Shop\` jiske paas \`logger\` ho aur \`sell(item)\` mein usme \`'sold …'\` likhe.` }, starter: '', solution: `class Logger {
  lines = [];
  write(text) {
    this.lines.push(text);
  }
}
class Shop {
  constructor(logger) {
    this.logger = logger;
  }
  sell(item) {
    this.logger.write(\`sold \${item}\`);
  }
}`, test: `return jsx({"do":[["x","(() => { const l = new Logger(); const s = new Shop(l); s.sell('tea'); s.sell('bun'); return l.lines; })()"]]},["[\\"sold tea\\", \\"sold bun\\"]"]);` } },
    { quiz: [{ q: { en: 'A car and an engine: which way?', hi: 'Car aur engine: kaunsa tareeka?' }, options: ['`class Car extends Engine`', { en: 'The car has an engine: `this.engine = new Engine()`', hi: 'Car ke paas engine: `this.engine = new Engine()`' }], answer: 1, why: { en: '"A car is an engine" is wrong, "a car has an engine" is right.', hi: '"Car engine hai" galat, "car ke paas engine hai" sahi.' } }] },
  ],
};
