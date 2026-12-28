export default {
  id: 'js-hoisting',
  title: { en: 'Hoisting: what is known before its line', hi: 'Hoisting: line se pehle kya pata hai' },
  blocks: [
    { en: `Before a block runs, JavaScript goes through it once and notes all names. That is called **hoisting**.

| Made with | Before its line |
|---|---|
| \`function f() {}\` | complete, can be called already |
| \`var x = 5\` | known, but \`undefined\` |
| \`let\` / \`const\` / \`class\` | known, but **locked**: ReferenceError. This time is called the "temporal dead zone" |

In practice: use \`const\` and \`let\`, make them before you use them, and you never have to think about it. Function declarations may stand at the end of the file, so that the important things come first.`, hi: `Block chalne se pehle JavaScript use ek baar dekhta hai aur saare naam note karta hai. Ise **hoisting** kehte hain.

| Kisse bana | Apni line se pehle |
|---|---|
| \`function f() {}\` | poora, bula sakte ho |
| \`var x = 5\` | pata hai, par \`undefined\` |
| \`let\` / \`const\` / \`class\` | pata hai, par **locked**: ReferenceError. Is samay ko "temporal dead zone" kehte hain |

Practice mein: \`const\` aur \`let\` lo, use se pehle banao, phir sochna nahi padta. Function declarations file ke ant mein ho sakte hain, taaki zaroori cheezein pehle aayein.` },
    { title: { en: 'Called before it is written', hi: 'Likhne se pehle bulaya' }, code: `console.log(hello());

function hello() {
  return 'I was known from the beginning';
}

console.log(old);
var old = 5;

try {
  console.log(fresh);
} catch (error) {
  console.log(error.name);
}
let fresh = 1;` },
    { exercise: { task: { en: 'The program calls `total` too early, because it is an arrow function in a `const`. Repair it **without** moving the first line: make it a function declaration.', hi: 'Program `total` ko bahut jaldi bulata hai, kyunki wo `const` wala arrow function hai. Pehli line hataye **bina** theek karo: function declaration banao.' }, starter: `console.log(total(4, 5));

const total = (a, b) => a + b;`, solution: `console.log(total(4, 5));

function total(a, b) {
  return a + b;
}`, test: 'return jsx({"do":[["out",""]],"src":[["/^\\\\s*console\\\\.log\\\\(total/","Leave the first line at the top","Pehli line upar hi rahe"]]},["\\"9\\""]);' } },
    { quiz: [{ q: { en: '`console.log(a); var a = 3;` prints …', hi: '`console.log(a); var a = 3;` kya print karega?' }, options: ['3', 'undefined', 'ReferenceError'], answer: 1, why: { en: '`var` is known from the start, but the value comes later. With `let` it would be a ReferenceError.', hi: '`var` shuru se pata hai, par value baad mein. `let` se ReferenceError hota.' } }, { q: { en: 'Which one can be called before its line?', hi: 'Apni line se pehle kise bula sakte ho?' }, options: ['`function a() {}`', '`const b = () => {}`', '`let c = function () {}`'], answer: 0, why: { en: 'Only declarations are hoisted completely.', hi: 'Sirf declarations poori hoist hoti hain.' } }] },
  ],
};
