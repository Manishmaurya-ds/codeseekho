export default {
  id: 'js-rare-memory2',
  title: { en: 'Shared memory: Atomics and all DataView tools', hi: 'Shared memory: Atomics aur saare DataView tools' },
  blocks: [
    { en: `Two workers write into the same memory at the same time: both read 5, both add 1, both write 6. One step got lost. \`Atomics\` makes read-change-write **one** step that nobody can interrupt. In a real page, \`SharedArrayBuffer\` needs two headers from the server (\`Cross-Origin-Opener-Policy: same-origin\` and \`Cross-Origin-Embedder-Policy: require-corp\`); the commands also work on normal memory, and that is how we practise.

| Command | Meaning |
|---|---|
| \`Atomics.load\` / \`store\` | read / write |
| \`add\` \`sub\` \`and\` \`or\` \`xor\` | change, gives the **old** value |
| \`exchange\` | put in, gives the old value |
| \`compareExchange(a, i, old, now)\` | only if it is still \`old\` |
| \`wait\` / \`waitAsync\` | sleep until somebody calls \`notify\` |
| \`notify(a, i, n)\` | wake up \`n\` sleepers |
| \`pause\` | a tiny rest inside of a waiting loop |
| \`isLockFree(4)\` | does the processor do 4 bytes in one step? |`, hi: `Do workers ek hi memory mein ek saath likhte hain: dono 5 padhte, dono 1 jodte, dono 6 likhte. Ek step kho gaya. \`Atomics\` padho-badlo-likho ko **ek** step banata hai jise koi rok na sake. Asli page mein \`SharedArrayBuffer\` ko server ke do headers chahiye (\`Cross-Origin-Opener-Policy: same-origin\`, \`Cross-Origin-Embedder-Policy: require-corp\`); commands normal memory par bhi chalte hain, aise hi practice karenge.

| Command | Matlab |
|---|---|
| \`Atomics.load\` / \`store\` | padho / likho |
| \`add\` \`sub\` \`and\` \`or\` \`xor\` | badlo, **purani** value milti hai |
| \`exchange\` | daalo, purani value milti hai |
| \`compareExchange(a, i, old, now)\` | sirf agar abhi bhi \`old\` |
| \`wait\` / \`waitAsync\` | so jao jab tak koi \`notify\` na bulaye |
| \`notify(a, i, n)\` | \`n\` sone walon ko jagao |
| \`pause\` | intezaar loop mein chhota aaram |
| \`isLockFree(4)\` | kya processor 4 bytes ek step mein? |` },
    { exercise: { task: { en: `Write the function \`atomicSteps\`. Start with \`x\` in an \`Int32Array\`; then \`store\`, \`add\` 5, \`sub\` 2, and give \`[old value of add, old value of sub, load]\`.

- \`atomicSteps(10)\` → \`[10, 15, 13]\`
- \`atomicSteps(0)\` → \`[0, 5, 3]\``, hi: `Function \`atomicSteps\` likho. \`Int32Array\` mein \`x\` (\`store\`), phir \`add\` 5, \`sub\` 2; \`[add ki purani value, sub ki purani value, load]\` do.

- \`atomicSteps(10)\` → \`[10, 15, 13]\`
- \`atomicSteps(0)\` → \`[0, 5, 3]\`` }, starter: `function atomicSteps(x) {
  
}`, solution: `function atomicSteps(x) {
  const cell = new Int32Array(1);
  Atomics.store(cell, 0, x);
  const a = Atomics.add(cell, 0, 5);
  const b = Atomics.sub(cell, 0, 2);
  return [a, b, Atomics.load(cell, 0)];
}`, test: 'return jsx({"f":"atomicSteps","args":["10","0"]},["[10, 15, 13]","[0, 5, 3]"]);' } },
    { exercise: { task: { en: `Write the function \`atomicFlags\`. Flags in one number: switch bits on (\`or\`), leave only some (\`and\`), flip some (\`xor\`). Give the value after each step.

- \`atomicFlags(1, 6, 3, 5)\` → \`[7, 3, 6]\`
- \`atomicFlags(0, 0, 0, 1)\` → \`[0, 0, 1]\``, hi: `Function \`atomicFlags\` likho. Ek number mein flags: bits on (\`or\`), sirf kuch rakho (\`and\`), kuch palto (\`xor\`). Har step ke baad value.

- \`atomicFlags(1, 6, 3, 5)\` → \`[7, 3, 6]\`
- \`atomicFlags(0, 0, 0, 1)\` → \`[0, 0, 1]\`` }, starter: `function atomicFlags(start, on, keep, flip) {
  
}`, solution: `function atomicFlags(start, on, keep, flip) {
  const cell = new Uint8Array([start]);
  const out = [];
  Atomics.or(cell, 0, on);
  out.push(cell[0]);
  Atomics.and(cell, 0, keep);
  out.push(cell[0]);
  Atomics.xor(cell, 0, flip);
  out.push(cell[0]);
  return out;
}`, test: 'return jsx({"f":"atomicFlags","args":["1, 6, 3, 5","0, 0, 0, 1"]},["[7, 3, 6]","[0, 0, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`spinLock\`. A lock: 0 is free, 1 taken. \`take()\` succeeds only if \`compareExchange(cell, 0, 0, 1)\` found a 0; \`leave()\` stores 0. Run \`steps\` and note what every \`take\` gave (true/false).

- \`spinLock(['take', 'take', 'leave', 'take'])\` → \`[true, false, true]\`
- \`spinLock([])\` → \`[]\``, hi: `Function \`spinLock\` likho. Taala: 0 khaali, 1 band. \`take()\` tab hi jab \`compareExchange(cell, 0, 0, 1)\` ko 0 mile; \`leave()\` 0 likhe. \`steps\` chalao, har \`take\` ka true/false likho.

- \`spinLock(['take', 'take', 'leave', 'take'])\` → \`[true, false, true]\`
- \`spinLock([])\` → \`[]\`` }, starter: `function spinLock(steps) {
  
}`, solution: `function spinLock(steps) {
  const cell = new Int32Array(1);
  const lock = {
    take: () => Atomics.compareExchange(cell, 0, 0, 1) === 0,
    leave: () => Atomics.store(cell, 0, 0),
  };
  return steps.flatMap((s) =>
    s === 'take' ? [lock.take()] : (lock.leave(), []),
  );
}`, test: `return jsx({"f":"spinLock","args":["['take', 'take', 'leave', 'take']","[]"]},["[true, false, true]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`handOver\`. \`exchange\` puts a new value in and gives the old one: hand a list of parcels through one shelf place (starts with 0). What does each one find?

- \`handOver([5, 7, 9])\` → \`[0, 5, 7]\`
- \`handOver([])\` → \`[]\``, hi: `Function \`handOver\` likho. \`exchange\` nayi value daale, purani de: parcels ki list ek hi shelf (0 se shuru) se guzaro. Har ek ko kya mila?

- \`handOver([5, 7, 9])\` → \`[0, 5, 7]\`
- \`handOver([])\` → \`[]\`` }, starter: `function handOver(parcels) {
  
}`, solution: `function handOver(parcels) {
  const shelf = new Int32Array(1);
  return parcels.map((p) => Atomics.exchange(shelf, 0, p));
}`, test: 'return jsx({"f":"handOver","args":["[5, 7, 9]","[]"]},["[0, 5, 7]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`signedReads\`. The same 8 bytes, read in every way: \`[getInt8(0), getUint8(0), getInt16(0), getUint16(0), getInt32(0), getUint32(0), String(getBigInt64(0))]\`.

- \`signedReads([255, 255, 255, 254, 0, 0, 0, 1])\` → \`[-1, 255, -1, 65535, -2, 4294967294, "-8589934591"]\`
- \`signedReads([0, 0, 0, 5, 0, 0, 0, 0])\` → \`[0, 0, 0, 0, 5, 5, "21474836480"]\``, hi: `Function \`signedReads\` likho. Wahi 8 bytes, har tareeke se: \`[getInt8(0), getUint8(0), getInt16(0), getUint16(0), getInt32(0), getUint32(0), String(getBigInt64(0))]\`.

- \`signedReads([255, 255, 255, 254, 0, 0, 0, 1])\` → \`[-1, 255, -1, 65535, -2, 4294967294, "-8589934591"]\`
- \`signedReads([0, 0, 0, 5, 0, 0, 0, 0])\` → \`[0, 0, 0, 0, 5, 5, "21474836480"]\`` }, starter: `function signedReads(bytes) {
  
}`, solution: `function signedReads(bytes) {
  const v = new DataView(new Uint8Array(bytes).buffer);
  return [
    v.getInt8(0),
    v.getUint8(0),
    v.getInt16(0),
    v.getUint16(0),
    v.getInt32(0),
    v.getUint32(0),
    String(v.getBigInt64(0)),
  ];
}`, test: 'return jsx({"f":"signedReads","args":["[255, 255, 255, 254, 0, 0, 0, 1]","[0, 0, 0, 5, 0, 0, 0, 0]"]},["[-1, 255, -1, 65535, -2, 4294967294, \\"-8589934591\\"]","[0, 0, 0, 0, 5, 5, \\"21474836480\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`decimalReads\`. Write \`x\` as Float64, Float32 and Float16 and read each back (\`setFloat64\` / \`getFloat64\` …).

- \`decimalReads(0.1)\` → \`[0.1, 0.10000000149, 0.0999755859375]\`
- \`decimalReads(1.5)\` → \`[1.5, 1.5, 1.5]\``, hi: `Function \`decimalReads\` likho. \`x\` ko Float64, Float32, Float16 mein likho, har ek wapas padho (\`setFloat64\` / \`getFloat64\` …).

- \`decimalReads(0.1)\` → \`[0.1, 0.10000000149, 0.0999755859375]\`
- \`decimalReads(1.5)\` → \`[1.5, 1.5, 1.5]\`` }, starter: `function decimalReads(x) {
  
}`, solution: `function decimalReads(x) {
  const v = new DataView(new ArrayBuffer(14));
  v.setFloat64(0, x);
  v.setFloat32(8, x);
  v.setFloat16(12, x);
  return [v.getFloat64(0), v.getFloat32(8), v.getFloat16(12)];
}`, test: 'return jsx({"f":"decimalReads","args":["0.1","1.5"]},["[0.1, 0.10000000149, 0.0999755859375]","[1.5, 1.5, 1.5]"]);' } },
    { exercise: { task: { en: `Write the function \`packPoint\`. Pack a player: \`Int8\` direction, \`Uint8\` lives, \`Int32\` x, \`BigUint64\` id (small end first for the last two). All 14 bytes.

- \`packPoint(-1, 3, 258, 7n)\` → \`[255, 3, 2, 1, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0]\`
- \`packPoint(1, 255, -2, 0n)\` → \`[1, 255, 254, 255, 255, 255, 0, 0, 0, 0, 0, 0, 0, 0]\``, hi: `Function \`packPoint\` likho. Player pack karo: \`Int8\` direction, \`Uint8\` lives, \`Int32\` x, \`BigUint64\` id (aakhri do small end pehle). Saare 14 bytes.

- \`packPoint(-1, 3, 258, 7n)\` → \`[255, 3, 2, 1, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0]\`
- \`packPoint(1, 255, -2, 0n)\` → \`[1, 255, 254, 255, 255, 255, 0, 0, 0, 0, 0, 0, 0, 0]\`` }, starter: `function packPoint(direction, lives, x, id) {
  
}`, solution: `function packPoint(direction, lives, x, id) {
  const v = new DataView(new ArrayBuffer(14));
  v.setInt8(0, direction);
  v.setUint8(1, lives);
  v.setInt32(2, x, true);
  v.setBigUint64(6, id, true);
  return [...new Uint8Array(v.buffer)];
}`, test: 'return jsx({"f":"packPoint","args":["-1, 3, 258, 7n","1, 255, -2, 0n"]},["[255, 3, 2, 1, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0]","[1, 255, 254, 255, 255, 255, 0, 0, 0, 0, 0, 0, 0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`intoBuffer\`. Fill a buffer of \`size\` bytes from Base64 with \`setFromBase64\`; give \`[bytes, read, written]\`.

- \`intoBuffer(4, 'dGVh')\` → \`[[116, 101, 97, 0], 4, 3]\`
- \`intoBuffer(3, 'AQID')\` → \`[[1, 2, 3], 4, 3]\``, hi: `Function \`intoBuffer\` likho. \`size\` bytes ka buffer Base64 se bharo (\`setFromBase64\`); \`[bytes, read, written]\` do.

- \`intoBuffer(4, 'dGVh')\` → \`[[116, 101, 97, 0], 4, 3]\`
- \`intoBuffer(3, 'AQID')\` → \`[[1, 2, 3], 4, 3]\`` }, starter: `function intoBuffer(size, text) {
  
}`, solution: `function intoBuffer(size, text) {
  const bytes = new Uint8Array(size);
  const { read, written } = bytes.setFromBase64(text);
  return [[...bytes], read, written];
}`, test: `return jsx({"f":"intoBuffer","args":["4, 'dGVh'","3, 'AQID'"]},["[[116, 101, 97, 0], 4, 3]","[[1, 2, 3], 4, 3]"]);` } },
  ],
};
