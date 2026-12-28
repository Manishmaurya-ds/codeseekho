export default {
  id: 'js-str-codes',
  title: { en: 'Signs and their numbers: Unicode', hi: 'Signs aur unke numbers: Unicode' },
  blocks: [
    { en: `Inside, every sign is a number. \`A\` is 65, \`B\` is 66, \`a\` is 97, \`0\` is 48. The big table with all signs of the world is called **Unicode**; it holds more than 150,000 signs, also अ, ₹ and 😀.

- \`codePointAt(i)\` gives the number, \`String.fromCodePoint(n)\` the sign.
- The older \`charCodeAt\` and \`fromCharCode\` only know numbers up to 65535.
- Emojis are bigger than that. Such a sign needs **two** places in a string: \`'😀'.length\` is 2! \`[...text]\` or \`for … of\` counts them correctly.
- In a text you may write signs with their number: \`'\\u20B9'\` is ₹, \`'\\u{1F600}'\` is 😀.`, hi: `Andar har sign ek number hai. \`A\` 65, \`B\` 66, \`a\` 97, \`0\` 48. Duniya ke saare signs ki badi table **Unicode** hai; 1,50,000 se zyada signs, अ, ₹ aur 😀 bhi.

- \`codePointAt(i)\` number deta hai, \`String.fromCodePoint(n)\` sign.
- Purane \`charCodeAt\` aur \`fromCharCode\` sirf 65535 tak jaante hain.
- Emojis usse bade hain. Aise sign ko string mein **do** jagah chahiye: \`'😀'.length\` 2 hai! \`[...text]\` ya \`for … of\` sahi ginta hai.
- Text mein sign ko number se likh sakte ho: \`'\\u20B9'\` ₹ hai, \`'\\u{1F600}'\` 😀.` },
    { en: `| You write | What it does |
|---|---|
| \`s.codePointAt(i)\` | the Unicode number of a sign |
| \`String.fromCodePoint(n)\` | the sign for a number |
| \`s.charCodeAt(i)\` | the number of one place (up to 65535) |
| \`String.fromCharCode(n)\` | the sign for such a number |
| \`[...s]\` | the real signs as a list, emojis stay whole |
| \`s.normalize()\` | makes different ways of writing the same sign equal |
| \`s.isWellFormed()\` | is no emoji cut in the middle? |
| \`s.toWellFormed()\` | replaces cut signs by the sign for "broken" |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`s.codePointAt(i)\` | sign ka Unicode number |
| \`String.fromCodePoint(n)\` | number ka sign |
| \`s.charCodeAt(i)\` | ek jagah ka number (65535 tak) |
| \`String.fromCharCode(n)\` | aise number ka sign |
| \`[...s]\` | asli signs ki list, emoji poore |
| \`s.normalize()\` | ek hi sign ke alag likhne ke tareeke barabar kare |
| \`s.isWellFormed()\` | koi emoji beech se kata toh nahi? |
| \`s.toWellFormed()\` | kate hue signs ko "toota" sign se badle |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log('A'.codePointAt(0));
console.log('😀'.codePointAt(0));
console.log(String.fromCodePoint(65, 66, 128512));
console.log('a'.charCodeAt(0));
console.log(String.fromCharCode(8377));
console.log('😀a'.length);
console.log([...'😀a'].length);
console.log('e\\u0301' === 'é');
console.log('e\\u0301'.normalize() === 'é');
console.log('😀'.isWellFormed());
console.log('😀'.slice(0, 1).isWellFormed());
console.log('😀'.slice(0, 1).toWellFormed().codePointAt(0));` },
    { quiz: [{ q: { en: 'Which one do you need? The real signs as a list, emojis stay whole.', hi: 'Kaunsa chahiye? Asli signs ki list, emoji poore.' }, options: ['`s.toWellFormed()`', '`[...s]`', '`s.normalize()`', '`s.isWellFormed()`'], answer: 1, why: { en: '`[...s]`: the real signs as a list, emojis stay whole.', hi: '`[...s]`: asli signs ki list, emoji poore.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log('😀'.slice(0, 1).toWellFormed().codePointAt(0));`, out: true, answer: '65533', why: { en: '`s.toWellFormed()`: replaces cut signs by the sign for "broken".', hi: '`s.toWellFormed()`: kate hue signs ko "toota" sign se badle.' } }] },
    { exercise: { task: { en: `Write the function \`letterNumber\`. Position in the alphabet: a is 1, z is 26. Big letters too.

- \`letterNumber('a')\` → \`1\`
- \`letterNumber('Z')\` → \`26\``, hi: `Function \`letterNumber\` likho. Alphabet mein position: a 1, z 26. Bade akshar bhi.

- \`letterNumber('a')\` → \`1\`
- \`letterNumber('Z')\` → \`26\`` }, starter: `function letterNumber(letter) {
  
}`, solution: `function letterNumber(letter) {
  return letter.toLowerCase().codePointAt(0) - 96;
}`, test: `return jsx({"f":"letterNumber","args":["'a'","'Z'","'m'"]},["1","26","13"]);` } },
    { exercise: { task: { en: `Write the function \`nextLetter\`. The letter after it; after \`z\` comes \`a\` again.

- \`nextLetter('a')\` → \`"b"\`
- \`nextLetter('z')\` → \`"a"\``, hi: `Function \`nextLetter\` likho. Uske baad ka akshar; \`z\` ke baad phir \`a\`.

- \`nextLetter('a')\` → \`"b"\`
- \`nextLetter('z')\` → \`"a"\`` }, starter: `function nextLetter(letter) {
  
}`, solution: `function nextLetter(letter) {
  return letter === 'z'
    ? 'a'
    : String.fromCodePoint(letter.codePointAt(0) + 1);
}`, test: `return jsx({"f":"nextLetter","args":["'a'","'z'","'k'"]},["\\"b\\"","\\"a\\"","\\"l\\""]);` } },
    { exercise: { task: { en: `Write the function \`alphabet\`. It gives \`'abc…z'\`, built in a loop from the numbers 97 to 122, up to the letter \`last\`.

- \`alphabet('e')\` → \`"abcde"\`
- \`alphabet('z')\` → \`"abcdefghijklmnopqrstuvwxyz"\``, hi: `Function \`alphabet\` likho. Loop se 97 se 122 tak \`'abc…z'\` banaye, akshar \`last\` tak.

- \`alphabet('e')\` → \`"abcde"\`
- \`alphabet('z')\` → \`"abcdefghijklmnopqrstuvwxyz"\`` }, starter: `function alphabet(last) {
  
}`, solution: `function alphabet(last) {
  let text = '';
  for (let n = 97; n <= last.codePointAt(0); n++)
    text += String.fromCodePoint(n);
  return text;
}`, test: `return jsx({"f":"alphabet","args":["'e'","'z'","'a'"]},["\\"abcde\\"","\\"abcdefghijklmnopqrstuvwxyz\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`caesar\`. The oldest secret code: each small letter moves \`n\` places on, after z it goes on with a. Other signs stay.

- \`caesar('abc xyz', 3)\` → \`"def abc"\`
- \`caesar('hello', 0)\` → \`"hello"\``, hi: `Function \`caesar\` likho. Sabse purana secret code: har chhota akshar \`n\` jagah aage, z ke baad a. Baaki signs waise.

- \`caesar('abc xyz', 3)\` → \`"def abc"\`
- \`caesar('hello', 0)\` → \`"hello"\`` }, starter: `function caesar(text, n) {
  
}`, solution: `function caesar(text, n) {
  let result = '';
  for (const c of text) {
    if (c >= 'a' && c <= 'z')
      result += String.fromCodePoint(
        ((c.codePointAt(0) - 97 + n) % 26) + 97,
      );
    else result += c;
  }
  return result;
}`, test: `return jsx({"f":"caesar","args":["'abc xyz', 3","'hello', 0","'z', 1"]},["\\"def abc\\"","\\"hello\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`realLength\`. The number of signs people see, so that emojis count as one.

- \`realLength('😀😀')\` → \`2\`
- \`realLength('abc')\` → \`3\``, hi: `Function \`realLength\` likho. Log kitne signs dekhte hain, emoji ek ginein.

- \`realLength('😀😀')\` → \`2\`
- \`realLength('abc')\` → \`3\`` }, starter: `function realLength(text) {
  
}`, solution: `function realLength(text) {
  return [...text].length;
}`, test: `return jsx({"f":"realLength","args":["'😀😀'","'abc'","'a😀b'"]},["2","3","3"]);` } },
    { exercise: { task: { en: `Write the function \`reverseSafe\`. It turns a text round without breaking emojis.

- \`reverseSafe('ab😀')\` → \`"😀ba"\`
- \`reverseSafe('xyz')\` → \`"zyx"\``, hi: `Function \`reverseSafe\` likho. Emoji tode bina text ulta kare.

- \`reverseSafe('ab😀')\` → \`"😀ba"\`
- \`reverseSafe('xyz')\` → \`"zyx"\`` }, starter: `function reverseSafe(text) {
  
}`, solution: `function reverseSafe(text) {
  return [...text].reverse().join('');
}`, test: `return jsx({"f":"reverseSafe","args":["'ab😀'","'xyz'"]},["\\"😀ba\\"","\\"zyx\\""]);` } },
    { exercise: { task: { en: `Write the function \`isCapital\`. It says whether a sign is a capital letter from A to Z (numbers 65 to 90).

- \`isCapital('G')\` → \`true\`
- \`isCapital('g')\` → \`false\``, hi: `Function \`isCapital\` likho. Kya sign A se Z ka bada akshar hai (numbers 65 se 90)?

- \`isCapital('G')\` → \`true\`
- \`isCapital('g')\` → \`false\`` }, starter: `function isCapital(sign) {
  
}`, solution: `function isCapital(sign) {
  const n = sign.codePointAt(0);
  return n >= 65 && n <= 90;
}`, test: `return jsx({"f":"isCapital","args":["'G'","'g'","'5'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`textToCodes\`. \`'Hi'\` becomes \`[72, 105]\`.

- \`textToCodes('Hi')\` → \`[72, 105]\`
- \`textToCodes('')\` → \`[]\``, hi: `Function \`textToCodes\` likho. \`'Hi'\` se \`[72, 105]\`.

- \`textToCodes('Hi')\` → \`[72, 105]\`
- \`textToCodes('')\` → \`[]\`` }, starter: `function textToCodes(text) {
  
}`, solution: `function textToCodes(text) {
  return [...text].map((c) => c.codePointAt(0));
}`, test: `return jsx({"f":"textToCodes","args":["'Hi'","''","'AB'"]},["[72, 105]","[]","[65, 66]"]);` } },
    { quiz: [{ q: { en: `Why is \`'😀'.length\` 2?`, hi: `\`'😀'.length\` 2 kyun hai?` }, options: [{ en: '`length` counts places of 16 bits, and the emoji needs two of them', hi: '`length` 16 bit ki jagah ginta hai, emoji ko do chahiye' }, { en: 'An emoji is two letters', hi: 'Emoji do akshar hai' }, { en: 'It is a mistake in the browser', hi: 'Browser ki galti' }], answer: 0, why: { en: 'Take `[...text].length` when people can type emojis.', hi: 'Log emoji likh sakein toh `[...text].length` lo.' } }] },
  ],
};
