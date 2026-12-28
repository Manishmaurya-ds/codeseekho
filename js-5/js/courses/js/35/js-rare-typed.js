export default {
  id: 'js-rare-typed',
  title: { en: 'Every typed array and DataView', hi: 'Har typed array aur DataView' },
  blocks: [
    { en: `A typed array looks at raw memory through glasses: 8, 16, 32 or 64 bits, with or without a sign, whole or with decimals. Pictures, sound, 3D models, files and network data are all made of such memory.

| Type | Bytes | What fits in |
| --- | --- | --- |
| \`Int8Array\` / \`Uint8Array\` | 1 | −128…127 / 0…255 |
| \`Uint8ClampedArray\` | 1 | 0…255, too big stays 255 (canvas) |
| \`Int16Array\` / \`Uint16Array\` | 2 | ±32 thousand / 0…65,535 (sound) |
| \`Int32Array\` / \`Uint32Array\` | 4 | ±2.1 billion / 0…4.2 billion |
| \`BigInt64Array\` / \`BigUint64Array\` | 8 | huge, as BigInt |
| \`Float16Array\` | 2 | about 3 digits (AI models) |
| \`Float32Array\` | 4 | about 7 digits (3D graphics) |
| \`Float64Array\` | 8 | the normal JavaScript number |`, hi: `Typed array raw memory ko chashme se dekhta hai: 8, 16, 32, 64 bits, sign ke saath ya bina, poore ya decimal. Pictures, sound, 3D models, files, network data sab aisi memory.

| Type | Bytes | Kya aata hai |
| --- | --- | --- |
| \`Int8Array\` / \`Uint8Array\` | 1 | −128…127 / 0…255 |
| \`Uint8ClampedArray\` | 1 | 0…255, too big stays 255 (canvas) |
| \`Int16Array\` / \`Uint16Array\` | 2 | ±32 thousand / 0…65,535 (sound) |
| \`Int32Array\` / \`Uint32Array\` | 4 | ±2.1 billion / 0…4.2 billion |
| \`BigInt64Array\` / \`BigUint64Array\` | 8 | huge, as BigInt |
| \`Float16Array\` | 2 | about 3 digits (AI models) |
| \`Float32Array\` | 4 | about 7 digits (3D graphics) |
| \`Float64Array\` | 8 | the normal JavaScript number |` },
    { exercise: { task: { en: `Write the function \`asInt8\`. Store numbers in 8 bits with a sign (\`Int8Array\`) and give them back as a normal list. 200 becomes −56!

- \`asInt8([1, 127, 128, 200, -1])\` → \`[1, 127, -128, -56, -1]\`
- \`asInt8([-129])\` → \`[127]\``, hi: `Function \`asInt8\` likho. Numbers 8 bits signed (\`Int8Array\`) mein rakho, normal list wapas do. 200 ban jaata hai −56!

- \`asInt8([1, 127, 128, 200, -1])\` → \`[1, 127, -128, -56, -1]\`
- \`asInt8([-129])\` → \`[127]\`` }, starter: `function asInt8(list) {
  
}`, solution: `function asInt8(list) {
  return [...new Int8Array(list)];
}`, test: 'return jsx({"f":"asInt8","args":["[1, 127, 128, 200, -1]","[-129]"]},["[1, 127, -128, -56, -1]","[127]"]);' } },
    { exercise: { task: { en: `Write the function \`asPixels\`. The same for canvas colours: \`Uint8ClampedArray\`.

- \`asPixels([300, -5, 12.6, 12.4])\` → \`[255, 0, 13, 12]\`
- \`asPixels([255, 256])\` → \`[255, 255]\``, hi: `Function \`asPixels\` likho. Canvas ke rangon ke liye: \`Uint8ClampedArray\`.

- \`asPixels([300, -5, 12.6, 12.4])\` → \`[255, 0, 13, 12]\`
- \`asPixels([255, 256])\` → \`[255, 255]\`` }, starter: `function asPixels(list) {
  
}`, solution: `function asPixels(list) {
  return [...new Uint8ClampedArray(list)];
}`, test: 'return jsx({"f":"asPixels","args":["[300, -5, 12.6, 12.4]","[255, 256]"]},["[255, 0, 13, 12]","[255, 255]"]);' } },
    { exercise: { task: { en: `Write the function \`asFloat32\`. What is left of the decimals after a trip through \`Float32Array\`?

- \`asFloat32([0.1, 0.5])\` → \`[0.10000000149, 0.5]\`
- \`asFloat32([16777217])\` → \`[16777216]\``, hi: `Function \`asFloat32\` likho. \`Float32Array\` se guzarne ke baad decimals ka kya bachta hai?

- \`asFloat32([0.1, 0.5])\` → \`[0.10000000149, 0.5]\`
- \`asFloat32([16777217])\` → \`[16777216]\`` }, starter: `function asFloat32(list) {
  
}`, solution: `function asFloat32(list) {
  return [...new Float32Array(list)];
}`, test: 'return jsx({"f":"asFloat32","args":["[0.1, 0.5]","[16777217]"]},["[0.10000000149, 0.5]","[16777216]"]);' } },
    { exercise: { task: { en: `Write the function \`asFloat16\`. The same with \`Float16Array\` (numbers over 65,504 become \`Infinity\`).

- \`asFloat16([0.1, 1000.7, 70000])\` → \`[0.0999755859375, 1000.5, Infinity]\`
- \`asFloat16([0.5])\` → \`[0.5]\``, hi: `Function \`asFloat16\` likho. \`Float16Array\` se (65,504 se bade \`Infinity\`).

- \`asFloat16([0.1, 1000.7, 70000])\` → \`[0.0999755859375, 1000.5, Infinity]\`
- \`asFloat16([0.5])\` → \`[0.5]\`` }, starter: `function asFloat16(list) {
  
}`, solution: `function asFloat16(list) {
  return [...new Float16Array(list)];
}`, test: 'return jsx({"f":"asFloat16","args":["[0.1, 1000.7, 70000]","[0.5]"]},["[0.0999755859375, 1000.5, Infinity]","[0.5]"]);' } },
    { exercise: { task: { en: `Write the function \`bigWrap\`. Store BigInts in 64 bits with a sign (\`BigInt64Array\`) and give them back as texts.

- \`bigWrap([1n, 9223372036854775807n, 9223372036854775808n])\` → \`["1", "9223372036854775807", "-9223372036854775808"]\`
- \`bigWrap([-1n])\` → \`["-1"]\``, hi: `Function \`bigWrap\` likho. BigInts ko 64 bits signed (\`BigInt64Array\`) mein rakho, texts mein wapas do.

- \`bigWrap([1n, 9223372036854775807n, 9223372036854775808n])\` → \`["1", "9223372036854775807", "-9223372036854775808"]\`
- \`bigWrap([-1n])\` → \`["-1"]\`` }, starter: `function bigWrap(list) {
  
}`, solution: `function bigWrap(list) {
  return [...new BigInt64Array(list)].map(String);
}`, test: 'return jsx({"f":"bigWrap","args":["[1n, 9223372036854775807n, 9223372036854775808n]","[-1n]"]},["[\\"1\\", \\"9223372036854775807\\", \\"-9223372036854775808\\"]","[\\"-1\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`bigUnsigned\`. The same without a sign: \`BigUint64Array\`. −1 becomes the biggest number of all.

- \`bigUnsigned([-1n, 5n])\` → \`["18446744073709551615", "5"]\`
- \`bigUnsigned([18446744073709551616n])\` → \`["0"]\``, hi: `Function \`bigUnsigned\` likho. Bina sign: \`BigUint64Array\`. −1 sabse bada number ban jaata hai.

- \`bigUnsigned([-1n, 5n])\` → \`["18446744073709551615", "5"]\`
- \`bigUnsigned([18446744073709551616n])\` → \`["0"]\`` }, starter: `function bigUnsigned(list) {
  
}`, solution: `function bigUnsigned(list) {
  return [...new BigUint64Array(list)].map(String);
}`, test: 'return jsx({"f":"bigUnsigned","args":["[-1n, 5n]","[18446744073709551616n]"]},["[\\"18446744073709551615\\", \\"5\\"]","[\\"0\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`floatBits\`. The 32 bits of a decimal number as text: sign, exponent, rest separated by spaces (1, 8 and 23 digits).

- \`floatBits(1)\` → \`"0 01111111 00000000000000000000000"\`
- \`floatBits(-0.5)\` → \`"1 01111110 00000000000000000000000"\``, hi: `Function \`floatBits\` likho. Decimal number ke 32 bits text mein: sign, exponent, baaki spaces se alag (1, 8, 23 digits).

- \`floatBits(1)\` → \`"0 01111111 00000000000000000000000"\`
- \`floatBits(-0.5)\` → \`"1 01111110 00000000000000000000000"\`` }, starter: `function floatBits(x) {
  
}`, solution: `function floatBits(x) {
  const view = new DataView(new ArrayBuffer(4));
  view.setFloat32(0, x);
  const bits = view.getUint32(0).toString(2).padStart(32, '0');
  return \`\${bits[0]} \${bits.slice(1, 9)} \${bits.slice(9)}\`;
}`, test: 'return jsx({"f":"floatBits","args":["1","-0.5","0.1"]},["\\"0 01111111 00000000000000000000000\\"","\\"1 01111110 00000000000000000000000\\"","\\"0 01111011 10011001100110011001101\\""]);' } },
    { exercise: { task: { en: `Write the function \`writeHeader\`. A file header: \`Uint8\` kind, \`Int16\` temperature, \`Float64\` weight, one after the other, big end first (default of \`DataView\`). Give all bytes as a list.

- \`writeHeader(7, -2, 1.5)\` → \`[7, 255, 254, 63, 248, 0, 0, 0, 0, 0, 0]\`
- \`writeHeader(255, 300, 0)\` → \`[255, 1, 44, 0, 0, 0, 0, 0, 0, 0, 0]\``, hi: `Function \`writeHeader\` likho. File header: \`Uint8\` kind, \`Int16\` temperature, \`Float64\` weight, ek ke baad ek, big end pehle (\`DataView\` ka default). Saare bytes list mein.

- \`writeHeader(7, -2, 1.5)\` → \`[7, 255, 254, 63, 248, 0, 0, 0, 0, 0, 0]\`
- \`writeHeader(255, 300, 0)\` → \`[255, 1, 44, 0, 0, 0, 0, 0, 0, 0, 0]\`` }, starter: `function writeHeader(kind, temperature, weight) {
  
}`, solution: `function writeHeader(kind, temperature, weight) {
  const view = new DataView(new ArrayBuffer(11));
  view.setUint8(0, kind);
  view.setInt16(1, temperature);
  view.setFloat64(3, weight);
  return [...new Uint8Array(view.buffer)];
}`, test: 'return jsx({"f":"writeHeader","args":["7, -2, 1.5","255, 300, 0"]},["[7, 255, 254, 63, 248, 0, 0, 0, 0, 0, 0]","[255, 1, 44, 0, 0, 0, 0, 0, 0, 0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`readSamples\`. Sound data: every 2 bytes are one \`Int16\`, small end first (\`true\`). List of numbers from −1 to 1 (divided by 32768).

- \`readSamples([0, 64, 0, 192])\` → \`[0.5, -0.5]\`
- \`readSamples([255, 127, 0, 128])\` → \`[0.999969482422, -1]\``, hi: `Function \`readSamples\` likho. Sound data: har 2 bytes ek \`Int16\`, small end pehle (\`true\`). −1 se 1 tak numbers ki list (32768 se bhaag).

- \`readSamples([0, 64, 0, 192])\` → \`[0.5, -0.5]\`
- \`readSamples([255, 127, 0, 128])\` → \`[0.999969482422, -1]\`` }, starter: `function readSamples(bytes) {
  
}`, solution: `function readSamples(bytes) {
  const view = new DataView(new Uint8Array(bytes).buffer);
  const out = [];
  for (let at = 0; at < view.byteLength; at += 2)
    out.push(view.getInt16(at, true) / 32768);
  return out;
}`, test: 'return jsx({"f":"readSamples","args":["[0, 64, 0, 192]","[255, 127, 0, 128]","[]"]},["[0.5, -0.5]","[0.999969482422, -1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`endianSwap\`. Write a \`Uint32\` with the small end first and read it with the big end first. As hexadecimal text with 8 signs.

- \`endianSwap(0x12345678)\` → \`"78563412"\`
- \`endianSwap(1)\` → \`"01000000"\``, hi: `Function \`endianSwap\` likho. \`Uint32\` ko small end pehle likho, big end pehle padho. 8 signs ka hexadecimal text.

- \`endianSwap(0x12345678)\` → \`"78563412"\`
- \`endianSwap(1)\` → \`"01000000"\`` }, starter: `function endianSwap(n) {
  
}`, solution: `function endianSwap(n) {
  const view = new DataView(new ArrayBuffer(4));
  view.setUint32(0, n, true);
  return view.getUint32(0).toString(16).padStart(8, '0');
}`, test: 'return jsx({"f":"endianSwap","args":["0x12345678","1"]},["\\"78563412\\"","\\"01000000\\""]);' } },
    { exercise: { task: { en: `Write the function \`bigStamp\`. A server sends a time as 8 bytes (\`getBigUint64\`, big end first). Give the number.

- \`bigStamp([0, 0, 0, 0, 0, 0, 1, 0])\` → \`256\`
- \`bigStamp([0, 0, 1, 155, 0, 0, 0, 0])\` → \`1765231558660\``, hi: `Function \`bigStamp\` likho. Server time 8 bytes mein bhejta hai (\`getBigUint64\`, big end pehle). Number do.

- \`bigStamp([0, 0, 0, 0, 0, 0, 1, 0])\` → \`256\`
- \`bigStamp([0, 0, 1, 155, 0, 0, 0, 0])\` → \`1765231558660\`` }, starter: `function bigStamp(bytes) {
  
}`, solution: `function bigStamp(bytes) {
  return Number(new DataView(new Uint8Array(bytes).buffer).getBigUint64(0));
}`, test: 'return jsx({"f":"bigStamp","args":["[0, 0, 0, 0, 0, 0, 1, 0]","[0, 0, 1, 155, 0, 0, 0, 0]"]},["256","1765231558660"]);' } },
    { exercise: { task: { en: `Write the function \`viewInfo\`. Two typed arrays can look at the same memory: \`new Int16Array(buffer, 4, 2)\`. For a buffer of \`size\` bytes, a start and a length give \`{ start: byteOffset, bytes: byteLength, elements: length }\`.

- \`viewInfo(16, 4, 2)\` → \`{ start: 4, bytes: 4, elements: 2 }\`
- \`viewInfo(8, 0, 4)\` → \`{ start: 0, bytes: 8, elements: 4 }\``, hi: `Function \`viewInfo\` likho. Do typed arrays ek hi memory dekh sakte hain: \`new Int16Array(buffer, 4, 2)\`. \`size\` bytes ke buffer, start aur length ke liye \`{ start: byteOffset, bytes: byteLength, elements: length }\`.

- \`viewInfo(16, 4, 2)\` → \`{ start: 4, bytes: 4, elements: 2 }\`
- \`viewInfo(8, 0, 4)\` → \`{ start: 0, bytes: 8, elements: 4 }\`` }, starter: `function viewInfo(size, start, length) {
  
}`, solution: `function viewInfo(size, start, length) {
  const v = new Int16Array(new ArrayBuffer(size), start, length);
  return { start: v.byteOffset, bytes: v.byteLength, elements: v.length };
}`, test: 'return jsx({"f":"viewInfo","args":["16, 4, 2","8, 0, 4"]},[["{ start: 4, bytes: 4, elements: 2 }","{ bytes: 4, elements: 2, start: 4 }"],["{ start: 0, bytes: 8, elements: 4 }","{ bytes: 8, elements: 4, start: 0 }"]]);' } },
    { exercise: { task: { en: `Write the function \`isMemoryView\`. Is it a typed array or a \`DataView\`? (\`ArrayBuffer.isView\`)

- \`isMemoryView(new Uint8Array(2))\` → \`true\`
- \`isMemoryView([1, 2])\` → \`false\``, hi: `Function \`isMemoryView\` likho. Kya ye typed array ya \`DataView\` hai? (\`ArrayBuffer.isView\`)

- \`isMemoryView(new Uint8Array(2))\` → \`true\`
- \`isMemoryView([1, 2])\` → \`false\`` }, starter: `function isMemoryView(x) {
  
}`, solution: `function isMemoryView(x) {
  return ArrayBuffer.isView(x);
}`, test: 'return jsx({"f":"isMemoryView","args":["new Uint8Array(2)","[1, 2]","new ArrayBuffer(4)","new DataView(new ArrayBuffer(4))"]},["true","false","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`hexIntoArray\`. Fill an existing \`Uint8Array\` with \`size\` places from a hex text (\`setFromHex\`) and give \`[...bytes]\` and how many were \`written\`.

- \`hexIntoArray(4, 'ff00a1')\` → \`[[255, 0, 161, 0], 3]\`
- \`hexIntoArray(2, '010203')\` → \`[[1, 2], 2]\``, hi: `Function \`hexIntoArray\` likho. \`size\` jagah wale \`Uint8Array\` ko hex text se bharo (\`setFromHex\`), \`[...bytes]\` aur kitne likhe (\`written\`) do.

- \`hexIntoArray(4, 'ff00a1')\` → \`[[255, 0, 161, 0], 3]\`
- \`hexIntoArray(2, '010203')\` → \`[[1, 2], 2]\`` }, starter: `function hexIntoArray(size, hex) {
  
}`, solution: `function hexIntoArray(size, hex) {
  const bytes = new Uint8Array(size);
  const { written } = bytes.setFromHex(hex);
  return [[...bytes], written];
}`, test: `return jsx({"f":"hexIntoArray","args":["4, 'ff00a1'","2, '010203'"]},["[[255, 0, 161, 0], 3]","[[1, 2], 2]"]);` } },
    { exercise: { task: { en: `Write the function \`growBuffer\`. A buffer that can grow: \`new ArrayBuffer(n, { maxByteLength })\`, then \`resize\`. Give the length before, after, and whether \`transferToFixedLength()\` made one that can no longer grow.

- \`growBuffer(4, 8)\` → \`[4, 8, true]\`
- \`growBuffer(0, 16)\` → \`[0, 16, true]\``, hi: `Function \`growBuffer\` likho. Badhne wala buffer: \`new ArrayBuffer(n, { maxByteLength })\`, phir \`resize\`. Pehle ki length, baad ki, aur kya \`transferToFixedLength()\` se aisa bana jo ab nahi badhta.

- \`growBuffer(4, 8)\` → \`[4, 8, true]\`
- \`growBuffer(0, 16)\` → \`[0, 16, true]\`` }, starter: `function growBuffer(from, to) {
  
}`, solution: `function growBuffer(from, to) {
  const buffer = new ArrayBuffer(from, { maxByteLength: to });
  const before = buffer.byteLength;
  buffer.resize(to);
  const after = buffer.byteLength;
  return [before, after, !buffer.transferToFixedLength().resizable];
}`, test: 'return jsx({"f":"growBuffer","args":["4, 8","0, 16"]},["[4, 8, true]","[0, 16, true]"]);' } },
  ],
};
