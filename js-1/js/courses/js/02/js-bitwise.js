export default {
  id: 'js-bitwise',
  title: { en: 'Bits: & ^ ~ << >> >>> and the vertical bar', hi: 'Bits: & ^ ~ << >> >>> aur khadi line' },
  blocks: [
    { en: `Inside, every number is a row of zeros and ones. 5 is \`101\`: one 4, no 2, one 1. The bit signs work on these digits:

| Sign | Result has a 1 where … |
|---|---|
| \`a & b\` | both have a 1 |
| \`a \\| b\` | at least one has a 1 |
| \`a ^ b\` | exactly one has a 1 |
| \`~a\` | turns every digit round (\`~5\` is \`-6\`) |
| \`a << n\` | moves everything n places to the left (times 2 for each place) |
| \`a >> n\` | to the right (half for each place, without the rest) |
| \`a >>> n\` | the same, but for numbers without sign |

Where is this used? Permissions stored in one number (read = 4, write = 2, run = 1), colours (\`0xFF8800\`), games, compression, hash functions. To see the bits: \`n.toString(2)\`. You can also write numbers directly: \`0b101\` (binary), \`0o17\` (octal), \`0xff\` (hex), and \`1_000_000\` with lines for reading.`, hi: `Andar har number zero aur one ki line hai. 5 \`101\` hai: ek 4, 2 nahi, ek 1. Bit signs inhi digits par kaam karte hain:

| Sign | Result mein 1 wahan … |
|---|---|
| \`a & b\` | dono mein 1 |
| \`a \\| b\` | kam se kam ek mein 1 |
| \`a ^ b\` | theek ek mein 1 |
| \`~a\` | har digit ulta (\`~5\` \`-6\` hai) |
| \`a << n\` | sab n jagah left (har jagah par guna 2) |
| \`a >> n\` | right (har jagah par aadha, remainder nahi) |
| \`a >>> n\` | same, par bina sign wale numbers ke liye |

Kahan use? Permissions ek number mein (read = 4, write = 2, run = 1), colours (\`0xFF8800\`), games, compression, hash functions. Bits dekhne ke liye: \`n.toString(2)\`. Seedha bhi likh sakte ho: \`0b101\` (binary), \`0o17\` (octal), \`0xff\` (hex), aur padhne ke liye \`1_000_000\`.` },
    { title: { en: 'Rights in one number', hi: 'Ek number mein rights' }, code: `const READ = 4, WRITE = 2, RUN = 1;
let rights = READ | RUN;

console.log(rights, rights.toString(2).padStart(3, '0'));
console.log((rights & WRITE) !== 0);
rights |= WRITE;     // give the right
rights &= ~RUN;      // take the right away
console.log(rights.toString(2).padStart(3, '0'));
console.log(1 << 4, 100 >> 1, 7 ^ 2);
console.log(0b101, 0xff, 1_000_000);` },
    { exercise: { task: { en: `Write the function \`isOddBits\`. It says whether a number is odd, with \`&\`: odd numbers end with the bit 1.

- \`isOddBits(7)\` → \`true\`
- \`isOddBits(10)\` → \`false\``, hi: `Function \`isOddBits\` likho. Kya number odd hai, \`&\` se: odd number bit 1 par khatam hote hain.

- \`isOddBits(7)\` → \`true\`
- \`isOddBits(10)\` → \`false\`` }, starter: `function isOddBits(n) {
  
}`, solution: `function isOddBits(n) {
  return (n & 1) === 1;
}`, test: 'return jsx({"f":"isOddBits","args":["7","10","0"],"src":[["/&/","Use the sign &","& sign use karo"]]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`hasRight\`. It says whether the bit \`right\` is set in \`rights\`.

- \`hasRight(5, 4)\` → \`true\`
- \`hasRight(5, 2)\` → \`false\``, hi: `Function \`hasRight\` likho. Kya \`rights\` mein bit \`right\` set hai?

- \`hasRight(5, 4)\` → \`true\`
- \`hasRight(5, 2)\` → \`false\`` }, starter: `function hasRight(rights, right) {
  
}`, solution: `function hasRight(rights, right) {
  return (rights & right) !== 0;
}`, test: 'return jsx({"f":"hasRight","args":["5, 4","5, 2","7, 1"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`giveRight\`. It sets the bit \`right\` in \`rights\`.

- \`giveRight(1, 4)\` → \`5\`
- \`giveRight(5, 4)\` → \`5\``, hi: `Function \`giveRight\` likho. \`rights\` mein bit \`right\` set kare.

- \`giveRight(1, 4)\` → \`5\`
- \`giveRight(5, 4)\` → \`5\`` }, starter: `function giveRight(rights, right) {
  
}`, solution: `function giveRight(rights, right) {
  return rights | right;
}`, test: 'return jsx({"f":"giveRight","args":["1, 4","5, 4","0, 2"]},["5","5","2"]);' } },
    { exercise: { task: { en: `Write the function \`takeRight\`. It removes the bit \`right\` from \`rights\`.

- \`takeRight(7, 2)\` → \`5\`
- \`takeRight(5, 2)\` → \`5\``, hi: `Function \`takeRight\` likho. \`rights\` se bit \`right\` hataye.

- \`takeRight(7, 2)\` → \`5\`
- \`takeRight(5, 2)\` → \`5\`` }, starter: `function takeRight(rights, right) {
  
}`, solution: `function takeRight(rights, right) {
  return rights & ~right;
}`, test: 'return jsx({"f":"takeRight","args":["7, 2","5, 2","4, 4"]},["5","5","0"]);' } },
    { exercise: { task: { en: `Write the function \`toggleBit\`. It turns the bit round: 1 becomes 0, 0 becomes 1.

- \`toggleBit(5, 1)\` → \`4\`
- \`toggleBit(4, 1)\` → \`5\``, hi: `Function \`toggleBit\` likho. Bit ulta kare: 1 ko 0, 0 ko 1.

- \`toggleBit(5, 1)\` → \`4\`
- \`toggleBit(4, 1)\` → \`5\`` }, starter: `function toggleBit(n, bit) {
  
}`, solution: `function toggleBit(n, bit) {
  return n ^ bit;
}`, test: 'return jsx({"f":"toggleBit","args":["5, 1","4, 1","6, 2"]},["4","5","4"]);' } },
    { exercise: { task: { en: `Write the function \`powerOfTwo\`. It gives 2 to the power of \`n\`, only with moving bits.

- \`powerOfTwo(0)\` → \`1\`
- \`powerOfTwo(5)\` → \`32\``, hi: `Function \`powerOfTwo\` likho. 2 ki power \`n\` de, sirf bits khiska kar.

- \`powerOfTwo(0)\` → \`1\`
- \`powerOfTwo(5)\` → \`32\`` }, starter: `function powerOfTwo(n) {
  
}`, solution: `function powerOfTwo(n) {
  return 1 << n;
}`, test: 'return jsx({"f":"powerOfTwo","args":["0","5","10"]},["1","32","1024"]);' } },
    { exercise: { task: { en: `Write the function \`toBinary\`. It gives the number as text of zeros and ones.

- \`toBinary(5)\` → \`"101"\`
- \`toBinary(8)\` → \`"1000"\``, hi: `Function \`toBinary\` likho. Number ko zero-one ke text mein de.

- \`toBinary(5)\` → \`"101"\`
- \`toBinary(8)\` → \`"1000"\`` }, starter: `function toBinary(n) {
  
}`, solution: `function toBinary(n) {
  return n.toString(2);
}`, test: 'return jsx({"f":"toBinary","args":["5","8","255"]},["\\"101\\"","\\"1000\\"","\\"11111111\\""]);' } },
    { exercise: { task: { en: `Write the function \`fromBinary\`. It reads a text of zeros and ones as a number: \`parseInt(text, 2)\`.

- \`fromBinary('101')\` → \`5\`
- \`fromBinary('1111')\` → \`15\``, hi: `Function \`fromBinary\` likho. Zero-one ke text ko number ki tarah padhe: \`parseInt(text, 2)\`.

- \`fromBinary('101')\` → \`5\`
- \`fromBinary('1111')\` → \`15\`` }, starter: `function fromBinary(text) {
  
}`, solution: `function fromBinary(text) {
  return parseInt(text, 2);
}`, test: `return jsx({"f":"fromBinary","args":["'101'","'1111'","'0'"]},["5","15","0"]);` } },
    { exercise: { task: { en: `Write the function \`countBits\`. How many ones are in the binary form of \`n\`?

- \`countBits(5)\` → \`2\`
- \`countBits(255)\` → \`8\``, hi: `Function \`countBits\` likho. \`n\` ke binary roop mein kitne 1 hain?

- \`countBits(5)\` → \`2\`
- \`countBits(255)\` → \`8\`` }, starter: `function countBits(n) {
  
}`, solution: `function countBits(n) {
  return n.toString(2).replaceAll('0', '').length;
}`, test: 'return jsx({"f":"countBits","args":["5","255","0","1024"]},["2","8","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`redPart\`. A colour comes as number like \`0xff8800\`. It gives the red part (the first two hex digits) as number.

- \`redPart(0xff8800)\` → \`255\`
- \`redPart(0x102030)\` → \`16\``, hi: `Function \`redPart\` likho. Colour \`0xff8800\` jaisa number hai. Laal hissa (pehle do hex digits) number mein de.

- \`redPart(0xff8800)\` → \`255\`
- \`redPart(0x102030)\` → \`16\`` }, starter: `function redPart(color) {
  
}`, solution: `function redPart(color) {
  return (color >> 16) & 255;
}`, test: 'return jsx({"f":"redPart","args":["0xff8800","0x102030","0x0000ff"]},["255","16","0"]);' } },
    { exercise: { task: { en: `Write the function \`mixColor\`. It makes one number from red, green and blue (0 to 255 each).

- \`mixColor(255, 136, 0)\` → \`16746496\`
- \`mixColor(16, 32, 48)\` → \`1056816\``, hi: `Function \`mixColor\` likho. Red, green, blue (0 se 255) se ek number banaye.

- \`mixColor(255, 136, 0)\` → \`16746496\`
- \`mixColor(16, 32, 48)\` → \`1056816\`` }, starter: `function mixColor(r, g, b) {
  
}`, solution: `function mixColor(r, g, b) {
  return (r << 16) | (g << 8) | b;
}`, test: 'return jsx({"f":"mixColor","args":["255, 136, 0","16, 32, 48","0, 0, 1"]},["16746496","1056816","1"]);' } },
    { quiz: [{ q: { en: 'What is `6 & 3`? (110 and 011)', hi: '`6 & 3` kya hai? (110 aur 011)' }, options: ['2', '7', '9'], answer: 0, why: { en: 'Only the middle digit is 1 in both: `010`, that is 2.', hi: 'Sirf beech ka digit dono mein 1 hai: `010`, yaani 2.' } }, { q: { en: 'Which sign gives a right that may already be there, without breaking it?', hi: 'Right dena ho jo shayad pehle se ho, bina tode, kaunsa sign?' }, options: ['`|`', '`^`', '`+`'], answer: 0, why: { en: '`|` leaves a 1 as it is. `^` would remove it, `+` would change other bits.', hi: '`|` 1 ko waisa hi rakhta hai. `^` hata deta, `+` doosre bits badal deta.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(8 >> 1, 3 << 2, 5 | 2, 5 & 2);', out: true, answer: '4 12 7 0', why: { en: '1000 is 8; moved one place to the right it is 100.', hi: '1000 matlab 8; ek jagah right 100.' } }] },
  ],
};
