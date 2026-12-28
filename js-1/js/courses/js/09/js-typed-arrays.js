export default {
  id: 'js-typed-arrays',
  title: { en: 'Typed arrays: lists of raw numbers', hi: 'Typed arrays: kachche numbers ki lists' },
  blocks: [
    { en: `Pictures, sound, files and networks are **bytes**: numbers from 0 to 255. For them there are typed arrays. They have a fixed length, only one kind of number, and are very fast.

- \`ArrayBuffer\`: a piece of memory, n bytes long. You cannot read it directly.
- A **view** on it says how the bytes are meant: \`Uint8Array\` (0 to 255), \`Int16Array\`, \`Float32Array\` …
- \`DataView\` reads and writes different kinds in the same buffer, also with the byte order you want.

Too big values are cut: 256 in a \`Uint8Array\` becomes 0. \`Uint8ClampedArray\` (used for pictures) stops at 255 instead.`, hi: `Pictures, sound, files aur network **bytes** hain: 0 se 255 numbers. Unke liye typed arrays: fixed length, ek hi tarah ka number, bahut tez.

- \`ArrayBuffer\`: memory ka tukda, n bytes. Seedha nahi padh sakte.
- Us par **view** batata hai bytes ka matlab: \`Uint8Array\` (0 se 255), \`Int16Array\`, \`Float32Array\` …
- \`DataView\` ek hi buffer mein alag-alag kinds padhta-likhta hai, byte order bhi tumhare hisaab se.

Bahut badi values kat jaati hain: \`Uint8Array\` mein 256 0 ban jaata hai. \`Uint8ClampedArray\` (pictures ke liye) 255 par rukta hai.` },
    { en: `| You write | What it does |
|---|---|
| \`new Uint8Array(n)\` | n bytes, all 0 (also Int8, Uint16, Int16, Uint32, Int32, Float16, Float32, Float64, BigInt64, BigUint64 …) |
| \`Uint8ClampedArray\` | stays at 0 and 255 instead of cutting |
| \`t.set(list, at)\` | copies values into it |
| \`t.subarray(a, b)\` | a view on a part, no copy |
| \`t.buffer\` | the memory behind it |
| \`b.slice(a, b)\` | copies a piece of an ArrayBuffer |
| \`new DataView(buffer)\` | reads and writes exactly as you say |
| \`new TextEncoder().encode(text)\` | text to bytes (UTF-8) |
| \`new TextDecoder().decode(bytes)\` | bytes to text |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`new Uint8Array(n)\` | n bytes, sab 0 (Int8, Uint16, Int16, Uint32, Int32, Float16, Float32, Float64, BigInt64, BigUint64 … bhi) |
| \`Uint8ClampedArray\` | kaatne ki jagah 0 aur 255 par rukta hai |
| \`t.set(list, at)\` | values andar copy |
| \`t.subarray(a, b)\` | hisse ka view, copy nahi |
| \`t.buffer\` | peeche ki memory |
| \`b.slice(a, b)\` | ArrayBuffer ka tukda copy |
| \`new DataView(buffer)\` | jaisa kaho waisa padhe-likhe |
| \`new TextEncoder().encode(text)\` | text se bytes (UTF-8) |
| \`new TextDecoder().decode(bytes)\` | bytes se text |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const bytes = Uint8Array.of(72, 105, 300);

console.log(new Uint8Array(3));
console.log(bytes);
console.log(Uint8ClampedArray.of(300, -5));
const t = new Uint8Array(5);
t.set([7, 8], 2);
console.log(t);
console.log(t.subarray(2, 4));
console.log(bytes.buffer.byteLength);
console.log(new Uint16Array(4).byteLength);
console.log(Uint32Array.BYTES_PER_ELEMENT);
console.log(bytes.buffer.slice(0, 2).byteLength);
const v = new DataView(new ArrayBuffer(4));
v.setUint16(0, 258);
console.log([v.getUint8(0), v.getUint8(1)]);
console.log(v.getUint16(0, true));
console.log(new TextEncoder().encode('Hi₹'));
console.log(new TextDecoder().decode(bytes.subarray(0, 2)));` },
    { quiz: [{ q: { en: 'Which one do you need? A view on a part, no copy.', hi: 'Kaunsa chahiye? Hisse ka view, copy nahi.' }, options: ['`t.buffer`', '`b.slice(a, b)`', '`new DataView(buffer)`', '`t.subarray(a, b)`'], answer: 3, why: { en: '`t.subarray(a, b)`: a view on a part, no copy.', hi: '`t.subarray(a, b)`: hisse ka view, copy nahi.' } }] },
    { exercise: { task: { en: `Write the function \`byteLengthOf\`. How many bytes does a text need in UTF-8?

- \`byteLengthOf('abc')\` → \`3\`
- \`byteLengthOf('₹')\` → \`3\``, hi: `Function \`byteLengthOf\` likho. Text ko UTF-8 mein kitne bytes chahiye?

- \`byteLengthOf('abc')\` → \`3\`
- \`byteLengthOf('₹')\` → \`3\`` }, starter: `function byteLengthOf(text) {
  
}`, solution: `function byteLengthOf(text) {
  return new TextEncoder().encode(text).length;
}`, test: `return jsx({"f":"byteLengthOf","args":["'abc'","'₹'","'😀'","''"]},["3","3","4","0"]);` } },
    { exercise: { task: { en: `Write the function \`bytesToHex\`. \`[255, 1, 16]\` as \`'ff0110'\`.

- \`bytesToHex([255, 1, 16])\` → \`"ff0110"\`
- \`bytesToHex([])\` → \`""\``, hi: `Function \`bytesToHex\` likho. \`[255, 1, 16]\` se \`'ff0110'\`.

- \`bytesToHex([255, 1, 16])\` → \`"ff0110"\`
- \`bytesToHex([])\` → \`""\`` }, starter: `function bytesToHex(bytes) {
  
}`, solution: `function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}`, test: 'return jsx({"f":"bytesToHex","args":["[255, 1, 16]","[]"]},["\\"ff0110\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`hexToBytes\`. And back, as a normal list.

- \`hexToBytes('ff0110')\` → \`[255, 1, 16]\`
- \`hexToBytes('')\` → \`[]\``, hi: `Function \`hexToBytes\` likho. Aur wapas, normal list.

- \`hexToBytes('ff0110')\` → \`[255, 1, 16]\`
- \`hexToBytes('')\` → \`[]\`` }, starter: `function hexToBytes(hex) {
  
}`, solution: `function hexToBytes(hex) {
  return Array.from({ length: hex.length / 2 }, (_, i) =>
    parseInt(hex.slice(2 * i, 2 * i + 2), 16),
  );
}`, test: `return jsx({"f":"hexToBytes","args":["'ff0110'","''"]},["[255, 1, 16]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`invertPixels\`. A picture as RGBA bytes: turn the colours round (255 − x), but leave every 4th value (transparency) alone.

- \`invertPixels([0, 100, 255, 255])\` → \`[255, 155, 0, 255]\`
- \`invertPixels([10, 20, 30, 128, 0, 0, 0, 0])\` → \`[245, 235, 225, 128, 255, 255, 255, 0]\``, hi: `Function \`invertPixels\` likho. RGBA bytes ki picture: colours ulte (255 − x), har chauthi value (transparency) waisi.

- \`invertPixels([0, 100, 255, 255])\` → \`[255, 155, 0, 255]\`
- \`invertPixels([10, 20, 30, 128, 0, 0, 0, 0])\` → \`[245, 235, 225, 128, 255, 255, 255, 0]\`` }, starter: `function invertPixels(pixels) {
  
}`, solution: `function invertPixels(pixels) {
  return pixels.map((v, i) => (i % 4 === 3 ? v : 255 - v));
}`, test: 'return jsx({"f":"invertPixels","args":["[0, 100, 255, 255]","[10, 20, 30, 128, 0, 0, 0, 0]"]},["[255, 155, 0, 255]","[245, 235, 225, 128, 255, 255, 255, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`greyPixels\`. RGBA bytes: red, green and blue become the average of the three, rounded.

- \`greyPixels([0, 100, 200, 255])\` → \`[100, 100, 100, 255]\`
- \`greyPixels([10, 11, 12, 0, 255, 255, 255, 255])\` → \`[11, 11, 11, 0, 255, 255, 255, 255]\``, hi: `Function \`greyPixels\` likho. RGBA bytes: red, green, blue teeno ka average, round.

- \`greyPixels([0, 100, 200, 255])\` → \`[100, 100, 100, 255]\`
- \`greyPixels([10, 11, 12, 0, 255, 255, 255, 255])\` → \`[11, 11, 11, 0, 255, 255, 255, 255]\`` }, starter: `function greyPixels(pixels) {
  
}`, solution: `function greyPixels(pixels) {
  const out = [...pixels];
  for (let i = 0; i < out.length; i += 4) {
    const g = Math.round((out[i] + out[i + 1] + out[i + 2]) / 3);
    out[i] = out[i + 1] = out[i + 2] = g;
  }
  return out;
}`, test: 'return jsx({"f":"greyPixels","args":["[0, 100, 200, 255]","[10, 11, 12, 0, 255, 255, 255, 255]"]},["[100, 100, 100, 255]","[11, 11, 11, 0, 255, 255, 255, 255]"]);' } },
    { exercise: { task: { en: `Write the function \`checksum\`. The sum of all bytes modulo 256, as used in simple protocols.

- \`checksum([250, 10])\` → \`4\`
- \`checksum([1, 2, 3])\` → \`6\``, hi: `Function \`checksum\` likho. Saare bytes ka jod modulo 256, simple protocols jaisa.

- \`checksum([250, 10])\` → \`4\`
- \`checksum([1, 2, 3])\` → \`6\`` }, starter: `function checksum(bytes) {
  
}`, solution: `function checksum(bytes) {
  return bytes.reduce((s, b) => (s + b) % 256, 0);
}`, test: 'return jsx({"f":"checksum","args":["[250, 10]","[1, 2, 3]","[]"]},["4","6","0"]);' } },
    { exercise: { task: { en: `Write the function \`readUint32\`. Four bytes (the biggest first) as one number, with DataView.

- \`readUint32([0, 0, 1, 2])\` → \`258\`
- \`readUint32([255, 255, 255, 255])\` → \`4294967295\``, hi: `Function \`readUint32\` likho. Chaar bytes (bada pehle) ek number, DataView se.

- \`readUint32([0, 0, 1, 2])\` → \`258\`
- \`readUint32([255, 255, 255, 255])\` → \`4294967295\`` }, starter: `function readUint32(bytes) {
  
}`, solution: `function readUint32(bytes) {
  return new DataView(Uint8Array.from(bytes).buffer).getUint32(0);
}`, test: 'return jsx({"f":"readUint32","args":["[0, 0, 1, 2]","[255, 255, 255, 255]"]},["258","4294967295"]);' } },
    { exercise: { task: { en: `Write the function \`isPng\`. The first four bytes of a PNG picture are 137, 80, 78, 71. Is it one?

- \`isPng([137, 80, 78, 71, 13])\` → \`true\`
- \`isPng([255, 216, 255])\` → \`false\``, hi: `Function \`isPng\` likho. PNG picture ke pehle chaar bytes 137, 80, 78, 71. Kya hai?

- \`isPng([137, 80, 78, 71, 13])\` → \`true\`
- \`isPng([255, 216, 255])\` → \`false\`` }, starter: `function isPng(bytes) {
  
}`, solution: `function isPng(bytes) {
  return [137, 80, 78, 71].every((b, i) => bytes[i] === b);
}`, test: 'return jsx({"f":"isPng","args":["[137, 80, 78, 71, 13]","[255, 216, 255]","[]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`toBase64\`. Text (also with ₹) to Base64: first bytes, then \`btoa\` on the signs.

- \`toBase64('Hi')\` → \`"SGk="\`
- \`toBase64('₹5')\` → \`"4oK5NQ=="\``, hi: `Function \`toBase64\` likho. Text (₹ ke saath bhi) se Base64: pehle bytes, phir signs par \`btoa\`.

- \`toBase64('Hi')\` → \`"SGk="\`
- \`toBase64('₹5')\` → \`"4oK5NQ=="\`` }, starter: `function toBase64(text) {
  
}`, solution: `function toBase64(text) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(text)));
}`, test: `return jsx({"f":"toBase64","args":["'Hi'","'₹5'","''"]},["\\"SGk=\\"","\\"4oK5NQ==\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromBase64\`. And back to text.

- \`fromBase64('SGk=')\` → \`"Hi"\`
- \`fromBase64('4oK5NQ==')\` → \`"₹5"\``, hi: `Function \`fromBase64\` likho. Aur wapas text.

- \`fromBase64('SGk=')\` → \`"Hi"\`
- \`fromBase64('4oK5NQ==')\` → \`"₹5"\`` }, starter: `function fromBase64(code) {
  
}`, solution: `function fromBase64(code) {
  return new TextDecoder().decode(
    Uint8Array.from(atob(code), (c) => c.charCodeAt(0)),
  );
}`, test: `return jsx({"f":"fromBase64","args":["'SGk='","'4oK5NQ=='"]},["\\"Hi\\"","\\"₹5\\""]);` } },
    { en: 'Rare members, so that nothing is missing: `buffer.resize(n)` for buffers made with `{ maxByteLength }`, `buffer.transfer()` hands the memory to a new buffer, `SharedArrayBuffer` and `Atomics` share memory between workers without collisions. For numbers on the level of bits there are `Math.clz32` (zeros in front), `Math.imul` (multiply with 32 bits), `Math.fround` and `Math.f16round` (round to small floats). New: `bytes.toHex()`, `Uint8Array.fromHex`, `toBase64`, `fromBase64` directly.', hi: 'Kam use hone wale members, taaki kuch na chhoote: `{ maxByteLength }` wale buffers par `buffer.resize(n)`, `buffer.transfer()` memory naye buffer ko deta hai, `SharedArrayBuffer` aur `Atomics` workers ke beech bina takraav memory share karte hain. Bits ke level par `Math.clz32` (aage ke zero), `Math.imul` (32 bit guna), `Math.fround` aur `Math.f16round` (chhote floats tak round). Naya: `bytes.toHex()`, `Uint8Array.fromHex`, `toBase64`, `fromBase64` seedhe.' },
    { title: { en: 'The rare ones at work', hi: 'Kam use wale kaam karte hue' }, code: `const buffer = new ArrayBuffer(4, { maxByteLength: 8 });
buffer.resize(8);
console.log(buffer.byteLength, buffer.resizable, buffer.maxByteLength);
const moved = buffer.transfer();
console.log(buffer.detached, moved.byteLength);

console.log(Math.clz32(1), Math.imul(3, 4), Math.fround(5.5));

const shared = new Int32Array(new ArrayBuffer(8));
Atomics.add(shared, 0, 5);
Atomics.sub(shared, 0, 2);
console.log(Atomics.load(shared, 0), Atomics.compareExchange(shared, 0, 3, 10), shared[0]);` },
    { exercise: { task: { en: `Write the function \`leadingZeros\`. How many zeros stand before the first 1 in the 32 bits of \`n\`?

- \`leadingZeros(1)\` → \`31\`
- \`leadingZeros(255)\` → \`24\``, hi: `Function \`leadingZeros\` likho. \`n\` ke 32 bits mein pehle 1 se pehle kitne zero?

- \`leadingZeros(1)\` → \`31\`
- \`leadingZeros(255)\` → \`24\`` }, starter: `function leadingZeros(n) {
  
}`, solution: `function leadingZeros(n) {
  return Math.clz32(n);
}`, test: 'return jsx({"f":"leadingZeros","args":["1","255","0"]},["31","24","32"]);' } },
    { exercise: { task: { en: `Write the function \`hash32\`. A small hash for texts: start with 5381, for each sign \`h = imul(h, 33) ^ code\`, at the end \`h >>> 0\`.

- \`hash32('a')\` → \`177604\`
- \`hash32('hello')\` → \`178056679\``, hi: `Function \`hash32\` likho. Texts ke liye chhota hash: 5381 se shuru, har sign par \`h = imul(h, 33) ^ code\`, ant mein \`h >>> 0\`.

- \`hash32('a')\` → \`177604\`
- \`hash32('hello')\` → \`178056679\`` }, starter: `function hash32(text) {
  
}`, solution: `function hash32(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++)
    h = Math.imul(h, 33) ^ text.charCodeAt(i);
  return h >>> 0;
}`, test: `return jsx({"f":"hash32","args":["'a'","'hello'","''"]},["177604","178056679","5381"]);` } },
    { quiz: [{ q: { en: 'What is in `Uint8Array.of(257)[0]`?', hi: '`Uint8Array.of(257)[0]` mein kya hai?' }, options: ['257', '255', '1'], answer: 2, why: { en: '257 − 256. The byte has only 8 bits.', hi: '257 − 256. Byte mein sirf 8 bits.' } }] },
  ],
};
