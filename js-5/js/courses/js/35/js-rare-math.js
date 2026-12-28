export default {
  id: 'js-rare-math',
  title: { en: 'Math for bits and exact sums', hi: 'Bits aur exact jod wala Math' },
  blocks: [
    { en: 'Behind every number is a piece of memory: 64 bits for a normal number, 32 bits as soon as you use `|`, `&` or `<<`. These functions show you the machine underneath. Graphics, games, encryption and sound programs need them every day.', hi: 'Har number ke peeche memory: normal number 64 bits, `|`, `&`, `<<` lagate hi 32 bits. Ye functions neeche ki machine dikhate hain. Graphics, games, encryption, sound programs roz inhe use karte hain.' },
    { title: { en: 'Five tools at a glance', hi: 'Paanch tools ek nazar mein' }, code: `console.log(Math.clz32(1)); // 31 zeros stand in front of the 1
console.log(Math.imul(3, 4)); // whole 32-bit multiplication
console.log(Math.fround(0.1)); // 0.1 as a graphics card stores it
console.log(Math.f16round(0.1)); // even less exact: half precision
console.log(0.1 + 0.2 + 0.3, Math.sumPrecise([0.1, 0.2, 0.3]));` },
    { exercise: { task: { en: `Write the function \`bitsNeeded\`. How many bits does the whole number \`n\` ≥ 0 need (5 = 101 → 3)? Use \`Math.clz32\`. For 0: 1.

- \`bitsNeeded(5)\` → \`3\`
- \`bitsNeeded(0)\` → \`1\``, hi: `Function \`bitsNeeded\` likho. Poore number \`n\` ≥ 0 ko kitne bits chahiye (5 = 101 → 3)? \`Math.clz32\` use karo. 0 ke liye 1.

- \`bitsNeeded(5)\` → \`3\`
- \`bitsNeeded(0)\` → \`1\`` }, starter: `function bitsNeeded(n) {
  
}`, solution: `function bitsNeeded(n) {
  return Math.max(1, 32 - Math.clz32(n));
}`, test: 'return jsx({"f":"bitsNeeded","args":["5","0","255","256"]},["3","1","8","9"]);' } },
    { exercise: { task: { en: `Write the function \`nextPowerOfTwo\`. The smallest power of two that is ≥ \`n\` (\`n\` ≥ 1), without a loop: textures on graphics cards need such sizes.

- \`nextPowerOfTwo(1)\` → \`1\`
- \`nextPowerOfTwo(5)\` → \`8\``, hi: `Function \`nextPowerOfTwo\` likho. Sabse chhoti power of two jo ≥ \`n\` (\`n\` ≥ 1), bina loop: graphics card ke textures ko aise sizes chahiye.

- \`nextPowerOfTwo(1)\` → \`1\`
- \`nextPowerOfTwo(5)\` → \`8\`` }, starter: `function nextPowerOfTwo(n) {
  
}`, solution: `function nextPowerOfTwo(n) {
  return 2 ** (32 - Math.clz32(n - 1));
}`, test: 'return jsx({"f":"nextPowerOfTwo","args":["1","5","64","1000"]},["1","8","64","1024"]);' } },
    { exercise: { task: { en: `Write the function \`wrap32\`. Multiply two whole numbers as a 32-bit machine does: what is too big is cut off (\`Math.imul\`).

- \`wrap32(3, 4)\` → \`12\`
- \`wrap32(65536, 65536)\` → \`0\``, hi: `Function \`wrap32\` likho. Do poore numbers 32-bit machine ki tarah guna: jo zyada ho kat jaata hai (\`Math.imul\`).

- \`wrap32(3, 4)\` → \`12\`
- \`wrap32(65536, 65536)\` → \`0\`` }, starter: `function wrap32(a, b) {
  
}`, solution: `function wrap32(a, b) {
  return Math.imul(a, b);
}`, test: 'return jsx({"f":"wrap32","args":["3, 4","65536, 65536","123456789, 987654321"]},["12","0","-67153019"]);' } },
    { exercise: { task: { en: `Write the function \`fitsFloat32\`. Can the number be stored in 32 bits (\`Float32\`) without any loss?

- \`fitsFloat32(0.5)\` → \`true\`
- \`fitsFloat32(0.1)\` → \`false\``, hi: `Function \`fitsFloat32\` likho. Kya number 32 bits (\`Float32\`) mein bina nuksaan rakha ja sakta hai?

- \`fitsFloat32(0.5)\` → \`true\`
- \`fitsFloat32(0.1)\` → \`false\`` }, starter: `function fitsFloat32(x) {
  
}`, solution: `function fitsFloat32(x) {
  return Math.fround(x) === x;
}`, test: 'return jsx({"f":"fitsFloat32","args":["0.5","0.1","16777216","16777217"]},["true","false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`halfPrecisionLoss\`. How big is the loss if \`x\` is stored in 16 bits (\`Math.f16round\`)? Positive number, 6 digits after the point.

- \`halfPrecisionLoss(0.1)\` → \`0.000024\`
- \`halfPrecisionLoss(1)\` → \`0\``, hi: `Function \`halfPrecisionLoss\` likho. \`x\` ko 16 bits (\`Math.f16round\`) mein rakhne par kitna nuksaan? Positive number, point ke baad 6 digits.

- \`halfPrecisionLoss(0.1)\` → \`0.000024\`
- \`halfPrecisionLoss(1)\` → \`0\`` }, starter: `function halfPrecisionLoss(x) {
  
}`, solution: `function halfPrecisionLoss(x) {
  return Number(Math.abs(Math.f16round(x) - x).toFixed(6));
}`, test: 'return jsx({"f":"halfPrecisionLoss","args":["0.1","1","1000.4"]},["0.000024","0","0.1"]);' } },
    { exercise: { task: { en: `Write the function \`exactTotal\`. Add a list so that nothing is lost: \`1e20 + 0.1 - 1e20\` must give \`0.1\`.

- \`exactTotal([1e20, 0.1, -1e20])\` → \`0.1\`
- \`exactTotal([0.1, 0.2, 0.3])\` → \`0.6\``, hi: `Function \`exactTotal\` likho. List aise jodo ki kuch na khoye: \`1e20 + 0.1 - 1e20\` = \`0.1\`.

- \`exactTotal([1e20, 0.1, -1e20])\` → \`0.1\`
- \`exactTotal([0.1, 0.2, 0.3])\` → \`0.6\`` }, starter: `function exactTotal(list) {
  
}`, solution: `function exactTotal(list) {
  return Math.sumPrecise(list);
}`, test: 'return jsx({"f":"exactTotal","args":["[1e20, 0.1, -1e20]","[0.1, 0.2, 0.3]","[1, 2]"]},["0.1","0.6","3"]);' } },
    { exercise: { task: { en: `Write the function \`smallGrowth\`. Interest for tiny rates: \`e ** x - 1\`. For \`x = 1e-10\` the plain calculation is wrong; \`Math.expm1\` is exact.

- \`smallGrowth(1e-10)\` → \`1.00000000005e-10\`
- \`smallGrowth(0)\` → \`0\``, hi: `Function \`smallGrowth\` likho. Chhote rates ka byaaj: \`e ** x - 1\`. \`x = 1e-10\` par seedha calculation galat; \`Math.expm1\` exact.

- \`smallGrowth(1e-10)\` → \`1.00000000005e-10\`
- \`smallGrowth(0)\` → \`0\`` }, starter: `function smallGrowth(x) {
  
}`, solution: `function smallGrowth(x) {
  return Math.expm1(x);
}`, test: 'return jsx({"f":"smallGrowth","args":["1e-10","0","1"]},["1.00000000005e-10","0","1.71828182846"]);' } },
    { exercise: { task: { en: `Write the function \`toUnsigned\`. Read a 32-bit number as unsigned: \`-1\` is \`4294967295\`.

- \`toUnsigned(-1)\` → \`4294967295\`
- \`toUnsigned(5)\` → \`5\``, hi: `Function \`toUnsigned\` likho. 32-bit number ko unsigned padho: \`-1\` = \`4294967295\`.

- \`toUnsigned(-1)\` → \`4294967295\`
- \`toUnsigned(5)\` → \`5\`` }, starter: `function toUnsigned(n) {
  
}`, solution: `function toUnsigned(n) {
  return n >>> 0;
}`, test: 'return jsx({"f":"toUnsigned","args":["-1","5","-2147483648"]},["4294967295","5","2147483648"]);' } },
    { exercise: { task: { en: `Write the function \`highestBit\`. The biggest power of two that is contained in \`n\` (\`n\` ≥ 1): 100 → 64.

- \`highestBit(100)\` → \`64\`
- \`highestBit(1)\` → \`1\``, hi: `Function \`highestBit\` likho. \`n\` (\`n\` ≥ 1) mein shaamil sabse badi power of two: 100 → 64.

- \`highestBit(100)\` → \`64\`
- \`highestBit(1)\` → \`1\`` }, starter: `function highestBit(n) {
  
}`, solution: `function highestBit(n) {
  return 2 ** (31 - Math.clz32(n));
}`, test: 'return jsx({"f":"highestBit","args":["100","1","64"]},["64","1","64"]);' } },
    { exercise: { task: { en: `Write the function \`lowestBit\`. The value of the lowest bit that is set: 12 = 1100 → 4. The trick: \`n & -n\`.

- \`lowestBit(12)\` → \`4\`
- \`lowestBit(7)\` → \`1\``, hi: `Function \`lowestBit\` likho. Sabse neeche wale set bit ki value: 12 = 1100 → 4. Trick: \`n & -n\`.

- \`lowestBit(12)\` → \`4\`
- \`lowestBit(7)\` → \`1\`` }, starter: `function lowestBit(n) {
  
}`, solution: `function lowestBit(n) {
  return n & -n;
}`, test: 'return jsx({"f":"lowestBit","args":["12","7","64"]},["4","1","64"]);' } },
    { exercise: { task: { en: `Write the function \`isNegativeZero\`. There are two zeros in JavaScript. Is it \`-0\`?

- \`isNegativeZero(-0)\` → \`true\`
- \`isNegativeZero(0)\` → \`false\``, hi: `Function \`isNegativeZero\` likho. JavaScript mein do zero hain. Kya ye \`-0\` hai?

- \`isNegativeZero(-0)\` → \`true\`
- \`isNegativeZero(0)\` → \`false\`` }, starter: `function isNegativeZero(x) {
  
}`, solution: `function isNegativeZero(x) {
  return Object.is(x, -0);
}`, test: 'return jsx({"f":"isNegativeZero","args":["-0","0","-1"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`nextFloat\`. The very next number after a positive \`x\`: add 1 to its 64 bits, read as a whole number (\`Float64Array\` and \`BigInt64Array\` over the same memory).

- \`nextFloat(1)\` → \`1\`
- \`nextFloat(0.1)\` → \`0.1\``, hi: `Function \`nextFloat\` likho. Positive \`x\` ke theek baad wala number: uske 64 bits mein 1 jodo (\`Float64Array\` aur \`BigInt64Array\` ek hi memory par).

- \`nextFloat(1)\` → \`1\`
- \`nextFloat(0.1)\` → \`0.1\`` }, starter: `function nextFloat(x) {
  
}`, solution: `function nextFloat(x) {
  const real = new Float64Array([x]);
  const bits = new BigInt64Array(real.buffer);
  bits[0] += 1n;
  return real[0];
}`, test: 'return jsx({"f":"nextFloat","args":["1","0.1","1000000"]},["1","0.1","1000000"]);' } },
  ],
};
