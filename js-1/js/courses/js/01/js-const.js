export default {
  id: 'js-const',
  title: { en: 'const, let and the old var', hi: 'const, let aur purana var' },
  blocks: [
    { en: `There are three words that make a variable:

| Word | Meaning | Use it |
|---|---|---|
| \`const\` | The name always keeps this value. A second \`=\` is an error | **Normally** |
| \`let\` | The value may change later | When it really changes |
| \`var\` | The old way from before 2015, with strange rules | Only when you read old code |

Why \`const\` first? Whoever reads your code knows at once: this never changes, I need not look for it further down. And if you change it by mistake, the computer tells you.`, hi: `Variable banane ke teen shabd hain:

| Shabd | Matlab | Kab |
|---|---|---|
| \`const\` | Naam hamesha yahi value rakhega. Doosri baar \`=\` error hai | **Normally** |
| \`let\` | Value baad mein badal sakti hai | Jab sach mein badle |
| \`var\` | 2015 se pehle ka purana tareeka, ajeeb niyam | Sirf purana code padhte waqt |

Pehle \`const\` kyun? Jo tumhara code padhega use turant pata: ye kabhi nahi badlega, neeche dhoondhna nahi. Aur galti se badla toh computer bata dega.` },
    { title: { en: 'const protects a value', hi: 'const value ko bachata hai' }, code: `const tax = 18;
let bill = 500;

bill = bill + (bill * tax) / 100;
console.log(bill);

tax = 5; // TypeError: Assignment to constant variable` },
    { how: { en: '`bill` was made with `let`, so it may change. `tax` was made with `const`: the last line is refused.', hi: '`bill` `let` se bana, isliye badal sakta hai. `tax` `const` se bana: aakhri line mana hai.' } },
    { warn: { en: '`const` protects the **name**, not the inside of a list or an object. `const list = [1, 2]; list.push(3);` is allowed, because the name still belongs to the same list.', hi: '`const` **naam** ko bachata hai, list ya object ke andar ko nahi. `const list = [1, 2]; list.push(3);` chalta hai, kyunki naam ab bhi usi list ka hai.' } },
    { exercise: { task: { en: 'Choose the right word for each: `days` in a week (always 7) and `visitors` (starts at 0 and changes). Then set `visitors` to `1`.', hi: 'Har ek ke liye sahi shabd chuno: hafte ke `days` (hamesha 7) aur `visitors` (0 se shuru, badalta hai). Phir `visitors` ko `1` karo.' }, starter: '', solution: `const days = 7;
let visitors = 0;
visitors = 1;`, test: 'return jsx({"do":[["x","days"],["x","visitors"]],"src":[["/const\\\\s+days/","days never changes: use const","days kabhi nahi badalta: const lagao"],["/let\\\\s+visitors/","visitors changes: use let","visitors badalta hai: let lagao"]]},["7","1"]);' } },
    { exercise: { task: { en: `This program stops with "Assignment to constant variable". Change one word so that \`Level 2\` appears.

Output:

\`\`\`
Level 2
\`\`\``, hi: `Ye program "Assignment to constant variable" par rukta hai. Ek shabd badlo taaki \`Level 2\` aaye.

Output:

\`\`\`
Level 2
\`\`\`` }, starter: `const level = 1;
level = 2;
console.log('Level', level);`, solution: `let level = 1;
level = 2;
console.log('Level', level);`, expect: 'Level 2' } },
    { exercise: { task: { en: 'This is old code with `var`. Write it in the modern way: `const` where nothing changes, `let` where it changes.', hi: 'Ye `var` wala purana code hai. Naye tareeke se likho: jahan kuch nahi badalta wahan `const`, jahan badalta hai wahan `let`.' }, starter: `var shop = 'Ganga Books';
var stock = 40;
stock = stock - 1;`, solution: `const shop = 'Ganga Books';
let stock = 40;
stock = stock - 1;`, test: 'return jsx({"do":[["x","shop"],["x","stock"]],"src":[["!/\\\\bvar\\\\b/","There is still a var in the code","Code mein abhi bhi var hai"],["/const\\\\s+shop/","shop never changes: use const","shop kabhi nahi badalta: const lagao"],["/let\\\\s+stock/","stock changes: use let","stock badalta hai: let lagao"]]},["\\"Ganga Books\\"","39"]);' } },
    { quiz: [{ q: { en: 'You write `const pi = 3.14;` and later `pi = 3;`. What happens?', hi: 'Tum `const pi = 3.14;` likhte ho aur baad mein `pi = 3;`. Kya hoga?' }, options: [{ en: '`pi` becomes 3', hi: '`pi` 3 ho jaata hai' }, { en: 'Nothing, the line is jumped over', hi: 'Kuch nahi, line chhod di jaati hai' }, { en: 'A TypeError, and the program stops', hi: 'TypeError, aur program ruk jaata hai' }], answer: 2, why: { en: '`const` refuses every second `=`.', hi: '`const` doosri baar `=` ko mana karta hai.' } }, { q: { en: 'Which word should you use most of the time?', hi: 'Zyada time kaunsa shabd use karna chahiye?' }, options: ['`const`', '`let`', '`var`'], answer: 0, why: { en: 'Start with `const`. When the computer complains because the value really has to change, make it `let`.', hi: '`const` se shuru karo. Jab computer shikayat kare kyunki value sach mein badalni hai, tab `let`.' } }] },
    { en: '`let` and `const` live only inside of the block `{ … }` in which they were made. `var` ignores blocks. That is the most important of its strange rules.', hi: '`let` aur `const` sirf us block `{ … }` ke andar jeete hain jahan bane. `var` blocks ko nahi maanta. Uske ajeeb niyamon mein ye sabse zaroori hai.' },
    { title: { en: 'A block is a room of its own', hi: 'Block apna alag kamra hai' }, code: `const name = 'outside';
{
  const name = 'inside';
  var old = 'var walks through walls';
  console.log(name);
}
console.log(name);
console.log(old);` },
    { how: { en: 'The two `name` variables have nothing to do with each other: one belongs to the room inside of `{ }`, the other to the house. `old` was made with `var` and can be seen outside.', hi: 'Dono `name` variables ka aapas mein koi lena-dena nahi: ek `{ }` ke andar ke kamre ka, doosra ghar ka. `old` `var` se bana, bahar bhi dikhta hai.' } },
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let x = 1;
{
  let x = 2;
  x = x + 1;
}
console.log(x);`, out: true, answer: '1', why: { en: 'Inside of the braces there is a new `x`. The outer one never changed.', hi: 'Braces ke andar naya `x` hai. Bahar wala kabhi nahi badla.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let x = 1;
{
  x = x + 5;
}
console.log(x);`, out: true, answer: '6', why: { en: 'There is no second `let`, so the inner line changes the outer `x`.', hi: 'Doosra `let` nahi hai, isliye andar ki line bahar wala `x` badalti hai.' } }] },
  ],
};
