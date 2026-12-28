export default {
  id: 'js-coercion',
  title: { en: 'When JavaScript converts by itself', hi: 'Jab JavaScript khud badalta hai' },
  blocks: [
    { en: `If the types do not fit together, JavaScript does not stop. It converts, silently. Three rules explain almost everything:

1. **\`+\` with a text**: the other side becomes text. \`1 + '2'\` is \`'12'\`.
2. **\`-\` \`*\` \`/\` \`%\` \`**\`**: both sides become numbers. \`'6' * '7'\` is \`42\`, \`'6' - 1\` is \`5\`.
3. **As a number**: \`true\` is 1, \`false\` is 0, \`null\` is 0, \`undefined\` is NaN, \`''\` is 0, \`[]\` is 0, \`[5]\` is 5, \`{}\` is NaN.

You need not love these rules, but you have to know them to find mistakes. In your own code convert **on purpose**: \`Number(x)\`, \`String(x)\`, \`Boolean(x)\`.`, hi: `Types na milein toh JavaScript rukta nahi. Chup-chaap badal deta hai. Teen niyam lagbhag sab samjha dete hain:

1. **\`+\` text ke saath**: doosri side text banti hai. \`1 + '2'\` \`'12'\` hai.
2. **\`-\` \`*\` \`/\` \`%\` \`**\`**: dono side number. \`'6' * '7'\` \`42\`, \`'6' - 1\` \`5\`.
3. **Number ki tarah**: \`true\` 1, \`false\` 0, \`null\` 0, \`undefined\` NaN, \`''\` 0, \`[]\` 0, \`[5]\` 5, \`{}\` NaN.

In niyamon se pyaar zaroori nahi, par galti dhoondhne ke liye pata hone chahiye. Apne code mein **jaan-boojhkar** badlo: \`Number(x)\`, \`String(x)\`, \`Boolean(x)\`.` },
    { title: { en: 'A cabinet of curiosities', hi: 'Ajeeb cheezon ka museum' }, code: `console.log('6' * '7', '6' - 1, '6' + 1);
console.log(true + true, null + 5, undefined + 5);
console.log([] + [], [] + {}, [1, 2] + [3]);
console.log('b' + 'a' + +'a' + 'a');
console.log(3 > 2 > 1);` },
    { how: { en: `- Lists become text when they meet a plus: \`[1, 2] + [3]\` is \`'1,23'\`.
- \`+'a'\` is NaN, so the fourth line spells "baNaNa".
- \`3 > 2\` is true, and \`true > 1\` means \`1 > 1\`: false. Ranges are written \`3 > 2 && 2 > 1\`.`, hi: `- Lists plus se milkar text ban jaati hain: \`[1, 2] + [3]\` \`'1,23'\`.
- \`+'a'\` NaN hai, isliye chauthi line "baNaNa" banti hai.
- \`3 > 2\` true, aur \`true > 1\` matlab \`1 > 1\`: false. Range \`3 > 2 && 2 > 1\` likhte hain.` } },
    { exercise: { task: { en: `Write the function \`countTrue\`. It gives how many of the three values are \`true\`. (true counts as 1.)

- \`countTrue(true, false, true)\` → \`2\`
- \`countTrue(true, true, true)\` → \`3\``, hi: `Function \`countTrue\` likho. Teen mein se kitne \`true\` hain. (true 1 ginta hai.)

- \`countTrue(true, false, true)\` → \`2\`
- \`countTrue(true, true, true)\` → \`3\`` }, starter: `function countTrue(a, b, c) {
  
}`, solution: `function countTrue(a, b, c) {
  return a + b + c;
}`, test: 'return jsx({"f":"countTrue","args":["true, false, true","true, true, true","false, false, false"]},["2","3","0"]);' } },
    { exercise: { task: { en: `Write the function \`joinAsText\`. It writes two values next to each other as text, whatever they are.

- \`joinAsText(1, 2)\` → \`"12"\`
- \`joinAsText(true, 5)\` → \`"true5"\``, hi: `Function \`joinAsText\` likho. Do values ko text ki tarah saath likhe, kuch bhi hon.

- \`joinAsText(1, 2)\` → \`"12"\`
- \`joinAsText(true, 5)\` → \`"true5"\`` }, starter: `function joinAsText(a, b) {
  
}`, solution: `function joinAsText(a, b) {
  return String(a) + String(b);
}`, test: `return jsx({"f":"joinAsText","args":["1, 2","true, 5","'a', null"]},["\\"12\\"","\\"true5\\"","\\"anull\\""]);` } },
    { exercise: { task: { en: `Write the function \`addSafely\`. Both values may be numbers or texts with numbers. The result is always a number.

- \`addSafely('5', 5)\` → \`10\`
- \`addSafely(1, 2)\` → \`3\``, hi: `Function \`addSafely\` likho. Dono values number ya number wala text. Result hamesha number.

- \`addSafely('5', 5)\` → \`10\`
- \`addSafely(1, 2)\` → \`3\`` }, starter: `function addSafely(a, b) {
  
}`, solution: `function addSafely(a, b) {
  return Number(a) + Number(b);
}`, test: `return jsx({"f":"addSafely","args":["'5', 5","1, 2","'10', '20'"]},["10","3","30"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`isBetween\`: says whether \`x\` lies between \`low\` and \`high\`.

- \`isBetween(5, 1, 10)\` → \`true\`
- \`isBetween(20, 1, 10)\` → \`false\``, hi: `**Galti dhoondho.** \`isBetween\`: kya \`x\` \`low\` aur \`high\` ke beech hai.

- \`isBetween(5, 1, 10)\` → \`true\`
- \`isBetween(20, 1, 10)\` → \`false\`` }, starter: `function isBetween(x, low, high) {
  return low < x < high;
}`, solution: `function isBetween(x, low, high) {
  return low < x && x < high;
}`, test: 'return jsx({"f":"isBetween","args":["5, 1, 10","20, 1, 10","0, 1, 10"]},["true","false","false"]);' } },
    { quiz: [{ q: { en: `What is \`'10' - 5 + '3'\`?`, hi: `\`'10' - 5 + '3'\` kya hai?` }, options: ['8', `\`'53'\``, `\`'1053'\``], answer: 1, why: { en: `Minus makes numbers: 5. Then plus with a text joins: \`'53'\`.`, hi: `Minus number banata hai: 5. Phir text ke saath plus chipakta hai: \`'53'\`.` } }, { q: { en: 'What is `null + 1`?', hi: '`null + 1` kya hai?' }, options: ['1', 'NaN', `\`'null1'\``], answer: 0, why: { en: 'As a number null is 0. `undefined + 1`, however, is NaN.', hi: 'Number ki tarah null 0 hai. Par `undefined + 1` NaN hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log('8' - '3', '8' + '3', true + 1);`, out: true, answer: '5 83 2', why: { en: 'Minus wants numbers, plus likes texts.', hi: 'Minus ko number chahiye, plus ko text pasand.' } }] },
  ],
};
