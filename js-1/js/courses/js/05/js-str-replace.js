export default {
  id: 'js-str-replace',
  title: { en: 'Replace, repeat, fill up', hi: 'Badalna, dohrana, bharna' },
  blocks: [
    { en: `- \`replace('a', 'b')\` replaces only the **first** hit. \`replaceAll\` replaces all.
- Instead of a new text you may give a function: it gets the hit and gives the replacement.
- \`padStart\` and \`padEnd\` fill a text up to a length. Perfect for \`07:05\` and for columns.`, hi: `- \`replace('a', 'b')\` sirf **pehla** badalta hai. \`replaceAll\` saare.
- Naye text ki jagah function de sakte ho: use mila hua hissa milta hai, wo naya deta hai.
- \`padStart\` aur \`padEnd\` text ko ek length tak bharte hain. \`07:05\` aur columns ke liye perfect.` },
    { en: `| You write | What it does |
|---|---|
| \`s.replace(a, b)\` | replaces the first a by b |
| \`s.replaceAll(a, b)\` | replaces every a by b |
| \`s.replaceAll(a, fn)\` | asks a function for each replacement |
| \`s.repeat(n)\` | the text n times in a row |
| \`s.padStart(n, x)\` | fills up at the front to n signs |
| \`s.padEnd(n, x)\` | fills up at the end to n signs |
| \`s.concat(a, b)\` | joins texts; \`+\` or a template does the same |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`s.replace(a, b)\` | pehle a ko b se badle |
| \`s.replaceAll(a, b)\` | har a ko b se badle |
| \`s.replaceAll(a, fn)\` | har badlaav ke liye function se pooche |
| \`s.repeat(n)\` | text n baar lagataar |
| \`s.padStart(n, x)\` | aage bharkar n signs |
| \`s.padEnd(n, x)\` | peeche bharkar n signs |
| \`s.concat(a, b)\` | texts jode; \`+\` ya template same karta hai |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log('a-b-c'.replace('-', '+'));
console.log('a-b-c'.replaceAll('-', '+'));
console.log('tea and tea'.replaceAll('tea', (w) => w.toUpperCase()));
console.log('ha'.repeat(3));
console.log('='.repeat(10));
console.log('7'.padStart(2, '0'));
console.log('42'.padStart(5));
console.log('Tea'.padEnd(8, '.') + '15');
console.log('a'.concat('b', 'c'));` },
    { quiz: [{ q: { en: 'Which one do you need? Replaces every a by b.', hi: 'Kaunsa chahiye? Har a ko b se badle.' }, options: ['`s.padStart(n, x)`', '`s.replaceAll(a, b)`', '`s.replaceAll(a, fn)`', '`s.repeat(n)`'], answer: 1, why: { en: '`s.replaceAll(a, b)`: replaces every a by b.', hi: '`s.replaceAll(a, b)`: har a ko b se badle.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log('ha'.repeat(3));`, out: true, answer: 'hahaha', why: { en: '`s.repeat(n)`: the text n times in a row.', hi: '`s.repeat(n)`: text n baar lagataar.' } }] },
    { exercise: { task: { en: `Write the function \`digitalTime\`. It gives \`'07:05'\` for 7 and 5.

- \`digitalTime(7, 5)\` → \`"07:05"\`
- \`digitalTime(23, 59)\` → \`"23:59"\``, hi: `Function \`digitalTime\` likho. 7 aur 5 se \`'07:05'\`.

- \`digitalTime(7, 5)\` → \`"07:05"\`
- \`digitalTime(23, 59)\` → \`"23:59"\`` }, starter: `function digitalTime(h, m) {
  
}`, solution: `function digitalTime(h, m) {
  return \`\${String(h).padStart(2, '0')}:\${String(m).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"digitalTime","args":["7, 5","23, 59","0, 0"]},["\\"07:05\\"","\\"23:59\\"","\\"00:00\\""]);' } },
    { exercise: { task: { en: `Write the function \`slugify\`. \`'Hello Big World'\` becomes \`'hello-big-world'\`.

- \`slugify('Hello Big World')\` → \`"hello-big-world"\`
- \`slugify('x')\` → \`"x"\``, hi: `Function \`slugify\` likho. \`'Hello Big World'\` se \`'hello-big-world'\`.

- \`slugify('Hello Big World')\` → \`"hello-big-world"\`
- \`slugify('x')\` → \`"x"\`` }, starter: `function slugify(title) {
  
}`, solution: `function slugify(title) {
  return title.toLowerCase().replaceAll(' ', '-');
}`, test: `return jsx({"f":"slugify","args":["'Hello Big World'","'x'","'A B'"]},["\\"hello-big-world\\"","\\"x\\"","\\"a-b\\""]);` } },
    { exercise: { task: { en: `Write the function \`removeSpaces\`. It removes all spaces.

- \`removeSpaces('98 76 54')\` → \`"987654"\`
- \`removeSpaces('abc')\` → \`"abc"\``, hi: `Function \`removeSpaces\` likho. Saare spaces hataye.

- \`removeSpaces('98 76 54')\` → \`"987654"\`
- \`removeSpaces('abc')\` → \`"abc"\`` }, starter: `function removeSpaces(text) {
  
}`, solution: `function removeSpaces(text) {
  return text.replaceAll(' ', '');
}`, test: `return jsx({"f":"removeSpaces","args":["'98 76 54'","'abc'","' '"]},["\\"987654\\"","\\"abc\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`priceLine\`. A line of a receipt with exactly 20 signs: the name, dots, the price at the right end.

- \`priceLine('Tea', 15)\` → \`"Tea...............15"\`
- \`priceLine('Paneer Roll', 120)\` → \`"Paneer Roll......120"\``, hi: `Function \`priceLine\` likho. Receipt ki line, theek 20 signs: naam, dots, price right end par.

- \`priceLine('Tea', 15)\` → \`"Tea...............15"\`
- \`priceLine('Paneer Roll', 120)\` → \`"Paneer Roll......120"\`` }, starter: `function priceLine(name, price) {
  
}`, solution: `function priceLine(name, price) {
  return name.padEnd(20 - String(price).length, '.') + price;
}`, test: `return jsx({"f":"priceLine","args":["'Tea', 15","'Paneer Roll', 120"]},["\\"Tea...............15\\"","\\"Paneer Roll......120\\""]);` } },
    { exercise: { task: { en: `Write the function \`hideMail\`. \`'asha@mail.in'\` becomes \`'a***@mail.in'\`: only the first letter before the \`@\` stays.

- \`hideMail('asha@mail.in')\` → \`"a***@mail.in"\`
- \`hideMail('bo@x.y')\` → \`"b***@x.y"\``, hi: `Function \`hideMail\` likho. \`'asha@mail.in'\` se \`'a***@mail.in'\`: \`@\` se pehle sirf pehla akshar.

- \`hideMail('asha@mail.in')\` → \`"a***@mail.in"\`
- \`hideMail('bo@x.y')\` → \`"b***@x.y"\`` }, starter: `function hideMail(mail) {
  
}`, solution: `function hideMail(mail) {
  const [name, domain] = mail.split('@');
  return \`\${name[0]}***@\${domain}\`;
}`, test: `return jsx({"f":"hideMail","args":["'asha@mail.in'","'bo@x.y'"]},["\\"a***@mail.in\\"","\\"b***@x.y\\""]);` } },
    { exercise: { task: { en: `Write the function \`progressBar\`. A bar with 10 signs for 0 to 100 percent: 30 gives \`'###.......'\`.

- \`progressBar(30)\` → \`"###......."\`
- \`progressBar(100)\` → \`"##########"\``, hi: `Function \`progressBar\` likho. 0 se 100 percent ke liye 10 signs ka bar: 30 se \`'###.......'\`.

- \`progressBar(30)\` → \`"###......."\`
- \`progressBar(100)\` → \`"##########"\`` }, starter: `function progressBar(percent) {
  
}`, solution: `function progressBar(percent) {
  return '#'.repeat(percent / 10).padEnd(10, '.');
}`, test: 'return jsx({"f":"progressBar","args":["30","100","0"]},["\\"###.......\\"","\\"##########\\"","\\"..........\\""]);' } },
    { exercise: { task: { en: `Write the function \`censor\`. It replaces each bad word of the list by stars of the same length.

- \`censor('you fool and fool', ['fool'])\` → \`"you **** and ****"\`
- \`censor('all fine', ['bad'])\` → \`"all fine"\``, hi: `Function \`censor\` likho. List ke har bure word ko utne hi stars se badle.

- \`censor('you fool and fool', ['fool'])\` → \`"you **** and ****"\`
- \`censor('all fine', ['bad'])\` → \`"all fine"\`` }, starter: `function censor(text, words) {
  
}`, solution: `function censor(text, words) {
  for (const w of words) text = text.replaceAll(w, '*'.repeat(w.length));
  return text;
}`, test: `return jsx({"f":"censor","args":["'you fool and fool', ['fool']","'all fine', ['bad']","'a dumb silly text', ['dumb', 'silly']"]},["\\"you **** and ****\\"","\\"all fine\\"","\\"a **** ***** text\\""]);` } },
    { exercise: { task: { en: `Write the function \`boxAround\`. It gives three lines with a frame around the text, joined with \`\\n\`: a line of \`+--+\`, \`|hi|\`, and the line again.

- \`boxAround('hi')\` → \`"+--+\\n|hi|\\n+--+"\`
- \`boxAround('Sale')\` → \`"+----+\\n|Sale|\\n+----+"\``, hi: `Function \`boxAround\` likho. Text ke chaaron taraf frame, teen lines \`\\n\` se judi: \`+--+\`, \`|hi|\`, phir wahi line.

- \`boxAround('hi')\` → \`"+--+\\n|hi|\\n+--+"\`
- \`boxAround('Sale')\` → \`"+----+\\n|Sale|\\n+----+"\`` }, starter: `function boxAround(text) {
  
}`, solution: `function boxAround(text) {
  const line = \`+\${'-'.repeat(text.length)}+\`;
  return [line, \`|\${text}|\`, line].join('\\n');
}`, test: `return jsx({"f":"boxAround","args":["'hi'","'Sale'"]},["\\"+--+\\\\n|hi|\\\\n+--+\\"","\\"+----+\\\\n|Sale|\\\\n+----+\\""]);` } },
    { exercise: { task: { en: `Write the function \`fillTemplate\`. A text with places like \`{name}\` and an object with values: it fills them in.

- \`fillTemplate('Hi {name}, {n} new', { name: 'Tara', n: 3 })\` → \`"Hi Tara, 3 new"\`
- \`fillTemplate('plain', {})\` → \`"plain"\``, hi: `Function \`fillTemplate\` likho. \`{name}\` jaisi jagah wala text aur values wala object: bhar de.

- \`fillTemplate('Hi {name}, {n} new', { name: 'Tara', n: 3 })\` → \`"Hi Tara, 3 new"\`
- \`fillTemplate('plain', {})\` → \`"plain"\`` }, starter: `function fillTemplate(text, values) {
  
}`, solution: `function fillTemplate(text, values) {
  for (const key in values) text = text.replaceAll(\`{\${key}}\`, values[key]);
  return text;
}`, test: `return jsx({"f":"fillTemplate","args":["'Hi {name}, {n} new', { name: 'Tara', n: 3 }","'plain', {}"]},["\\"Hi Tara, 3 new\\"","\\"plain\\""]);` } },
    { exercise: { task: { en: `Write the function \`spaceDigits\`. A phone number with 10 digits becomes \`'98765 43210'\`.

- \`spaceDigits('9876543210')\` → \`"98765 43210"\`
- \`spaceDigits('1234567890')\` → \`"12345 67890"\``, hi: `Function \`spaceDigits\` likho. 10 digit ka phone number \`'98765 43210'\` bane.

- \`spaceDigits('9876543210')\` → \`"98765 43210"\`
- \`spaceDigits('1234567890')\` → \`"12345 67890"\`` }, starter: `function spaceDigits(number) {
  
}`, solution: `function spaceDigits(number) {
  return \`\${number.slice(0, 5)} \${number.slice(5)}\`;
}`, test: `return jsx({"f":"spaceDigits","args":["'9876543210'","'1234567890'"]},["\\"98765 43210\\"","\\"12345 67890\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`withoutDashes\`: removes all dashes.

- \`withoutDashes('1-2-3')\` → \`"123"\`
- \`withoutDashes('a')\` → \`"a"\``, hi: `**Galti dhoondho.** \`withoutDashes\`: saare dash hataye.

- \`withoutDashes('1-2-3')\` → \`"123"\`
- \`withoutDashes('a')\` → \`"a"\`` }, starter: `function withoutDashes(text) {
  return text.replace('-', '');
}`, solution: `function withoutDashes(text) {
  return text.replaceAll('-', '');
}`, test: `return jsx({"f":"withoutDashes","args":["'1-2-3'","'a'","'--'"]},["\\"123\\"","\\"a\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`employeeId\`: gives \`'E-0042'\` for 42.

- \`employeeId(42)\` → \`"E-0042"\`
- \`employeeId(7)\` → \`"E-0007"\``, hi: `**Galti dhoondho.** \`employeeId\`: 42 ke liye \`'E-0042'\`.

- \`employeeId(42)\` → \`"E-0042"\`
- \`employeeId(7)\` → \`"E-0007"\`` }, starter: `function employeeId(n) {
  return 'E-' + String(n).padEnd(4, '0');
}`, solution: `function employeeId(n) {
  return 'E-' + String(n).padStart(4, '0');
}`, test: 'return jsx({"f":"employeeId","args":["42","7","1234"]},["\\"E-0042\\"","\\"E-0007\\"","\\"E-1234\\""]);' } },
  ],
};
