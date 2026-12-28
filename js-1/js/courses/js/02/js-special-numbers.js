export default {
  id: 'js-special-numbers',
  title: { en: 'NaN and Infinity', hi: 'NaN aur Infinity' },
  blocks: [
    { en: `Two strange numbers belong to JavaScript:

- **\`NaN\`** ("not a number") comes out when a calculation makes no sense: \`'abc' * 2\`, \`Number('hello')\`, \`0 / 0\`. It spreads: everything calculated with NaN is NaN again.
- **\`Infinity\`** comes from dividing by zero: \`1 / 0\`. There is no error message, as in many other languages!

NaN has a funny habit: it is not equal to anything, not even to itself. So you test it with \`Number.isNaN(x)\`. And if you want to know whether something is a normal, usable number: \`Number.isFinite(x)\`.`, hi: `Do ajeeb numbers JavaScript mein hain:

- **\`NaN\`** ("not a number") tab aata hai jab hisaab ka matlab na ho: \`'abc' * 2\`, \`Number('hello')\`, \`0 / 0\`. Ye failta hai: NaN ke saath har hisaab phir NaN.
- **\`Infinity\`** zero se bhaag par: \`1 / 0\`. Kai doosri languages ki tarah error nahi aata!

NaN ki ajeeb aadat: wo kisi ke barabar nahi, khud ke bhi nahi. Isliye \`Number.isNaN(x)\` se jaancho. Aur ye jaanna ho ki koi normal, kaam ka number hai: \`Number.isFinite(x)\`.` },
    { title: { en: 'When maths makes no sense', hi: 'Jab maths ka matlab na ho' }, code: `console.log('abc' * 2);
console.log(1 / 0, -1 / 0);
console.log(NaN === NaN);
console.log(Number.isNaN('abc' * 2));
console.log(Number.isFinite(42), Number.isFinite(1 / 0), Number.isFinite('42'));` },
    { how: { en: `\`Number.isFinite('42')\` is \`false\`, because a text is not a number, even if it looks like one.`, hi: `\`Number.isFinite('42')\` \`false\` hai, kyunki text number nahi, chahe waisa dikhe.` } },
    { exercise: { task: { en: `Write the function \`isUsable\`. It says whether the value is a normal number (not NaN, not Infinity, no text).

- \`isUsable(5)\` → \`true\`
- \`isUsable(NaN)\` → \`false\``, hi: `Function \`isUsable\` likho. Kya value normal number hai (NaN nahi, Infinity nahi, text nahi)?

- \`isUsable(5)\` → \`true\`
- \`isUsable(NaN)\` → \`false\`` }, starter: `function isUsable(value) {
  
}`, solution: `function isUsable(value) {
  return Number.isFinite(value);
}`, test: `return jsx({"f":"isUsable","args":["5","NaN","Infinity","'5'"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`safeDivide\`. It divides \`a\` by \`b\`. If the result is no normal number, it gives \`0\`. (Use \`? :\`, "question ? if yes : if no".)

- \`safeDivide(10, 4)\` → \`2.5\`
- \`safeDivide(5, 0)\` → \`0\``, hi: `Function \`safeDivide\` likho. \`a\` ko \`b\` se bhaag. Result normal number na ho toh \`0\`. (\`? :\` use karo, "sawaal ? haan : na".)

- \`safeDivide(10, 4)\` → \`2.5\`
- \`safeDivide(5, 0)\` → \`0\`` }, starter: `function safeDivide(a, b) {
  
}`, solution: `function safeDivide(a, b) {
  return Number.isFinite(a / b) ? a / b : 0;
}`, test: 'return jsx({"f":"safeDivide","args":["10, 4","5, 0","0, 0"]},["2.5","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`isBroken\`. It says whether a calculation went wrong, that means whether the value is NaN.

- \`isBroken(NaN)\` → \`true\`
- \`isBroken(7)\` → \`false\``, hi: `Function \`isBroken\` likho. Kya hisaab galat hua, yaani value NaN hai?

- \`isBroken(NaN)\` → \`true\`
- \`isBroken(7)\` → \`false\`` }, starter: `function isBroken(value) {
  
}`, solution: `function isBroken(value) {
  return Number.isNaN(value);
}`, test: `return jsx({"f":"isBroken","args":["NaN","7","'NaN'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`readAmount\`: turns a typed text into a number, and gives 0 when it is no number.

- \`readAmount('25')\` → \`25\`
- \`readAmount('abc')\` → \`0\``, hi: `**Galti dhoondho.** \`readAmount\`: likhe text ko number banaye, number na ho toh 0 de.

- \`readAmount('25')\` → \`25\`
- \`readAmount('abc')\` → \`0\`` }, starter: `function readAmount(text) {
  const n = Number(text);
  return n === NaN ? 0 : n;
}`, solution: `function readAmount(text) {
  const n = Number(text);
  return Number.isNaN(n) ? 0 : n;
}`, test: `return jsx({"f":"readAmount","args":["'25'","'abc'","'7.5'"]},["25","0","7.5"]);` } },
    { quiz: [{ q: { en: 'What is `NaN === NaN`?', hi: '`NaN === NaN` kya hai?' }, options: ['`true`', '`false`', '`NaN`'], answer: 1, why: { en: 'NaN is not equal to anything. That is why `Number.isNaN` exists.', hi: 'NaN kisi ke barabar nahi. Isiliye `Number.isNaN` hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const x = Number('twelve');
console.log(x + 1, typeof x);`, out: true, answer: 'NaN number', why: { en: 'Once NaN is in, it stays in.', hi: 'NaN ek baar aaya toh rehta hai.' } }] },
  ],
};
