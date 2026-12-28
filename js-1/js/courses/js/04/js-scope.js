export default {
  id: 'js-scope',
  title: { en: 'Scope: where a name is known', hi: 'Scope: naam kahan tak pata hai' },
  blocks: [
    { en: `Every name lives in a **scope**, a room. Inside you can see out through the window: a function sees all names around it. Outside nobody can look in.

JavaScript searches a name from inside to outside: first in this block, then in the block around it, then in the function, and at last in the **global** scope. The first hit counts. If an inner name is the same as an outer one, it covers it (**shadowing**).

Rules for good code:

- Make names as far inside as possible.
- Avoid global variables: everybody can change them, and nobody knows who did.
- Forgetting \`const\`/\`let\` makes a global variable by accident. With \`'use strict'\` (and in modules always) that is an error instead.`, hi: `Har naam ek **scope** mein rehta hai, ek kamra. Andar se khidki se bahar dikhta hai: function apne aas-paas ke saare naam dekhta hai. Bahar se koi andar nahi dekh sakta.

JavaScript naam ko andar se bahar dhoondhta hai: pehle isi block mein, phir bahar wale block mein, phir function, aakhir mein **global**. Pehla milne wala ginta hai. Andar ka naam bahar wale jaisa ho toh use dhak leta hai (**shadowing**).

Achhe code ke niyam:

- Naam jitna andar ho sake utna andar banao.
- Global variables se bacho: koi bhi badal sakta hai, aur pata nahi kisne badla.
- \`const\`/\`let\` bhoolne se galti se global variable ban jaata hai. \`'use strict'\` mein (aur modules mein hamesha) ye error hai.` },
    { title: { en: 'Three rooms', hi: 'Teen kamre' }, code: `const place = 'house';

function kitchen() {
  const place = 'kitchen';
  if (true) {
    const place = 'cupboard';
    console.log(place);
  }
  console.log(place);
}
kitchen();
console.log(place);

function visitor() {
  console.log('I see the', place);  // looks out of the window
}
visitor();` },
    { exercise: { task: { en: `**Find the mistake.** \`counterText\`: gives \`'3 of 10'\` for 3.

- \`counterText(3)\` → \`"3 of 10"\`
- \`counterText(10)\` → \`"10 of 10"\``, hi: `**Galti dhoondho.** \`counterText\`: 3 ke liye \`'3 of 10'\` de.

- \`counterText(3)\` → \`"3 of 10"\`
- \`counterText(10)\` → \`"10 of 10"\`` }, starter: `function counterText(n) {
  let text;
  if (n > 0) {
    let text = \`\${n} of 10\`;
  } else {
    text = 'none';
  }
  return text;
}`, solution: `function counterText(n) {
  let text;
  if (n > 0) {
    text = \`\${n} of 10\`;
  } else {
    text = 'none';
  }
  return text;
}`, test: 'return jsx({"f":"counterText","args":["3","10"]},["\\"3 of 10\\"","\\"10 of 10\\""]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`sumOfSquares\`: adds the squares of a list.

- \`sumOfSquares([1, 2, 3])\` → \`14\`
- \`sumOfSquares([4])\` → \`16\``, hi: `**Galti dhoondho.** \`sumOfSquares\`: list ke squares jode.

- \`sumOfSquares([1, 2, 3])\` → \`14\`
- \`sumOfSquares([4])\` → \`16\`` }, starter: `function sumOfSquares(list) {
  let sum = 0;
  for (const n of list) {
    let sum = 0;
    sum += n * n;
  }
  return sum;
}`, solution: `function sumOfSquares(list) {
  let sum = 0;
  for (const n of list) {
    sum += n * n;
  }
  return sum;
}`, test: 'return jsx({"f":"sumOfSquares","args":["[1, 2, 3]","[4]"]},["14","16"]);' } },
    { quiz: [{ q: { en: 'What is printed?', hi: 'Kya print hoga?' }, options: ['1', '2', 'undefined'], answer: 1, code: `let x = 1;
function f() { x = 2; }
f();
console.log(x);`, why: { en: 'There is no `let` inside of the function, so it changes the outer x.', hi: 'Function ke andar `let` nahi hai, isliye bahar wala x badla.' } }, { q: { en: 'What happens when a name is found nowhere?', hi: 'Naam kahin na mile toh?' }, options: [{ en: 'It is undefined', hi: 'undefined hota hai' }, 'ReferenceError', { en: 'An empty text', hi: 'Khaali text' }], answer: 1, why: { en: 'A **variable** without a value is undefined. A name that does not exist is an error.', hi: 'Bina value ka **variable** undefined hota hai. Jo naam hai hi nahi wo error.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const n = 5;
function show(n) {
  n = n + 1;
  return n;
}
console.log(show(10), n);`, out: true, answer: '11 5', why: { en: 'The parameter covers the outer name.', hi: 'Parameter bahar wale naam ko dhakta hai.' } }] },
  ],
};
