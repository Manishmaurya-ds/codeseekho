export default {
  id: 'js-start-test',
  title: { en: 'Small test: the first steps', hi: 'Chhota test: pehle kadam' },
  blocks: [
    { en: 'Ten tasks from everything so far. Try each one without looking back first. If you get stuck, open the lesson again: that is not cheating, that is learning.', hi: 'Ab tak ke sab mein se das tasks. Pehle bina peeche dekhe try karo. Atak jao toh lesson phir kholo: ye cheating nahi, seekhna hai.' },
    { exercise: { task: { en: `Print \`JavaScript\` and on the next line the result of \`365 * 24\`.

Output:

\`\`\`
JavaScript
8760
\`\`\``, hi: `\`JavaScript\` print karo aur agli line mein \`365 * 24\` ka result.

Output:

\`\`\`
JavaScript
8760
\`\`\`` }, starter: '', solution: `console.log('JavaScript');
console.log(365 * 24);`, expect: `JavaScript
8760` } },
    { exercise: { task: { en: `Make a constant \`movie\` with \`Lagaan\` and a constant \`minutes\` with \`224\`. Print \`Lagaan runs 224 minutes\`.

Output:

\`\`\`
Lagaan runs 224 minutes
\`\`\``, hi: `Constant \`movie\` mein \`Lagaan\` aur constant \`minutes\` mein \`224\`. \`Lagaan runs 224 minutes\` print karo.

Output:

\`\`\`
Lagaan runs 224 minutes
\`\`\`` }, starter: '', solution: `const movie = 'Lagaan';
const minutes = 224;
console.log(\`\${movie} runs \${minutes} minutes\`);`, expect: 'Lagaan runs 224 minutes' } },
    { exercise: { task: { en: `A cricket team has 187 runs and gets 6 more. Change the variable and print \`Runs: 193\`.

Output:

\`\`\`
Runs: 193
\`\`\``, hi: `Cricket team ke 187 runs hain aur 6 aur milte hain. Variable badlo aur \`Runs: 193\` print karo.

Output:

\`\`\`
Runs: 193
\`\`\`` }, starter: 'let runs = 187;', solution: `let runs = 187;
runs = runs + 6;
console.log(\`Runs: \${runs}\`);`, expect: 'Runs: 193' } },
    { exercise: { task: { en: `Repair all three mistakes. The output should be \`Rahul has 3 bags\`.

Output:

\`\`\`
Rahul has 3 bags
\`\`\``, hi: `Teeno galtiyan theek karo. Output \`Rahul has 3 bags\` ho.

Output:

\`\`\`
Rahul has 3 bags
\`\`\`` }, starter: `const name = Rahul;
cons bags = 3;
console.log('\${name} has \${bags} bags');`, solution: `const name = 'Rahul';
const bags = 3;
console.log(\`\${name} has \${bags} bags\`);`, expect: 'Rahul has 3 bags' } },
    { exercise: { task: { en: 'Make a constant `perPerson`: the bill of `1840` divided by `8` friends (the sign is `/`).', hi: 'Constant `perPerson` banao: `1840` ka bill `8` doston mein baanta (sign `/`).' }, starter: '', solution: 'const perPerson = 1840 / 8;', test: 'return jsx({"do":[["x","perPerson"]]},["230"]);' } },
    { exercise: { task: { en: `Swap the two seats with a helper variable and print \`A: Tara, B: Dev\`.

Output:

\`\`\`
A: Tara, B: Dev
\`\`\``, hi: `Helper variable se dono seats badlo aur \`A: Tara, B: Dev\` print karo.

Output:

\`\`\`
A: Tara, B: Dev
\`\`\`` }, starter: `let seatA = 'Dev';
let seatB = 'Tara';`, solution: `let seatA = 'Dev';
let seatB = 'Tara';
const helper = seatA;
seatA = seatB;
seatB = helper;
console.log(\`A: \${seatA}, B: \${seatB}\`);`, expect: 'A: Tara, B: Dev' } },
    { exercise: { task: { en: `Print the sentence with the word in quotes: \`She said "yes".\` (Use other quotes outside.)

Output:

\`\`\`
She said "yes".
\`\`\``, hi: `Quotes wala shabd ke saath vaakya print karo: \`She said "yes".\` (Bahar doosre quotes lagao.)

Output:

\`\`\`
She said "yes".
\`\`\`` }, starter: '', solution: `console.log('She said "yes".');`, expect: 'She said "yes".' } },
    { exercise: { task: { en: `A visitor typed \`'8'\` and \`'9'\`. Print their sum as a number: \`17\`.

Output:

\`\`\`
17
\`\`\``, hi: `Visitor ne \`'8'\` aur \`'9'\` likha. Unka jod number ki tarah print karo: \`17\`.

Output:

\`\`\`
17
\`\`\`` }, starter: `const a = '8';
const b = '9';`, solution: `const a = '8';
const b = '9';
console.log(Number(a) + Number(b));`, expect: '17' } },
    { exercise: { task: { en: `Print a small bill in **one** \`console.log\` with a template string over three lines: \`Tea 2 x 15\`, \`Toast 1 x 40\`, \`Total 70\`. Calculate the total.

Output:

\`\`\`
Tea 2 x 15
Toast 1 x 40
Total 70
\`\`\``, hi: `**Ek** \`console.log\` mein teen lines ke template string se chhota bill: \`Tea 2 x 15\`, \`Toast 1 x 40\`, \`Total 70\`. Total calculate karo.

Output:

\`\`\`
Tea 2 x 15
Toast 1 x 40
Total 70
\`\`\`` }, starter: '', solution: `console.log(\`Tea 2 x 15
Toast 1 x 40
Total \${2 * 15 + 40}\`);`, expect: `Tea 2 x 15
Toast 1 x 40
Total 70` } },
    { exercise: { task: { en: 'Write `Blue Lotus Cafe` into `#shop` and `Open` into `#status`.', hi: '`#shop` mein `Blue Lotus Cafe` aur `#status` mein `Open` likho.' }, html: `<h2 id="shop">Shop</h2>
<p id="status">?</p>`, starter: '', solution: `document.querySelector('#shop').textContent = 'Blue Lotus Cafe';
document.querySelector('#status').textContent = 'Open';`, test: 'return jsx({"do":[["see","#shop"],["see","#status"]]},["\\"Blue Lotus Cafe\\"","\\"Open\\""]);' } },
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let price = 10;
let total = price * 2;
price = 50;
console.log(price, total);`, out: true, answer: '50 20', why: { en: '`total` was calculated before the price changed.', hi: '`total` price badalne se pehle calculate hua.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(2 + 2 + '2' + 2);`, out: true, answer: '422', why: { en: 'Text and numbers from left to right.', hi: 'Text aur numbers left se right.' } }] },
  ],
};
