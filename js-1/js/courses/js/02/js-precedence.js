export default {
  id: 'js-precedence',
  title: { en: 'Who comes first? The order of the signs', hi: 'Pehle kaun? Signs ka order' },
  blocks: [
    { en: `From strong to weak (only what you meet every day):

1. \`( )\` brackets, then \`a.b\`, \`a[b]\`, \`f()\`, \`?.\`
2. \`x++\`, \`!x\`, \`-x\`, \`typeof x\`, \`await x\`
3. \`**\` (from **right to left**: \`2 ** 3 ** 2\` is \`2 ** 9\`)
4. \`*\` \`/\` \`%\`
5. \`+\` \`-\`
6. \`<\` \`>\` \`<=\` \`>=\` \`in\` \`instanceof\`
7. \`===\` \`!==\`
8. \`&&\`
9. \`||\` \`??\`
10. \`? :\`
11. \`=\` \`+=\` …

Signs of the same strength go from left to right: \`10 - 4 - 3\` is \`3\`. Exceptions are \`**\` and \`=\`: from right to left. \`a = b = 5\` first puts 5 into \`b\`.

You must not mix \`??\` with \`&&\` or \`||\` without brackets: that is a syntax error, on purpose.`, hi: `Strong se weak (sirf rozana wale):

1. \`( )\` bracket, phir \`a.b\`, \`a[b]\`, \`f()\`, \`?.\`
2. \`x++\`, \`!x\`, \`-x\`, \`typeof x\`, \`await x\`
3. \`**\` (**right se left**: \`2 ** 3 ** 2\` matlab \`2 ** 9\`)
4. \`*\` \`/\` \`%\`
5. \`+\` \`-\`
6. \`<\` \`>\` \`<=\` \`>=\` \`in\` \`instanceof\`
7. \`===\` \`!==\`
8. \`&&\`
9. \`||\` \`??\`
10. \`? :\`
11. \`=\` \`+=\` …

Same strength wale left se right: \`10 - 4 - 3\` \`3\` hai. \`**\` aur \`=\` alag: right se left. \`a = b = 5\` pehle \`b\` mein 5 daalta hai.

\`??\` ko \`&&\` ya \`||\` ke saath bina bracket nahi mila sakte: jaan-boojhkar syntax error.` },
    { title: { en: 'Think first, then run', hi: 'Pehle socho, phir chalao' }, code: `console.log(2 + 3 * 4 ** 2);
console.log(2 ** 3 ** 2);
console.log(10 - 4 - 3);
console.log(!true === false);
console.log(typeof 5 + 3);` },
    { how: { en: `\`typeof 5\` is stronger than \`+\`, so it is \`'number' + 3\`: \`number3\`.`, hi: `\`typeof 5\` \`+\` se strong hai, isliye \`'number' + 3\`: \`number3\`.` } },
    { exercise: { task: { en: 'Put brackets into the calculation so that the result is `27`.', hi: 'Hisaab mein bracket lagao taaki result `27` ho.' }, starter: 'console.log(1 + 2 * 9);', solution: 'console.log((1 + 2) * 9);', test: 'return jsx({"do":[["out",""]],"src":[["/9/","Keep the numbers 1, 2 and 9","Numbers 1, 2 aur 9 rakho"]]},["\\"27\\""]);' } },
    { exercise: { task: { en: 'Put brackets so that the result is `64` instead of `512`.', hi: 'Bracket lagao taaki result `512` ki jagah `64` ho.' }, starter: 'console.log(2 ** (3 ** 2));', solution: 'console.log((2 ** 3) ** 2);', test: 'return jsx({"do":[["out",""]],"src":[["/\\\\*\\\\*[\\\\s\\\\S]*\\\\*\\\\*/","Keep both ** signs","Dono ** sign rakho"]]},["\\"64\\""]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`entryAllowed\`: is for members or guests, but only with a ticket.

- \`entryAllowed(true, false, false)\` → \`false\`
- \`entryAllowed(false, true, true)\` → \`true\``, hi: `**Galti dhoondho.** \`entryAllowed\`: members ya guests ke liye, par sirf ticket ke saath.

- \`entryAllowed(true, false, false)\` → \`false\`
- \`entryAllowed(false, true, true)\` → \`true\`` }, starter: `function entryAllowed(member, guest, ticket) {
  return member || (guest && ticket);
}`, solution: `function entryAllowed(member, guest, ticket) {
  return (member || guest) && ticket;
}`, test: 'return jsx({"f":"entryAllowed","args":["true, false, false","false, true, true","true, false, true"]},["false","true","true"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`averageOfTwo\`: gives the average.

- \`averageOfTwo(4, 6)\` → \`5\`
- \`averageOfTwo(10, 1)\` → \`5.5\``, hi: `**Galti dhoondho.** \`averageOfTwo\`: average de.

- \`averageOfTwo(4, 6)\` → \`5\`
- \`averageOfTwo(10, 1)\` → \`5.5\`` }, starter: `function averageOfTwo(a, b) {
  return a + b / 2;
}`, solution: `function averageOfTwo(a, b) {
  return (a + b) / 2;
}`, test: 'return jsx({"f":"averageOfTwo","args":["4, 6","10, 1"]},["5","5.5"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`isNotFive\`: is true for everything but 5.

- \`isNotFive(5)\` → \`false\`
- \`isNotFive(6)\` → \`true\``, hi: `**Galti dhoondho.** \`isNotFive\`: 5 chhodkar sab ke liye true.

- \`isNotFive(5)\` → \`false\`
- \`isNotFive(6)\` → \`true\`` }, starter: `function isNotFive(x) {
  return !x === 5;
}`, solution: `function isNotFive(x) {
  return !(x === 5);
}`, test: 'return jsx({"f":"isNotFive","args":["5","6","0"]},["false","true","true"]);' } },
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(1 + 2 * 3 ** 2, (1 + 2) * 3 ** 2);', out: true, answer: '19 27', why: { en: 'Power, then times, then plus.', hi: 'Power, phir guna, phir plus.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(20 - 5 - 5, 20 - (5 - 5));', out: true, answer: '10 20', why: { en: 'Minus from left to right.', hi: 'Minus left se right.' } }] },
  ],
};
