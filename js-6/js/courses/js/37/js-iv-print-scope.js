export default {
  id: 'js-iv-print-scope',
  title: { en: 'What does it print? Scope, closures, this', hi: 'Kya print hoga? Scope, closures, this' },
  blocks: [
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(x);
var x = 5;`, out: true, answer: 'undefined', why: { en: '`var` is hoisted with `undefined`, the assignment stays where it is.', hi: '`var` `undefined` ke saath upar jaata hai, assignment wahin.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(f());
function f() {
  return 'early';
}`, out: true, answer: 'early', why: { en: 'The whole function is hoisted.', hi: 'Poora function upar jaata hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `var x = 1;
function f() {
  console.log(x);
  var x = 2;
}
f();`, out: true, answer: 'undefined', why: { en: 'The inner `var x` counts for the whole function, but has no value yet.', hi: 'Andar ka `var x` poore function mein ginta hai, par abhi value nahi.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let x = 1;
{
  let x = 2;
}
console.log(x);`, out: true, answer: '1', why: { en: 'The inner `let` shadows only inside the block.', hi: 'Andar ka `let` sirf block mein chhupata hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function make() {
  let n = 0;
  return () => ++n;
}
const a = make();
const b = make();
a();
a();
console.log(a(), b());`, out: true, answer: '3 1', why: { en: 'Each call of `make` has its own `n`.', hi: '`make` ke har call ka apna `n`.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `'use strict';
const user = {
  name: 'Mia',
  hi() {
    return this?.name;
  },
};
const { hi } = user;
console.log(user.hi(), hi());`, out: true, answer: 'Mia undefined', why: { en: 'A method taken out of its object loses `this`; `?.` prevents the crash.', hi: 'Object se nikala method `this` kho deta hai; `?.` crash rokta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const o = {
  n: 1,
  a: () => typeof this?.n,
  b() {
    return typeof this.n;
  },
};
console.log(o.a(), o.b());`, out: true, answer: 'undefined number', why: { en: 'Arrow functions take `this` from outside, not from the object.', hi: 'Arrow functions `this` bahar se lete hain, object se nahi.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function f() {
  return;
  {
    ok: true;
  }
}
console.log(f());`, out: true, answer: 'undefined', why: { en: '`return` alone in its line ends the function (JavaScript puts the semicolon there by itself, even if you forget it); the block below is never reached.', hi: 'Akeli line ka `return` function khatam karta hai (semicolon JavaScript khud lagata hai, bhoolo tab bhi); neeche ka block kabhi nahi chalta.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function change(o, n) {
  o.a = 2;
  n = 2;
}
const o = { a: 1 };
let n = 1;
change(o, n);
console.log(o.a, n);`, out: true, answer: '2 1', why: { en: 'Parameters are copies; but a copy of an address leads to the same object.', hi: 'Parameters copies hain; par address ki copy usi object tak jaati hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let x = 1;
const show = () => x;
x = 2;
console.log(show());`, out: true, answer: '2', why: { en: 'The inner function sees the variable, not its old value.', hi: 'Andar ka function variable dekhta hai, purani value nahi.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(typeof nothingHere);', out: true, answer: 'undefined', why: { en: '`typeof` of an unknown name is no error; a `let` before its line would be one.', hi: 'Anjaan naam ka `typeof` error nahi; `let` apni line se pehle error hota.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function add(x, list = []) {
  list.push(x);
  return list.length;
}
add(1);
console.log(add(2));`, out: true, answer: '1', why: { en: 'The default value is calculated anew with every call.', hi: 'Default value har call par nayi banti hai.' } }] },
  ],
};
