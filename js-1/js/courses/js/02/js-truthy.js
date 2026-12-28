export default {
  id: 'js-truthy',
  title: { en: 'Truthy and falsy: values as yes or no', hi: 'Truthy aur falsy: values haan ya na ki tarah' },
  blocks: [
    { en: `Wherever JavaScript needs a yes or no, you may write any value. It is converted. These few count as **no** (falsy):

\`false\`, \`0\`, \`-0\`, \`0n\`, \`''\` (empty text), \`null\`, \`undefined\`, \`NaN\`

**Everything else** counts as **yes** (truthy), also things that look empty: \`'0'\`, \`' '\` (a space), \`[]\` (an empty list), \`{}\` (an empty object).

\`Boolean(x)\` or \`!!x\` shows you which of the two a value is.`, hi: `Jahan bhi JavaScript ko haan ya na chahiye, wahan koi bhi value likh sakte ho. Wo badal di jaati hai. Sirf ye **na** (falsy) hain:

\`false\`, \`0\`, \`-0\`, \`0n\`, \`''\` (khaali text), \`null\`, \`undefined\`, \`NaN\`

**Baaki sab** **haan** (truthy) hai, khaali dikhne wali cheezein bhi: \`'0'\`, \`' '\` (space), \`[]\` (khaali list), \`{}\` (khaali object).

\`Boolean(x)\` ya \`!!x\` dikhata hai value kaunsi hai.` },
    { title: { en: 'Which one is a no?', hi: 'Na kaunsa hai?' }, code: `console.log(Boolean(0), Boolean(''), Boolean(null), Boolean(NaN));
console.log(Boolean('0'), Boolean(' '), Boolean([]), Boolean(-1));
console.log(!!'text', !!undefined);` },
    { exercise: { task: { en: `Write the function \`hasText\`. It says whether the text has at least one sign. Spaces alone do not count.

- \`hasText('hi')\` → \`true\`
- \`hasText('')\` → \`false\``, hi: `Function \`hasText\` likho. Kya text mein kam se kam ek sign hai? Sirf space nahi ginte.

- \`hasText('hi')\` → \`true\`
- \`hasText('')\` → \`false\`` }, starter: `function hasText(text) {
  
}`, solution: `function hasText(text) {
  return Boolean(text.trim());
}`, test: `return jsx({"f":"hasText","args":["'hi'","''","'   '"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isFalsy\`. It is true when the value counts as "no".

- \`isFalsy(0)\` → \`true\`
- \`isFalsy('0')\` → \`false\``, hi: `Function \`isFalsy\` likho. true jab value "na" ginti ho.

- \`isFalsy(0)\` → \`true\`
- \`isFalsy('0')\` → \`false\`` }, starter: `function isFalsy(value) {
  
}`, solution: `function isFalsy(value) {
  return !value;
}`, test: `return jsx({"f":"isFalsy","args":["0","'0'","''","null","5"]},["true","false","true","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`allFilled\`. It is true when all three form fields contain something.

- \`allFilled('a', 'b', 'c')\` → \`true\`
- \`allFilled('a', '', 'c')\` → \`false\``, hi: `Function \`allFilled\` likho. true jab teeno form fields mein kuch ho.

- \`allFilled('a', 'b', 'c')\` → \`true\`
- \`allFilled('a', '', 'c')\` → \`false\`` }, starter: `function allFilled(name, mail, city) {
  
}`, solution: `function allFilled(name, mail, city) {
  return Boolean(name && mail && city);
}`, test: `return jsx({"f":"allFilled","args":["'a', 'b', 'c'","'a', '', 'c'","'', '', ''"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`hasStock\`: says whether a number of pieces was given. Zero pieces is a valid answer, only \`undefined\` is not.

- \`hasStock(5)\` → \`true\`
- \`hasStock(0)\` → \`true\``, hi: `**Galti dhoondho.** \`hasStock\`: kya pieces ki ginti di gayi. Zero pieces bhi sahi jawab hai, sirf \`undefined\` nahi.

- \`hasStock(5)\` → \`true\`
- \`hasStock(0)\` → \`true\`` }, starter: `function hasStock(pieces) {
  return Boolean(pieces);
}`, solution: `function hasStock(pieces) {
  return pieces !== undefined;
}`, test: 'return jsx({"f":"hasStock","args":["5","0","undefined"]},["true","true","false"]);' } },
    { quiz: [{ q: { en: 'Which of these is truthy?', hi: 'Inme se truthy kaunsa?' }, options: ['`0`', `\`''\``, `\`'false'\``], answer: 2, why: { en: 'It is a text with five letters. A text is only falsy when it is empty.', hi: 'Ye paanch akshar ka text hai. Text sirf khaali hone par falsy.' } }, { q: { en: 'What is `!![]`?', hi: '`!![]` kya hai?' }, options: ['`true`', '`false`'], answer: 0, why: { en: 'An empty list is still a list. Ask `list.length === 0` if you want to know whether it is empty.', hi: 'Khaali list bhi list hai. Khaali hai ya nahi, `list.length === 0` se poocho.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(!0, !!'', !!'0', !null);`, out: true, answer: 'true false true true', why: { en: 'Each `!` turns the answer round.', hi: 'Har `!` jawab ulta karta hai.' } }] },
  ],
};
