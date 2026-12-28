export default {
  id: 'js-talk',
  title: { en: 'alert, prompt, confirm: talk to the visitor', hi: 'alert, prompt, confirm: visitor se baat' },
  blocks: [
    { en: `Three simple boxes are built into every browser. The page **waits** until the visitor answers.

| Call | Shows | Gives back |
|---|---|---|
| \`alert('Saved')\` | a message with OK | nothing |
| \`prompt('Your name?')\` | a question with a text field | the text, or \`null\` after Cancel |
| \`confirm('Delete?')\` | a question with OK and Cancel | \`true\` or \`false\` |

Real websites build prettier boxes with HTML (you will do this later). For the first programs these three are perfect.

What comes out of \`prompt\` is **always text**, even if somebody types \`5\`. If you want to calculate with it, turn it into a number: \`Number(answer)\`.`, hi: `Teen simple boxes har browser mein bane-banaye hain. Page tab tak **rukta** hai jab tak visitor jawab na de.

| Call | Dikhata hai | Wapas deta hai |
|---|---|---|
| \`alert('Saved')\` | OK wala message | kuch nahi |
| \`prompt('Your name?')\` | text field wala sawaal | text, ya Cancel par \`null\` |
| \`confirm('Delete?')\` | OK aur Cancel wala sawaal | \`true\` ya \`false\` |

Asli websites HTML se sundar boxes banati hain (tum bhi baad mein banaoge). Pehle programs ke liye ye teen perfect hain.

\`prompt\` se jo aata hai wo **hamesha text** hai, chahe koi \`5\` likhe. Hisaab karna ho toh number banao: \`Number(answer)\`.` },
    { title: { en: 'A small talk', hi: 'Chhoti baat-cheet' }, code: `const name = prompt('What is your name?', 'Asha');
const age = Number(prompt('How old are you?', '20'));

console.log(\`Hello \${name}. In ten years you will be \${age + 10}.\`);` },
    { how: { en: 'The second text in `prompt` stands in the field already. Without `Number( … )` the last line would say `2010` instead of `30`: text and number would be joined.', hi: '`prompt` ka doosra text field mein pehle se hota hai. `Number( … )` ke bina aakhri line `30` ki jagah `2010` kehti: text aur number chipak jaate.' } },
    { exercise: { task: { en: 'Here the answers of the visitor are given already. Turn both texts into numbers and put their sum into `sum`.', hi: 'Yahan visitor ke jawab pehle se diye hain. Dono texts ko number banao aur unka jod `sum` mein daalo.' }, starter: `const answer1 = '14';
const answer2 = '28';
const sum = answer1 + answer2;`, solution: `const answer1 = '14';
const answer2 = '28';
const sum = Number(answer1) + Number(answer2);`, test: 'return jsx({"do":[["x","sum"]]},["42"]);' } },
    { exercise: { task: { en: `A visitor typed the length and the width of a field. Print \`Area: 600\` (a number calculation, \`*\`).

Output:

\`\`\`
Area: 600
\`\`\``, hi: `Visitor ne khet ki lambai aur chaudai likhi. \`Area: 600\` print karo (number ka hisaab, \`*\`).

Output:

\`\`\`
Area: 600
\`\`\`` }, starter: `const length = '30'; // typed by the visitor
const width = '20';`, solution: `const length = '30'; // typed by the visitor
const width = '20';
console.log(\`Area: \${Number(length) * Number(width)}\`);`, expect: 'Area: 600' } },
    { quiz: [{ q: { en: `What does \`prompt('Number?')\` give back when somebody types 7?`, hi: `Koi 7 likhe toh \`prompt('Number?')\` kya wapas deta hai?` }, options: [{ en: 'The number 7', hi: 'Number 7' }, { en: `The text \`'7'\``, hi: `Text \`'7'\`` }, '`true`'], answer: 1, why: { en: `Everything typed is text at first. \`Number('7')\` makes a number of it.`, hi: `Likhi hui har cheez pehle text hai. \`Number('7')\` use number banata hai.` } }, { q: { en: 'Which one gives back `true` or `false`?', hi: '`true` ya `false` kaun wapas deta hai?' }, options: ['`alert`', '`prompt`', '`confirm`'], answer: 2, why: { en: 'OK is `true`, Cancel is `false`.', hi: 'OK `true`, Cancel `false`.' } }] },
  ],
};
