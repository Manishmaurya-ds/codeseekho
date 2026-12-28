export default {
  id: 'js-to-number',
  title: { en: 'From text to number, from number to text', hi: 'Text se number, number se text' },
  blocks: [
    { en: `Everything that comes from a form, from the address of a page or from a file is text. Before calculating you have to convert:

| Call | \`'42'\` | \`'42px'\` | \`''\` | \`'abc'\` |
|---|---|---|---|---|
| \`Number(x)\` | 42 | NaN | **0** | NaN |
| \`parseInt(x, 10)\` | 42 | 42 | NaN | NaN |
| \`parseFloat(x)\` | 42 | 42 | NaN | NaN |

- \`Number\` is strict: the whole text has to be a number. But the empty text becomes 0. Take care!
- \`parseInt\` reads digits from the start until something else comes, and drops everything after a point. The \`10\` means: normal numbers with ten digits.
- \`parseFloat\` does the same, but keeps the point.
- \`+x\` is a short way to write \`Number(x)\`.

The other direction: \`String(42)\`, \`(42).toString()\` or \`\` \`\${42}\` \`\`.`, hi: `Form se, page ke address se ya file se jo aata hai sab text hai. Hisaab se pehle badalna padta hai:

| Call | \`'42'\` | \`'42px'\` | \`''\` | \`'abc'\` |
|---|---|---|---|---|
| \`Number(x)\` | 42 | NaN | **0** | NaN |
| \`parseInt(x, 10)\` | 42 | 42 | NaN | NaN |
| \`parseFloat(x)\` | 42 | 42 | NaN | NaN |

- \`Number\` strict hai: poora text number hona chahiye. Par khaali text 0 ban jaata hai. Dhyaan!
- \`parseInt\` shuru se digits padhta hai jab tak kuch aur na aaye, point ke baad ka chhod deta hai. \`10\` matlab: normal das digits wale numbers.
- \`parseFloat\` same, par point rakhta hai.
- \`+x\` \`Number(x)\` ka chhota roop hai.

Ulti disha: \`String(42)\`, \`(42).toString()\` ya \`\` \`\${42}\` \`\`.` },
    { title: { en: 'Four ways to read a text', hi: 'Text padhne ke chaar tareeke' }, code: `console.log(Number('42.7'), Number('42.7 kg'));
console.log(parseInt('42.7 kg', 10), parseFloat('42.7 kg'));
console.log(Number(''), parseInt('', 10));
console.log(+'15' + +'5');
console.log(String(15) + String(5));` },
    { exercise: { task: { en: `Write the function \`addTexts\`. Both parameters are texts with numbers. It gives their sum as a number.

- \`addTexts('14', '28')\` → \`42\`
- \`addTexts('1.5', '2')\` → \`3.5\``, hi: `Function \`addTexts\` likho. Dono parameters number wale text hain. Unka jod number mein de.

- \`addTexts('14', '28')\` → \`42\`
- \`addTexts('1.5', '2')\` → \`3.5\`` }, starter: `function addTexts(a, b) {
  
}`, solution: `function addTexts(a, b) {
  return Number(a) + Number(b);
}`, test: `return jsx({"f":"addTexts","args":["'14', '28'","'1.5', '2'","'-4', '4'"]},["42","3.5","0"]);` } },
    { exercise: { task: { en: `Write the function \`pixels\`. A CSS size like \`'24px'\` comes in, the number comes out.

- \`pixels('24px')\` → \`24\`
- \`pixels('7.5px')\` → \`7.5\``, hi: `Function \`pixels\` likho. \`'24px'\` jaisa CSS size aata hai, number bahar.

- \`pixels('24px')\` → \`24\`
- \`pixels('7.5px')\` → \`7.5\`` }, starter: `function pixels(size) {
  
}`, solution: `function pixels(size) {
  return parseFloat(size);
}`, test: `return jsx({"f":"pixels","args":["'24px'","'7.5px'","'100px'"]},["24","7.5","100"]);` } },
    { exercise: { task: { en: `Write the function \`wholeKilos\`. \`'12.8 kg'\` comes in. It gives the whole kilos only.

- \`wholeKilos('12.8 kg')\` → \`12\`
- \`wholeKilos('3 kg')\` → \`3\``, hi: `Function \`wholeKilos\` likho. \`'12.8 kg'\` aata hai. Sirf poore kilo de.

- \`wholeKilos('12.8 kg')\` → \`12\`
- \`wholeKilos('3 kg')\` → \`3\`` }, starter: `function wholeKilos(text) {
  
}`, solution: `function wholeKilos(text) {
  return parseInt(text, 10);
}`, test: `return jsx({"f":"wholeKilos","args":["'12.8 kg'","'3 kg'","'0.9 kg'"]},["12","3","0"]);` } },
    { exercise: { task: { en: `Write the function \`digitsJoined\`. It writes two numbers next to each other and gives the result as a **number**.

- \`digitsJoined(12, 34)\` → \`1234\`
- \`digitsJoined(7, 0)\` → \`70\``, hi: `Function \`digitsJoined\` likho. Do numbers ko saath-saath likhe aur result **number** mein de.

- \`digitsJoined(12, 34)\` → \`1234\`
- \`digitsJoined(7, 0)\` → \`70\`` }, starter: `function digitsJoined(a, b) {
  
}`, solution: `function digitsJoined(a, b) {
  return Number(String(a) + String(b));
}`, test: 'return jsx({"f":"digitsJoined","args":["12, 34","7, 0","100, 5"]},["1234","70","1005"]);' } },
    { exercise: { task: { en: `Write the function \`nextNumber\`. A text with a number comes in. It gives the next number as **text**.

- \`nextNumber('9')\` → \`"10"\`
- \`nextNumber('41')\` → \`"42"\``, hi: `Function \`nextNumber\` likho. Number wala text aata hai. Agla number **text** mein de.

- \`nextNumber('9')\` → \`"10"\`
- \`nextNumber('41')\` → \`"42"\`` }, starter: `function nextNumber(text) {
  
}`, solution: `function nextNumber(text) {
  return String(Number(text) + 1);
}`, test: `return jsx({"f":"nextNumber","args":["'9'","'41'","'-1'"]},["\\"10\\"","\\"42\\"","\\"0\\""]);` } },
    { exercise: { task: { en: `Write the function \`emptyIsNaN\`. It turns the text into a number, but an empty text (also one with only spaces) gives NaN.

- \`emptyIsNaN('12')\` → \`12\`
- \`emptyIsNaN('')\` → \`NaN\``, hi: `Function \`emptyIsNaN\` likho. Text ko number banao, par khaali text (sirf space bhi) NaN de.

- \`emptyIsNaN('12')\` → \`12\`
- \`emptyIsNaN('')\` → \`NaN\`` }, starter: `function emptyIsNaN(text) {
  
}`, solution: `function emptyIsNaN(text) {
  return text.trim() === '' ? NaN : Number(text);
}`, test: `return jsx({"f":"emptyIsNaN","args":["'12'","''","'   '","'0'"]},["12","NaN","NaN","0"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`sumOfForm\`: adds two values from a form.

- \`sumOfForm('5', '10')\` → \`15\`
- \`sumOfForm('100', '1')\` → \`101\``, hi: `**Galti dhoondho.** \`sumOfForm\`: form ki do values jode.

- \`sumOfForm('5', '10')\` → \`15\`
- \`sumOfForm('100', '1')\` → \`101\`` }, starter: `function sumOfForm(a, b) {
  return Number(a + b);
}`, solution: `function sumOfForm(a, b) {
  return Number(a) + Number(b);
}`, test: `return jsx({"f":"sumOfForm","args":["'5', '10'","'100', '1'"]},["15","101"]);` } },
    { quiz: [{ q: { en: `What is \`Number('')\`?`, hi: `\`Number('')\` kya hai?` }, options: ['0', 'NaN', { en: 'An error', hi: 'Error' }], answer: 0, why: { en: 'A trap in many forms: an empty field counts as 0. Test for the empty text first.', hi: 'Kai forms ka jaal: khaali field 0 ginti hai. Pehle khaali text jaancho.' } }, { q: { en: `Which one reads \`'18 years'\` as 18?`, hi: `\`'18 years'\` ko 18 kaun padhta hai?` }, options: [`\`Number('18 years')\``, `\`parseInt('18 years', 10)\``, `\`+'18 years'\``], answer: 1, why: { en: '`parseInt` stops at the first sign that is no digit. The others want the whole text to be a number.', hi: '`parseInt` pehle non-digit par rukta hai. Baaki chahte hain poora text number ho.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(+'3' + +'4', '3' + '4', '3' * '4');`, out: true, answer: '7 34 12', why: { en: 'Plus before a text makes a number, plus between texts joins.', hi: 'Text ke pehle plus number banata hai, texts ke beech chipakta hai.' } }] },
  ],
};
