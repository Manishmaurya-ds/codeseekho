export default {
  id: 'js-kinds-first',
  title: { en: 'The first kinds of values: text, numbers, yes/no', hi: 'Pehli values: text, number, haan/na' },
  blocks: [
    { en: `Every value has a **type**. You need three to begin with:

| Type | Examples | For |
|---|---|---|
| **string** | \`'Asha'\`, \`"Hi"\`, \`\` \`Hello\` \`\` | text |
| **number** | \`5\`, \`-3\`, \`2.75\` | counting and calculating |
| **boolean** | \`true\`, \`false\` | yes or no |

\`typeof\` tells you the type of a value. This matters, because \`+\` does different things: numbers are **added**, texts are **joined**.`, hi: `Har value ka ek **type** hota hai. Shuru mein teen chahiye:

| Type | Example | Kis liye |
|---|---|---|
| **string** | \`'Asha'\`, \`"Hi"\`, \`\` \`Hello\` \`\` | text |
| **number** | \`5\`, \`-3\`, \`2.75\` | ginti aur hisaab |
| **boolean** | \`true\`, \`false\` | haan ya na |

\`typeof\` value ka type batata hai. Ye zaroori hai, kyunki \`+\` alag kaam karta hai: numbers **jodte** hain, texts **chipakte** hain.` },
    { title: { en: 'The same sign, two jobs', hi: 'Same sign, do kaam' }, code: `console.log(5 + 5);
console.log('5' + '5');
console.log('Total: ' + 5 + 5);
console.log('Total: ' + (5 + 5));
console.log(typeof 5, typeof '5', typeof true);` },
    { how: { en: `- Line 2: two texts are joined, like two pieces of paper: \`55\`.
- Line 3 goes from left to right: text + 5 is text (\`Total: 5\`), and then + 5 is joined again: \`Total: 55\`.
- Line 4: brackets first, so the numbers are added before they meet the text.`, hi: `- Line 2: do texts chipakte hain, jaise do kaagaz: \`55\`.
- Line 3 left se right: text + 5 text hai (\`Total: 5\`), phir + 5 bhi chipka: \`Total: 55\`.
- Line 4: pehle bracket, isliye text se milne se pehle numbers jud gaye.` } },
    { exercise: { task: { en: `Print the type of \`'2026'\` and the type of \`2026\` in one line.

Output:

\`\`\`
string number
\`\`\``, hi: `\`'2026'\` ka type aur \`2026\` ka type ek line mein print karo.

Output:

\`\`\`
string number
\`\`\`` }, starter: '', solution: `console.log(typeof '2026', typeof 2026);`, expect: 'string number' } },
    { exercise: { task: { en: `The output should be \`Sum: 30\`, but it is \`Sum: 1020\`. Repair it with brackets.

Output:

\`\`\`
Sum: 30
\`\`\``, hi: `Output \`Sum: 30\` hona chahiye, par \`Sum: 1020\` aata hai. Bracket se theek karo.

Output:

\`\`\`
Sum: 30
\`\`\`` }, starter: `console.log('Sum: ' + 10 + 20);`, solution: `console.log('Sum: ' + (10 + 20));`, expect: 'Sum: 30' } },
    { exercise: { task: { en: 'Make three variables: `name` with the text `Imran`, `age` with the number `21`, `isStudent` with the value yes.', hi: 'Teen variables banao: `name` mein text `Imran`, `age` mein number `21`, `isStudent` mein haan wali value.' }, starter: '', solution: `const name = 'Imran';
const age = 21;
const isStudent = true;`, test: `return jsx({"do":[["x","typeof name + ' ' + name"],["x","age"],["x","isStudent"]]},["\\"string Imran\\"","21","true"]);` } },
    { exercise: { task: { en: `Join \`first\` and \`last\` with a space between them and print the full name.

Output:

\`\`\`
Meera Nair
\`\`\``, hi: `\`first\` aur \`last\` ko beech mein space ke saath jodo aur poora naam print karo.

Output:

\`\`\`
Meera Nair
\`\`\`` }, starter: `const first = 'Meera';
const last = 'Nair';`, solution: `const first = 'Meera';
const last = 'Nair';
console.log(first + ' ' + last);`, expect: 'Meera Nair' } },
    { quiz: [{ q: { en: `What is \`'3' + 4\`?`, hi: `\`'3' + 4\` kya hai?` }, options: ['7', `\`'34'\``, { en: 'An error', hi: 'Error' }], answer: 1, why: { en: 'One side is text, so the other side becomes text too, and they are joined.', hi: 'Ek taraf text hai, toh doosra bhi text ban jaata hai, aur dono chipak jaate hain.' } }, { q: { en: 'Which one is a boolean?', hi: 'Boolean kaunsa hai?' }, options: [`\`'true'\``, '`false`', '`0`'], answer: 1, why: { en: `\`'true'\` in quotes is only a text with four letters.`, hi: `Quotes mein \`'true'\` sirf chaar akshar ka text hai.` } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log('A' + 1 + 2);`, out: true, answer: 'A12', why: { en: 'Text + number is text. After that everything is joined.', hi: 'Text + number text hai. Uske baad sab chipakta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(1 + 2 + 'A');`, out: true, answer: '3A', why: { en: 'From left to right: first 1 + 2 = 3, then the text comes.', hi: 'Left se right: pehle 1 + 2 = 3, phir text aata hai.' } }] },
  ],
};
