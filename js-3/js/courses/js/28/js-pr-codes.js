export default {
  id: 'js-pr-codes',
  title: { en: 'Codes, ciphers, checks', hi: 'Codes, ciphers, checks' },
  blocks: [
    { exercise: { task: { en: `Write the function \`atbash\`. a ↔ z, b ↔ y … (small letters, others stay).

- \`atbash('abc xyz')\` → \`"zyx cba"\`
- \`atbash('tea')\` → \`"gvz"\``, hi: `Function \`atbash\` likho. a ↔ z, b ↔ y … (chhote letters, baaki waise).

- \`atbash('abc xyz')\` → \`"zyx cba"\`
- \`atbash('tea')\` → \`"gvz"\`` }, starter: `function atbash(t) {
  
}`, solution: `function atbash(t) {
  return t.replace(/[a-z]/g, (c) =>
    String.fromCharCode(219 - c.charCodeAt(0)),
  );
}`, test: `return jsx({"f":"atbash","args":["'abc xyz'","'tea'"]},["\\"zyx cba\\"","\\"gvz\\""]);` } },
    { exercise: { task: { en: `Write the function \`vigenere\`. Shift each letter by the letter of the key (a = 0), key repeated; only small letters.

- \`vigenere('attack', 'key')\` → \`"kxrkgi"\`
- \`vigenere('abc', 'a')\` → \`"abc"\``, hi: `Function \`vigenere\` likho. Har letter ko key ke letter jitna (a = 0) khiskao, key dohraayi; sirf chhote letters.

- \`vigenere('attack', 'key')\` → \`"kxrkgi"\`
- \`vigenere('abc', 'a')\` → \`"abc"\`` }, starter: `function vigenere(t, key) {
  
}`, solution: `function vigenere(t, key) {
  return [...t]
    .map((c, i) =>
      String.fromCharCode(
        97 +
          ((c.charCodeAt(0) - 97 + key.charCodeAt(i % key.length) - 97) %
            26),
      ),
    )
    .join('');
}`, test: `return jsx({"f":"vigenere","args":["'attack', 'key'","'abc', 'a'"]},["\\"kxrkgi\\"","\\"abc\\""]);` } },
    { exercise: { task: { en: `Write the function \`railFence\`. Write in zigzag on 2 lines: first all even places, then all odd ones.

- \`railFence('hello world')\` → \`"hlowrdel ol"\`
- \`railFence('ab')\` → \`"ab"\``, hi: `Function \`railFence\` likho. 2 lines par zigzag: pehle saari even jagah, phir odd.

- \`railFence('hello world')\` → \`"hlowrdel ol"\`
- \`railFence('ab')\` → \`"ab"\`` }, starter: `function railFence(t) {
  
}`, solution: `function railFence(t) {
  return (
    [...t].filter((_, i) => i % 2 === 0).join('') +
    [...t].filter((_, i) => i % 2).join('')
  );
}`, test: `return jsx({"f":"railFence","args":["'hello world'","'ab'"]},["\\"hlowrdel ol\\"","\\"ab\\""]);` } },
    { exercise: { task: { en: `Write the function \`unRail\`. Turn that back.

- \`unRail('hlowrdel ol')\` → \`"hello world"\`
- \`unRail('ab')\` → \`"ab"\``, hi: `Function \`unRail\` likho. Use wapas palto.

- \`unRail('hlowrdel ol')\` → \`"hello world"\`
- \`unRail('ab')\` → \`"ab"\`` }, starter: `function unRail(t) {
  
}`, solution: `function unRail(t) {
  const h = Math.ceil(t.length / 2);
  return [...t.slice(0, h)].map((c, i) => c + (t[h + i] ?? '')).join('');
}`, test: `return jsx({"f":"unRail","args":["'hlowrdel ol'","'ab'"]},["\\"hello world\\"","\\"ab\\""]);` } },
    { exercise: { task: { en: `Write the function \`polybius\`. Letters as row and column in a 5 × 5 square (i and j share a place): a → 11, b → 12 …

- \`polybius('abc')\` → \`"11 12 13"\`
- \`polybius('jazz')\` → \`"24 11 55 55"\``, hi: `Function \`polybius\` likho. Letters 5 × 5 square ki row aur column mein (i aur j ek jagah): a → 11, b → 12 …

- \`polybius('abc')\` → \`"11 12 13"\`
- \`polybius('jazz')\` → \`"24 11 55 55"\`` }, starter: `function polybius(t) {
  
}`, solution: `function polybius(t) {
  return [...t.replaceAll('j', 'i')]
    .map((c) => {
      const i = 'abcdefghiklmnopqrstuvwxyz'.indexOf(c);
      return \`\${Math.floor(i / 5) + 1}\${(i % 5) + 1}\`;
    })
    .join(' ');
}`, test: `return jsx({"f":"polybius","args":["'abc'","'jazz'"]},["\\"11 12 13\\"","\\"24 11 55 55\\""]);` } },
    { exercise: { task: { en: `Write the function \`tapDecode\`. Turn it back: \`'11 12'\` → \`'ab'\`.

- \`tapDecode('11 12 13')\` → \`"abc"\`
- \`tapDecode('44 15 11')\` → \`"tea"\``, hi: `Function \`tapDecode\` likho. Wapas: \`'11 12'\` → \`'ab'\`.

- \`tapDecode('11 12 13')\` → \`"abc"\`
- \`tapDecode('44 15 11')\` → \`"tea"\`` }, starter: `function tapDecode(t) {
  
}`, solution: `function tapDecode(t) {
  return t
    .split(' ')
    .map((p) => 'abcdefghiklmnopqrstuvwxyz'[(p[0] - 1) * 5 + (p[1] - 1)])
    .join('');
}`, test: `return jsx({"f":"tapDecode","args":["'11 12 13'","'44 15 11'"]},["\\"abc\\"","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`morseBack\`. From Morse to text; letters separated by a space, words by \` / \`.

- \`morseBack('... --- ...')\` → \`"sos"\`
- \`morseBack('.... .. / - . .-')\` → \`"hi tea"\``, hi: `Function \`morseBack\` likho. Morse se text; letters space se, words \` / \` se.

- \`morseBack('... --- ...')\` → \`"sos"\`
- \`morseBack('.... .. / - . .-')\` → \`"hi tea"\`` }, starter: `function morseBack(m) {
  
}`, solution: `function morseBack(m) {
  const code =
    '.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..'.split(
      ' ',
    );
  return m
    .split(' / ')
    .map((w) =>
      w
        .split(' ')
        .map((c) => String.fromCharCode(97 + code.indexOf(c)))
        .join(''),
    )
    .join(' ');
}`, test: `return jsx({"f":"morseBack","args":["'... --- ...'","'.... .. / - . .-'"]},["\\"sos\\"","\\"hi tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`natoSpell\`. Spell with words: given \`{ a: 'Alfa', b: 'Bravo' … }\`; unknown signs stay.

- \`natoSpell('Ab1', { a: 'Alfa', b: 'Bravo' })\` → \`"Alfa Bravo 1"\`
- \`natoSpell('', {})\` → \`""\``, hi: `Function \`natoSpell\` likho. Words se spell: \`{ a: 'Alfa', b: 'Bravo' … }\` diya hai; anjaan signs waise.

- \`natoSpell('Ab1', { a: 'Alfa', b: 'Bravo' })\` → \`"Alfa Bravo 1"\`
- \`natoSpell('', {})\` → \`""\`` }, starter: `function natoSpell(t, words) {
  
}`, solution: `function natoSpell(t, words) {
  return [...t.toLowerCase()].map((c) => words[c] ?? c).join(' ');
}`, test: `return jsx({"f":"natoSpell","args":["'Ab1', { a: 'Alfa', b: 'Bravo' }","'', {}"]},["\\"Alfa Bravo 1\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`parityBit\`. Add a digit so that the number of ones is even.

- \`parityBit('1011')\` → \`"10111"\`
- \`parityBit('11')\` → \`"110"\``, hi: `Function \`parityBit\` likho. Aisa digit jodo ki ones ki ginti even ho.

- \`parityBit('1011')\` → \`"10111"\`
- \`parityBit('11')\` → \`"110"\`` }, starter: `function parityBit(bits) {
  
}`, solution: `function parityBit(bits) {
  return bits + ([...bits].filter((b) => b === '1').length % 2);
}`, test: `return jsx({"f":"parityBit","args":["'1011'","'11'","'0'"]},["\\"10111\\"","\\"110\\"","\\"00\\""]);` } },
    { exercise: { task: { en: `Write the function \`hammingDistance\`. In how many places do two texts of the same length differ?

- \`hammingDistance('karolin', 'kathrin')\` → \`3\`
- \`hammingDistance('1011', '1011')\` → \`0\``, hi: `Function \`hammingDistance\` likho. Same length ke do texts kitni jagah alag?

- \`hammingDistance('karolin', 'kathrin')\` → \`3\`
- \`hammingDistance('1011', '1011')\` → \`0\`` }, starter: `function hammingDistance(a, b) {
  
}`, solution: `function hammingDistance(a, b) {
  return [...a].filter((c, i) => c !== b[i]).length;
}`, test: `return jsx({"f":"hammingDistance","args":["'karolin', 'kathrin'","'1011', '1011'"]},["3","0"]);` } },
    { exercise: { task: { en: `Write the function \`eanCheck\`. The last digit of a 13-digit barcode: digits alternately × 1 and × 3 (12 of them), what is missing to the next ten.

- \`eanCheck('400638133393')\` → \`1\`
- \`eanCheck('890103072350')\` → \`6\``, hi: `Function \`eanCheck\` likho. 13 digit barcode ka aakhri digit: 12 digits baari baari × 1 aur × 3, agle das tak jo kami.

- \`eanCheck('400638133393')\` → \`1\`
- \`eanCheck('890103072350')\` → \`6\`` }, starter: `function eanCheck(d) {
  
}`, solution: `function eanCheck(d) {
  return (
    (10 - ([...d].reduce((s, c, i) => s + c * (i % 2 ? 3 : 1), 0) % 10)) %
    10
  );
}`, test: `return jsx({"f":"eanCheck","args":["'400638133393'","'890103072350'"]},["1","6"]);` } },
    { exercise: { task: { en: `Write the function \`isbn10\`. Valid ISBN-10? Digits × 10, 9, 8 … 1, sum divisible by 11; the last may be \`X\` (10).

- \`isbn10('0306406152')\` → \`true\`
- \`isbn10('0306406153')\` → \`false\``, hi: `Function \`isbn10\` likho. Valid ISBN-10? Digits × 10, 9, 8 … 1, jod 11 se divisible; aakhri \`X\` (10) ho sakta hai.

- \`isbn10('0306406152')\` → \`true\`
- \`isbn10('0306406153')\` → \`false\`` }, starter: `function isbn10(t) {
  
}`, solution: `function isbn10(t) {
  return (
    /^\\d{9}[\\dX]$/.test(t) &&
    [...t].reduce(
      (s, c, i) => s + (c === 'X' ? 10 : Number(c)) * (10 - i),
      0,
    ) %
      11 ===
      0
  );
}`, test: `return jsx({"f":"isbn10","args":["'0306406152'","'0306406153'","'043942089X'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`base26\`. Column names of a spreadsheet: 1 → A, 26 → Z, 27 → AA, 703 → AAA.

- \`base26(1)\` → \`"A"\`
- \`base26(27)\` → \`"AA"\``, hi: `Function \`base26\` likho. Spreadsheet ke column naam: 1 → A, 26 → Z, 27 → AA, 703 → AAA.

- \`base26(1)\` → \`"A"\`
- \`base26(27)\` → \`"AA"\`` }, starter: `function base26(n) {
  
}`, solution: `function base26(n) {
  let s = '';
  while (n > 0) {
    n--;
    s = String.fromCharCode(65 + (n % 26)) + s;
    n = Math.floor(n / 26);
  }
  return s;
}`, test: 'return jsx({"f":"base26","args":["1","27","703"]},["\\"A\\"","\\"AA\\"","\\"AAA\\""]);' } },
    { exercise: { task: { en: `Write the function \`fromBase26\`. The opposite: \`'AB'\` → 28.

- \`fromBase26('AB')\` → \`28\`
- \`fromBase26('Z')\` → \`26\``, hi: `Function \`fromBase26\` likho. Ulta: \`'AB'\` → 28.

- \`fromBase26('AB')\` → \`28\`
- \`fromBase26('Z')\` → \`26\`` }, starter: `function fromBase26(t) {
  
}`, solution: `function fromBase26(t) {
  return [...t].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
}`, test: `return jsx({"f":"fromBase26","args":["'AB'","'Z'","'AAA'"]},["28","26","703"]);` } },
    { exercise: { task: { en: `Write the function \`toBase62\`. Number to a short text with \`0-9a-zA-Z\` (for short links).

- \`toBase62(0)\` → \`"0"\`
- \`toBase62(61)\` → \`"Z"\``, hi: `Function \`toBase62\` likho. Number se chhota text \`0-9a-zA-Z\` mein (short links ke liye).

- \`toBase62(0)\` → \`"0"\`
- \`toBase62(61)\` → \`"Z"\`` }, starter: `function toBase62(n) {
  
}`, solution: `function toBase62(n) {
  const a =
    '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let s = '';
  do {
    s = a[n % 62] + s;
    n = Math.floor(n / 62);
  } while (n);
  return s;
}`, test: 'return jsx({"f":"toBase62","args":["0","61","123456789"]},["\\"0\\"","\\"Z\\"","\\"8m0Kx\\""]);' } },
    { exercise: { task: { en: `Write the function \`crcSimple\`. A simple check number: start 0; for each sign \`x = (x * 31 + code) % 65536\`. Give 4 hex digits.

- \`crcSimple('hello')\` → \`"18d2"\`
- \`crcSimple('')\` → \`"0000"\``, hi: `Function \`crcSimple\` likho. Simple check number: 0 se; har sign par \`x = (x * 31 + code) % 65536\`. 4 hex digits do.

- \`crcSimple('hello')\` → \`"18d2"\`
- \`crcSimple('')\` → \`"0000"\`` }, starter: `function crcSimple(t) {
  
}`, solution: `function crcSimple(t) {
  return [...t]
    .reduce((x, c) => (x * 31 + c.charCodeAt(0)) % 65536, 0)
    .toString(16)
    .padStart(4, '0');
}`, test: `return jsx({"f":"crcSimple","args":["'hello'","''"]},["\\"18d2\\"","\\"0000\\""]);` } },
    { exercise: { task: { en: `Write the function \`binaryToText\`. \`'01001000 01101001'\` → \`'Hi'\`.

- \`binaryToText('01001000 01101001')\` → \`"Hi"\`
- \`binaryToText('01000001')\` → \`"A"\``, hi: `Function \`binaryToText\` likho. \`'01001000 01101001'\` → \`'Hi'\`.

- \`binaryToText('01001000 01101001')\` → \`"Hi"\`
- \`binaryToText('01000001')\` → \`"A"\`` }, starter: `function binaryToText(t) {
  
}`, solution: `function binaryToText(t) {
  return t
    .split(' ')
    .map((b) => String.fromCharCode(parseInt(b, 2)))
    .join('');
}`, test: `return jsx({"f":"binaryToText","args":["'01001000 01101001'","'01000001'"]},["\\"Hi\\"","\\"A\\""]);` } },
    { exercise: { task: { en: `Write the function \`grayCode\`. All Gray codes with \`n\` bits: neighbours differ in one bit (\`i ^ (i >> 1)\`).

- \`grayCode(2)\` → \`["00", "01", "11", "10"]\`
- \`grayCode(1)\` → \`["0", "1"]\``, hi: `Function \`grayCode\` likho. \`n\` bits ke saare Gray codes: padosi ek bit alag (\`i ^ (i >> 1)\`).

- \`grayCode(2)\` → \`["00", "01", "11", "10"]\`
- \`grayCode(1)\` → \`["0", "1"]\`` }, starter: `function grayCode(n) {
  
}`, solution: `function grayCode(n) {
  return Array.from({ length: 2 ** n }, (_, i) =>
    (i ^ (i >> 1)).toString(2).padStart(n, '0'),
  );
}`, test: 'return jsx({"f":"grayCode","args":["2","1"]},["[\\"00\\", \\"01\\", \\"11\\", \\"10\\"]","[\\"0\\", \\"1\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`permissionText\`. Unix rights: 754 → \`'rwxr-xr--'\`.

- \`permissionText('754')\` → \`"rwxr-xr--"\`
- \`permissionText('600')\` → \`"rw-------"\``, hi: `Function \`permissionText\` likho. Unix rights: 754 → \`'rwxr-xr--'\`.

- \`permissionText('754')\` → \`"rwxr-xr--"\`
- \`permissionText('600')\` → \`"rw-------"\`` }, starter: `function permissionText(t) {
  
}`, solution: `function permissionText(t) {
  return [...t]
    .map(
      (d) =>
        (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-'),
    )
    .join('');
}`, test: `return jsx({"f":"permissionText","args":["'754'","'600'","'777'"]},["\\"rwxr-xr--\\"","\\"rw-------\\"","\\"rwxrwxrwx\\""]);` } },
    { exercise: { task: { en: `Write the function \`ipToNumber\`. \`'192.168.1.10'\` as one number.

- \`ipToNumber('192.168.1.10')\` → \`3232235786\`
- \`ipToNumber('0.0.1.0')\` → \`256\``, hi: `Function \`ipToNumber\` likho. \`'192.168.1.10'\` ek number mein.

- \`ipToNumber('192.168.1.10')\` → \`3232235786\`
- \`ipToNumber('0.0.1.0')\` → \`256\`` }, starter: `function ipToNumber(ip) {
  
}`, solution: `function ipToNumber(ip) {
  return ip.split('.').reduce((n, p) => n * 256 + Number(p), 0);
}`, test: `return jsx({"f":"ipToNumber","args":["'192.168.1.10'","'0.0.1.0'"]},["3232235786","256"]);` } },
    { exercise: { task: { en: `Write the function \`sameNetwork\`. Do two addresses belong to the same network \`/bits\`?

- \`sameNetwork('192.168.1.10', '192.168.1.200', 24)\` → \`true\`
- \`sameNetwork('10.0.0.1', '10.1.0.1', 16)\` → \`false\``, hi: `Function \`sameNetwork\` likho. Kya do addresses same network \`/bits\` mein?

- \`sameNetwork('192.168.1.10', '192.168.1.200', 24)\` → \`true\`
- \`sameNetwork('10.0.0.1', '10.1.0.1', 16)\` → \`false\`` }, starter: `function sameNetwork(a, b, bits) {
  
}`, solution: `function sameNetwork(a, b, bits) {
  const n = (ip) => ip.split('.').reduce((s, p) => s * 256 + Number(p), 0);
  const size = 2 ** (32 - bits);
  return Math.floor(n(a) / size) === Math.floor(n(b) / size);
}`, test: `return jsx({"f":"sameNetwork","args":["'192.168.1.10', '192.168.1.200', 24","'10.0.0.1', '10.1.0.1', 16","'10.0.0.1', '10.0.0.6', 30"]},["true","false","false"]);` } },
  ],
};
