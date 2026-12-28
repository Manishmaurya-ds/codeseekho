export default {
  id: 'js-num-object',
  title: { en: 'Number: limits, tests and other number systems', hi: 'Number: limits, tests aur doosre number systems' },
  blocks: [
    { en: 'Numbers in JavaScript have 64 bits. Whole numbers are exact up to `Number.MAX_SAFE_INTEGER` (9,007,199,254,740,991). Above that, neighbours melt together: `9007199254740992 === 9007199254740993` is true! That is why long IDs from databases should travel as text.', hi: 'JavaScript ke numbers 64 bit ke hain. Poore numbers `Number.MAX_SAFE_INTEGER` (9,007,199,254,740,991) tak exact. Uske upar padosi mil jaate hain: `9007199254740992 === 9007199254740993` true! Isiliye database ki lambi IDs text mein bhejni chahiye.' },
    { en: `| You write | What it does |
|---|---|
| \`Number.isInteger(x)\` | is it a whole number? |
| \`Number.isSafeInteger(x)\` | is it a whole number that is exact? |
| \`Number.isFinite(x)\` | a normal number, not NaN and not Infinity? |
| \`Number.isNaN(x)\` | is it NaN? |
| \`Number.MAX_SAFE_INTEGER\` | the biggest exact whole number (MIN_SAFE_INTEGER is the smallest) |
| \`Number.MAX_VALUE\` | the biggest number at all |
| \`Number.MIN_VALUE\` | the smallest number above 0 |
| \`Number.EPSILON\` | the smallest step after 1, for comparing |
| \`Number.POSITIVE_INFINITY\` | another name for Infinity (NEGATIVE_INFINITY too) |
| \`Number.parseInt(t, base)\` | the same as parseInt: whole number from a text |
| \`Number.parseFloat(t)\` | the same as parseFloat |
| \`n.toString(base)\` | text in another number system (2 to 36) |
| \`n.toExponential(d)\` | text with e: for very big or small numbers |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Number.isInteger(x)\` | poora number hai? |
| \`Number.isSafeInteger(x)\` | exact poora number hai? |
| \`Number.isFinite(x)\` | normal number, NaN ya Infinity nahi? |
| \`Number.isNaN(x)\` | NaN hai? |
| \`Number.MAX_SAFE_INTEGER\` | sabse bada exact poora number (MIN_SAFE_INTEGER sabse chhota) |
| \`Number.MAX_VALUE\` | sabse bada number |
| \`Number.MIN_VALUE\` | 0 se upar sabse chhota |
| \`Number.EPSILON\` | 1 ke baad sabse chhota kadam, compare ke liye |
| \`Number.POSITIVE_INFINITY\` | Infinity ka doosra naam (NEGATIVE_INFINITY bhi) |
| \`Number.parseInt(t, base)\` | parseInt jaisa: text se poora number |
| \`Number.parseFloat(t)\` | parseFloat jaisa |
| \`n.toString(base)\` | doosre number system mein text (2 se 36) |
| \`n.toExponential(d)\` | e wala text: bahut bade ya chhote numbers |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log(Number.isInteger(5));
console.log(Number.isInteger(5.5));
console.log(Number.isInteger(5.0));
console.log(Number.isSafeInteger(2 ** 53));
console.log(Number.isFinite(1 / 0));
console.log(Number.isNaN(Number('x')));
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MAX_VALUE);
console.log(Number.MAX_VALUE * 10);
console.log(Number.MIN_VALUE);
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
console.log(Number.POSITIVE_INFINITY);
console.log(Number.parseInt('ff', 16));
console.log(Number.parseInt('101', 2));
console.log(Number.parseFloat('3.5kg'));
console.log((255).toString(16));
console.log((10).toString(2));
console.log((123456).toExponential(2));` },
    { quiz: [{ q: { en: 'Which one do you need? Text in another number system (2 to 36).', hi: 'Kaunsa chahiye? Doosre number system mein text (2 se 36).' }, options: ['`n.toString(base)`', '`n.toExponential(d)`', '`Number.isInteger(x)`', '`Number.isSafeInteger(x)`'], answer: 0, why: { en: '`n.toString(base)`: text in another number system (2 to 36).', hi: '`n.toString(base)`: doosre number system mein text (2 se 36).' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log((123456).toExponential(2));', out: true, answer: '1.23e+5', why: { en: '`n.toExponential(d)`: text with e: for very big or small numbers.', hi: '`n.toExponential(d)`: e wala text: bahut bade ya chhote numbers.' } }] },
    { exercise: { task: { en: `Write the function \`isId\`. A valid ID is a whole number above 0 that is stored exactly.

- \`isId(5)\` → \`true\`
- \`isId(0)\` → \`false\``, hi: `Function \`isId\` likho. Sahi ID: 0 se bada poora number jo exact store ho.

- \`isId(5)\` → \`true\`
- \`isId(0)\` → \`false\`` }, starter: `function isId(x) {
  
}`, solution: `function isId(x) {
  return Number.isSafeInteger(x) && x > 0;
}`, test: `return jsx({"f":"isId","args":["5","0","2.5","2 ** 60","'7'"]},["true","false","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`toHex\`. A number from 0 to 255 as two hex digits.

- \`toHex(255)\` → \`"ff"\`
- \`toHex(10)\` → \`"0a"\``, hi: `Function \`toHex\` likho. 0 se 255 ka number do hex digits mein.

- \`toHex(255)\` → \`"ff"\`
- \`toHex(10)\` → \`"0a"\`` }, starter: `function toHex(n) {
  
}`, solution: `function toHex(n) {
  return n.toString(16).padStart(2, '0');
}`, test: 'return jsx({"f":"toHex","args":["255","10","0"]},["\\"ff\\"","\\"0a\\"","\\"00\\""]);' } },
    { exercise: { task: { en: `Write the function \`rgbToHex\`. \`(255, 136, 0)\` becomes \`'#ff8800'\`.

- \`rgbToHex(255, 136, 0)\` → \`"#ff8800"\`
- \`rgbToHex(0, 0, 0)\` → \`"#000000"\``, hi: `Function \`rgbToHex\` likho. \`(255, 136, 0)\` se \`'#ff8800'\`.

- \`rgbToHex(255, 136, 0)\` → \`"#ff8800"\`
- \`rgbToHex(0, 0, 0)\` → \`"#000000"\`` }, starter: `function rgbToHex(r, g, b) {
  
}`, solution: `function rgbToHex(r, g, b) {
  return (
    '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
  );
}`, test: 'return jsx({"f":"rgbToHex","args":["255, 136, 0","0, 0, 0","18, 52, 86"]},["\\"#ff8800\\"","\\"#000000\\"","\\"#123456\\""]);' } },
    { exercise: { task: { en: `Write the function \`hexToRgb\`. \`'#ff8800'\` becomes \`[255, 136, 0]\`.

- \`hexToRgb('#ff8800')\` → \`[255, 136, 0]\`
- \`hexToRgb('#000000')\` → \`[0, 0, 0]\``, hi: `Function \`hexToRgb\` likho. \`'#ff8800'\` se \`[255, 136, 0]\`.

- \`hexToRgb('#ff8800')\` → \`[255, 136, 0]\`
- \`hexToRgb('#000000')\` → \`[0, 0, 0]\`` }, starter: `function hexToRgb(hex) {
  
}`, solution: `function hexToRgb(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}`, test: `return jsx({"f":"hexToRgb","args":["'#ff8800'","'#000000'","'#102030'"]},["[255, 136, 0]","[0, 0, 0]","[16, 32, 48]"]);` } },
    { exercise: { task: { en: `Write the function \`convertBase\`. It turns a text from one number system into another: \`('ff', 16, 2)\` gives \`'11111111'\`.

- \`convertBase('ff', 16, 2)\` → \`"11111111"\`
- \`convertBase('1010', 2, 10)\` → \`"10"\``, hi: `Function \`convertBase\` likho. Text ko ek number system se doosre mein: \`('ff', 16, 2)\` se \`'11111111'\`.

- \`convertBase('ff', 16, 2)\` → \`"11111111"\`
- \`convertBase('1010', 2, 10)\` → \`"10"\`` }, starter: `function convertBase(text, from, to) {
  
}`, solution: `function convertBase(text, from, to) {
  return parseInt(text, from).toString(to);
}`, test: `return jsx({"f":"convertBase","args":["'ff', 16, 2","'1010', 2, 10","'z', 36, 10"]},["\\"11111111\\"","\\"10\\"","\\"35\\""]);` } },
    { exercise: { task: { en: `Write the function \`equalFloats\`. It compares two numbers with \`Number.EPSILON\`, scaled by the bigger one.

- \`equalFloats(0.1 + 0.2, 0.3)\` → \`true\`
- \`equalFloats(1000.1 + 0.2, 1000.3)\` → \`true\``, hi: `Function \`equalFloats\` likho. \`Number.EPSILON\` se do numbers compare kare, bade wale ke hisaab se.

- \`equalFloats(0.1 + 0.2, 0.3)\` → \`true\`
- \`equalFloats(1000.1 + 0.2, 1000.3)\` → \`true\`` }, starter: `function equalFloats(a, b) {
  
}`, solution: `function equalFloats(a, b) {
  return (
    Math.abs(a - b) <=
    Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b)) * 4
  );
}`, test: 'return jsx({"f":"equalFloats","args":["0.1 + 0.2, 0.3","1000.1 + 0.2, 1000.3","1, 1.0001"]},["true","true","false"]);' } },
    { quiz: [{ q: { en: 'What is `Number.isInteger(7.0)`?', hi: '`Number.isInteger(7.0)` kya hai?' }, options: ['`true`', '`false`'], answer: 0, why: { en: 'For JavaScript 7.0 and 7 are the same number.', hi: 'JavaScript ke liye 7.0 aur 7 same number hain.' } }] },
  ],
};
