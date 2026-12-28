export default {
  id: 'js-in-telecom',
  title: { en: 'Telecom and networks', hi: 'Telecom aur networks' },
  blocks: [
    { exercise: { task: { en: `Write the function \`dataLeft\`. GB of the plan, used MB, days left: \`{ mb, perDay }\` (1 GB = 1024 MB, rounded down).

- \`dataLeft(2, 1024, 4)\` → \`{ mb: 1024, perDay: 256 }\`
- \`dataLeft(1, 2000, 3)\` → \`{ mb: 0, perDay: 0 }\``, hi: `Function \`dataLeft\` likho. Plan GB, use MB, bache din: \`{ mb, perDay }\` (1 GB = 1024 MB, neeche round).

- \`dataLeft(2, 1024, 4)\` → \`{ mb: 1024, perDay: 256 }\`
- \`dataLeft(1, 2000, 3)\` → \`{ mb: 0, perDay: 0 }\`` }, starter: `function dataLeft(gb, used, days) {
  
}`, solution: `function dataLeft(gb, used, days) {
  const mb = Math.max(0, gb * 1024 - used);
  return { mb, perDay: Math.floor(mb / days) };
}`, test: 'return jsx({"f":"dataLeft","args":["2, 1024, 4","1, 2000, 3"]},["{ mb: 1024, perDay: 256 }","{ mb: 0, perDay: 0 }"]);' } },
    { exercise: { task: { en: `Write the function \`callCost\`. Seconds of a call: billed per started minute at \`rate\`, the first \`free\` minutes are free.

- \`callCost(125, 1.5, 0)\` → \`4.5\`
- \`callCost(61, 2, 5)\` → \`0\``, hi: `Function \`callCost\` likho. Call ke seconds: har shuru minute \`rate\`, pehle \`free\` minutes free.

- \`callCost(125, 1.5, 0)\` → \`4.5\`
- \`callCost(61, 2, 5)\` → \`0\`` }, starter: `function callCost(s, rate, free) {
  
}`, solution: `function callCost(s, rate, free) {
  return Math.max(0, Math.ceil(s / 60) - free) * rate;
}`, test: 'return jsx({"f":"callCost","args":["125, 1.5, 0","61, 2, 5","600, 1, 4"]},["4.5","0","6"]);' } },
    { exercise: { task: { en: `Write the function \`planFor\`. The cheapest plan \`{ name, price, gb, days }\` with at least \`gb\` per day for \`days\` days (several recharges if needed).

- \`planFor([{ name: 'S', price: 200, gb: 1, days: 28 }, { name: 'M', price: 700, gb: 2, days: 84 }], 1, 84)\` → \`"S"\`
- \`planFor([{ name: 'S', price: 200, gb: 1, days: 28 }], 2, 5)\` → \`null\``, hi: `Function \`planFor\` likho. Sabse sasta plan \`{ name, price, gb, days }\`, roz kam se kam \`gb\`, \`days\` din (zaroorat ho toh kai recharge).

- \`planFor([{ name: 'S', price: 200, gb: 1, days: 28 }, { name: 'M', price: 700, gb: 2, days: 84 }], 1, 84)\` → \`"S"\`
- \`planFor([{ name: 'S', price: 200, gb: 1, days: 28 }], 2, 5)\` → \`null\`` }, starter: `function planFor(plans, gb, days) {
  
}`, solution: `function planFor(plans, gb, days) {
  return (
    plans
      .filter((p) => p.gb >= gb)
      .map((p) => [p.name, p.price * Math.ceil(days / p.days)])
      .sort((a, b) => a[1] - b[1])[0]?.[0] ?? null
  );
}`, test: `return jsx({"f":"planFor","args":["[{ name: 'S', price: 200, gb: 1, days: 28 }, { name: 'M', price: 700, gb: 2, days: 84 }], 1, 84","[{ name: 'S', price: 200, gb: 1, days: 28 }], 2, 5"]},["\\"S\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`prefixRoute\`. Which entry of the table fits best (longest beginning) for a number?

- \`prefixRoute('919820012345', { 91: 'India', 9198: 'India mobile', 1: 'USA' })\` → \`"India mobile"\`
- \`prefixRoute('4412', { 91: 'India' })\` → \`null\``, hi: `Function \`prefixRoute\` likho. Number ke liye table ki sabse fit entry (sabse lambi shuruaat)?

- \`prefixRoute('919820012345', { 91: 'India', 9198: 'India mobile', 1: 'USA' })\` → \`"India mobile"\`
- \`prefixRoute('4412', { 91: 'India' })\` → \`null\`` }, starter: `function prefixRoute(no, table) {
  
}`, solution: `function prefixRoute(no, table) {
  const k = Object.keys(table)
    .filter((p) => no.startsWith(p))
    .sort((a, b) => b.length - a.length)[0];
  return k ? table[k] : null;
}`, test: `return jsx({"f":"prefixRoute","args":["'919820012345', { 91: 'India', 9198: 'India mobile', 1: 'USA' }","'4412', { 91: 'India' }"]},["\\"India mobile\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`signalBars\`. dBm: from −70 on 4 bars, −85 3, −100 2, −110 1, otherwise 0.

- \`signalBars(-60)\` → \`4\`
- \`signalBars(-90)\` → \`2\``, hi: `Function \`signalBars\` likho. dBm: −70 se 4 bars, −85 3, −100 2, −110 1, warna 0.

- \`signalBars(-60)\` → \`4\`
- \`signalBars(-90)\` → \`2\`` }, starter: `function signalBars(dbm) {
  
}`, solution: `function signalBars(dbm) {
  return [-110, -100, -85, -70].filter((x) => dbm >= x).length;
}`, test: 'return jsx({"f":"signalBars","args":["-60","-90","-120","-110"]},["4","2","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`downloadTime\`. Size in MB, speed in Mbit/s (8 bits = 1 byte): \`'45 s'\` or \`'2 min 5 s'\`.

- \`downloadTime(100, 20)\` → \`"40 s"\`
- \`downloadTime(500, 32)\` → \`"2 min 5 s"\``, hi: `Function \`downloadTime\` likho. Size MB, speed Mbit/s (8 bits = 1 byte): \`'45 s'\` ya \`'2 min 5 s'\`.

- \`downloadTime(100, 20)\` → \`"40 s"\`
- \`downloadTime(500, 32)\` → \`"2 min 5 s"\`` }, starter: `function downloadTime(mb, mbit) {
  
}`, solution: `function downloadTime(mb, mbit) {
  const s = Math.ceil((mb * 8) / mbit);
  return s < 60 ? \`\${s} s\` : \`\${Math.floor(s / 60)} min \${s % 60} s\`;
}`, test: 'return jsx({"f":"downloadTime","args":["100, 20","500, 32","1, 100"]},["\\"40 s\\"","\\"2 min 5 s\\"","\\"1 s\\""]);' } },
    { exercise: { task: { en: `Write the function \`packetLoss\`. Ping results in ms, \`null\` = lost: \`{ loss, average, jitter }\`: percent, average of the rest, average difference of neighbours (rounded).

- \`packetLoss([20, 24, null, 22])\` → \`{ loss: 25, average: 22, jitter: 3 }\`
- \`packetLoss([10])\` → \`{ loss: 0, average: 10, jitter: 0 }\``, hi: `Function \`packetLoss\` likho. Ping results ms, \`null\` = khoya: \`{ loss, average, jitter }\`: percent, baaki ka average, padosiyon ka average fark (rounded).

- \`packetLoss([20, 24, null, 22])\` → \`{ loss: 25, average: 22, jitter: 3 }\`
- \`packetLoss([10])\` → \`{ loss: 0, average: 10, jitter: 0 }\`` }, starter: `function packetLoss(p) {
  
}`, solution: `function packetLoss(p) {
  const ok = p.filter((x) => x !== null);
  const d = ok.slice(1).map((x, i) => Math.abs(x - ok[i]));
  return {
    loss: Math.round(((p.length - ok.length) / p.length) * 100),
    average: Math.round(ok.reduce((a, b) => a + b, 0) / ok.length),
    jitter: d.length ? Math.round(d.reduce((a, b) => a + b) / d.length) : 0,
  };
}`, test: 'return jsx({"f":"packetLoss","args":["[20, 24, null, 22]","[10]"]},[["{ loss: 25, average: 22, jitter: 3 }","{ average: 22, jitter: 3, loss: 25 }"],["{ loss: 0, average: 10, jitter: 0 }","{ average: 10, jitter: 0, loss: 0 }"]]);' } },
    { exercise: { task: { en: `Write the function \`uptimeText\`. Minutes of failure in 30 days as availability with two digits: \`'99.95 %'\`.

- \`uptimeText(0)\` → \`"100.00 %"\`
- \`uptimeText(21.6)\` → \`"99.95 %"\``, hi: `Function \`uptimeText\` likho. 30 din mein failure minutes se availability do digits: \`'99.95 %'\`.

- \`uptimeText(0)\` → \`"100.00 %"\`
- \`uptimeText(21.6)\` → \`"99.95 %"\`` }, starter: `function uptimeText(m) {
  
}`, solution: `function uptimeText(m) {
  return \`\${(100 - (m / (30 * 24 * 60)) * 100).toFixed(2)} %\`;
}`, test: 'return jsx({"f":"uptimeText","args":["0","21.6","432"]},["\\"100.00 %\\"","\\"99.95 %\\"","\\"99.00 %\\""]);' } },
    { exercise: { task: { en: `Write the function \`busyTowers\`. Towers \`{ id, users, max }\`: over 90 % full \`'red'\`, over 70 % \`'yellow'\`; only these, fullest first.

- \`busyTowers([{ id: 'T1', users: 95, max: 100 }, { id: 'T2', users: 10, max: 100 }, { id: 'T3', users: 80, max: 100 }])\` → \`[["T1", "red"], ["T3", "yellow"]]\`
- \`busyTowers([])\` → \`[]\``, hi: `Function \`busyTowers\` likho. Towers \`{ id, users, max }\`: 90 % se zyada \`'red'\`, 70 % se \`'yellow'\`; sirf ye, sabse bhara pehle.

- \`busyTowers([{ id: 'T1', users: 95, max: 100 }, { id: 'T2', users: 10, max: 100 }, { id: 'T3', users: 80, max: 100 }])\` → \`[["T1", "red"], ["T3", "yellow"]]\`
- \`busyTowers([])\` → \`[]\`` }, starter: `function busyTowers(l) {
  
}`, solution: `function busyTowers(l) {
  return l
    .map((t) => ({ id: t.id, p: t.users / t.max }))
    .filter((t) => t.p > 0.7)
    .sort((a, b) => b.p - a.p)
    .map((t) => [t.id, t.p > 0.9 ? 'red' : 'yellow']);
}`, test: `return jsx({"f":"busyTowers","args":["[{ id: 'T1', users: 95, max: 100 }, { id: 'T2', users: 10, max: 100 }, { id: 'T3', users: 80, max: 100 }]","[]"]},["[[\\"T1\\", \\"red\\"], [\\"T3\\", \\"yellow\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`billShock\`. Alarm steps for used data: which of 50, 80, 100 % were newly reached between \`before\` and \`now\` (MB of \`max\`)?

- \`billShock(400, 850, 1000)\` → \`[50, 80]\`
- \`billShock(100, 200, 1000)\` → \`[]\``, hi: `Function \`billShock\` likho. Data alarm: 50, 80, 100 % mein se kaunse \`before\` aur \`now\` (MB, \`max\`) ke beech naye paar?

- \`billShock(400, 850, 1000)\` → \`[50, 80]\`
- \`billShock(100, 200, 1000)\` → \`[]\`` }, starter: `function billShock(before, now, max) {
  
}`, solution: `function billShock(before, now, max) {
  return [50, 80, 100].filter(
    (p) => before < (max * p) / 100 && now >= (max * p) / 100,
  );
}`, test: 'return jsx({"f":"billShock","args":["400, 850, 1000","100, 200, 1000","0, 1200, 1000"]},["[50, 80]","[]","[50, 80, 100]"]);' } },
    { exercise: { task: { en: `Write the function \`mergeCalls\`. Call list \`{ no, at }\` newest first: calls of the same number one after the other become \`'no (n)'\`.

- \`mergeCalls([{ no: 'Asha' }, { no: 'Asha' }, { no: 'Dev' }, { no: 'Asha' }])\` → \`["Asha (2)", "Dev", "Asha"]\`
- \`mergeCalls([])\` → \`[]\``, hi: `Function \`mergeCalls\` likho. Call list \`{ no, at }\`: same number ki lagataar calls \`'no (n)'\`.

- \`mergeCalls([{ no: 'Asha' }, { no: 'Asha' }, { no: 'Dev' }, { no: 'Asha' }])\` → \`["Asha (2)", "Dev", "Asha"]\`
- \`mergeCalls([])\` → \`[]\`` }, starter: `function mergeCalls(l) {
  
}`, solution: `function mergeCalls(l) {
  const out = [];
  for (const { no } of l) {
    const last = out.at(-1);
    if (last?.[0] === no) last[1]++;
    else out.push([no, 1]);
  }
  return out.map(([n, k]) => (k > 1 ? \`\${n} (\${k})\` : n));
}`, test: `return jsx({"f":"mergeCalls","args":["[{ no: 'Asha' }, { no: 'Asha' }, { no: 'Dev' }, { no: 'Asha' }]","[]"]},["[\\"Asha (2)\\", \\"Dev\\", \\"Asha\\"]","[]"]);` } },
  ],
};
