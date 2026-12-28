export default {
  id: 'js-variables-let',
  title: { en: 'Variables: a name for a value', hi: 'Variables: value ka naam' },
  blocks: [
    { en: `A **variable** is a name for a value, so that you can use it again later. Think of a box with a label: the label is the name, inside lies the value.

\`let price = 60;\` does three things: it makes the box, writes \`price\` on it, and puts \`60\` in. The \`=\` does **not** mean "is equal" as in maths. It means: **put the value from the right side into the name on the left side**.

Later you use the name, without quotes and without \`let\`.`, hi: `**Variable** value ka naam hai, taaki baad mein phir use kar sako. Label wala dabba socho: label naam hai, andar value.

\`let price = 60;\` teen kaam karta hai: dabba banata hai, us par \`price\` likhta hai, andar \`60\` rakhta hai. \`=\` ka matlab maths wala "barabar" **nahi** hai. Matlab: **right side ki value left side ke naam mein daalo**.

Baad mein naam use karo, bina quotes aur bina \`let\`.` },
    { title: { en: 'Make it once, use it often', hi: 'Ek baar banao, baar-baar use karo' }, code: `let price = 60;
let count = 3;
let total = price * count;

console.log('Total:', total);

price = 75;                    // a new value, no let any more
console.log('New price:', price);
console.log('Total:', total);  // still the old total!` },
    { how: { en: `- \`price * count\` is calculated **at that moment**, and the result \`180\` goes into \`total\`.
- \`price = 75\` puts a new value into the same box. The old one is gone.
- \`total\` does not change by itself. It holds \`180\` until somebody writes a new value into it. That surprises many beginners.`, hi: `- \`price * count\` ka hisaab **usi waqt** hota hai, aur result \`180\` \`total\` mein jaata hai.
- \`price = 75\` usi dabbe mein nayi value daalta hai. Purani gayi.
- \`total\` apne aap nahi badalta. Jab tak koi nayi value na daale, \`180\` rehta hai. Bahut beginners yahan chaunkte hain.` } },
    { exercise: { task: { en: 'Make a variable `city` with the text `Varanasi` and a variable `year` with the number `2026`.', hi: '`city` variable banao jisme text `Varanasi` ho, aur `year` variable jisme number `2026`.' }, starter: '', solution: `let city = 'Varanasi';
let year = 2026;`, test: 'return jsx({"do":[["x","city"],["x","year"]]},["\\"Varanasi\\"","2026"]);' } },
    { exercise: { task: { en: `There are two variables. Make a third one, \`area\`, from them (width times height) and print it.

Output:

\`\`\`
84
\`\`\``, hi: `Do variables hain. Unse teesra \`area\` banao (width guna height) aur print karo.

Output:

\`\`\`
84
\`\`\`` }, starter: `let width = 12;
let height = 7;`, solution: `let width = 12;
let height = 7;
let area = width * height;
console.log(area);`, expect: '84' } },
    { exercise: { task: { en: `\`score\` starts at \`10\`. Put \`25\` into it (without a second \`let\`) and print it.

Output:

\`\`\`
25
\`\`\``, hi: `\`score\` \`10\` se shuru hai. Usme \`25\` daalo (doosra \`let\` nahi) aur print karo.

Output:

\`\`\`
25
\`\`\`` }, starter: 'let score = 10;', solution: `let score = 10;
score = 25;
console.log(score);`, expect: '25' } },
    { exercise: { task: { en: `Add \`50\` to the balance: the new value is the old value plus 50. Then print it.

Output:

\`\`\`
350
\`\`\``, hi: `Balance mein \`50\` jodo: nayi value = purani value plus 50. Phir print karo.

Output:

\`\`\`
350
\`\`\`` }, starter: 'let balance = 300;', solution: `let balance = 300;
balance = balance + 50;
console.log(balance);`, expect: '350' } },
    { exercise: { task: { en: `The total is calculated too early, so the output is wrong. Move the line so that \`Total: 360\` appears.

Output:

\`\`\`
Total: 360
\`\`\``, hi: `Total bahut jaldi calculate ho raha hai, isliye output galat hai. Line khiskao taaki \`Total: 360\` aaye.

Output:

\`\`\`
Total: 360
\`\`\`` }, starter: `let price = 60;
let total = price * 4;
price = 90;
console.log('Total:', total);`, solution: `let price = 60;
price = 90;
let total = price * 4;
console.log('Total:', total);`, expect: 'Total: 360' } },
    { exercise: { task: { en: `Swap the values of \`a\` and \`b\`. At the end \`a\` should be \`'tea'\` and \`b\` should be \`'coffee'\`. Use a third variable \`keep\` for a moment; do not write the words again.`, hi: `\`a\` aur \`b\` ki values badlo. Ant mein \`a\` \`'tea'\` ho aur \`b\` \`'coffee'\`. Thodi der ke liye teesra variable \`keep\` lo; shabd dobara mat likho.` }, starter: `let a = 'coffee';
let b = 'tea';`, solution: `let a = 'coffee';
let b = 'tea';
let keep = a;
a = b;
b = keep;`, hint: { en: 'First save `a` in `keep`. Then `a` may be overwritten.', hi: 'Pehle `a` ko `keep` mein bachao. Phir `a` ko badal sakte ho.' }, test: 'return jsx({"do":[["x","a"],["x","b"]],"src":[["/keep/","Use a third variable with the name keep","Teesra variable keep naam se banao"]]},["\\"tea\\"","\\"coffee\\""]);' } },
    { quiz: [{ q: { en: 'What is in `x` at the end?', hi: 'Ant mein `x` mein kya hai?' }, options: ['5', '8', '13'], answer: 1, code: `let x = 5;
let y = x;
x = 8;`, why: { en: '`x` got the new value 8. `y` got a copy of the 5 before that and stays 5.', hi: '`x` ko nayi value 8 mili. `y` ne usse pehle 5 ki copy li, wo 5 hi rahega.' } }, { q: { en: 'How do you read `count = count + 1;`?', hi: '`count = count + 1;` ko kaise padhoge?' }, options: [{ en: 'It is wrong, nothing is equal to itself plus one', hi: 'Galat hai, koi cheez khud plus ek ke barabar nahi' }, { en: 'Take the old value, add 1, put the result back into `count`', hi: 'Purani value lo, 1 jodo, result wapas `count` mein daalo' }, { en: '`count` becomes 1', hi: '`count` 1 ho jaata hai' }], answer: 1, why: { en: 'The right side is calculated first. Then the result goes into the name on the left.', hi: 'Pehle right side ka hisaab. Phir result left ke naam mein.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let a = 10;
let b = a;
a = a + 5;
console.log(a, b);`, out: true, answer: '15 10', why: { en: '`b` got a copy of the value that `a` had at that moment.', hi: '`b` ko us waqt ki `a` ki value ki copy mili.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let n = 2;
n = n * 3;
n = n - 1;
n = n * n;
console.log(n);`, out: true, answer: '25', why: { en: 'Every line works with the newest value of `n`.', hi: 'Har line `n` ki sabse nayi value se kaam karti hai.' } }] },
  ],
};
