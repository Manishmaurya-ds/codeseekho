export default {
  id: 'js-null-undefined',
  title: { en: 'null, undefined, ?? and ?.', hi: 'null, undefined, ?? aur ?.' },
  blocks: [
    { en: `Two values mean "nothing":

- **\`undefined\`**: nobody has put anything here yet. A variable without a value, a missing parameter, an object without this property.
- **\`null\`**: somebody has decided on purpose: here is nothing.

Two signs help you with them:

- \`a ?? b\` ("or else"): takes \`a\`, but if \`a\` is null or undefined, \`b\`. Better than \`||\`, because \`0\` and \`''\` are kept.
- \`a?.b\`: takes the property \`b\`, but gives \`undefined\` instead of an error if \`a\` is null or undefined.
- \`a ??= b\`: fills \`a\` only if there is nothing in it. There are also \`a ||= b\` and \`a &&= b\`.`, hi: `Do values ka matlab "kuch nahi":

- **\`undefined\`**: abhi tak kisi ne yahan kuch nahi daala. Bina value ka variable, missing parameter, object mein ye property nahi.
- **\`null\`**: kisi ne jaan-boojhkar decide kiya: yahan kuch nahi.

Do sign madad karte hain:

- \`a ?? b\` ("warna"): \`a\` leta hai, par \`a\` null ya undefined ho toh \`b\`. \`||\` se behtar, kyunki \`0\` aur \`''\` bach jaate hain.
- \`a?.b\`: property \`b\` leta hai, par \`a\` null ya undefined ho toh error ki jagah \`undefined\`.
- \`a ??= b\`: \`a\` ko tabhi bharta hai jab usme kuch na ho. \`a ||= b\` aur \`a &&= b\` bhi hain.` },
    { title: { en: 'Nothing, zero and empty are not the same', hi: 'Kuch nahi, zero aur khaali alag hain' }, code: `let nothing;
console.log(nothing, typeof nothing, typeof null);

const volume = 0;
console.log(volume || 50);   // wrong: 0 counts as no
console.log(volume ?? 50);   // right: 0 is a real answer

const guest = null;
console.log(guest?.name);
console.log(guest?.name ?? 'Guest');` },
    { how: { en: `\`typeof null\` says \`'object'\`. That is a mistake from the first days of JavaScript in 1995 which can never be repaired, because too many pages rely on it.`, hi: `\`typeof null\` \`'object'\` kehta hai. Ye 1995 mein JavaScript ke pehle dino ki galti hai jo kabhi theek nahi ho sakti, kyunki bahut pages us par nirbhar hain.` } },
    { exercise: { task: { en: `Write the function \`nameOrGuest\`. It gives the name, but \`'Guest'\` when it is null or undefined.

- \`nameOrGuest('Tara')\` → \`"Tara"\`
- \`nameOrGuest(null)\` → \`"Guest"\``, hi: `Function \`nameOrGuest\` likho. Naam de, par null ya undefined ho toh \`'Guest'\`.

- \`nameOrGuest('Tara')\` → \`"Tara"\`
- \`nameOrGuest(null)\` → \`"Guest"\`` }, starter: `function nameOrGuest(name) {
  
}`, solution: `function nameOrGuest(name) {
  return name ?? 'Guest';
}`, test: `return jsx({"f":"nameOrGuest","args":["'Tara'","null","undefined","''"]},["\\"Tara\\"","\\"Guest\\"","\\"Guest\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`fontSize\`. The setting may be missing, then 16 is used. But 0 is a valid setting.

- \`fontSize(20)\` → \`20\`
- \`fontSize(undefined)\` → \`16\``, hi: `Function \`fontSize\` likho. Setting na ho toh 16. Par 0 sahi setting hai.

- \`fontSize(20)\` → \`20\`
- \`fontSize(undefined)\` → \`16\`` }, starter: `function fontSize(setting) {
  
}`, solution: `function fontSize(setting) {
  return setting ?? 16;
}`, test: 'return jsx({"f":"fontSize","args":["20","undefined","0"]},["20","16","0"]);' } },
    { exercise: { task: { en: `Write the function \`cityOf\`. It gives \`user.address.city\`. If the user or the address is missing, it gives \`'unknown'\`.

- \`cityOf({ address: { city: 'Surat' } })\` → \`"Surat"\`
- \`cityOf({})\` → \`"unknown"\``, hi: `Function \`cityOf\` likho. \`user.address.city\` de. User ya address na ho toh \`'unknown'\`.

- \`cityOf({ address: { city: 'Surat' } })\` → \`"Surat"\`
- \`cityOf({})\` → \`"unknown"\`` }, starter: `function cityOf(user) {
  
}`, solution: `function cityOf(user) {
  return user?.address?.city ?? 'unknown';
}`, test: `return jsx({"f":"cityOf","args":["{ address: { city: 'Surat' } }","{}","null"]},["\\"Surat\\"","\\"unknown\\"","\\"unknown\\""]);` } },
    { exercise: { task: { en: `Write the function \`isNothing\`. It is true for null and undefined only.

- \`isNothing(null)\` → \`true\`
- \`isNothing(undefined)\` → \`true\``, hi: `Function \`isNothing\` likho. Sirf null aur undefined ke liye true.

- \`isNothing(null)\` → \`true\`
- \`isNothing(undefined)\` → \`true\`` }, starter: `function isNothing(value) {
  
}`, solution: `function isNothing(value) {
  return value === null || value === undefined;
}`, test: `return jsx({"f":"isNothing","args":["null","undefined","0","''"]},["true","true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`textLength\`. It gives the length of the text, but 0 when there is no text at all.

- \`textLength('Hello')\` → \`5\`
- \`textLength(null)\` → \`0\``, hi: `Function \`textLength\` likho. Text ki length de, par text hi na ho toh 0.

- \`textLength('Hello')\` → \`5\`
- \`textLength(null)\` → \`0\`` }, starter: `function textLength(text) {
  
}`, solution: `function textLength(text) {
  return text?.length ?? 0;
}`, test: `return jsx({"f":"textLength","args":["'Hello'","null","''"]},["5","0","0"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`brightness\`: takes the setting, or 80 when there is none.

- \`brightness(50)\` → \`50\`
- \`brightness(0)\` → \`0\``, hi: `**Galti dhoondho.** \`brightness\`: setting le, na ho toh 80.

- \`brightness(50)\` → \`50\`
- \`brightness(0)\` → \`0\`` }, starter: `function brightness(setting) {
  return setting || 80;
}`, solution: `function brightness(setting) {
  return setting ?? 80;
}`, test: 'return jsx({"f":"brightness","args":["50","0","undefined"]},["50","0","80"]);' } },
    { quiz: [{ q: { en: 'A new variable `let x;` contains …', hi: 'Naya variable `let x;` mein kya hai?' }, options: ['`undefined`', '`null`', '`0`'], answer: 0, why: { en: 'Nobody has given it a value yet.', hi: 'Abhi kisi ne value nahi di.' } }, { q: { en: 'What does `0 ?? 10` give?', hi: '`0 ?? 10` kya deta hai?' }, options: ['0', '10'], answer: 0, why: { en: '`??` only looks for null and undefined. 0 is a real value.', hi: '`??` sirf null aur undefined dekhta hai. 0 asli value hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(0 || 5, 0 ?? 5, '' || 'x', null ?? 'y');`, out: true, answer: '5 0 x y', why: { en: '`||` jumps over 0 and empty text, `??` does not.', hi: '`||` 0 aur khaali text ko chhod deta hai, `??` nahi.' } }] },
  ],
};
