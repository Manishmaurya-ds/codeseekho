export default {
  id: 'js-str-cut',
  title: { en: 'Cut out a piece: slice, substring, split', hi: 'Tukda kaatna: slice, substring, split' },
  blocks: [
    { en: `\`slice(from, to)\` cuts out a piece. \`from\` is included, \`to\` is **not**. Without \`to\` it goes to the end. Negative numbers count from the end. That covers nearly everything.

\`substring\` does almost the same, but takes negative numbers as 0 and swaps the numbers when they stand the wrong way round. \`substr\` is old, don't use it. \`split(separator)\` cuts the whole text into a **list** of pieces; \`join\` puts a list together again.`, hi: `\`slice(from, to)\` tukda kaatta hai. \`from\` shaamil, \`to\` **nahi**. Bina \`to\` ke ant tak. Negative number ant se. Isse lagbhag sab ho jaata hai.

\`substring\` lagbhag same, par negative ko 0 maanta hai aur ulte numbers badal deta hai. \`substr\` purana hai, use mat karo. \`split(separator)\` poore text ko tukdon ki **list** banata hai; \`join\` list ko wapas jodta hai.` },
    { en: `| You write | What it does |
|---|---|
| \`s.slice(a, b)\` | from position a up to b (b not included) |
| \`s.substring(a, b)\` | like slice, but negative numbers count as 0 |
| \`s.split(x)\` | cuts the text at every x and gives a list |
| \`s.split(x, n)\` | the same, but at most n pieces |
| \`list.join(x)\` | puts a list together with x between |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`s.slice(a, b)\` | position a se b tak (b shaamil nahi) |
| \`s.substring(a, b)\` | slice jaisa, par negative 0 ginta hai |
| \`s.split(x)\` | har x par kaatkar list de |
| \`s.split(x, n)\` | same, par zyada se zyada n tukde |
| \`list.join(x)\` | list ko beech mein x lagakar jode |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const s = 'JavaScript';

console.log(s.slice(0, 4));
console.log(s.slice(4));
console.log(s.slice(-6));
console.log(s.slice(-6, -3));
console.log(s.substring(4, 10));
console.log(s.substring(4, 0));
console.log('a,b,c'.split(','));
console.log('one two'.split(' '));
console.log('abc'.split(''));
console.log('a-b-c-d'.split('-', 2));
console.log(['2026', '01', '15'].join('/'));` },
    { quiz: [{ q: { en: 'Which one do you need? The same, but at most n pieces.', hi: 'Kaunsa chahiye? Same, par zyada se zyada n tukde.' }, options: ['`s.slice(a, b)`', '`s.substring(a, b)`', '`s.split(x, n)`', '`list.join(x)`'], answer: 2, why: { en: '`s.split(x, n)`: the same, but at most n pieces.', hi: '`s.split(x, n)`: same, par zyada se zyada n tukde.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const s = 'JavaScript';
console.log(s.substring(4, 10));`, out: true, answer: 'Script', why: { en: '`s.substring(a, b)`: like slice, but negative numbers count as 0.', hi: '`s.substring(a, b)`: slice jaisa, par negative 0 ginta hai.' } }] },
    { exercise: { task: { en: `Write the function \`firstThree\`. The first three letters in capitals, like the codes of airports.

- \`firstThree('delhi')\` → \`"DEL"\`
- \`firstThree('Goa')\` → \`"GOA"\``, hi: `Function \`firstThree\` likho. Pehle teen akshar bade, airport codes jaise.

- \`firstThree('delhi')\` → \`"DEL"\`
- \`firstThree('Goa')\` → \`"GOA"\`` }, starter: `function firstThree(city) {
  
}`, solution: `function firstThree(city) {
  return city.slice(0, 3).toUpperCase();
}`, test: `return jsx({"f":"firstThree","args":["'delhi'","'Goa'","'xy'"]},["\\"DEL\\"","\\"GOA\\"","\\"XY\\""]);` } },
    { exercise: { task: { en: `Write the function \`withoutEnds\`. It cuts off the first and the last sign.

- \`withoutEnds('[abc]')\` → \`"abc"\`
- \`withoutEnds('xy')\` → \`""\``, hi: `Function \`withoutEnds\` likho. Pehla aur aakhri sign kaate.

- \`withoutEnds('[abc]')\` → \`"abc"\`
- \`withoutEnds('xy')\` → \`""\`` }, starter: `function withoutEnds(text) {
  
}`, solution: `function withoutEnds(text) {
  return text.slice(1, -1);
}`, test: `return jsx({"f":"withoutEnds","args":["'[abc]'","'xy'","'\\"hi\\"'"]},["\\"abc\\"","\\"\\"","\\"hi\\""]);` } },
    { exercise: { task: { en: `Write the function \`lastFour\`. A card number becomes \`'**** 1234'\`: only the last four digits.

- \`lastFour('5555444433331234')\` → \`"**** 1234"\`
- \`lastFour('4000123456789010')\` → \`"**** 9010"\``, hi: `Function \`lastFour\` likho. Card number \`'**** 1234'\` ban jaaye: sirf aakhri chaar digits.

- \`lastFour('5555444433331234')\` → \`"**** 1234"\`
- \`lastFour('4000123456789010')\` → \`"**** 9010"\`` }, starter: `function lastFour(number) {
  
}`, solution: `function lastFour(number) {
  return \`**** \${number.slice(-4)}\`;
}`, test: `return jsx({"f":"lastFour","args":["'5555444433331234'","'4000123456789010'"]},["\\"**** 1234\\"","\\"**** 9010\\""]);` } },
    { exercise: { task: { en: `Write the function \`shorten\`. Texts longer than \`max\` signs are cut and get \`'…'\` at the end; the result has at most \`max\` signs.

- \`shorten('Hello World', 8)\` → \`"Hello W…"\`
- \`shorten('Hi', 8)\` → \`"Hi"\``, hi: `Function \`shorten\` likho. \`max\` signs se lambe text kaato, ant mein \`'…'\`; result zyada se zyada \`max\` signs.

- \`shorten('Hello World', 8)\` → \`"Hello W…"\`
- \`shorten('Hi', 8)\` → \`"Hi"\`` }, starter: `function shorten(text, max) {
  
}`, solution: `function shorten(text, max) {
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}`, test: `return jsx({"f":"shorten","args":["'Hello World', 8","'Hi', 8","'abcdef', 6"]},["\\"Hello W…\\"","\\"Hi\\"","\\"abcdef\\""]);` } },
    { exercise: { task: { en: `Write the function \`countWords\`. How many words has a text? Several spaces between are possible: \`text.trim().split(/\\s+/)\`.

- \`countWords('I like tea')\` → \`3\`
- \`countWords('  one   two ')\` → \`2\``, hi: `Function \`countWords\` likho. Text mein kitne words? Beech mein kai spaces ho sakte hain: \`text.trim().split(/\\s+/)\`.

- \`countWords('I like tea')\` → \`3\`
- \`countWords('  one   two ')\` → \`2\`` }, starter: `function countWords(text) {
  
}`, solution: `function countWords(text) {
  return text.trim() === '' ? 0 : text.trim().split(/\\s+/).length;
}`, test: `return jsx({"f":"countWords","args":["'I like tea'","'  one   two '","''"]},["3","2","0"]);` } },
    { exercise: { task: { en: `Write the function \`reverseWords\`. It turns the order of the words round.

- \`reverseWords('one two three')\` → \`"three two one"\`
- \`reverseWords('hi')\` → \`"hi"\``, hi: `Function \`reverseWords\` likho. Words ka order ulta kare.

- \`reverseWords('one two three')\` → \`"three two one"\`
- \`reverseWords('hi')\` → \`"hi"\`` }, starter: `function reverseWords(text) {
  
}`, solution: `function reverseWords(text) {
  return text.split(' ').reverse().join(' ');
}`, test: `return jsx({"f":"reverseWords","args":["'one two three'","'hi'"]},["\\"three two one\\"","\\"hi\\""]);` } },
    { exercise: { task: { en: `Write the function \`parseDate\`. \`'2026-01-15'\` becomes \`{ year: 2026, month: 1, day: 15 }\` with real numbers.

- \`parseDate('2026-01-15')\` → \`{ year: 2026, month: 1, day: 15 }\`
- \`parseDate('1999-12-31')\` → \`{ year: 1999, month: 12, day: 31 }\``, hi: `Function \`parseDate\` likho. \`'2026-01-15'\` se \`{ year: 2026, month: 1, day: 15 }\`, asli numbers.

- \`parseDate('2026-01-15')\` → \`{ year: 2026, month: 1, day: 15 }\`
- \`parseDate('1999-12-31')\` → \`{ year: 1999, month: 12, day: 31 }\`` }, starter: `function parseDate(text) {
  
}`, solution: `function parseDate(text) {
  const [year, month, day] = text.split('-').map(Number);
  return { year, month, day };
}`, test: `return jsx({"f":"parseDate","args":["'2026-01-15'","'1999-12-31'"]},[["{ year: 2026, month: 1, day: 15 }","{ day: 15, month: 1, year: 2026 }"],["{ year: 1999, month: 12, day: 31 }","{ day: 31, month: 12, year: 1999 }"]]);` } },
    { exercise: { task: { en: `Write the function \`indianDate\`. \`'2026-01-15'\` becomes \`'15/01/2026'\`.

- \`indianDate('2026-01-15')\` → \`"15/01/2026"\`
- \`indianDate('1999-12-31')\` → \`"31/12/1999"\``, hi: `Function \`indianDate\` likho. \`'2026-01-15'\` se \`'15/01/2026'\`.

- \`indianDate('2026-01-15')\` → \`"15/01/2026"\`
- \`indianDate('1999-12-31')\` → \`"31/12/1999"\`` }, starter: `function indianDate(text) {
  
}`, solution: `function indianDate(text) {
  return text.split('-').reverse().join('/');
}`, test: `return jsx({"f":"indianDate","args":["'2026-01-15'","'1999-12-31'"]},["\\"15/01/2026\\"","\\"31/12/1999\\""]);` } },
    { exercise: { task: { en: `Write the function \`queryValue\`. A text like \`'name=Asha&city=Pune'\`: it gives the value for \`key\`, or null.

- \`queryValue('name=Asha&city=Pune', 'city')\` → \`"Pune"\`
- \`queryValue('a=1', 'b')\` → \`null\``, hi: `Function \`queryValue\` likho. \`'name=Asha&city=Pune'\` jaisa text: \`key\` ki value de, ya null.

- \`queryValue('name=Asha&city=Pune', 'city')\` → \`"Pune"\`
- \`queryValue('a=1', 'b')\` → \`null\`` }, starter: `function queryValue(query, key) {
  
}`, solution: `function queryValue(query, key) {
  for (const part of query.split('&')) {
    const [k, v] = part.split('=');
    if (k === key) return v;
  }
  return null;
}`, test: `return jsx({"f":"queryValue","args":["'name=Asha&city=Pune', 'city'","'a=1', 'b'"]},["\\"Pune\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`longestWord\`. It gives the longest word of a sentence (the first one if equal).

- \`longestWord('I like mangoes')\` → \`"mangoes"\`
- \`longestWord('aa bb')\` → \`"aa"\``, hi: `Function \`longestWord\` likho. Vaakya ka sabse lamba word (barabar ho toh pehla).

- \`longestWord('I like mangoes')\` → \`"mangoes"\`
- \`longestWord('aa bb')\` → \`"aa"\`` }, starter: `function longestWord(text) {
  
}`, solution: `function longestWord(text) {
  let best = '';
  for (const w of text.split(' ')) {
    if (w.length > best.length) best = w;
  }
  return best;
}`, test: `return jsx({"f":"longestWord","args":["'I like mangoes'","'aa bb'","'x'"]},["\\"mangoes\\"","\\"aa\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`acronym\`. \`'Indian Space Research'\` gives \`'ISR'\`.

- \`acronym('Indian Space Research')\` → \`"ISR"\`
- \`acronym('world wide web')\` → \`"WWW"\``, hi: `Function \`acronym\` likho. \`'Indian Space Research'\` se \`'ISR'\`.

- \`acronym('Indian Space Research')\` → \`"ISR"\`
- \`acronym('world wide web')\` → \`"WWW"\`` }, starter: `function acronym(text) {
  
}`, solution: `function acronym(text) {
  return text
    .split(' ')
    .map((w) => w[0].toUpperCase())
    .join('');
}`, test: `return jsx({"f":"acronym","args":["'Indian Space Research'","'world wide web'"]},["\\"ISR\\"","\\"WWW\\""]);` } },
    { exercise: { task: { en: `Write the function \`csvLine\`. A line \`'5, 8, 12'\` becomes a list of numbers.

- \`csvLine('5, 8, 12')\` → \`[5, 8, 12]\`
- \`csvLine('1')\` → \`[1]\``, hi: `Function \`csvLine\` likho. Line \`'5, 8, 12'\` numbers ki list bane.

- \`csvLine('5, 8, 12')\` → \`[5, 8, 12]\`
- \`csvLine('1')\` → \`[1]\`` }, starter: `function csvLine(line) {
  
}`, solution: `function csvLine(line) {
  return line.split(',').map(Number);
}`, test: `return jsx({"f":"csvLine","args":["'5, 8, 12'","'1'","'2.5,3'"]},["[5, 8, 12]","[1]","[2.5, 3]"]);` } },
    { exercise: { task: { en: `Write the function \`between\`. It gives what stands between the first \`open\` and the next \`close\` sign, or an empty text.

- \`between('say (hello) now', '(', ')')\` → \`"hello"\`
- \`between('<b>', '<', '>')\` → \`"b"\``, hi: `Function \`between\` likho. Pehle \`open\` aur agle \`close\` sign ke beech ka hissa, ya khaali text.

- \`between('say (hello) now', '(', ')')\` → \`"hello"\`
- \`between('<b>', '<', '>')\` → \`"b"\`` }, starter: `function between(text, open, close) {
  
}`, solution: `function between(text, open, close) {
  const a = text.indexOf(open);
  if (a === -1) return '';
  const b = text.indexOf(close, a + 1);
  return b === -1 ? '' : text.slice(a + 1, b);
}`, test: `return jsx({"f":"between","args":["'say (hello) now', '(', ')'","'<b>', '<', '>'","'none', '[', ']'"]},["\\"hello\\"","\\"b\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`middlePart\`: gives the signs 2 to 4 (positions 1, 2, 3).

- \`middlePart('abcdef')\` → \`"bcd"\`
- \`middlePart('hello')\` → \`"ell"\``, hi: `**Galti dhoondho.** \`middlePart\`: sign 2 se 4 (position 1, 2, 3).

- \`middlePart('abcdef')\` → \`"bcd"\`
- \`middlePart('hello')\` → \`"ell"\`` }, starter: `function middlePart(text) {
  return text.slice(1, 3);
}`, solution: `function middlePart(text) {
  return text.slice(1, 4);
}`, test: `return jsx({"f":"middlePart","args":["'abcdef'","'hello'"]},["\\"bcd\\"","\\"ell\\""]);` } },
    { quiz: [{ q: { en: `What does \`'abcdef'.slice(2, 4)\` give?`, hi: `\`'abcdef'.slice(2, 4)\` kya deta hai?` }, options: [`\`'bcd'\``, `\`'cd'\``, `\`'cde'\``], answer: 1, why: { en: 'Positions 2 and 3. Position 4 is not included.', hi: 'Position 2 aur 3. Position 4 shaamil nahi.' } }] },
  ],
};
