export default {
  id: 'js-prototypes-deep',
  title: { en: 'Prototypes: what is behind classes', hi: 'Prototypes: classes ke peeche kya hai' },
  blocks: [
    { en: `JavaScript has no real classes inside. Every object has a hidden link to another object, its **prototype**. If a property is not found in the object, it is searched in the prototype, then in the prototype of that one, up to \`Object.prototype\`, whose link is null. This is the **prototype chain**.

That is why \`[1, 2].map\` works: the list itself has no \`map\`, but \`Array.prototype\` has.

\`class\` is a nicer way of writing: methods land in \`Player.prototype\`, and \`new Player()\` sets the link. You can look at everything:

- \`Object.getPrototypeOf(x)\`: the link
- \`Object.create(proto)\`: a new object with this link
- \`Player.prototype.isPrototypeOf(x)\`

Never add things to prototypes that belong to the language (\`Array.prototype.myThing = …\`): it breaks the code of others.`, hi: `JavaScript mein andar asli classes nahi. Har object ka ek chhupa link doosre object se hai, uska **prototype**. Property object mein na mile toh prototype mein dhoondhi jaati hai, phir uske prototype mein, \`Object.prototype\` tak, jiska link null. Yahi **prototype chain**.

Isiliye \`[1, 2].map\` chalta hai: list mein khud \`map\` nahi, par \`Array.prototype\` mein hai.

\`class\` likhne ka sundar tareeka hai: methods \`Player.prototype\` mein jaate hain, \`new Player()\` link lagata hai. Sab dekh sakte ho:

- \`Object.getPrototypeOf(x)\`: link
- \`Object.create(proto)\`: is link wala naya object
- \`Player.prototype.isPrototypeOf(x)\`

Language ke prototypes mein kabhi mat jodo (\`Array.prototype.myThing = …\`): doosron ka code tootta hai.` },
    { title: { en: 'The chain made visible', hi: 'Chain dikhti hui' }, code: `const animal = { legs: 4, walk() { return \`\${this.name} walks on \${this.legs} legs\`; } };
const cat = Object.create(animal);
cat.name = 'Mia';
console.log(cat.walk(), Object.keys(cat), 'legs' in cat, Object.hasOwn(cat, 'legs'));

cat.legs = 3;                 // now an own property that covers the other one
console.log(cat.legs, animal.legs);

// Before 2015: constructor functions
function Player(name) { this.name = name; }
Player.prototype.hello = function () { return \`Hi \${this.name}\`; };
const p = new Player('Dev');
console.log(p.hello(), Object.getPrototypeOf(p) === Player.prototype, p.constructor.name);

const pure = Object.create(null);     // no prototype at all
console.log('toString' in {}, 'toString' in pure);` },
    { exercise: { task: { en: `Make \`child\` with \`Object.create\`, so that it takes over from \`parent\`, and give it its own \`name\` \`'Mini'\`.`, hi: `\`Object.create\` se \`child\` banao jo \`parent\` se le, aur uska apna \`name\` \`'Mini'\` do.` }, starter: `const parent = {
  name: 'Maxi',
  hello() {
    return \`I am \${this.name}\`;
  },
};`, solution: `const parent = {
  name: 'Maxi',
  hello() {
    return \`I am \${this.name}\`;
  },
};
const child = Object.create(parent);
child.name = 'Mini';`, test: `return jsx({"do":[["x","child.hello()"],["x","[parent.name, Object.getPrototypeOf(child) === parent, Object.hasOwn(child, 'hello')]"]]},["\\"I am Mini\\"","[\\"Maxi\\", true, false]"]);` } },
    { exercise: { task: { en: 'Old code with a constructor function. Write the same as a `class`.', hi: 'Constructor function wala purana code. Wahi `class` mein likho.' }, starter: `function Dog(name) {
  this.name = name;
}
Dog.prototype.bark = function () {
  return this.name + ' barks';
};
Dog.count = 0;`, solution: `class Dog {
  static count = 0;
  constructor(name) {
    this.name = name;
  }
  bark() {
    return this.name + ' barks';
  }
}`, test: `return jsx({"do":[["x","new Dog('Rex').bark()"],["x","[Dog.count, Object.hasOwn(new Dog('x'), 'bark')]"]],"src":[["/class\\\\s+Dog/","Write class Dog","class Dog likho"]]},["\\"Rex barks\\"","[0, false]"]);` } },
    { exercise: { task: { en: `Write the function \`prototypeNames\`. The names of all constructors in the chain of an object: for \`[]\` it is \`['Array', 'Object']\`.

- \`prototypeNames([])\` → \`["Array", "Object"]\`
- \`prototypeNames(new Map())\` → \`["Map", "Object"]\``, hi: `Function \`prototypeNames\` likho. Object ki chain ke saare constructors ke naam: \`[]\` ke liye \`['Array', 'Object']\`.

- \`prototypeNames([])\` → \`["Array", "Object"]\`
- \`prototypeNames(new Map())\` → \`["Map", "Object"]\`` }, starter: `function prototypeNames(o) {
  
}`, solution: `function prototypeNames(o) {
  const names = [];
  let p = Object.getPrototypeOf(o);
  while (p) {
    names.push(p.constructor.name);
    p = Object.getPrototypeOf(p);
  }
  return names;
}`, test: 'return jsx({"f":"prototypeNames","args":["[]","new Map()","{}","new RangeError()"]},["[\\"Array\\", \\"Object\\"]","[\\"Map\\", \\"Object\\"]","[\\"Object\\"]","[\\"RangeError\\", \\"Error\\", \\"Object\\"]"]);' } },
    { exercise: { task: { en: 'Write your own `myNew(Constructor, ...args)` for old constructor functions, without `new`: make an object with the right prototype, call the function on it, and give the object back (or the object that the function returns).', hi: 'Purane constructor functions ke liye apna `myNew(Constructor, ...args)`, bina `new`: sahi prototype wala object banao, function us par bulao, object wapas do (ya wo object jo function return kare).' }, starter: '', solution: `function myNew(Constructor, ...args) {
  const object = Object.create(Constructor.prototype);
  const result = Constructor.apply(object, args);
  return result && typeof result === 'object' ? result : object;
}`, test: 'return jsx({"do":[["x","(() => { function A(x) { this.x = x; } A.prototype.y = 5; const a = myNew(A, 1); return [a.x, a.y, a instanceof A]; })()"],["x","(() => { function B() { return { z: 9 }; } return myNew(B).z; })()"]],"src":[["!/\\\\bnew\\\\s+\\\\w+\\\\(/","Without new","Bina new"]]},["[1, 5, true]","9"]);' } },
    { exercise: { task: { en: `Write the function \`instanceOfOwn\`. Your own \`instanceof\`: is \`Class.prototype\` in the chain of the object?

- \`instanceOfOwn([], Array)\` → \`true\`
- \`instanceOfOwn([], Object)\` → \`true\``, hi: `Function \`instanceOfOwn\` likho. Apna \`instanceof\`: kya \`Class.prototype\` object ki chain mein hai?

- \`instanceOfOwn([], Array)\` → \`true\`
- \`instanceOfOwn([], Object)\` → \`true\`` }, starter: `function instanceOfOwn(o, Class) {
  
}`, solution: `function instanceOfOwn(o, Class) {
  let p =
    o === null || typeof o !== 'object' ? null : Object.getPrototypeOf(o);
  while (p) {
    if (p === Class.prototype) return true;
    p = Object.getPrototypeOf(p);
  }
  return false;
}`, test: 'return jsx({"f":"instanceOfOwn","args":["[], Array","[], Object","{}, Array","null, Object"],"src":[["!/instanceof|isPrototypeOf/","Without instanceof and isPrototypeOf","Bina instanceof aur isPrototypeOf"]]},["true","true","false","false"]);' } },
    { quiz: [{ q: { en: 'Where do the methods of a class live?', hi: 'Class ke methods kahan rehte hain?' }, options: [{ en: 'In every instance', hi: 'Har instance mein' }, { en: 'In `Class.prototype`, once for all', hi: '`Class.prototype` mein, sabke liye ek baar' }, { en: 'In the constructor', hi: 'Constructor mein' }], answer: 1, why: { en: 'That saves memory with thousands of instances.', hi: 'Hazaaron instances mein memory bachti hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = { x: 1 };
const b = Object.create(a);
b.x = 2;
const first = b.x;
delete b.x;
console.log(first, b.x);`, out: true, answer: '2 1', why: { en: 'The own property covers that of the prototype; after `delete` it appears again.', hi: 'Apni property prototype wali ko dhakti hai; `delete` ke baad phir dikhti hai.' } }] },
  ],
};
