export default {
  id: 'js-call-apply-bind',
  title: { en: 'call, apply, bind and other powers of functions', hi: 'call, apply, bind aur functions ki aur shaktiyan' },
  blocks: [
    { en: `Functions are objects, so they have methods and properties:

| Call | What it does |
|---|---|
| \`f.call(obj, a, b)\` | calls f, with obj as \`this\` |
| \`f.apply(obj, [a, b])\` | the same, parameters as a list |
| \`f.bind(obj, a)\` | does not call: makes a **new function** with fixed \`this\` (and fixed first parameters) |
| \`f.name\`, \`f.length\` | its name, the number of its parameters |
| \`f.toString()\` | its source code |
| \`arguments\` | in old functions: everything that was handed over (today: \`...args\`) |
| \`new.target\` | tells whether the function was called with \`new\` |

Today you rarely need \`call\` and \`apply\`, because \`f(...list)\` spreads a list. But you find them in old code and in interviews.`, hi: `Functions object hain, isliye unke methods aur properties hain:

| Call | Kya karta hai |
|---|---|
| \`f.call(obj, a, b)\` | f ko bulata hai, \`this\` = obj |
| \`f.apply(obj, [a, b])\` | same, parameters list mein |
| \`f.bind(obj, a)\` | bulata nahi: fixed \`this\` (aur fixed pehle parameters) wala **naya function** |
| \`f.name\`, \`f.length\` | naam, parameters ki ginti |
| \`f.toString()\` | source code |
| \`arguments\` | purane functions mein: jo bhi diya gaya (aaj: \`...args\`) |
| \`new.target\` | bataata hai function \`new\` se bulaya gaya kya |

Aaj \`call\` aur \`apply\` kam chahiye, kyunki \`f(...list)\` list phaila deta hai. Par purane code aur interviews mein milte hain.` },
    { title: { en: 'Borrow a method', hi: 'Method udhaar lo' }, code: `function introduce(city, sign) {
  return \`\${this.name} from \${city}\${sign}\`;
}
const asha = { name: 'Asha' };
console.log(introduce.call(asha, 'Pune', '!'));
console.log(introduce.apply(asha, ['Pune', '?']));
const fromPune = introduce.bind(asha, 'Pune');
console.log(fromPune('.'));
console.log(introduce.name, introduce.length);
console.log(Math.max.apply(null, [3, 9, 4]), Math.max(...[3, 9, 4]));` },
    { exercise: { task: { en: `Write the function \`callOn\`. It calls \`fn\` with \`obj\` as \`this\` and the value as parameter.

- \`callOn(function (x) { return this.a + x; }, { a: 10 }, 5)\` → \`15\`
- \`callOn(function (x) { return x + this.t; }, { t: '!' }, 'Hi')\` → \`"Hi!"\``, hi: `Function \`callOn\` likho. \`fn\` ko \`obj\` ko \`this\` aur value ko parameter banakar bulaye.

- \`callOn(function (x) { return this.a + x; }, { a: 10 }, 5)\` → \`15\`
- \`callOn(function (x) { return x + this.t; }, { t: '!' }, 'Hi')\` → \`"Hi!"\`` }, starter: `function callOn(fn, obj, value) {
  
}`, solution: `function callOn(fn, obj, value) {
  return fn.call(obj, value);
}`, test: `return jsx({"f":"callOn","args":["function (x) { return this.a + x; }, { a: 10 }, 5","function (x) { return x + this.t; }, { t: '!' }, 'Hi'"]},["15","\\"Hi!\\""]);` } },
    { exercise: { task: { en: `Write the function \`spreadInto\`. The parameters are in a list. It calls \`fn\` with them.

- \`spreadInto(Math.max, [4, 8, 2])\` → \`8\`
- \`spreadInto((a, b) => a - b, [10, 3])\` → \`7\``, hi: `Function \`spreadInto\` likho. Parameters list mein hain. \`fn\` ko unse bulaye.

- \`spreadInto(Math.max, [4, 8, 2])\` → \`8\`
- \`spreadInto((a, b) => a - b, [10, 3])\` → \`7\`` }, starter: `function spreadInto(fn, list) {
  
}`, solution: `function spreadInto(fn, list) {
  return fn(...list);
}`, test: 'return jsx({"f":"spreadInto","args":["Math.max, [4, 8, 2]","(a, b) => a - b, [10, 3]"]},["8","7"]);' } },
    { exercise: { task: { en: `Write the function \`howMany\`. It gives the number of parameters the function expects.

- \`howMany((a, b) => 1)\` → \`2\`
- \`howMany(() => 1)\` → \`0\``, hi: `Function \`howMany\` likho. Function kitne parameters maangta hai?

- \`howMany((a, b) => 1)\` → \`2\`
- \`howMany(() => 1)\` → \`0\`` }, starter: `function howMany(fn) {
  
}`, solution: `function howMany(fn) {
  return fn.length;
}`, test: 'return jsx({"f":"howMany","args":["(a, b) => 1","() => 1","(x, y, z) => x"]},["2","0","3"]);' } },
    { exercise: { task: { en: 'Write your own `myBind(fn, obj)`: it gives a function that calls `fn` with `obj` as `this` and hands all parameters on. Without `.bind`.', hi: 'Apna `myBind(fn, obj)` likho: function de jo `fn` ko `obj` ke `this` se bulaye aur saare parameters de. Bina `.bind`.' }, starter: '', solution: `function myBind(fn, obj) {
  return (...args) => fn.apply(obj, args);
}`, test: `return jsx({"do":[["x","myBind(function (a, b) { return this.x + a + b; }, { x: 1 })(2, 3)"],["x","myBind(function () { return this.n; }, { n: 'ok' })()"]],"src":[["!/\\\\.bind\\\\(/","Without .bind","Bina .bind"]]},["6","\\"ok\\""]);` } },
    { quiz: [{ q: { en: 'What does `bind` give?', hi: '`bind` kya deta hai?' }, options: [{ en: 'The result of the function', hi: 'Function ka result' }, { en: 'A new function', hi: 'Naya function' }, { en: 'The object', hi: 'Object' }], answer: 1, why: { en: '`call` and `apply` call at once, `bind` prepares for later.', hi: '`call` aur `apply` turant bulate hain, `bind` baad ke liye tayyar karta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function f(a, b, c = 3) {}
console.log(f.name, f.length);`, out: true, answer: 'f 2', why: { en: '`length` counts the parameters before the first default.', hi: '`length` pehle default se pehle ke parameters ginta hai.' } }] },
  ],
};
