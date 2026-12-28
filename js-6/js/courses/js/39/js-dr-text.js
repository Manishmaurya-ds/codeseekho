export default {
  id: 'js-dr-text',
  title: { en: 'Speed drills: text methods', hi: 'Speed drills: text methods' },
  blocks: [
    { en: 'A drill takes one minute. The task names the tool; you write the line. Repeat a lesson on three days one after the other, and you will never have to look these up again. That is exactly how musicians practise scales.', hi: 'Ek drill ek minute. Task tool ka naam batata hai, tum line likho. Ek lesson teen din lagataar repeat karo, phir kabhi dekhna nahi padega. Musicians bhi scales aise hi practice karte hain.' },
    { exercise: { task: { en: `Write the function \`lastSign\`. \`at\`: The last sign of the text.

- \`lastSign('tea')\` → \`"a"\`
- \`lastSign('x')\` → \`"x"\``, hi: `Function \`lastSign\` likho. \`at\`: Text ka aakhri sign.

- \`lastSign('tea')\` → \`"a"\`
- \`lastSign('x')\` → \`"x"\`` }, starter: `function lastSign(t) {
  
}`, solution: `function lastSign(t) {
  return t.at(-1);
}`, test: `return jsx({"f":"lastSign","args":["'tea'","'x'"],"src":[["/\\\\.at\\\\(/","Use \`at\` here","Yahan \`at\` use karo"]]},["\\"a\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`codeOfFirst\`. \`charCodeAt\`: The code number of the first sign.

- \`codeOfFirst('A')\` → \`65\`
- \`codeOfFirst('a')\` → \`97\``, hi: `Function \`codeOfFirst\` likho. \`charCodeAt\`: Pehle sign ka code number.

- \`codeOfFirst('A')\` → \`65\`
- \`codeOfFirst('a')\` → \`97\`` }, starter: `function codeOfFirst(t) {
  
}`, solution: `function codeOfFirst(t) {
  return t.charCodeAt(0);
}`, test: `return jsx({"f":"codeOfFirst","args":["'A'","'a'"],"src":[["/\\\\.charCodeAt\\\\(/","Use \`charCodeAt\` here","Yahan \`charCodeAt\` use karo"]]},["65","97"]);` } },
    { exercise: { task: { en: `Write the function \`emojiCode\`. \`codePointAt\`: The complete code of an emoji.

- \`emojiCode('😀')\` → \`128512\`
- \`emojiCode('A')\` → \`65\``, hi: `Function \`emojiCode\` likho. \`codePointAt\`: Emoji ka poora code.

- \`emojiCode('😀')\` → \`128512\`
- \`emojiCode('A')\` → \`65\`` }, starter: `function emojiCode(t) {
  
}`, solution: `function emojiCode(t) {
  return t.codePointAt(0);
}`, test: `return jsx({"f":"emojiCode","args":["'😀'","'A'"],"src":[["/\\\\.codePointAt\\\\(/","Use \`codePointAt\` here","Yahan \`codePointAt\` use karo"]]},["128512","65"]);` } },
    { exercise: { task: { en: `Write the function \`signFromCode\`. \`String.fromCodePoint\`: The sign that belongs to a code.

- \`signFromCode(128512)\` → \`"😀"\`
- \`signFromCode(65)\` → \`"A"\``, hi: `Function \`signFromCode\` likho. \`String.fromCodePoint\`: Code ka sign.

- \`signFromCode(128512)\` → \`"😀"\`
- \`signFromCode(65)\` → \`"A"\`` }, starter: `function signFromCode(n) {
  
}`, solution: `function signFromCode(n) {
  return String.fromCodePoint(n);
}`, test: 'return jsx({"f":"signFromCode","args":["128512","65"],"src":[["/String\\\\.fromCodePoint/","Use `String.fromCodePoint` here","Yahan `String.fromCodePoint` use karo"]]},["\\"😀\\"","\\"A\\""]);' } },
    { exercise: { task: { en: `Write the function \`codesToWord\`. \`String.fromCharCode\`: A list of codes as a word.

- \`codesToWord([116, 101, 97])\` → \`"tea"\`
- \`codesToWord([])\` → \`""\``, hi: `Function \`codesToWord\` likho. \`String.fromCharCode\`: Codes ki list ka word.

- \`codesToWord([116, 101, 97])\` → \`"tea"\`
- \`codesToWord([])\` → \`""\`` }, starter: `function codesToWord(l) {
  
}`, solution: `function codesToWord(l) {
  return String.fromCharCode(...l);
}`, test: 'return jsx({"f":"codesToWord","args":["[116, 101, 97]","[]"],"src":[["/String\\\\.fromCharCode/","Use `String.fromCharCode` here","Yahan `String.fromCharCode` use karo"]]},["\\"tea\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`gluedTexts\`. \`concat\`: Three texts one after the other.

- \`gluedTexts('a', 'b', 'c')\` → \`"abc"\`
- \`gluedTexts('', 'x', '')\` → \`"x"\``, hi: `Function \`gluedTexts\` likho. \`concat\`: Teen texts ek ke baad ek.

- \`gluedTexts('a', 'b', 'c')\` → \`"abc"\`
- \`gluedTexts('', 'x', '')\` → \`"x"\`` }, starter: `function gluedTexts(a, b, c) {
  
}`, solution: `function gluedTexts(a, b, c) {
  return a.concat(b, c);
}`, test: `return jsx({"f":"gluedTexts","args":["'a', 'b', 'c'","'', 'x', ''"],"src":[["/\\\\.concat\\\\(/","Use \`concat\` here","Yahan \`concat\` use karo"]]},["\\"abc\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`isPdf\`. \`endsWith\`: Is it a PDF file (\`.pdf\`)?

- \`isPdf('bill.pdf')\` → \`true\`
- \`isPdf('bill.png')\` → \`false\``, hi: `Function \`isPdf\` likho. \`endsWith\`: Kya PDF file (\`.pdf\`) hai?

- \`isPdf('bill.pdf')\` → \`true\`
- \`isPdf('bill.png')\` → \`false\`` }, starter: `function isPdf(n) {
  
}`, solution: `function isPdf(n) {
  return n.endsWith('.pdf');
}`, test: `return jsx({"f":"isPdf","args":["'bill.pdf'","'bill.png'"],"src":[["/\\\\.endsWith\\\\(/","Use \`endsWith\` here","Yahan \`endsWith\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`isSecureLink\`. \`startsWith\`: Does the address begin with \`https://\`?

- \`isSecureLink('https://a.in')\` → \`true\`
- \`isSecureLink('http://a.in')\` → \`false\``, hi: `Function \`isSecureLink\` likho. \`startsWith\`: Kya address \`https://\` se shuru?

- \`isSecureLink('https://a.in')\` → \`true\`
- \`isSecureLink('http://a.in')\` → \`false\`` }, starter: `function isSecureLink(u) {
  
}`, solution: `function isSecureLink(u) {
  return u.startsWith('https://');
}`, test: `return jsx({"f":"isSecureLink","args":["'https://a.in'","'http://a.in'"],"src":[["/\\\\.startsWith\\\\(/","Use \`startsWith\` here","Yahan \`startsWith\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`mentions\`. \`includes\`: Does the text contain the word?

- \`mentions('hot tea', 'tea')\` → \`true\`
- \`mentions('milk', 'tea')\` → \`false\``, hi: `Function \`mentions\` likho. \`includes\`: Text mein word hai?

- \`mentions('hot tea', 'tea')\` → \`true\`
- \`mentions('milk', 'tea')\` → \`false\`` }, starter: `function mentions(t, w) {
  
}`, solution: `function mentions(t, w) {
  return t.includes(w);
}`, test: `return jsx({"f":"mentions","args":["'hot tea', 'tea'","'milk', 'tea'"],"src":[["/\\\\.includes\\\\(/","Use \`includes\` here","Yahan \`includes\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`firstPlace\`. \`indexOf\`: The first place of the sign, or -1.

- \`firstPlace('banana', 'n')\` → \`2\`
- \`firstPlace('tea', 'x')\` → \`-1\``, hi: `Function \`firstPlace\` likho. \`indexOf\`: Sign ki pehli jagah, ya -1.

- \`firstPlace('banana', 'n')\` → \`2\`
- \`firstPlace('tea', 'x')\` → \`-1\`` }, starter: `function firstPlace(t, c) {
  
}`, solution: `function firstPlace(t, c) {
  return t.indexOf(c);
}`, test: `return jsx({"f":"firstPlace","args":["'banana', 'n'","'tea', 'x'"],"src":[["/\\\\.indexOf\\\\(/","Use \`indexOf\` here","Yahan \`indexOf\` use karo"]]},["2","-1"]);` } },
    { exercise: { task: { en: `Write the function \`lastPlace\`. \`lastIndexOf\`: The last place of the sign.

- \`lastPlace('banana', 'n')\` → \`4\`
- \`lastPlace('tea', 't')\` → \`0\``, hi: `Function \`lastPlace\` likho. \`lastIndexOf\`: Sign ki aakhri jagah.

- \`lastPlace('banana', 'n')\` → \`4\`
- \`lastPlace('tea', 't')\` → \`0\`` }, starter: `function lastPlace(t, c) {
  
}`, solution: `function lastPlace(t, c) {
  return t.lastIndexOf(c);
}`, test: `return jsx({"f":"lastPlace","args":["'banana', 'n'","'tea', 't'"],"src":[["/\\\\.lastIndexOf\\\\(/","Use \`lastIndexOf\` here","Yahan \`lastIndexOf\` use karo"]]},["4","0"]);` } },
    { exercise: { task: { en: `Write the function \`beforeInDictionary\`. \`localeCompare\`: Does \`a\` come before \`b\` in the dictionary?

- \`beforeInDictionary('äpfel', 'birne')\` → \`true\`
- \`beforeInDictionary('tea', 'cup')\` → \`false\``, hi: `Function \`beforeInDictionary\` likho. \`localeCompare\`: Dictionary mein \`a\` \`b\` se pehle?

- \`beforeInDictionary('äpfel', 'birne')\` → \`true\`
- \`beforeInDictionary('tea', 'cup')\` → \`false\`` }, starter: `function beforeInDictionary(a, b) {
  
}`, solution: `function beforeInDictionary(a, b) {
  return a.localeCompare(b) < 0;
}`, test: `return jsx({"f":"beforeInDictionary","args":["'äpfel', 'birne'","'tea', 'cup'"],"src":[["/\\\\.localeCompare\\\\(/","Use \`localeCompare\` here","Yahan \`localeCompare\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`firstNumberIn\`. \`match\`: The first number of the text, as text, or null.

- \`firstNumberIn('Room 42, bed 7')\` → \`"42"\`
- \`firstNumberIn('none')\` → \`null\``, hi: `Function \`firstNumberIn\` likho. \`match\`: Text ka pehla number text mein, ya null.

- \`firstNumberIn('Room 42, bed 7')\` → \`"42"\`
- \`firstNumberIn('none')\` → \`null\`` }, starter: `function firstNumberIn(t) {
  
}`, solution: `function firstNumberIn(t) {
  return t.match(/\\d+/)?.[0] ?? null;
}`, test: `return jsx({"f":"firstNumberIn","args":["'Room 42, bed 7'","'none'"],"src":[["/\\\\.match\\\\(/","Use \`match\` here","Yahan \`match\` use karo"]]},["\\"42\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`capitalsIn\`. \`matchAll\`: All big letters with their place: \`['T', 0]\`.

- \`capitalsIn('Tea for You')\` → \`[["T", 0], ["Y", 8]]\`
- \`capitalsIn('x')\` → \`[]\``, hi: `Function \`capitalsIn\` likho. \`matchAll\`: Saare bade letters jagah ke saath: \`['T', 0]\`.

- \`capitalsIn('Tea for You')\` → \`[["T", 0], ["Y", 8]]\`
- \`capitalsIn('x')\` → \`[]\`` }, starter: `function capitalsIn(t) {
  
}`, solution: `function capitalsIn(t) {
  return [...t.matchAll(/[A-Z]/g)].map((m) => [m[0], m.index]);
}`, test: `return jsx({"f":"capitalsIn","args":["'Tea for You'","'x'"],"src":[["/\\\\.matchAll\\\\(/","Use \`matchAll\` here","Yahan \`matchAll\` use karo"]]},["[[\\"T\\", 0], [\\"Y\\", 8]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`plainLetters\`. \`normalize\`: Remove accents: \`é\` → \`e\` (\`'NFD'\`, then delete \`\\p{M}\`).

- \`plainLetters('café crème')\` → \`"cafe creme"\`
- \`plainLetters('tea')\` → \`"tea"\``, hi: `Function \`plainLetters\` likho. \`normalize\`: Accents hatao: \`é\` → \`e\` (\`'NFD'\`, phir \`\\p{M}\` hatao).

- \`plainLetters('café crème')\` → \`"cafe creme"\`
- \`plainLetters('tea')\` → \`"tea"\`` }, starter: `function plainLetters(t) {
  
}`, solution: `function plainLetters(t) {
  return t.normalize('NFD').replace(/\\p{M}/gu, '');
}`, test: `return jsx({"f":"plainLetters","args":["'café crème'","'tea'"],"src":[["/\\\\.normalize\\\\(/","Use \`normalize\` here","Yahan \`normalize\` use karo"]]},["\\"cafe creme\\"","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`dottedName\`. \`padEnd\`: Fill the name with dots up to 10 signs.

- \`dottedName('Tea')\` → \`"Tea......."\`
- \`dottedName('Chocolate cake')\` → \`"Chocolate cake"\``, hi: `Function \`dottedName\` likho. \`padEnd\`: Naam ko dots se 10 signs tak bharo.

- \`dottedName('Tea')\` → \`"Tea......."\`
- \`dottedName('Chocolate cake')\` → \`"Chocolate cake"\`` }, starter: `function dottedName(t) {
  
}`, solution: `function dottedName(t) {
  return t.padEnd(10, '.');
}`, test: `return jsx({"f":"dottedName","args":["'Tea'","'Chocolate cake'"],"src":[["/\\\\.padEnd\\\\(/","Use \`padEnd\` here","Yahan \`padEnd\` use karo"]]},["\\"Tea.......\\"","\\"Chocolate cake\\""]);` } },
    { exercise: { task: { en: `Write the function \`ticketCode\`. \`padStart\`: Fill with zeros in front up to 4 signs.

- \`ticketCode('7')\` → \`"0007"\`
- \`ticketCode('12345')\` → \`"12345"\``, hi: `Function \`ticketCode\` likho. \`padStart\`: Aage zeros se 4 signs tak.

- \`ticketCode('7')\` → \`"0007"\`
- \`ticketCode('12345')\` → \`"12345"\`` }, starter: `function ticketCode(t) {
  
}`, solution: `function ticketCode(t) {
  return t.padStart(4, '0');
}`, test: `return jsx({"f":"ticketCode","args":["'7'","'12345'"],"src":[["/\\\\.padStart\\\\(/","Use \`padStart\` here","Yahan \`padStart\` use karo"]]},["\\"0007\\"","\\"12345\\""]);` } },
    { exercise: { task: { en: `Write the function \`hillLine\`. \`repeat\`: \`n\` times the sign \`^\`.

- \`hillLine(4)\` → \`"^^^^"\`
- \`hillLine(0)\` → \`""\``, hi: `Function \`hillLine\` likho. \`repeat\`: Sign \`^\` \`n\` baar.

- \`hillLine(4)\` → \`"^^^^"\`
- \`hillLine(0)\` → \`""\`` }, starter: `function hillLine(n) {
  
}`, solution: `function hillLine(n) {
  return '^'.repeat(n);
}`, test: 'return jsx({"f":"hillLine","args":["4","0"],"src":[["/\\\\.repeat\\\\(/","Use `repeat` here","Yahan `repeat` use karo"]]},["\\"^^^^\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`firstSpaceDash\`. \`replace\`: Only the first space becomes a dash.

- \`firstSpaceDash('a b c')\` → \`"a-b c"\`
- \`firstSpaceDash('abc')\` → \`"abc"\``, hi: `Function \`firstSpaceDash\` likho. \`replace\`: Sirf pehla space dash bane.

- \`firstSpaceDash('a b c')\` → \`"a-b c"\`
- \`firstSpaceDash('abc')\` → \`"abc"\`` }, starter: `function firstSpaceDash(t) {
  
}`, solution: `function firstSpaceDash(t) {
  return t.replace(' ', '-');
}`, test: `return jsx({"f":"firstSpaceDash","args":["'a b c'","'abc'"],"src":[["/\\\\.replace\\\\(/","Use \`replace\` here","Yahan \`replace\` use karo"]]},["\\"a-b c\\"","\\"abc\\""]);` } },
    { exercise: { task: { en: `Write the function \`allSpacesDash\`. \`replaceAll\`: All spaces become dashes.

- \`allSpacesDash('a b c')\` → \`"a-b-c"\`
- \`allSpacesDash('abc')\` → \`"abc"\``, hi: `Function \`allSpacesDash\` likho. \`replaceAll\`: Saare spaces dash banein.

- \`allSpacesDash('a b c')\` → \`"a-b-c"\`
- \`allSpacesDash('abc')\` → \`"abc"\`` }, starter: `function allSpacesDash(t) {
  
}`, solution: `function allSpacesDash(t) {
  return t.replaceAll(' ', '-');
}`, test: `return jsx({"f":"allSpacesDash","args":["'a b c'","'abc'"],"src":[["/\\\\.replaceAll\\\\(/","Use \`replaceAll\` here","Yahan \`replaceAll\` use karo"]]},["\\"a-b-c\\"","\\"abc\\""]);` } },
    { exercise: { task: { en: `Write the function \`placeOfDigit\`. \`search\`: The place of the first digit, or -1.

- \`placeOfDigit('ab7c')\` → \`2\`
- \`placeOfDigit('tea')\` → \`-1\``, hi: `Function \`placeOfDigit\` likho. \`search\`: Pehle digit ki jagah, ya -1.

- \`placeOfDigit('ab7c')\` → \`2\`
- \`placeOfDigit('tea')\` → \`-1\`` }, starter: `function placeOfDigit(t) {
  
}`, solution: `function placeOfDigit(t) {
  return t.search(/\\d/);
}`, test: `return jsx({"f":"placeOfDigit","args":["'ab7c'","'tea'"],"src":[["/\\\\.search\\\\(/","Use \`search\` here","Yahan \`search\` use karo"]]},["2","-1"]);` } },
    { exercise: { task: { en: `Write the function \`withoutBorder\`. \`slice\`: The text without its first and last sign.

- \`withoutBorder('[tea]')\` → \`"tea"\`
- \`withoutBorder('ab')\` → \`""\``, hi: `Function \`withoutBorder\` likho. \`slice\`: Text bina pehle aur aakhri sign.

- \`withoutBorder('[tea]')\` → \`"tea"\`
- \`withoutBorder('ab')\` → \`""\`` }, starter: `function withoutBorder(t) {
  
}`, solution: `function withoutBorder(t) {
  return t.slice(1, -1);
}`, test: `return jsx({"f":"withoutBorder","args":["'[tea]'","'ab'"],"src":[["/\\\\.slice\\\\(/","Use \`slice\` here","Yahan \`slice\` use karo"]]},["\\"tea\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`pathParts\`. \`split\`: Cut a path at \`/\`.

- \`pathParts('a/b/c')\` → \`["a", "b", "c"]\`
- \`pathParts('a')\` → \`["a"]\``, hi: `Function \`pathParts\` likho. \`split\`: Path ko \`/\` par kaato.

- \`pathParts('a/b/c')\` → \`["a", "b", "c"]\`
- \`pathParts('a')\` → \`["a"]\`` }, starter: `function pathParts(p) {
  
}`, solution: `function pathParts(p) {
  return p.split('/');
}`, test: `return jsx({"f":"pathParts","args":["'a/b/c'","'a'"],"src":[["/\\\\.split\\\\(/","Use \`split\` here","Yahan \`split\` use karo"]]},["[\\"a\\", \\"b\\", \\"c\\"]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`partOfText\`. \`substring\`: From place 2 up to place 5 (not included).

- \`partOfText('JavaScript')\` → \`"vaS"\`
- \`partOfText('tea')\` → \`"a"\``, hi: `Function \`partOfText\` likho. \`substring\`: Jagah 2 se 5 tak (5 nahi).

- \`partOfText('JavaScript')\` → \`"vaS"\`
- \`partOfText('tea')\` → \`"a"\`` }, starter: `function partOfText(t) {
  
}`, solution: `function partOfText(t) {
  return t.substring(2, 5);
}`, test: `return jsx({"f":"partOfText","args":["'JavaScript'","'tea'"],"src":[["/\\\\.substring\\\\(/","Use \`substring\` here","Yahan \`substring\` use karo"]]},["\\"vaS\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`sameMail\`. \`toLowerCase\`: Are two mail addresses the same, no matter how they are spelled?

- \`sameMail('Mia@A.in', 'mia@a.in')\` → \`true\`
- \`sameMail('a', 'b')\` → \`false\``, hi: `Function \`sameMail\` likho. \`toLowerCase\`: Kya do mail addresses same, bada-chhota matter nahi?

- \`sameMail('Mia@A.in', 'mia@a.in')\` → \`true\`
- \`sameMail('a', 'b')\` → \`false\`` }, starter: `function sameMail(a, b) {
  
}`, solution: `function sameMail(a, b) {
  return a.toLowerCase() === b.toLowerCase();
}`, test: `return jsx({"f":"sameMail","args":["'Mia@A.in', 'mia@a.in'","'a', 'b'"],"src":[["/\\\\.toLowerCase\\\\(/","Use \`toLowerCase\` here","Yahan \`toLowerCase\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`loudText\`. \`toUpperCase\`: Shout: big letters and \`!\`.

- \`loudText('tea')\` → \`"TEA!"\`
- \`loudText('')\` → \`"!"\``, hi: `Function \`loudText\` likho. \`toUpperCase\`: Chillao: bade letters aur \`!\`.

- \`loudText('tea')\` → \`"TEA!"\`
- \`loudText('')\` → \`"!"\`` }, starter: `function loudText(t) {
  
}`, solution: `function loudText(t) {
  return \`\${t.toUpperCase()}!\`;
}`, test: `return jsx({"f":"loudText","args":["'tea'","''"],"src":[["/\\\\.toUpperCase\\\\(/","Use \`toUpperCase\` here","Yahan \`toUpperCase\` use karo"]]},["\\"TEA!\\"","\\"!\\""]);` } },
    { exercise: { task: { en: `Write the function \`reallyEmpty\`. \`trim\`: Is the text empty or only spaces?

- \`reallyEmpty('  ')\` → \`true\`
- \`reallyEmpty(' a ')\` → \`false\``, hi: `Function \`reallyEmpty\` likho. \`trim\`: Kya text khaali ya sirf spaces?

- \`reallyEmpty('  ')\` → \`true\`
- \`reallyEmpty(' a ')\` → \`false\`` }, starter: `function reallyEmpty(t) {
  
}`, solution: `function reallyEmpty(t) {
  return t.trim() === '';
}`, test: `return jsx({"f":"reallyEmpty","args":["'  '","' a '"],"src":[["/\\\\.trim\\\\(/","Use \`trim\` here","Yahan \`trim\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`tidyLines\`. \`trimEnd\`: Remove spaces at the end of every line.

- \`tidyLines('a  \\nb ')\` → \`"a\\nb"\`
- \`tidyLines('x')\` → \`"x"\``, hi: `Function \`tidyLines\` likho. \`trimEnd\`: Har line ke ant ke spaces hatao.

- \`tidyLines('a  \\nb ')\` → \`"a\\nb"\`
- \`tidyLines('x')\` → \`"x"\`` }, starter: `function tidyLines(t) {
  
}`, solution: `function tidyLines(t) {
  return t
    .split('\\n')
    .map((l) => l.trimEnd())
    .join('\\n');
}`, test: `return jsx({"f":"tidyLines","args":["'a  \\\\nb '","'x'"],"src":[["/\\\\.trimEnd\\\\(/","Use \`trimEnd\` here","Yahan \`trimEnd\` use karo"]]},["\\"a\\\\nb\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`indentOf\`. \`trimStart\`: How many spaces are in front?

- \`indentOf('   tea')\` → \`3\`
- \`indentOf('tea ')\` → \`0\``, hi: `Function \`indentOf\` likho. \`trimStart\`: Aage kitne spaces?

- \`indentOf('   tea')\` → \`3\`
- \`indentOf('tea ')\` → \`0\`` }, starter: `function indentOf(t) {
  
}`, solution: `function indentOf(t) {
  return t.length - t.trimStart().length;
}`, test: `return jsx({"f":"indentOf","args":["'   tea'","'tea '"],"src":[["/\\\\.trimStart\\\\(/","Use \`trimStart\` here","Yahan \`trimStart\` use karo"]]},["3","0"]);` } },
  ],
};
